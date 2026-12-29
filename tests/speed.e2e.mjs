// The first visit on a slow phone: the first screen does not wait for the program, files are asked for together, pictures of the cards are small.
// Run from the repo root: node --test tests/speed.e2e.mjs   (SITE=https://... checks a published copy)
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".woff2": "font/woff2" };
const LANGS = ["uz", "ru", "en", "kk", "tg", "tr"];
let server, base = process.env.SITE, browser;
before(async () => {
  if (!base) {
    server = http.createServer((req, res) => {
      const p = decodeURIComponent(new URL(req.url, "http://x").pathname), file = path.join(ROOT, p === "/" ? "index.html" : p);
      if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
      res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" }); fs.createReadStream(file).pipe(res);
    });
    await new Promise((r) => server.listen(0, "127.0.0.1", r)); base = "http://127.0.0.1:" + server.address().port + "/";
  }
  browser = await chromium.launch();
});
after(async () => { await browser?.close(); server?.close(); });

async function open(hash, { lang = "uz", app = true } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "block" }), page = await ctx.newPage();
  page.errors = []; page.on("pageerror", (e) => page.errors.push(e.message)); await page.route(/workers\.dev/, (r) => r.abort());
  if (!app) await page.route(/app\.min\.js/, (r) => r.abort());
  await page.addInitScript((l) => localStorage.setItem("uniroad-lang", l), lang); await page.goto(base + (hash ? "#" + hash : "")); return page;
}
const look = (page) => page.evaluate(() => ({ text: ["header.appbar", ".herozone", "nav.tabbar"].map((q) => { const n = document.querySelector(q)?.cloneNode(true); n?.querySelectorAll(".bdg").forEach((x) => x.remove()); return (n?.textContent || "").replace(/\s+/g, " ").trim(); }), links: [...document.querySelectorAll(".herozone a, nav.tabbar a")].map((a) => a.getAttribute("href")) }));

test("the first screen is there before the program, and it is the same one the program draws (6 languages)", async () => {
  await Promise.all(LANGS.map(async (lang) => {
    const early = await open("", { lang, app: false }); await early.waitForSelector(".herozone h1", { timeout: 4000 }); const a = await look(early);
    const full = await open("", { lang }); await full.waitForSelector("main > *"); const b = await look(full);
    assert.deepEqual(a, b, lang + ": run node scripts/build_shell.mjs"); assert.equal(await early.evaluate(() => document.querySelectorAll("main").length), 0);
    assert.deepEqual(full.errors, []); await early.context().close(); await full.context().close();
  }));
});

test("another page: the bar is there at once, the picture of the first screen is not drawn", async () => {
  const page = await open("germaniya/universitetlar/tum", { app: false }); await page.waitForSelector("header.appbar"); assert.equal(await page.locator(".herozone").count(), 0); assert.equal(await page.locator(".loading").count(), 1); await page.context().close();
  const full = await open("germaniya/universitetlar/tum"); await full.waitForSelector("main h2"); assert.equal(await full.locator("header.appbar").count(), 1); assert.deepEqual(full.errors, []); await full.context().close();
});

test("the picture of the first screen stays the same element, so nothing flickers when the program takes over", async () => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "block" }), page = await ctx.newPage(); await page.route(/workers\.dev/, (r) => r.abort());
  let go; const gate = new Promise((r) => { go = r; }); await page.route(/app\.min\.js/, async (r) => { await gate; await r.continue(); });
  await page.goto(base, { waitUntil: "commit" }); await page.waitForSelector(".vista img"); await page.evaluate(() => { window.__im = document.querySelector(".vista img"); }); go();
  await page.waitForSelector("main > *"); assert.ok(await page.evaluate(() => window.__im === document.querySelector(".vista img") && document.querySelectorAll(".vista img").length === 1)); await ctx.close();
});

test("every script of the page is asked for in the head, so none waits for another", async () => {
  const html = await (await fetch(base)).text(), src = [...html.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]), pre = [...html.split("</head>")[0].matchAll(/<link rel="preload" as="script" href="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(src.length >= 5); assert.deepEqual(src.filter((x) => !pre.includes(x)), []); assert.match(html, /style\.min\.css\?v=\d+/);
});

test("cards of the catalogue show small pictures, the page of a university the full one", async () => {
  const page = await open("buyuk-britaniya/universitetlar"); await page.waitForSelector(".ucard img");
  const L = await page.evaluate(() => [...document.querySelectorAll(".ucard img")].map((i) => i.getAttribute("src"))); assert.ok(L.length > 5); L.forEach((x) => assert.match(x, /^media\/uni\/s\/[\w-]+\.webp$/));
  if (!process.env.SITE) for (const f of fs.readdirSync(path.join(ROOT, "media/uni")).filter((x) => x.endsWith(".webp"))) { const s = path.join(ROOT, "media/uni/s", f); assert.ok(fs.existsSync(s), f + ": run python3 scripts/build_thumbs.py"); assert.ok(fs.statSync(s).size < 80e3, f + " is " + fs.statSync(s).size); }
  await page.evaluate(() => { location.hash = "buyuk-britaniya/universitetlar/leeds"; }); await page.waitForSelector(".uni-pic img, .uv-h img, main img, .herozone img"); await page.waitForTimeout(400);
  assert.ok(await page.evaluate(() => [...document.images].some((i) => i.getAttribute("src") === "media/uni/leeds.webp"))); await page.context().close();
});
