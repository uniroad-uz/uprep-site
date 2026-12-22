# Uniroad: ochiq sayt + yopiq Telegram ilovasi (Cloudflare Pages)

Bitta repozitoriydan ikkita sayt chiqadi:

| | Ochiq sayt | Kurs ilovasi |
|---|---|---|
| Manzil (namuna) | `https://uniroad.pages.dev` | `https://uniroad-app.pages.dev` |
| Kim uchun | hamma (keyinchalik Google) | faqat shaxsiy kodi borlar, Telegram ichida |
| Kontent | umumiy ma'lumot + kurs reklamasi | to'liq kurs |
| Build buyrug'i | `node scripts/build_dist.mjs public` | `node scripts/build_dist.mjs app` |
| Natija papkasi | `dist/public` | `dist/app` |

Kod (`UR-XXXX-XXXX`) birinchi kirgan Telegram akkauntga bog'lanadi, shuning uchun uni boshqaga berib bo'lmaydi.
Kodlarni `https://uniroad-app.pages.dev/admin` sahifasida yaratasiz, bekor qilasiz yoki akkauntdan ajratasiz.

## 1. Cloudflare: kodlar ombori (KV)
Workers & Pages → KV → **Create namespace** → nomi: `uniroad-codes`.

## 2. Cloudflare: ochiq sayt
Workers & Pages → Create → **Pages** → **Connect to Git** → `uniroad-uz/uprep-site` (Cloudflare'ga shu repoga ruxsat bering).
- Project name: `uniroad`
- Production branch: `main`
- Build command: `node scripts/build_dist.mjs public`
- Build output directory: `dist/public`
- Environment variables: `UNIROAD_APP_LINK` = botingizning ilova havolasi (masalan `https://t.me/Uniroad_uz_bot/guide`)
- Environment variables: `SITE_URL` = ochiq saytning manzili (masalan `https://uniroad.pages.dev/`). Google sahifalari, sitemap.xml va robots.txt shu manzil bilan yoziladi.

## 3. Cloudflare: kurs ilovasi
Yana bir Pages loyihasi, xuddi shu repodan:
- Project name: `uniroad-app`
- Build command: `node scripts/build_dist.mjs app`
- Build output directory: `dist/app`

Keyin shu loyihada **Settings**:
- **Bindings → KV namespace**: Variable name `CODES` → `uniroad-codes`
- **Variables and Secrets** (hammasi *Secret* turida):
  - `BOT_TOKEN`: ilovani ochadigan botning tokeni (@BotFather beradi)
  - `SESSION_SECRET`: 40 belgidan uzun tasodifiy matn (parol generatorida yarating)
  - `ADMIN_KEY`: /admin sahifasi paroli, 20 belgidan uzun (hech kimga bermang)

So'ng **Deployments → Retry deployment** (sozlamalar kuchga kirishi uchun).

## 4. Fikr bildirish formasi
Workers & Pages → `uniroad-feedback` worker → Settings → Variables → `ALLOWED_ORIGINS` =
`https://uniroad.pages.dev,https://uniroad-app.pages.dev,https://uniroad-uz.github.io`

## 5. Telegram (@BotFather)
- `/mybots` → bot → **Bot Settings → Menu Button** → URL: `https://uniroad-app.pages.dev/?lang=uz`
- `/mybots` → bot → **Bot Settings → Configure Mini App** → shu URL
- `/newapp` bilan qisqa havola (`t.me/BOT/guide`) oling va kanalga qo'ying

## 6. Tekshirish
1. `uniroad-app.pages.dev/admin` → ADMIN_KEY bilan kiring → 1 ta kod yarating.
2. Telegram'da botni oching → «Uniroad» tugmasi → kodni kiriting → kurs ochilishi kerak.
3. Shu kodni boshqa Telegram akkauntdan kiritib ko'ring → «boshqa akkauntga bog'langan» chiqishi kerak.

## 7. Oxirida: repozitoriyni yopish
Ikkala sayt ishlayotganiga ishonch hosil qilgach: GitHub → repo → Settings → General → Danger Zone → **Change visibility → Private**.
Shundan keyin `uniroad-uz.github.io/uprep-site` ishlamay qoladi; hamma havolalarni yangi manzillarga almashtiring.
Har bir `main` push'ida Cloudflare ikkala saytni o'zi qayta yig'adi (haftalik avtomatik tekshiruv ham shunday ishlaydi).

## Google (faqat ochiq sayt)
Ochiq sayt build paytida o'zi tayyorlaydi: 6 tilda statik sahifalar (Italiya, Germaniya, Vengriya, universitetlar, qo'llanma, ota-onalar, stipendiya), `sitemap.xml`, `robots.txt`, canonical, hreflang va schema.org belgilari. Pullik qadamlar u yerga chiqmaydi. GitHub Pages'dagi to'liq nusxa yopiqligicha (noindex) qoladi.
1. https://search.google.com/search-console → **Add property** → **URL prefix** → `SITE_URL` dagi manzil.
2. Tasdiqlash: **HTML tag** usuli. `index.html` dagi `google-site-verification` tegi allaqachon bor; Search Console boshqa kod bersa, shu tegdagi kodni almashtiring.
3. **Sitemaps** bo'limi → `sitemap.xml` ni yozib **Submit** bosing.
4. **URL inspection** → `.../germaniya/` va `.../vengriya/` ni kiritib **Request indexing** bosing.
Google sahifalarni odatda bir necha kundan bir necha haftagacha qo'shadi.
