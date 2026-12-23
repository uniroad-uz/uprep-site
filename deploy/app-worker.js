/* Uniroad course app: Cloudflare Pages "advanced mode" worker (copied to dist/app/_worker.js by scripts/build_dist.mjs).
 *
 * Who gets in: a person with a personal code (UR-XXXX-XXXX) that the owner created on /admin.
 * The first time a code is used, it is bound to that person's Telegram account (checked with the signed
 * Telegram Mini App data), so a code cannot be passed on. The owner can revoke or unbind a code on /admin.
 *
 * Cloudflare Pages > the app project > Settings:
 *   KV binding      CODES           a KV namespace (stores codes, nothing else)
 *   Secret          BOT_TOKEN       token of the Telegram bot that opens the app (from @BotFather)
 *   Secret          SESSION_SECRET  any long random text (signs the login sessions)
 *   Secret          ADMIN_KEY       the owner's password for /admin (long, random)
 *   Variable        ALLOW_BROWSER   optional "1": also allow login outside Telegram (code bound to that browser)
 */
const PROTECTED = [/^\/content\//, /^\/media\/shablonlar\//, /^\/media\/uniroad-noldan/, /^\/cal\//];
const SESSION_DAYS = 60;
/* calendar feeds: /feed/<personal id>/[language/]<file>.ics. Google, Apple and Outlook read a feed without the visitor's
 * login, so the address itself is the key. It opens calendar files only and dies when the code is revoked, unbound or deleted. */
const FEED = /^\/feed\/([a-f0-9]{32})\/((?:(?:ru|en|kk|tg|tr)\/)?(?:uni\/)?[a-z0-9][\w-]*\.ics)$/i;
const enc = new TextEncoder();

function json(obj, status = 200, extra = {}) {
  return new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...extra } });
}
function b64url(buf) { let s = ""; const b = new Uint8Array(buf); for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
function fromB64url(s) { s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; return atob(s); }
async function hmac(keyBytes, msg) {
  const k = await crypto.subtle.importKey("raw", keyBytes, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", k, typeof msg === "string" ? enc.encode(msg) : msg));
}
const hex = b => Array.from(b, x => x.toString(16).padStart(2, "0")).join("");
function safeEq(a, b) { a = String(a); b = String(b); if (a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }
const normCode = c => String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/^UR/, "");
const codeKey = c => "code:" + normCode(c);
const pretty = c => { const n = normCode(c); return "UR-" + n.slice(0, 4) + "-" + n.slice(4, 8); };

/* Telegram Mini App initData check (core.telegram.org/bots/webapps#validating-data-received-via-the-mini-app) */
async function telegramUser(initData, botToken) {
  if (!initData || !botToken) return null;
  const p = new URLSearchParams(initData); const hash = p.get("hash"); if (!hash) return null;
  p.delete("hash");
  const check = [...p.entries()].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0).map(([k, v]) => k + "=" + v).join("\n");
  const secret = await hmac(enc.encode("WebAppData"), botToken);
  if (!safeEq(hex(await hmac(secret, check)), hash)) return null;
  const age = Date.now() / 1000 - Number(p.get("auth_date") || 0);
  if (!(age >= 0 && age < 86400)) return null; // signed within the last day
  try { const u = JSON.parse(p.get("user") || "null"); return u && u.id ? u : null; } catch { return null; }
}

async function makeSession(env, data) {
  const body = b64url(enc.encode(JSON.stringify({ ...data, exp: Math.floor(Date.now() / 1000) + SESSION_DAYS * 86400 })));
  return body + "." + b64url(await hmac(enc.encode(env.SESSION_SECRET), body));
}
async function readSession(env, req) {
  const cookie = (req.headers.get("Cookie") || "").match(/(?:^|;\s*)ur_s=([^;]+)/);
  const tok = req.headers.get("X-UR-Token") || (cookie && cookie[1]) || "";
  const [body, sig] = tok.split(".");
  if (!body || !sig || !env.SESSION_SECRET) return null;
  if (!safeEq(b64url(await hmac(enc.encode(env.SESSION_SECRET), body)), sig)) return null;
  let s; try { s = JSON.parse(fromB64url(body)); } catch { return null; }
  if (!s || !s.c || s.exp < Date.now() / 1000) return null;
  return s;
}
/* a session is valid while its code exists, is not revoked and is still bound to the same account */
const CACHE = new Map();
async function sessionOk(env, s) {
  const k = s.c + "|" + s.u, hit = CACHE.get(k);
  if (hit && hit.t > Date.now() - 60000) return hit.ok;
  const rec = await env.CODES.get(codeKey(s.c), "json");
  const ok = !!(rec && !rec.revoked && String(rec.bound || "") === String(s.u));
  CACHE.set(k, { ok, t: Date.now() }); if (CACHE.size > 2000) CACHE.clear();
  return ok;
}
function cookieFor(tok, maxAge) { return `ur_s=${tok}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=None; Partitioned`; }

async function rateLimited(env, req, name, max) {
  const ip = req.headers.get("CF-Connecting-IP") || "?";
  const k = "rl:" + name + ":" + ip + ":" + Math.floor(Date.now() / 600000); // per 10 minutes
  const n = Number(await env.CODES.get(k) || 0);
  if (n >= max) return true;
  await env.CODES.put(k, String(n + 1), { expirationTtl: 900 });
  return false;
}

async function login(req, env) {
  if (await rateLimited(env, req, "login", 10)) return json({ ok: false, error: "rate" }, 429);
  let body; try { body = await req.json(); } catch { return json({ ok: false, error: "bad" }, 400); }
  const key = codeKey(body.code);
  if (normCode(body.code).length !== 8) return json({ ok: false, error: "code" }, 403);
  const rec = await env.CODES.get(key, "json");
  if (!rec || rec.revoked) return json({ ok: false, error: "code" }, 403);
  let who = null, label = "", extraCookie = "";
  const tg = await telegramUser(String(body.initData || ""), env.BOT_TOKEN);
  if (tg) { who = "tg:" + tg.id; label = [tg.first_name, tg.last_name].filter(Boolean).join(" ") + (tg.username ? " (@" + tg.username + ")" : ""); }
  else if (env.ALLOW_BROWSER === "1") {
    const dev = ((req.headers.get("Cookie") || "").match(/(?:^|;\s*)ur_d=([\w-]{36})/) || [])[1] || crypto.randomUUID();
    who = "web:" + dev; label = "brauzer"; extraCookie = `ur_d=${dev}; Path=/; Max-Age=31536000; HttpOnly; Secure; SameSite=None; Partitioned`;
  }
  else return json({ ok: false, error: "telegram" }, 403);
  if (rec.bound && rec.bound !== who) return json({ ok: false, error: "bound" }, 403);
  if (!rec.bound) { rec.bound = who; rec.boundName = label; rec.boundAt = new Date().toISOString(); }
  rec.lastLogin = new Date().toISOString();
  await env.CODES.put(key, JSON.stringify(rec));
  const tok = await makeSession(env, { c: normCode(body.code), u: who });
  const h = new Headers({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  h.append("Set-Cookie", cookieFor(tok, SESSION_DAYS * 86400)); if (extraCookie) h.append("Set-Cookie", extraCookie);
  return new Response(JSON.stringify({ ok: true, token: tok }), { status: 200, headers: h });
}

/* the signed-in visitor's own feed address (made once, kept with the code) */
async function feedBase(env, s) {
  const key = "code:" + s.c, rec = await env.CODES.get(key, "json");
  if (!rec) return json({ ok: false }, 401);
  if (!rec.feed) {
    rec.feed = hex(crypto.getRandomValues(new Uint8Array(16)));
    await env.CODES.put("feed:" + rec.feed, JSON.stringify({ c: s.c, u: s.u }));
    await env.CODES.put(key, JSON.stringify(rec));
  }
  return json({ ok: true, base: "feed/" + rec.feed + "/" });
}
async function serveFeed(req, env, m) {
  const f = await env.CODES.get("feed:" + m[1].toLowerCase(), "json");
  if (!f || !(await sessionOk(env, f))) return new Response("Not found", { status: 404 });
  const res = await env.ASSETS.fetch(new Request(new URL("/cal/" + m[2], req.url)));
  if (!res.ok) return new Response("Not found", { status: 404 });
  return new Response(res.body, { status: 200, headers: { "Content-Type": "text/calendar; charset=utf-8", "Cache-Control": "private, max-age=3600", "X-Robots-Tag": "noindex, nofollow" } });
}
async function dropFeed(env, rec) { if (rec.feed) { await env.CODES.delete("feed:" + rec.feed); delete rec.feed; } }

/* ---------- owner: /admin ---------- */
function adminOk(req, env) { const k = req.headers.get("X-Admin-Key") || ""; return !!env.ADMIN_KEY && env.ADMIN_KEY.length >= 12 && safeEq(k, env.ADMIN_KEY); }
function newCode() {
  const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; const r = crypto.getRandomValues(new Uint8Array(8));
  return Array.from(r, x => A[x % A.length]).join("");
}
async function admin(req, env, url) {
  if (await rateLimited(env, req, "admin", 60)) return json({ ok: false, error: "rate" }, 429);
  if (!adminOk(req, env)) return json({ ok: false, error: "key" }, 401);
  const op = url.pathname.replace("/api/admin/", "");
  if (op === "codes" && req.method === "GET") {
    const out = []; let cursor;
    do { const l = await env.CODES.list({ prefix: "code:", cursor }); for (const k of l.keys) { const v = await env.CODES.get(k.name, "json"); if (v) { delete v.feed; out.push({ code: pretty(k.name.slice(5)), ...v }); } } cursor = l.list_complete ? null : l.cursor; } while (cursor);
    out.sort((a, b) => String(b.created).localeCompare(String(a.created)));
    return json({ ok: true, codes: out });
  }
  let body = {}; try { body = await req.json(); } catch {}
  if (op === "create" && req.method === "POST") {
    const n = Math.max(1, Math.min(50, Number(body.count) || 1)), note = String(body.note || "").slice(0, 120), made = [];
    for (let i = 0; i < n; i++) {
      let c; do { c = newCode(); } while (await env.CODES.get("code:" + c));
      await env.CODES.put("code:" + c, JSON.stringify({ note, created: new Date().toISOString(), bound: null, revoked: false }));
      made.push(pretty(c));
    }
    return json({ ok: true, codes: made });
  }
  const key = codeKey(body.code), rec = await env.CODES.get(key, "json");
  if (!rec) return json({ ok: false, error: "notfound" }, 404);
  if (op === "revoke") rec.revoked = true;
  else if (op === "restore") rec.revoked = false;
  else if (op === "unbind") { await dropFeed(env, rec); rec.bound = null; rec.boundName = ""; rec.boundAt = null; }
  else if (op === "delete") { await dropFeed(env, rec); await env.CODES.delete(key); CACHE.clear(); return json({ ok: true }); }
  else return json({ ok: false, error: "op" }, 400);
  await env.CODES.put(key, JSON.stringify(rec)); CACHE.clear();
  return json({ ok: true });
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url), p = url.pathname;
    if (!env.CODES) return new Response("Setup needed: bind a KV namespace named CODES to this Pages project.", { status: 500 });
    if (p === "/api/login" && req.method === "POST") return login(req, env);
    if (p === "/api/logout") return json({ ok: true }, 200, { "Set-Cookie": cookieFor("", 0) });
    if (p === "/api/me") { const s = await readSession(env, req); return s && await sessionOk(env, s) ? json({ ok: true, code: pretty(s.c) }) : json({ ok: false }, 401); }
    if (p === "/api/feed") { const s = await readSession(env, req); return s && await sessionOk(env, s) ? feedBase(env, s) : json({ ok: false }, 401); }
    if (p.startsWith("/api/admin/")) return admin(req, env, url);
    const fm = p.match(FEED); if (fm) return serveFeed(req, env, fm);
    if (PROTECTED.some(r => r.test(p))) {
      const s = await readSession(env, req);
      if (!s || !(await sessionOk(env, s))) return json({ ok: false, error: "login" }, 401);
    }
    const res = await env.ASSETS.fetch(req);
    const h = new Headers(res.headers);
    h.set("X-Robots-Tag", "noindex, nofollow");
    if (PROTECTED.some(r => r.test(p))) h.set("Cache-Control", "private, no-store");
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
  },
};
