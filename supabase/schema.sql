-- Uniroad: accounts, personal data of the account, paid access and the paid course content.
-- Safe to run again. Supabase > SQL Editor > paste all > Run. Project region: Frankfurt (eu-central-1).

-- 1) One profile row per user. "paid" is set only by the Stripe webhook (service role), never by the user.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  paid boolean not null default false,
  paid_at timestamptz,
  stripe_session text,
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
drop policy if exists "read own profile" on public.profiles;
create policy "read own profile" on public.profiles for select to authenticated using ((select auth.uid()) = id);
-- no insert/update/delete policies: users cannot mark themselves as paid.

-- create the profile automatically on sign-up
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, email) values (new.id, new.email) on conflict (id) do nothing;
  return new;
end; $$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- 2) What the visitor keeps in the account: profile answers, saved universities, application statuses, ticked papers, own dates.
--    A row exists only after the visitor has accepted the privacy policy (consent_at, consent_v). At most 200 KB.
create table if not exists public.user_data (
  id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb check (jsonb_typeof(data) = 'object' and octet_length(data::text) < 200000),
  consent_v text not null check (char_length(consent_v) between 1 and 20),
  consent_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.user_data enable row level security;
drop policy if exists "read own data" on public.user_data;
drop policy if exists "add own data" on public.user_data;
drop policy if exists "change own data" on public.user_data;
create policy "read own data" on public.user_data for select to authenticated using ((select auth.uid()) = id);
create policy "add own data" on public.user_data for insert to authenticated with check ((select auth.uid()) = id);
create policy "change own data" on public.user_data for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
revoke all on public.user_data from anon, authenticated;
grant select on public.user_data to authenticated;
grant insert (id, data, consent_v) on public.user_data to authenticated;
grant update (data, consent_v) on public.user_data to authenticated;

-- the server sets the times itself, so two devices can tell whose copy is newer
create or replace function public.touch_user_data() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := clock_timestamp();
  if tg_op = 'UPDATE' and new.consent_v is distinct from old.consent_v then new.consent_at := now(); end if;
  return new;
end; $$;
drop trigger if exists touch_user_data on public.user_data;
create trigger touch_user_data before insert or update on public.user_data for each row execute function public.touch_user_data();

-- the visitor deletes the whole account: every row above goes with it (on delete cascade)
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  delete from auth.users where id = auth.uid();
end; $$;
revoke execute on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- 3) Paid course content: one row per stage (id = s1, s2, ...). data = {"blocks":[...]} in the same format as content/stages.json.
create table if not exists public.course_stages (
  id text primary key,
  position int not null default 0,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.course_stages enable row level security;
drop policy if exists "paid users read course" on public.course_stages;
create policy "paid users read course" on public.course_stages for select to authenticated
  using (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.paid));
