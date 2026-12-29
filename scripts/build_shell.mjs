// The first screen of the home page as ready HTML in the six languages -> assets/shell.js, so it is on the screen before the program (app.min.js) arrives.
// It is a copy of what the program itself draws: run again after a change of the header, the first screen, the lower menu or their texts:
//   node scripts/build_shell.mjs [folder of the site, default: the repo]
// tests/speed.e2e.mjs fails when the copy is out of date. scripts/build_min.sh and scripts/weekly.py call it.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const ROOT = path.resolve(process.argv[2] || path.join(path.dirname(new URL(import.meta.url).pathname), ".."));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp" };
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, "http://x").pathname), file = path.join(ROOT, p === "/" ? "index.html" : p);
  if (!file.startsWith(ROOT) || p === "/assets/shell.js" || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" }); fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = "http://127.0.0.1:" + server.address().port + "/", browser = await chromium.launch(), out = {};
await Promise.all(["uz", "ru", "en", "kk", "tg", "tr"].map(async (lang) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "block" }), page = await ctx.newPage();
  await page.route(/workers\.dev/, (r) => r.abort()); await page.addInitScript((l) => localStorage.setItem("uniroad-lang", l), lang);
  await page.goto(base); await page.waitForSelector("main > *");
  out[lang] = await page.evaluate(() => ["header.appbar", ".herozone", "nav.tabbar"].map((q) => {
    const n = document.querySelector(q).cloneNode(true);
    n.querySelectorAll(".bdg, .sugg").forEach((x) => x.remove()); // counters and suggestions belong to the program
    n.querySelectorAll("form").forEach((x) => x.setAttribute("inert", "")); // nothing can be typed into the copy and lost
    n.querySelectorAll("input").forEach((x) => ["aria-controls", "aria-expanded", "aria-autocomplete", "role"].forEach((a) => x.removeAttribute(a)));
    return n.outerHTML;
  }));
  const word = lang === "uz" ? "Yuklanmoqda…" : JSON.parse(fs.readFileSync(path.join(ROOT, "assets", "i18n", lang + ".json"), "utf8")).s["Yuklanmoqda…"];
  out[lang][1] += '<div class="loading sl" role="status"><span>' + word + "</span></div>";
  await ctx.close();
}));
await browser.close(); server.close();
const L = Object.fromEntries(["uz", "ru", "en", "kk", "tg", "tr"].map((l) => [l, out[l]]));
if (Object.values(L).some((x) => x.some((h) => h.length < 200))) throw new Error("the first screen was not drawn");
fs.writeFileSync(path.join(ROOT, "assets", "shell.js"), `/* Made by scripts/build_shell.mjs, do not edit: the first screen before the program arrives. */
(function(){
  try{
    var S = ${JSON.stringify(L)};
    var a = document.getElementById("app"), q = /[?&]lang=(uz|ru|en|kk|tg|tr)\\b/.exec(location.search), l = q ? q[1] : localStorage.getItem("uniroad-lang"), s = S[l] || S.uz;
    if(a.children.length !== 1 || !a.querySelector(".loading")) return;
    if(l && S[l]) document.documentElement.lang = l;
    if(/^#?(\\?.*)?$/.test(location.hash)) a.innerHTML = s[0] + s[1] + s[2];
    else a.insertAdjacentHTML("afterbegin", s[0].replace(' class="on" aria-current="page"', ""));
  }catch(e){}
})();
`);
console.log("assets/shell.js:", Object.keys(L).join(", "), Math.round(fs.statSync(path.join(ROOT, "assets", "shell.js")).size / 1024) + " KB");
