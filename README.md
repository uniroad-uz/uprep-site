# Uniroad (sobiq Uniroad) — chet elda o'qish platformasi

Sayt: https://uniroad-uz.github.io/uprep-site/ (uniroad.org domeni Cloudflare'da sotib olingan, lekin saytga hali ulanmagan)

## Matnlarni tahrirlash
app.pagescms.org → uprep-site. Bo'limlar: Bosh sahifa, Biz haqimizda, Noldan: to'liq yo'riqnoma, Bosqichlar (kurs), Davlatlar, Italiya sahifasi, Shaharlar, Universitetlar, Kalendar, Materiallar. **Save** bosilgach sayt 1–2 daqiqada yangilanadi.

**Eslatma:** «Noldan» matni CMS'da o'zgartirilsa, sahifa darhol yangilanadi, lekin `media/uniroad-noldan-yoriqnoma.pdf` fayli avtomatik o'zgarmaydi. Uni Playwright bilan `#noldan` sahifasidan qayta yaratish kerak.

## To'liq qo'llanma (PDF)
`python3 scripts/build_qollanma.py` beshala davlat bo'yicha bitta PDF yasaydi: `dist/qollanma/uniroad-toliq-qollanma.pdf`. Matn `content/` dagi ma'lumotdan olinadi, shuning uchun narx yoki sana o'zgargach qayta ishga tushirish kifoya. Fayl saytga qo'yilmagan.

## Hisob va to'lovni yoqish (bir marta)
1. **Supabase** (supabase.com, GitHub bilan kiring) → New project, **Region: Central EU (Frankfurt)** (maxfiylik siyosatida shunday yozilgan).
   - SQL Editor → `supabase/schema.sql` ni ishga tushiring (qayta ishga tushirsa ham zarar qilmaydi).
   - Authentication → URL Configuration → Site URL: sayt manzili.
   - Project Settings → API → `Project URL` va `anon public` kalitni `assets/config.js` ga yozing. `service_role` kalitni saytga hech qachon yozmang.
   - Authentication → Sign In / Providers → Email → "Confirm email": pochta xizmati (SMTP) ulanmaguncha o'chiq tursin, chunki Supabase'ning o'z pochtasi talabalarga xat yubormaydi. SMTP ulangach, uni yoqing va `config.js` da `mail: true` qiling: shunda «Parolni unutdingizmi?» ham ishlaydi.
   - Bepul tarifda loyiha bir hafta ishlatilmasa to'xtab qoladi (ma'lumot saqlanadi, paneldan qayta yoqiladi).
   - Hisobda nima saqlanishi: `assets/app.js` dagi `SYF` ro'yxati. O'zgartirsangiz, `content/privacy.json` ni ham yangilang va `PRIVACY_V` ni almashtiring.
2. **Stripe** (stripe.com, Italiya) → Managed Payments'ni yoqing.
   - Mahsulot: "Uniroad: Italiya kursi", 399 € (valyuta: EUR), bir martalik, tax code `txcd_20060358` (Online courses – written material).
   - Payment Link yarating; "After payment" → redirect: `<sayt>/#hisob?paid=1`. Havolani `assets/config.js` dagi `paymentLink` ga yozing.
3. **Webhook**: Supabase → Edge Functions → `stripe-webhook` (`supabase/functions/stripe-webhook/index.ts`), Verify JWT: off.
   - Secrets: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`.
   - Stripe → Developers → Webhooks → endpoint: `https://<project>.supabase.co/functions/v1/stripe-webhook`, event: `checkout.session.completed`.
4. **Pullik kontentni yopish**: kurs bloklarini `course_stages` jadvaliga ko'chirib, `content/stages.json` da faqat sarlavhalar qoldiriladi.

Hisoblar yoqilmaguncha sayt "tez orada" rejimida ishlaydi. Egasi uchun ko'rib chiqish: `<sayt>/#oldindan-korish`.

## Saytdan xabarlar Telegram'ga (Cloudflare Worker + bot)
«Fikr bildirish» (`#xabar`), «Profil tahlili» va «Tariflar» xabarlari shunday yo'l bilan keladi:
sayt → `cloudflare-worker/worker.js` (Cloudflare Worker) → Telegram Bot API → sizning Telegramingiz.

- Bot tokeni va chat ID faqat Worker'ning **Secrets**ida turadi: `BOT_TOKEN`, `CHAT_ID`. Sayt kodida ular yo'q. `APP_KEY` ixtiyoriy: qo'yilmasa, Worker ichidagi `DEFAULT_APP_KEY` ishlatiladi (u `relay-config.js` dagi bilan bir xil).
- `assets/relay-config.js`: `url` = Worker manzili, `appKey` = Worker'dagi `APP_KEY` bilan aynan bir xil. `url` bo'sh bo'lsa, sayt xabarni nusxalab, Telegram chatini ochadi (qo'lda yuborish).
- Worker faqat `https://uniroad.org`, `https://www.uniroad.org` va `https://uniroad-uz.github.io` saytlaridan kelgan xabarni qabul qiladi (`worker.js` dagi `DEFAULT_ORIGINS`). Boshqa sayt qo'shish kerak bo'lsa, Worker'da `ALLOWED_ORIGINS` (Text) o'zgaruvchisini yarating.
- Internet bo'lmasa yoki xato bo'lsa, yozilgan matn qoralama bo'lib qurilmada qoladi va faqat muvaffaqiyatli yuborilgandan keyin o'chadi.
- Testlar: `node --test cloudflare-worker/test/*.test.mjs` (Worker), `node --test tests/feedback.e2e.mjs` (brauzerda forma), lint: `npx eslint@9 cloudflare-worker assets/feedback.js assets/relay-config.js`.
- Spam ko'paysa: yangi kalit yarating, uni Worker'da `APP_KEY` secret qilib va `relay-config.js` ga yozing.

## Google (hozircha yopiq)
Sayt hozircha qidiruv tizimlaridan yashirilgan: `index.html` da `<meta name="robots" content="noindex, nofollow">`.
Google uchun tayyor sahifalar `google-seo` tarmog'ida saqlangan (`scripts/build_seo.py`). Ochishga qaror qilinganda: noindex tegini olib tashlash, `google-seo` tarmog'ini birlashtirish va `python3 scripts/build_seo.py` ni ishga tushirish.

## Faqat veb-sayt
Uniroad telefonga o'rnatiladigan ilova (PWA) emas, oddiy veb-sayt. `manifest.webmanifest` olib tashlangan. `sw.js` faqat avval o'rnatilgan eski ilovani tozalash uchun qoldirilgan: u keshni o'chiradi va o'zini ro'yxatdan chiqaradi. `index.html` ham har ochilganda eski service worker'larni o'chiradi.

## Asosiy raqamlar bitta joyda

Viza summasi, uning yili va SSN to'lovi `content/site.json` ichidagi `facts` bo'limida, stipendiya chegaralari esa `content/dsu.json` ichidagi `national` bo'limida turadi. Matnlarda ular `{{viza}}`, `{{vizaYil}}`, `{{ssn}}`, `{{isee}}`, `{{ispe}}`, `{{stip}}`, `{{dsuYil}}` ko'rinishida yoziladi va sayt ochilganda haqiqiy qiymat bilan almashtiriladi. Raqam o'zgarsa, faqat shu ikki joyni yangilang.

## Brauzerda saqlanadigan ma'lumotlar

Foydalanuvchining rejasi, profil tahlili, saqlangan universitetlar va sozlamalari brauzerda bitta `uniroad_state` yozuvida saqlanadi. Sobiq nom ostida saqlangan yozuvlar birinchi ochilishda avtomatik ko'chiriladi.

## Brend: Uniroad
Belgi (Uniroad brandbook v1.0): qalqon ichida "U" harfi va akademik qalpoq. Ranglar: Deep Navy #14283F, Guidance Teal #007F78, Soft White #F4F6F5; shrift Lato (`media/favicon.svg`, `assets/app.js` dagi `markSVG`). Ranglar: #4338CA → #6D3BF5 → #C026D3, aksent oltin #FDE68A / #F2B233. Logotip yozuvi: Bricolage Grotesque 800, `Uni` to'q indigo + `road` brend gradientida.
Brauzer kalitlari `uniroad-*` / `uniroad_state`; sobiq nom ostidagi ma'lumotlar avtomatik ko'chiriladi. Telegram: `@Uniroad_Admin` (`content/site.json` → `telegram`). Repozitoriy nomi (`uprep-site`) faqat vaqtinchalik github.io manzilida ko'rinadi.

## Bildirishnomalar va kalendar obunasi
- Saytdagi qo'ng'iroqcha (`#bildirishnomalar`): yaqin 14 kundagi muddatlar (saqlangan universitetlar + umumiy kalendar), yangiliklar va oxirgi tashrifdan beri yangilari.
- Kalendar obunalari: `cal/muhim.ics` (umumiy muddatlar), `cal/<davlat>.ics` va `cal/uni/<id>.ics` (har bir universitet); boshqa tillarda `cal/ru/…`, `cal/en/…`, `cal/kk/…`, `cal/tg/…`, `cal/tr/…`. Foydalanuvchi bir marta obuna bo'ladi, sana o'zgarsa kalendari ham yangilanadi. Eslatma 7 kun va 1 kun oldin, soat 9:00 ga qo'yilgan. Yopiq ilovada (Telegram) obuna shaxsiy maxfiy manzil orqali ochiladi: `/feed/<id>/…` (`deploy/app-worker.js`, test: `node tests/app-worker.test.mjs`).
- Ma'lumot o'zgarganda: `python3 scripts/build_ics.py` (haftalik avtomatik tekshiruv buni o'zi bajaradi).

## Kod va xavfsizlik
- Sayt `assets/app.min.js` va `assets/feedback.min.js` ni yuklaydi. `assets/app.js` yoki `assets/feedback.js` o'zgarsa: `bash scripts/build_min.sh`, so'ng `index.html` dagi `?v=` raqamini oshiring.
- Birinchi ekran `assets/shell.js` da tayyor HTML bo'lib turadi (6 tilda), shuning uchun dastur yuklanishini kutmaydi. Uni `scripts/build_shell.mjs` yasaydi, `build_min.sh` va `weekly.py finish` o'zi chaqiradi. `index.html` ga yangi skript qo'shilsa, `<head>` dagi `preload` ro'yxatiga ham qo'shing.
- Yangi universitet rasmi qo'shilsa: `python3 scripts/build_thumbs.py` (kartalar uchun kichik nusxa, `media/uni/s/`).
- `index.html` da Content-Security-Policy bor: skriptlar faqat saytning o'zidan; ichki (inline) skript yo'q (`assets/boot.js`). Yangi tashqi xizmat qo'shilsa, CSP ro'yxatiga ham qo'shing.
- `404.html`: noma'lum manzillarni saytning "Sahifa topilmadi" sahifasiga yo'naltiradi.

## Oxirida qilinadigan ishlar (egasi kiritadi)
- [ ] Footer va maxfiylik sahifasi uchun: ism-familiya (yoki biznes nomi), P.IVA raqami, email (P.IVA'ni saytda ko'rsatish qonuniy talab).
- [ ] Talaba-elchilar: rasm, ism, universitet, Telegram (rozilik bilan) → `content/ambassadors.json`.
- [ ] Natijalar va fikrlar: haqiqiy talabalar, rozilik bilan → `content/outcomes.json`, `content/reviews.json`.
- [ ] Jonli efirlar: sana, mavzu, havola → `content/events.json`.
- [ ] Domen uniroad.org faollashgach: DNS yozuvlari + Worker'da `ALLOWED_ORIGINS`, keyin saytni domenga ulash.
- [ ] Eski @Uprep1_bot ni o'chirish (@BotFather → /deletebot).
