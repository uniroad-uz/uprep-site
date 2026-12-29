// End-to-end checks of the catalogue: one price period everywhere, the date of the chosen programme, what a grant pays, an empty result.
// Run from the repo root: node --test tests/site.e2e.mjs   (needs Playwright + Chromium; SITE=https://... checks a published copy)
// Requests to the Telegram relay are always blocked.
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
const json = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, "content", f + ".json"), "utf8"));
const FILES = { germaniya: "germany", vengriya: "hungary", "buyuk-britaniya": "uk", turkiya: "turkey" };
const flat = (s) => String(s || "").replace(/\s+/g, " ").trim();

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

async function open(hash, { lang = "uz", width = 390, state } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height: 844 }, serviceWorkers: "block" }), page = await ctx.newPage();
  page.errors = []; page.on("pageerror", (e) => page.errors.push(e.message));
  await page.route(/workers\.dev/, (r) => r.abort());
  await page.addInitScript(([l, s]) => { localStorage.setItem("uniroad-lang", l); if (s) for (const k in s) if (!localStorage.getItem(k)) localStorage.setItem(k, s[k]); }, [lang, state || null]);
  await page.goto(base + "#" + hash); await page.waitForSelector("main > *"); return page;
}
async function to(page, hash, sel) { await page.evaluate((h) => { location.hash = h; }, hash); await page.waitForFunction(([h, s]) => decodeURIComponent(location.hash).startsWith("#" + h) && document.querySelector(s), [hash, sel]); await page.waitForTimeout(60); }
const factOf = (page) => page.evaluate(() => { const d = document.querySelector('[data-k="fee"]'); return { k: d.querySelector(".cf-k").innerText, v: d.querySelector(".cf-v").innerText }; });

test("a price on a university page is for a year, never for a semester (all pages with a price)", async () => {
  await Promise.all(Object.entries(FILES).map(async ([c, f]) => {
    const page = await open(c + "/universitetlar"), bad = [];
    for (const u of json(f).unis) {
      await to(page, `${c}/universitetlar/${u.id}`, '[data-k="fee"]'); const x = await factOf(page), y = await page.evaluate(() => document.querySelector(".uy-2 .uy-v b").innerText);
      if (/semestr/i.test(x.v) || /semestr/i.test(y) || x.k !== "Kontrakt") bad.push([u.id, x.k, flat(x.v), y]);
    }
    assert.deepEqual(bad, [], c); assert.deepEqual(page.errors, []); await page.context().close();
  }));
});

test("card, page, comparison and calculator say the same yearly price", async () => {
  const page = await open("germaniya/universitetlar"), want = { "germaniya/freiburg": ["3 000 €", "3000"], "vengriya/semmelweis": ["7 200–24 000 €", "7200"] };
  for (const id in want) {
    const [c, u] = id.split("/"), v = want[id][0];
    await to(page, `${c}/universitetlar?q=${u}`, ".ucard"); assert.ok(flat(await page.innerText(".ucard dl")).includes(v + " / yil"), "card " + id); await page.click(".ucard .uc-b button:nth-child(2)");
    await to(page, `${c}/universitetlar/${u}`, '[data-k="fee"]'); assert.ok(flat((await factOf(page)).v).includes(v + " / yil"), "page " + id); assert.ok(flat(await page.innerText(".uy-2")).includes(v + " / yil"), "for you " + id);
    await to(page, `kalkulyator/${c}/${u}`, "[name=fee]"); assert.equal((await page.inputValue("[name=fee]")).replace(/\s/g, ""), want[id][1], "calculator " + id); assert.ok(flat(await page.innerText("main")).includes(`Universitet narxi: ${v} / yil`), "calculator hint " + id);
  }
  await to(page, "taqqoslash", ".cmp-slots"); await page.waitForFunction(() => document.querySelectorAll(".cmp-s").length === 2);
  const t = flat(await page.innerText("main")); for (const id in want) assert.ok(t.includes(want[id][0] + " / yil"), "comparison " + id); assert.ok(!/\/ ?semestr(?! )/.test(t.replace(/2 × [^/]+\/ semestr/g, "")));
  await page.context().close();
});

test("the date of the programme on the card is the date on the page and in the calendar", async () => {
  const page = await open("germaniya/universitetlar?daraja=Bakalavr&q=Freiburg", { state: { uniroad_state: JSON.stringify({ v: 2, country: "germaniya", favorites: [], prefs: { lvl: "ma" } }) } });
  await page.waitForFunction(() => /15\.07\.2027/.test(document.querySelector(".ucard")?.innerText || ""));
  await page.click(".ucard .uc-m a"); await page.waitForSelector(".uy-3"); await page.waitForTimeout(400);
  assert.match(decodeURIComponent(page.url()), /dastur=Liberal Arts and Sciences/);
  const b = await page.evaluate(() => { const s = document.querySelector(".uy-3"), v = s.querySelector(".uy-v b"), c = s.querySelector(".caladd a"); return { date: v.innerText, txt: s.innerText, cal: decodeURIComponent(c.href).replace(/\+/g, " "), top: s.getBoundingClientRect().top }; });
  assert.equal(b.date, "15.07.2027"); assert.match(b.txt, /Liberal Arts and Sciences/); assert.match(b.cal, /Liberal Arts and Sciences/); assert.match(b.cal, /202707(15|16)/); assert.ok(b.top >= 0 && b.top < 500, "block in sight " + b.top);
  assert.match(b.txt, /08\.04\.2027/); // the general dates stay, under their own heading
  await page.reload(); await page.waitForFunction(() => document.querySelector(".uy-3 .uy-v b")?.innerText === "15.07.2027");
  await page.click('.uy-l button[data-v="ma"]'); assert.doesNotMatch(await page.innerText(".uy-3"), /Liberal Arts/); // another level: the choice is gone
  assert.deepEqual(page.errors, []); await page.context().close();
});

test("a grant says separately what it pays for tuition and for living", async () => {
  await Promise.all(LANGS.map(async (lang) => {
    const page = await open("stipendiyalar?fuqarolik=UZ&daraja=b&davlat=vengriya", { lang }); await page.waitForSelector(".gs");
    const r = await page.evaluate(() => { const c = document.querySelector(".gs"); return { t: c.innerText, rows: c.querySelectorAll(".gs-p > div").length, gap: !!c.querySelector(".gs-g"), all: document.querySelector("main").innerText }; });
    assert.ok(r.rows >= 3, lang + " rows"); assert.ok(r.gap, lang + " note"); assert.match(flat(r.t), /43 700/); assert.doesNotMatch(r.all, /To'liq: kontrakt va yashash puli/); if (lang !== "uz") assert.doesNotMatch(r.t, /Kontrakt to|Turar joy|Yashash uchun yordam|qoplanadi/);
    await page.context().close();
  }));
});

test("nothing found: the filter that is in the way can be removed alone", async () => {
  const page = await open("buyuk-britaniya/universitetlar?narx=1000&daraja=Bakalavr"); await page.waitForSelector(".empty");
  assert.doesNotMatch(await page.innerText(".empty"), /Boshqa nom/); const g = await page.getAttribute(".empty a", "href"); assert.match(g, /davlat=buyuk-britaniya/); assert.match(g, /daraja=b/);
  await page.click(".empty button.btn"); await page.waitForSelector(".ucard"); const h = decodeURIComponent(page.url()); assert.match(h, /buyuk-britaniya\/universitetlar/); assert.match(h, /daraja=Bakalavr/); assert.doesNotMatch(h, /narx=/); assert.match(await page.innerText(".res-head h2"), /^40 /);
  assert.equal(await page.evaluate(() => document.querySelectorAll(".fpane select")[1].value), "");
  await to(page, "buyuk-britaniya/universitetlar?q=qwzx", ".empty"); assert.match(await page.innerText(".empty"), /Boshqa nom/);
  assert.deepEqual(page.errors, []); await page.context().close();
});

test("the plan counts to the last day of the saved programme, not to a general date of its university", async () => {
  const page = await open("germaniya/universitetlar/freiburg"); await page.waitForSelector(".pt-r .heart");
  const plan = async () => { await to(page, "rejam", ".pc-due"); await page.waitForTimeout(300); return page.evaluate(() => ({ top: document.querySelector(".pc-due").innerText, list: [...document.querySelectorAll(".dues li")].map((x) => x.innerText.replace(/\s+/g, " ")) })); };
  await page.evaluate(() => [...document.querySelectorAll(".btn.fav")][0].click()); let r = await plan(); assert.match(r.top, /08\.04\.2027/); // only the university is saved: its own dates
  await to(page, "germaniya/universitetlar/freiburg?daraja=Bakalavr&dastur=Liberal%20Arts%20and%20Sciences".split("?")[0], ".pt-r .heart"); await page.click('.pg-t button[data-v="Bakalavr"], .chips button[data-v="Bakalavr"]'); await page.click(".pt-r .heart"); r = await plan();
  assert.match(r.top, /15\.07\.2027/); assert.match(r.top, /Freiburg: Liberal Arts and Sciences/); assert.equal(r.list.length, 1, JSON.stringify(r.list)); assert.match(r.list[0], /Liberal Arts and Sciences/);
  await to(page, "germaniya/universitetlar/freiburg", ".pt-r .heart"); await page.click('.chips button[data-v="Magistratura"]'); const second = await page.innerText(".pt-r .pt-n b"); await page.click(".pt-r .heart"); r = await plan();
  assert.ok(r.list.length <= 2 && r.list.some((x) => x.includes(second)) && r.list.some((x) => x.includes("Liberal Arts")), JSON.stringify(r.list)); assert.doesNotMatch(r.list.join(), /yozgi semestr/);
  if (/15\.01\.2027/.test(r.top)) assert.match(r.top, /bahorda boshlash uchun/); // a day for a start in spring says so
  assert.deepEqual(page.errors, []); await page.context().close();
});
