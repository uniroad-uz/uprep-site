// Builds the two Cloudflare Pages sites from this one repository:
//   node scripts/build_dist.mjs public  ->  dist/public : the open site (general information + course advert)
//   node scripts/build_dist.mjs app     ->  dist/app    : the full course for the Telegram app, guarded by _worker.js
// The open site gets trimmed page texts, so the paid content is never shipped to it.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const which = process.argv[2];
if (!["public", "app"].includes(which)) { console.error("usage: node scripts/build_dist.mjs public|app"); process.exit(1); }
const OUT = path.join(ROOT, "dist", which);
const LANGS = ["ru", "en", "kk", "tg", "tr"];
// Telegram Mini App link, e.g. https://t.me/Uniroad_uz_bot/guide (Cloudflare Pages > Settings > Environment variables)
const APP_LINK = process.env.UNIROAD_APP_LINK || "";

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const SITE = ["index.html", "404.html", "THIRD_PARTY_LICENSES.txt", "sw.js", "assets", "media", "content", "cal"];
function copy(src, dst, skip) {
  const st = fs.statSync(src);
  if (st.isDirectory()) {
    fs.mkdirSync(dst, { recursive: true });
    for (const f of fs.readdirSync(src)) {
      const rel = path.relative(ROOT, path.join(src, f)).split(path.sep).join("/");
      if (skip && skip(rel)) continue;
      copy(path.join(src, f), path.join(dst, f), skip);
    }
  } else fs.copyFileSync(src, dst);
}

// ---------------- what the open site keeps ----------------
const PUBLIC_FILES = new Set(["site", "stages", "cities", "universities", "news", "guide", "about", "parents", "privacy", "italy", "countries", "dsu", "germany", "hungary", "uk", "turkey", "photos", "courses", "deprog", "htprog"]);
const pick = (o, keys) => Object.fromEntries(Object.entries(o || {}).filter(([k]) => keys.includes(k)));
const UNI_KEYS = ["id", "short", "name", "city", "type", "founded", "rank", "qs", "enCount", "web", "intro", "levels", "english", "req", "feeShort", "fy"];
const CITY_KEYS = ["id", "name", "region", "image", "intro"];
const STAGE_KEYS = ["id", "title", "sub", "icon", "free", "when", "intro", "inOne"];
const TRIM = {
  // universities: list information only; admission, deadlines and programmes stay in the app
  universities: (a, base) => (a || []).map((u, i) => {
    const b = base ? base.find(x => x.id === u.id) || {} : u;
    const p = pick(u, UNI_KEYS);
    if (!base) p.enCount = (b.programmes || []).filter(x => !x.online).length || b.enCount || 0;
    return p;
  }),
  cities: a => (a || []).map(c => pick(c, CITY_KEYS)),
  // stages: the free first step stays whole; for the others only the titles of their parts (shown on the lock card)
  stages: (a, base) => (a || []).map(s => {
    const free = base ? (base.find(x => x.id === s.id) || {}).free : s.free;
    const p = pick(s, STAGE_KEYS);
    // keep one entry per block so translations (matched by position) still line up
    if (Array.isArray(s.blocks)) p.blocks = free ? s.blocks : s.blocks.map(b => b && typeof b === "object" ? pick(b, ["title", "label"]) : null);
    return p;
  }),
  dsu: d => ({ national: (d || {}).national || {}, search: (d || {}).search, uniScholarships: (d || {}).uniScholarships || [] }),
  // country guides: overview, universities and scholarships stay; only the free step keeps its full text
  germany: (d, base) => countryTrim(d, base),
  hungary: (d, base) => countryTrim(d, base),
  uk: (d, base) => countryTrim(d, base),
  turkey: (d, base) => countryTrim(d, base),
};
function countryTrim(d, base) {
  if (!d || typeof d !== "object") return d;
  const src = base || d;
  const out = { ...d };
  delete out.living; // like Italy's living guide: part of the course
  if (Array.isArray(d.steps)) out.steps = d.steps.map(s => {
    const free = (src.steps || []).find(x => x.id === s.id)?.free;
    if (free) return s;
    const p = pick(s, ["id", "title", "sub", "when", "free"]);
    if (Array.isArray(s.blocks)) p.blocks = s.blocks.map(b => b && typeof b === "object" ? pick(b, ["title"]) : null);
    return p;
  });
  return out;
}

function writeJSON(f, v) { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(v)); }

if (which === "public") {
  copy(path.join(ROOT, "index.html"), path.join(OUT, "index.html"));
  for (const f of ["404.html", "THIRD_PARTY_LICENSES.txt", "sw.js"]) copy(path.join(ROOT, f), path.join(OUT, f));
  copy(path.join(ROOT, "assets"), path.join(OUT, "assets"), rel => rel.startsWith("assets/vendor")); // no accounts in the open site
  // media without the paid downloads (templates, guide PDFs)
  copy(path.join(ROOT, "media"), path.join(OUT, "media"), rel => rel.startsWith("media/shablonlar") || rel.startsWith("media/uniroad-noldan"));
  const content = path.join(ROOT, "content");
  for (const f of fs.readdirSync(content)) {
    const name = f.replace(/\.json$/, "");
    if (!f.endsWith(".json") || !PUBLIC_FILES.has(name)) continue;
    const base = JSON.parse(fs.readFileSync(path.join(content, f), "utf8"));
    writeJSON(path.join(OUT, "content", f), TRIM[name] ? TRIM[name](base) : base);
    for (const L of LANGS) {
      const lf = path.join(content, L, f);
      if (!fs.existsSync(lf)) continue;
      const ov = JSON.parse(fs.readFileSync(lf, "utf8"));
      writeJSON(path.join(OUT, "content", L, f), ov == null ? null : TRIM[name] ? TRIM[name](ov, base) : ov);
    }
  }
  // no translation memories, URL maps or calendar feeds on the open site
} else {
  for (const f of SITE) if (fs.existsSync(path.join(ROOT, f))) copy(path.join(ROOT, f), path.join(OUT, f), rel => /(^|\/)_tm\.json$|(^|\/)_urlmap\.json$/.test(rel));
  copy(path.join(ROOT, "deploy", "app-worker.js"), path.join(OUT, "_worker.js"));
  copy(path.join(ROOT, "deploy", "admin.html"), path.join(OUT, "admin.html"));
}

// ---------------- per-site settings ----------------
const cfgPath = path.join(OUT, "assets", "config.js");
let cfg = fs.readFileSync(cfgPath, "utf8");
cfg = cfg.replace(/openAll:\s*(true|false)/, `openAll: ${which === "app"}`)
  .replace(/window\.UNIROAD_CONFIG = \{/, `window.UNIROAD_CONFIG = {\n  mode: "${which}",\n  appLink: ${JSON.stringify(APP_LINK)},`);
fs.writeFileSync(cfgPath, cfg);

const idx = path.join(OUT, "index.html");
let html = fs.readFileSync(idx, "utf8");
if (which === "app") {
  // Telegram Mini App script (gives the signed Telegram account data that the code is bound to)
  html = html.replace("script-src 'self'", "script-src 'self' https://telegram.org")
    .replace('<script src="assets/boot.js', '<script src="https://telegram.org/js/telegram-web-app.js"></script>\n<script src="assets/boot.js');
}
if (which === "public") {
  // the open site is the one Google may index: drop the noindex tags and name its address (SITE_URL)
  const SITE_URL = (process.env.SITE_URL || "").replace(/\/?$/, "/");
  html = html.replace(/<meta name="(robots|googlebot|bingbot)"[^>]*>\n?/g, "")
    .replace('<meta name="viewport"', '<meta name="robots" content="index, follow, max-image-preview:large">\n<meta name="viewport"');
  if (process.env.SITE_URL) html = html.replace("</title>", `</title>\n<link rel="canonical" href="${SITE_URL}">`)
    .replace('content="media/hero-rome.jpg"', `content="${SITE_URL}media/hero-rome.jpg"`);
}
// the ready first screen (assets/shell.js) is a copy of what this very build draws; the app opens with its code screen and has none
const noShell = h => h.replace(/<link rel="preload" as="script" href="assets\/shell\.js[^>]*>\n?/, "").replace(/<script src="assets\/shell\.js[^>]*><\/script>\n?/, "");
if (which === "app") { html = noShell(html); fs.rmSync(path.join(OUT, "assets", "shell.js"), { force: true }); }
fs.writeFileSync(idx, html);
if (which === "public") {
  const sh = spawnSync(process.execPath, [path.join(ROOT, "scripts", "build_shell.mjs"), OUT], { stdio: "inherit" });
  if (sh.status !== 0) { console.warn("shell.js was not made (no browser here?): the site works without it"); fs.writeFileSync(idx, noShell(html)); fs.rmSync(path.join(OUT, "assets", "shell.js"), { force: true }); }
  // static pages for Google, sitemap.xml and robots.txt (scripts/build_seo.py, uses SITE_URL)
  const r = spawnSync("python3", [path.join(ROOT, "scripts", "build_seo.py"), OUT], { stdio: "inherit", env: process.env });
  if (r.status !== 0) { console.error("build_seo.py failed"); process.exit(1); }
}
console.log(`built ${path.relative(ROOT, OUT)}`);
