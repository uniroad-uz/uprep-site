# Uniroad (sobiq Uprep) — chet elda o'qish platformasi

Sayt: https://uniroad-uz.github.io/uprep-site/ (uniroad.org domeni Cloudflare'da sotib olingan, lekin saytga hali ulanmagan)

## Matnlarni tahrirlash
app.pagescms.org → uprep-site. Bo'limlar ro'yxati `.pages.yml` da: Bosh sahifa, Bosqichlar, Kalendar, Materiallar, Davlatlar, Italiya sahifasi, Shaharlar, Universitetlar, 0 dan qo'llanma, Stipendiyalar, Yangiliklar, Italiyada yashash, Fikrlar, Biz haqimizda, Talaba-elchilar, Natijalar, Jonli efirlar, Ota-onalar uchun, Noldan: to'liq yo'riqnoma, Foundation, Testlar, Maxfiylik siyosati. **Save** bosilgach sayt 1–2 daqiqada yangilanadi.

**Eslatma:** «Noldan» matni CMS'da o'zgartirilsa, sahifa darhol yangilanadi, lekin PDF fayllar avtomatik o'zgarmaydi: `media/uniroad-noldan-yoriqnoma.pdf` (o'zbekcha) va `media/uniroad-noldan-<til>.pdf` (ru, en, kk, tg, tr). Ularni Playwright bilan `#noldan` sahifasidan qayta yaratish kerak.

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

Hisoblar yoqilmaguncha kirish va to'lov "tez orada" rejimida turadi. Hozir `assets/config.js` da `openAll: true`, ya'ni hamma bosqichlar hammaga ochiq; to'lovni yoqishda uni `false` qiling. Egasi uchun ko'rib chiqish: `<sayt>/#oldindan-korish`.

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
`main` dagi sayt (GitHub Pages) qidiruv tizimlaridan ataylab yashirilgan: `index.html` da `robots`, `googlebot` va `bingbot` uchun uchta `noindex` tegi bor. Ularni olib tashlamang va `main` ga `sitemap.xml` yoki `robots.txt` qo'shmang.

Google uchun sahifalar faqat ochiq saytning yig'ilgan nusxasida (`dist/public`) yaratiladi: `SITE_URL=<ochiq sayt manzili> node scripts/build_dist.mjs public`. Bu buyruq nusxadagi `noindex` teglarini o'zi olib tashlaydi va `scripts/build_seo.py` ni o'zi ishga tushiradi (statik sahifalar, `sitemap.xml`, `robots.txt`). `dist/` repozitoriyga qo'shilmaydi. Ochiq saytni joylash va Google'ga qo'shish tartibi: `deploy/SETUP-uz.md`.

`google-seo` tarmog'ini birlashtirish kerak emas: uning hamma commit'lari `main` tarixida bor, `scripts/build_seo.py` ning yangi nusxasi ham `main` da.

## Faqat veb-sayt
Uniroad telefonga o'rnatiladigan ilova (PWA) emas, oddiy veb-sayt. `manifest.webmanifest` olib tashlangan. `sw.js` faqat avval o'rnatilgan eski ilovani tozalash uchun qoldirilgan: u keshni o'chiradi va o'zini ro'yxatdan chiqaradi. `index.html` ham har ochilganda eski service worker'larni o'chiradi.

## Asosiy raqamlar bitta joyda

Viza summasi, uning yili va SSN to'lovi `content/site.json` ichidagi `facts` bo'limida, stipendiya chegaralari esa `content/dsu.json` ichidagi `national` bo'limida turadi. Matnlarda ular `{{viza}}`, `{{vizaYil}}`, `{{ssn}}`, `{{isee}}`, `{{ispe}}`, `{{stip}}`, `{{pend}}`, `{{dsuYil}}` ko'rinishida yoziladi va sayt ochilganda haqiqiy qiymat bilan almashtiriladi. Raqam o'zgarsa, faqat shu ikki joyni yangilang.

## Brauzerda saqlanadigan ma'lumotlar

Foydalanuvchining rejasi, profil tahlili, saqlangan universitetlar va sozlamalari brauzerda bitta `uniroad_state` yozuvida saqlanadi. Sobiq nom ostida saqlangan yozuvlar birinchi ochilishda avtomatik ko'chiriladi.

## Brend: Uniroad
Belgi (Uniroad brandbook v1.0): qalqon ichida "U" harfi va akademik qalpoq (`media/favicon.svg`, `assets/app.js` dagi `markSVG`).
Asosiy ranglar: Deep Navy #14283F (logotip, sarlavhalar), Guidance Teal #007F78 (tugmalar, aksentlar), Soft White #F4F6F5 (fon). Matndagi teal: #00706A (kontrast uchun to'qroq). Hamma ranglar, qorong'i rejimniki ham, `assets/style.css` boshidagi `:root` o'zgaruvchilarida.
Shrift: Lato (400, 700, 900). Logotip yozuvi: Lato 900, bir xil rangda, gradientsiz: yorug' rejimda Deep Navy, qorong'i rejimda oq.
Brauzer kalitlari `uniroad-*` / `uniroad_state`; sobiq nom ostidagi ma'lumotlar avtomatik ko'chiriladi. Telegram: `@Uniroad_Admin` (`content/site.json` → `telegram`). Repozitoriy nomi (`uprep-site`) faqat vaqtinchalik github.io manzilida ko'rinadi.

## Bildirishnomalar va kalendar obunasi
- Saytdagi qo'ng'iroqcha (`#bildirishnomalar`): yaqin 14 kundagi muddatlar (saqlangan universitetlar + umumiy kalendar), yangiliklar va oxirgi tashrifdan beri yangilari.
- Kalendar obunalari: `cal/muhim.ics` (umumiy muddatlar), `cal/<davlat>.ics` va `cal/uni/<id>.ics` (har bir universitet); boshqa tillarda `cal/ru/…`, `cal/en/…`, `cal/kk/…`, `cal/tg/…`, `cal/tr/…`. Foydalanuvchi bir marta obuna bo'ladi, sana o'zgarsa kalendari ham yangilanadi. Eslatma 7 kun va 1 kun oldin, soat 9:00 ga qo'yilgan. Yopiq ilovada (Telegram) obuna shaxsiy maxfiy manzil orqali ochiladi: `/feed/<id>/…` (`deploy/app-worker.js`, test: `node tests/app-worker.test.mjs`).
- Ma'lumot o'zgarganda: `python3 scripts/build_ics.py` (haftalik avtomatik tekshiruv buni o'zi bajaradi).

## Kod va xavfsizlik
- Sayt `assets/app.min.js` va `assets/feedback.min.js` ni yuklaydi. Uslub fayli: `assets/style.min.css`. `assets/app.js`, `assets/feedback.js` yoki `assets/style.css` o'zgarsa: `bash scripts/build_min.sh`, so'ng `index.html` dagi `?v=` raqamini oshiring (tegda va `preload` havolasida).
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
