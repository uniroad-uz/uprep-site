// Walks the main pages in all six languages on a phone and a computer: no script error, nothing wider than the screen, no Uzbek text left in another language.
// Run from the repo root: node --test tests/sweep.e2e.mjs   (SITE=https://... checks a published copy)
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".woff2": "font/woff2" };
const C = ["germaniya", "vengriya", "buyuk-britaniya", "turkiya"];
const ROUTES = ["", "italiya", "universitetlar", "stipendiya", "davlatlar", "mos-davlat", "mos-universitet", "qidiruv", "qidiruv?narx=1000&daraja=Bakalavr&q=zzz", "dasturlar", "stipendiyalar", "stipendiyalar?davlat=turkiya", "kalendar", "rejam", "taqqoslash", "konsultatsiya", "hujjatlarim", "yangiliklar", "sozlamalar", "uni-unibo", "uni-sapienza", "kalkulyator/italiya",
  ...C.flatMap((c) => [c, c + "/universitetlar", c + "/universitetlar?daraja=Magistratura", c + "/stipendiya", c + "/yol", "kalkulyator/" + c]), "buyuk-britaniya/universitetlar?narx=1000&daraja=Bakalavr",
  "germaniya/universitetlar/freiburg?daraja=Bakalavr&dastur=Liberal%20Arts%20and%20Sciences", "germaniya/universitetlar/tum", "germaniya/universitetlar/fau?daraja=Magistratura", "vengriya/universitetlar/semmelweis", "vengriya/universitetlar/ppke", "vengriya/universitetlar/sopron", "buyuk-britaniya/universitetlar/oxford", "turkiya/universitetlar/odtu"];
let server, base = process.env.SITE, browser;
before(async () => {
  if (!base) {
    server = http.createServer((q, s) => { const p = decodeURIComponent(new URL(q.url, "http://x").pathname), f = path.join(ROOT, p === "/" ? "index.html" : p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404); s.end(); return; } s.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(s); });
    await new Promise((r) => server.listen(0, "127.0.0.1", r)); base = "http://127.0.0.1:" + server.address().port + "/";
  }
  browser = await chromium.launch();
});
after(async () => { await browser?.close(); server?.close(); });

for (const width of [390, 1280]) test("all pages at " + width + " px in six languages", async () => {
  const bad = [];
  await Promise.all(["uz", "ru", "en", "kk", "tg", "tr"].map(async (lang) => {
    const ctx = await browser.newContext({ viewport: { width, height: 844 }, serviceWorkers: "block", reducedMotion: "reduce" }), page = await ctx.newPage(); let at = "";
    page.on("pageerror", (e) => bad.push([lang, at, "ERROR " + e.message])); await page.route(/workers\.dev/, (r) => r.abort());
    await page.addInitScript((l) => localStorage.setItem("uniroad-lang", l), lang); await page.goto(base); await page.waitForSelector("main > *");
    for (const h of ROUTES) {
      at = h; await page.evaluate((x) => { location.hash = x; }, h); await page.waitForTimeout(130); await page.waitForFunction(() => !document.querySelector("main .loading, main .pg-wait") && document.querySelector("main > *"), null, { timeout: 15000 }).catch(() => bad.push([lang, h, "not loaded"]));
      const r = await page.evaluate((lang) => {
        const o = { wide: document.documentElement.scrollWidth - innerWidth, uz: [] }; if (document.querySelector("main h1, .herozone h1")?.innerText === "Sahifa topilmadi") o.uz.push("404");
        if (lang === "uz") return o;
        const w = document.createTreeWalker(document.querySelector("main"), NodeFilter.SHOW_TEXT); let n;
        while ((n = w.nextNode())) { const t = n.nodeValue.trim(), p = n.parentElement; if (t.length < 4 || p.closest("[data-notr],script,style")) continue; if (/(^|[\s(«])(uchun|kerak|gacha|yo['‘ʻ]q|bo['‘ʻ]\w+|to['‘ʻ]\w+|o['‘ʻ]\w+|qilinadi|yiliga|oyiga|yillik|oylik|olib|barcha|hamma\w*|muddat\w*|universitetlar\w*|arizalar|dasturlar)(?=[\s.,:;)»]|$)/i.test(t) && !/O['‘ʻ](?:Reilly|Connor)/.test(t)) o.uz.push(t.slice(0, 80)); }
        return o;
      }, lang);
      if (r.wide > 1) bad.push([lang, h, "wide " + r.wide]); r.uz.slice(0, 4).forEach((t) => bad.push([lang, h, "uz: " + t]));
    }
    await ctx.close();
  }));
  assert.deepEqual(bad, []);
});
