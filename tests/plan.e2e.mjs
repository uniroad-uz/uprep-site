// End-to-end checks of one student's way: every saved course keeps its own date and status, the match is judged by each course, filters and links survive.
// Run from the repo root: node --test tests/plan.e2e.mjs   (needs Playwright + Chromium; SITE=https://... checks a published copy)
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
  const ctx = await browser.newContext({ viewport: { width, height: 844 }, serviceWorkers: "block", acceptDownloads: true }), page = await ctx.newPage(); page.setDefaultTimeout(8000);
  page.errors = []; page.on("pageerror", (e) => page.errors.push(e.message));
  await page.route(/workers\.dev/, (r) => r.abort());
  await page.addInitScript(([l, s]) => { localStorage.setItem("uniroad-lang", l); if (s) for (const k in s) if (!localStorage.getItem(k)) localStorage.setItem(k, s[k]); }, [lang, state || null]);
  await page.goto(base + "#" + hash); await page.waitForSelector("main > *"); return page;
}
async function to(page, hash, sel) { await page.evaluate((h) => { location.hash = h; }, hash); await page.waitForFunction(([h, s]) => decodeURIComponent(location.hash).startsWith("#" + h) && document.querySelector(s), [hash, sel]); await page.waitForTimeout(60); }
const HARD = { lvl: "ba", dip: "UZ", edu: "s12", gr: "60", field: "it", eng: "6.5", lang: "en", test: "no", pay: "1000" };
const quiz = (a) => ({ "uniroad-quiz": JSON.stringify({ step: 99, a: { ...HARD, ...a } }) });
const save = (page, name) => page.evaluate((n) => { const d = [...document.querySelectorAll("details.prog")].find((x) => x.querySelector("b").innerText === n); d.open = true; d.querySelector(".heart").click(); }, name);
const ics = async (page) => { const [d] = await Promise.all([page.waitForEvent("download"), page.click("main .btn.below:has-text('kalendar')")]); return fs.readFileSync(await d.path(), "utf8"); };

test("a saved course without a date shows no date of another course: not on its card, not after a reload, not in the calendar file", async () => {
  const page = await open("uni-torvergata/yonalishlar"); await page.waitForSelector("details.prog"); await save(page, "Engineering Sciences"); await to(page, "rejam", ".mine-u");
  for (let i = 0; i < 2; i++) {
    const t = flat(await page.innerText(".mine-u")); assert.match(t, /Engineering Sciences/); assert.match(t, /tasdiqlanmagan/); assert.doesNotMatch(t, /\d\d\.\d\d\.20\d\d|kun qoldi/);
    assert.match(await page.getAttribute(".mu-pl .mu-of", "href"), /^https:/); assert.doesNotMatch(await page.innerText("main"), /Business Administration|Tor Vergata: /);
    assert.equal(await page.locator("main .btn.below:has-text('kalendarga')").count(), 0, "nothing of one's own to export");
    await page.reload(); await page.waitForSelector(".mine-u"); await page.waitForTimeout(500);
  }
  await to(page, "uni-torvergata/yonalishlar", "details.prog"); await save(page, "Business Administration & Economics"); await to(page, "rejam", ".mine-u"); await page.waitForTimeout(400);
  const f = (await ics(page)).replace(/\r?\n /g, ""), S = f.match(/^SUMMARY:.*$/gm); assert.equal(S.length, 1, S.join()); assert.match(S[0], /Business Administration/); assert.doesNotMatch(S[0], /Engineering/);
  assert.deepEqual(page.errors, []); await page.context().close();
});

test("a date already saved with a course gives way to what the official page says now; a date the student typed stays", async () => {
  const st = (x) => ({ "uniroad-fav": '["torvergata"]', "uniroad-track": JSON.stringify({ torvergata: { s: 0, d: {}, ...x } }) });
  let page = await open("rejam", { state: st({ p: "Engineering Sciences", ps: [{ n: "Engineering Sciences", d: "12.01.2027" }], due: "12.01.2027", auto: "12.01.2027" }) }); await page.waitForSelector(".mine-u");
  await page.waitForFunction(() => !/12\.01\.2027/.test(document.querySelector("main").innerText)); await page.context().close();
  page = await open("rejam", { state: st({ p: "Engineering Sciences", ps: [{ n: "Engineering Sciences", d: "" }], due: "03.03.2027" }) }); await page.waitForSelector(".mine-u"); await page.waitForTimeout(600);
  assert.match(await page.innerText(".mu-pl"), /03\.03\.2027/); assert.match(await ics(page), /SUMMARY:Tor Vergata: Engineering Sciences/); await page.context().close();
});

test("two courses of one university are two applications, each with its own status", async () => {
  const page = await open("uni-sapienza/yonalishlar"); await page.waitForSelector("details.prog"); await save(page, "Applied Computer Science and Artificial Intelligence"); await save(page, "Economics and Finance"); await to(page, "rejam", ".mu-pl li:nth-child(2)");
  assert.equal(await page.locator(".mu-pl select").count(), 2); await page.selectOption(".mu-pl li:nth-child(1) select", "1"); await page.waitForTimeout(200);
  const at = () => page.evaluate(() => [...document.querySelectorAll(".mu-pl select")].map((s) => s.value)); assert.deepEqual(await at(), ["1", "0"]); await page.reload(); await page.waitForSelector(".mu-pl select"); assert.deepEqual(await at(), ["1", "0"]);
  { const m = flat(await page.innerText(".mu-sum")); assert.match(m, /Tayyorlanmoqda ?1/); assert.match(m, /Ariza topshirildi ?1/); } const f = await ics(page); assert.doesNotMatch(f, /Applied Computer/); assert.match(f, /Economics and Finance/); // a sent application needs no reminder
  await page.click(".mu-pl li:nth-child(2) .iconbtn"); await page.waitForTimeout(200); assert.equal(await page.inputValue(".mine-u .mu-s select"), "1", "the status of the course that is left"); assert.deepEqual(page.errors, []); await page.context().close();
});

test("the match is judged by each course: one with a harder rule is not counted, a missing rule is said, the price for a family's income is a condition", async () => {
  const P = Object.fromEntries(json("universities").map((u) => [u.short || u.name, u])), page = await open("mos-universitet", { state: quiz({}) }); await page.waitForSelector(".gcard.mq");
  const group = async (i) => { await page.click(`.mq-tb.t${i}`); while (await page.locator(".more-b:visible").count()) await page.click(".more-b"); return page.evaluate(() => [...document.querySelectorAll(".gcard.mq")].map((k) => ({ u: k.querySelector("h3").innerText, ps: [...k.querySelectorAll(".mq-p a")].map((a) => a.innerText), t: k.innerText.replace(/\s+/g, " ") }))); };
  assert.equal(await page.locator(".mq-tb").count(), 4); const G = []; for (let i = 0; i < 4; i++) G.push(await group(i));
  for (const k of G[0].concat(G[1], G[2])) for (const n of k.ps) { const p = (P[k.u]?.programmes || []).find((x) => x.name === n && x.level !== "Magistratura"); if (!p) continue; assert.ok(!p.gpa || +p.gpa <= 69, k.u + ": " + n + " asks for " + p.gpa); assert.ok(!p.test || /e'lon qilinmagan/.test(p.test), k.u + ": " + n + " has an exam"); assert.ok(!p.access || p.access === "Erkin qabul", k.u + ": " + n); }
  const sap = G[2].find((k) => k.u === "Sapienza"); assert.ok(sap, "Sapienza waits for a check"); assert.ok(sap.ps.every((n) => !/Applied Computer|Sustainable/.test(n)), sap.ps.join()); assert.ok(!G[0].some((k) => /Sapienza|Tor Vergata/.test(k.u)));
  assert.match(G[1].find((k) => k.u === "Tor Vergata").t, /0–5 250 €/); assert.ok(G[0].length, "somebody fits");
  const n = G.reduce((s, g) => s + g.length, 0), out = +/(\d+) ta universitet ko'rsatilmadi/.exec(await page.innerText("main"))[1]; assert.equal(n + out, 145); assert.deepEqual(page.errors, []); await page.context().close();
});

test("nobody without money for tuition is told that a price from 0 € simply fits", async () => {
  const page = await open("mos-universitet", { state: quiz({ pay: "0" }) }); await page.waitForSelector(".mq-tb"); await page.click(".mq-tb.t0"); assert.ok(!(await page.innerText("main")).includes("Tor Vergata")); await page.context().close();
});

test("the answers are folded on a phone, the first university is in the first screen, every answer can still be changed", async () => {
  const page = await open("mos-universitet", { state: quiz({}) }); await page.waitForSelector(".gcard.mq"); assert.ok(await page.evaluate(() => document.querySelector(".gcard.mq").getBoundingClientRect().top) < 700); await page.click(".qz-sum summary"); assert.equal(await page.locator(".qz-sum .chipf").count(), 9);
  await page.click(".qz-sum .chipf:nth-child(1)"); await page.waitForSelector(".qz-q"); await page.context().close();
});

test("the price limit goes along between universities and courses, both ways and after a reload", async () => {
  const page = await open("universitetlar?q=Computer%20Science&narx=1000", { width: 1440 }), n = async () => parseInt(await page.innerText(".res-head h2")); const unis = await n();
  const tab = async (i) => { await page.click(`.cat-t a:nth-child(${i})`); await page.waitForTimeout(500); }, val = (l) => page.evaluate((x) => [...document.querySelectorAll(".fpane select")].find((s) => new RegExp(x).test(s.getAttribute("aria-label") || s.closest("label,div").innerText)).value, l);
  await tab(2); assert.equal(await val("kontrakt"), "1000"); const progs = await n(); await page.reload(); await page.waitForSelector(".res-head h2"); await page.waitForTimeout(400); assert.equal(await n(), progs); await tab(1); assert.equal(await n(), unis); assert.equal(await val("kontrakt"), "1000");
  await to(page, "dasturlar?davlat=italiya&daraja=&soha=&q=Computer%20Science&gacha=1000".split("?")[0], ".res-head h2"); await page.context().close();
  const two = await open("dasturlar?davlat=italiya&daraja=&soha=&gacha=3000&q=Computer%20Science", { width: 1440 }); await two.click(".cat-t a:nth-child(1)"); await two.waitForTimeout(500); assert.match(two.url(), /narx=3000/); assert.deepEqual(two.errors, []); await two.context().close();
});

test("the match says the same in every language", async () => {
  const P = [{}, { pay: "0", test: "sat" }, { lvl: "ma", edu: "ba", pay: "3000", field: "biz" }], all = await Promise.all(LANGS.map(async (lang) => {
    const R = []; for (const a of P) { const page = await open("mos-universitet", { lang, state: quiz(a) }); await page.waitForSelector(".mq-tb"); R.push(await page.$$eval(".mq-tb b", (x) => x.map((y) => y.innerText).join("/"))); await page.context().close(); } return R.join("  ");
  })); all.forEach((x, i) => assert.equal(x, all[0], LANGS[i]));
});

test("the link of one course opens that course, in every country", async () => {
  const page = await open("dasturlar?davlat=italiya&daraja=Bakalavr&soha=&q=Applied%20Computer%20Science%20and"); await page.click(".list a.lrow"); await page.waitForSelector("details.prog[open]"); const url = page.url(); await page.context().close();
  const b = await open(url.split("#")[1]); await b.waitForSelector("details.prog[open]"); assert.equal(await b.locator("details.prog[open]").count(), 1); assert.match(await b.innerText("details.prog[open]"), /Applied Computer Science and Artificial Intelligence/);
  /* opening another one by hand changes the address too */
  await b.fill(".progs-q input, .filters input", "Classics"); await b.waitForTimeout(300); await b.click("details.prog summary"); await b.waitForTimeout(200); assert.match(decodeURIComponent(b.url()), /dastur=Classics/); assert.deepEqual(b.errors, []); await b.context().close();
  const uk = await open("dasturlar?davlat=buyuk-britaniya&daraja=Bakalavr&soha=&q=Computer%20Science"); await uk.click(".list a.lrow"); await uk.waitForTimeout(500); assert.match(uk.url(), /dastur=/); const u2 = await open(uk.url().split("#")[1]); await u2.waitForFunction(() => /1 ta kurs|Computer/.test(document.querySelector(".prog.pn b")?.innerText || "")); await uk.context().close(); await u2.context().close();
});

test("two universities chosen: the comparison is one tap away, one can be taken out there, and the dates are of the chosen level", async () => {
  const page = await open("uni-sapienza", { width: 360 }); await page.click(".uv-a button:nth-child(2)"); assert.equal(await page.locator(".cmp-bar").count(), 0); await to(page, "uni-unibo", ".uv-a"); await page.click(".uv-a button:nth-child(2)"); await page.waitForSelector(".cmp-bar");
  const g = await page.evaluate(() => { const b = document.querySelector(".cmp-bar").getBoundingClientRect(), t = document.querySelector(".tabbar").getBoundingClientRect(); return { l: b.left, r: b.right, gap: t.top - b.bottom, over: document.documentElement.scrollWidth }; }); assert.ok(g.l >= 0 && g.r <= 360 && g.gap >= 0 && g.over <= 360, JSON.stringify(g));
  await page.click(".cmp-bar .go-cmp"); await page.waitForSelector(".cmp-row"); assert.equal(await page.locator(".cmp-bar").count(), 0);
  const due = () => page.evaluate(() => [...document.querySelectorAll(".cmp-row")].find((r) => /Ariza muddati/.test(r.innerText)).innerText); await page.click('.cmp-lv button[data-v="ba"]'); assert.doesNotMatch(await due(), /magistratura/i); await page.click('.cmp-lv button[data-v="ma"]'); assert.doesNotMatch(await due(), /bakalavr/i); assert.match(await due(), /magistratura/i);
  await to(page, "uni-unibo", ".cmp-bar"); await page.click(".cmp-bar .iconbtn"); await page.waitForTimeout(150); assert.equal(await page.locator(".cmp-bar").count(), 0); assert.deepEqual(page.errors, []); await page.context().close();
});

test("a total without the tuition fee says so beside the number; a confirmed 0 € is a full total", async () => {
  const page = await open("kalkulyator/italiya"); for (const s of [".cost-bar", ".cost-out"]) { const t = await page.innerText(s); assert.match(t, /Hozircha hisoblangan/); assert.match(t, /Kontrakt kiritilmagan/); } await page.fill("[name=fee]", "0"); await page.waitForTimeout(100);
  assert.match(await page.innerText(".cost-bar"), /Birinchi yil jami/); assert.doesNotMatch(await page.innerText(".cost-bar"), /kiritilmagan/); await page.context().close();
});

test("the menu is readable on the smallest phones and the title of the window is in the reader's language", async () => {
  await Promise.all(LANGS.map(async (lang) => {
    const page = await open("", { lang, width: 320 }); await page.waitForTimeout(500); const t = await page.evaluate(() => [...document.querySelectorAll(".tab span:not(.bdg)")].map((x) => [x.innerText, parseFloat(getComputedStyle(x).fontSize), x.scrollWidth > x.clientWidth + 1])); assert.ok(t.length === 5 && t.every((x) => x[1] >= 11 && !x[2]), lang + JSON.stringify(t)); assert.ok(await page.evaluate(() => document.documentElement.scrollWidth) <= 320, lang);
    const home = await page.title(); await to(page, "kalkulyator/italiya", ".cost"); await page.waitForTimeout(200); const calc = await page.title(); assert.match(calc, /Uniroad/); assert.notEqual(calc, home); if (lang !== "uz") { assert.doesNotMatch(home, /chet elda/, lang); assert.doesNotMatch(calc, /Xarajatlar kalkulyatori/, lang); } await page.context().close();
  }));
});
