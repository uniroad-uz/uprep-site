#!/usr/bin/env python3
"""Uniroad: static pages for Google, built into the OPEN site (dist/public) only.

The app draws pages at #hash addresses, which Google does not index as separate pages. This script writes one plain
HTML page per topic, country and Italian university, in all six site languages, plus sitemap.xml and robots.txt.
Only information the open site already shows goes in: no paid steps, templates or programme lists.

Run after `node scripts/build_dist.mjs public`:
  SITE_URL=https://example.pages.dev/ python3 scripts/build_seo.py [dist/public]
SITE_URL is the open site's address (Cloudflare Pages > Settings > Environment variables). The GitHub Pages copy of
the full site is never touched and stays noindex.
"""
import html, json, os, re, sys, datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "dist", "public"))
BASE = (os.environ.get("SITE_URL") or "https://uniroad.pages.dev/").rstrip("/") + "/"
TODAY = datetime.date.today()
LANGS = ["uz", "ru", "en", "kk", "tg", "tr"]
HTML_LANG = {"uz": "uz", "ru": "ru", "en": "en", "kk": "kk", "tg": "tg", "tr": "tr"}
OG_LOCALE = {"uz": "uz_UZ", "ru": "ru_RU", "en": "en_US", "kk": "kk_KZ", "tg": "tg_TJ", "tr": "tr_TR"}
LANG_NAME = {"uz": "O'zbekcha", "ru": "Русский", "en": "English", "kk": "Қазақша", "tg": "Тоҷикӣ", "tr": "Türkçe"}
# the open site keeps only these university fields (same list as scripts/build_dist.mjs)
UNI_KEYS = ["id", "short", "name", "city", "type", "founded", "rank", "enCount", "web", "intro", "levels", "english"]

if not os.path.isdir(OUT):
    sys.exit(f"{OUT} topilmadi: avval `node scripts/build_dist.mjs public` ni ishga tushiring")
if not os.environ.get("SITE_URL"):
    print(f"Diqqat: SITE_URL berilmagan, {BASE} ishlatildi", file=sys.stderr)


def rd(p, default=None):
    try:
        with open(p, encoding="utf-8") as f:
            return json.load(f)
    except (FileNotFoundError, json.JSONDecodeError):
        return default


def overlay(b, o):
    """same merge as overlay() in assets/app.js"""
    if o is None:
        return b
    if isinstance(b, str):
        return o if isinstance(o, str) and o.strip() else b
    if isinstance(b, list):
        if not isinstance(o, list):
            return b
        by_id = None
        if any(isinstance(x, dict) and x.get("id") is not None for x in b):
            by_id = {x["id"]: x for x in o if isinstance(x, dict) and x.get("id") is not None}
        return [overlay(x, by_id.get(x["id"]) if by_id is not None and isinstance(x, dict) and x.get("id") is not None else (o[i] if i < len(o) else None)) for i, x in enumerate(b)]
    if isinstance(b, dict):
        if not isinstance(o, dict):
            return b
        return {k: overlay(v, o[k]) if k in o else v for k, v in b.items()}
    return b


def content(name, lang, default):
    base = rd(os.path.join(ROOT, "content", name + ".json"), default)
    if lang == "uz":
        return json.loads(json.dumps(base))
    return overlay(json.loads(json.dumps(base)), rd(os.path.join(ROOT, "content", lang, name + ".json")))


UI = {l: (rd(os.path.join(ROOT, "assets", "i18n", l + ".json"), {}) or {}).get("s", {}) for l in LANGS if l != "uz"}
TM = {l: rd(os.path.join(ROOT, "content", l, "_tm.json"), {}) or {} for l in LANGS if l != "uz"}
MISSING = set()


def T(lang, s):
    """page chrome: Uzbek source text, translated with the site's own dictionaries"""
    if lang == "uz" or not s:
        return s
    v = UI[lang].get(s) or TM[lang].get(s)
    if not v:
        MISSING.add(s)
        return s
    return v


def e(t):
    return html.escape(str(t or ""), quote=True)


def safe(u):
    u = str(u or "").strip()
    return u if u.startswith("https://") else ""


def paras(t):
    return "".join(f"<p>{e(p.strip())}</p>" for p in re.split(r"\n\s*\n", str(t or "")) if p.strip())


def ul(items, cls="ticks"):
    items = [i for i in items if isinstance(i, str) and i.strip() and not i.startswith("# ")]
    return f'<ul class="{cls}">' + "".join(f"<li>{e(i)}</li>" for i in items) + "</ul>" if items else ""


def facts(rows):
    rows = [(k, v) for k, v in rows if str(v or "").strip()]
    return '<dl class="facts">' + "".join(f"<div><dt>{e(k)}</dt><dd>{e(v)}</dd></div>" for k, v in rows) + "</dl>" if rows else ""


def block(b):
    if not isinstance(b, dict):
        return ""
    t, h = b.get("type"), f"<h3>{e(b['title'])}</h3>" if b.get("title") else ""
    if t == "text":
        return h + paras(b.get("body"))
    if t == "list":
        items = [i for i in b.get("items") or [] if isinstance(i, str) and i.strip() and not i.startswith("# ")]
        tag = "ol" if b.get("style") == "steps" else "ul"
        return h + f'<{tag} class="ticks">' + "".join(f"<li>{e(i)}</li>" for i in items) + f"</{tag}>" if items else h
    if t == "callout":
        cls = {"warn": "warn", "tip": "tip"}.get(b.get("style"), "info")
        return f'<p class="{cls}">{e(b.get("text"))}</p>'
    return ""


FX = {}


def fx(o):
    if isinstance(o, str):
        return re.sub(r"\{\{(\w+)\}\}", lambda m: FX.get(m.group(1), m.group(0)), o)
    if isinstance(o, list):
        return [fx(x) for x in o]
    if isinstance(o, dict):
        return {k: fx(v) for k, v in o.items()}
    return o


def build_fx(site, dsu):
    f, n = site.get("facts") or {}, (dsu or {}).get("national") or {}
    FX.clear()
    FX.update(viza=f.get("viza") or "10 179,85 €", vizaYil=f.get("vizaYil") or "2026/27", ssn=f.get("ssn") or "700 €", isee=n.get("isee") or "",
              ispe=n.get("ispe") or "", stip=n.get("fuoriSede") or "", pend=n.get("pendolare") or "", dsuYil=n.get("year") or "")


# ---------------------------------------------------------------- page shell
PAGES = {}  # path (without language prefix) -> set of languages it exists in


def url_of(lang, path):
    return BASE + ("" if lang == "uz" else lang + "/") + path


def page(lang, path, title, desc, body, crumbs, app_hash, ld=None, site=None):
    prefix = "" if lang == "uz" else lang + "/"
    rel = prefix + path
    depth = rel.strip("/").count("/") + 1 if rel.strip("/") else 0
    up = "../" * depth
    home = up + prefix  # this language's page root
    tg = "@" + str(site.get("telegram") or "Uniroad_Admin").lstrip("@")
    tgu = "https://t.me/" + tg[1:]
    app = f"{up}?lang={lang}#{app_hash}" if lang != "uz" else f"{up}#{app_hash}"
    bc = [{"@type": "ListItem", "position": i + 1, "name": n, "item": url_of(lang, p)} for i, (n, p) in enumerate(crumbs)]
    lds = [{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": bc}] + (ld if isinstance(ld, list) else [ld] if ld else [])
    crumb_html = " › ".join(f'<a href="{home}{p}">{e(n)}</a>' if i < len(crumbs) - 1 else f"<span>{e(n)}</span>" for i, (n, p) in enumerate(crumbs))
    alts = "\n".join(f'<link rel="alternate" hreflang="{HTML_LANG[l]}" href="{e(url_of(l, path))}">' for l in LANGS) + f'\n<link rel="alternate" hreflang="x-default" href="{e(url_of("uz", path))}">'
    langs = " · ".join(f'<a href="{up}{"" if l == "uz" else l + "/"}{path}" hreflang="{l}"{" aria-current=\"page\"" if l == lang else ""}>{LANG_NAME[l]}</a>' for l in LANGS)
    nav = "".join(f'<a href="{home}{p}">{e(T(lang, n))}</a>' for n, p in [("Italiya", "italiya/"), ("Germaniya", "germaniya/"), ("Vengriya", "vengriya/"), ("Buyuk Britaniya", "buyuk-britaniya/"), ("Turkiya", "turkiya/"), ("Universitetlar", "universitetlar/"), ("Qo'llanma", "qollanma/")])
    doc = f"""<!doctype html>
<html lang="{HTML_LANG[lang]}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="{e(url_of(lang, path))}">
{alts}
<meta property="og:type" content="article">
<meta property="og:site_name" content="Uniroad">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{e(url_of(lang, path))}">
<meta property="og:image" content="{BASE}media/hero-rome.jpg">
<meta property="og:locale" content="{OG_LOCALE[lang]}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#14283F">
<link rel="icon" href="{up}media/favicon.svg?v=7" type="image/svg+xml">
<link rel="icon" href="{up}media/favicon-32.png?v=7" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="{up}media/apple-touch-icon.png?v=7">
<link rel="stylesheet" href="{up}assets/seo.css?v=2">
<script type="application/ld+json">{json.dumps(lds, ensure_ascii=False).replace("</", "<\\/")}</script>
</head>
<body>
<header class="top"><div class="w"><a class="brand" href="{home}">Uniroad</a><nav aria-label="{e(T(lang, "Bo'limlar"))}">{nav}</nav></div></header>
<main class="w">
<nav class="crumbs" aria-label="{e(T(lang, "Siz turgan joy"))}">{crumb_html}</nav>
{body}
<section class="cta">
<h2>{e(T(lang, "To'liq kurs: Telegram ilovasi"))}</h2>
<p>{e(T(lang, "Har bir qadam batafsil, hujjatlar ro'yxati va shablonlar. Kirish shaxsiy kod bilan."))}</p>
<div class="btns"><a class="btn gold" href="{e(tgu)}" rel="noopener">{e(T(lang, "Kod olish"))}: {e(tg)}</a><a class="btn" href="{e(app)}">{e(T(lang, "Saytda ochish"))}</a></div>
</section>
</main>
<footer class="foot"><div class="w">
<p class="langs">{langs}</p>
<p>{e(site.get("footer") or "")}</p>
<p>{e(T(lang, "Ma'lumotlar yangilangan sana"))}: {e(site.get("updated") or TODAY.strftime("%d.%m.%Y"))} · © {TODAY.year} Uniroad · <a href="{e(tgu)}" rel="noopener">{e(tg)}</a></p>
</div></footer>
</body>
</html>
"""
    out = os.path.join(OUT, rel, "index.html")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, "w", encoding="utf-8") as f:
        f.write(doc)
    PAGES.setdefault(path, set()).add(lang)


def sources(lang, src):
    src = [s for s in src or [] if isinstance(s, dict) and safe(s.get("url"))]
    if not src:
        return ""
    return f"<section><h2>{e(T(lang, 'Rasmiy manbalar'))}</h2><ul class=\"src\">" + "".join(f'<li><a href="{e(safe(s["url"]))}" rel="noopener">{e(s.get("label") or s["url"])}</a></li>' for s in src) + "</ul></section>"


FACT_NAMES = [("fee", "Yillik kontrakt"), ("grant", "Stipendiya"), ("due", "Ariza muddati"), ("funds", "Viza uchun moliyaviy isbot"), ("tongue", "O'qish tili"), ("after", "Attestat bilan kirish"), ("work", "O'qish vaqtida ishlash"), ("stay", "O'qishdan keyin qolish")]


def overview(lang, cid, D):
    """the top of a country page, the same order as in the app: route in one sentence, facts with their details, notice, entry rules, ways in"""
    F = next(x for x in content("countries", lang, []) if x["id"] == cid)["facts"]
    b = [f"<h1>{e(D.get('title'))}</h1>", f'<p class="lead">{e(D.get("inOne") or D.get("lead"))}</p>']
    out = ""
    for k, name in FACT_NAMES:
        f = F.get(k)
        if not f:
            continue
        info = [x["info"] for x in D.get("stats") or [] if x.get("k") == k and x.get("info")]
        out += f'<div class="stat"><small>{e(T(lang, name))}</small><b>{e(f.get("v"))}</b><span>{e(f.get("n"))}</span>' + "".join(f'<details><summary>{e(x["title"])}</summary>{ul(x["lines"])}</details>' for x in info) + "</div>"
    b.append(f'<div class="stats">{out}</div>')
    if D.get("notice"):
        l = D.get("noticeLink") or {}
        b.append(f'<p class="warn">{e(D["notice"])}' + (f' <a href="{e(safe(l["url"]))}" rel="noopener">{e(l["label"])}</a>' if safe(l.get("url")) else "") + "</p>")
    rules = D.get("rules") or D.get("partners") or []
    if rules:
        names = {u["id"]: u.get("short") or u.get("name") for u in content("universities", lang, [])}
        fees = lambda r: f"<p><b>{e(T(lang, 'Bakalavr kontrakti, misollar'))}:</b> " + e(", ".join(f"{names[x['uni']]} {x['v']}" for x in r["fees"] if x["uni"] in names)) + "</p>" if r.get("fees") else ""
        b.append(f"<section><h2>{e(T(lang, 'Kirish qoidasi' if D.get('rules') else 'Stipendiyaga kim tavsiya beradi'))}</h2>" + "".join(f"<h3>{e(r.get('country'))}</h3>" + (f"<p><b>{e(r['body'])}</b></p>" if r.get("body") else "") + f"<p>{e(r.get('rule') or r.get('note'))}</p>" + fees(r) for r in rules)
                 + (f'<p class="note">{e(D.get("accessNote") or D.get("partnersNote"))}</p>' if (D.get("accessNote") or D.get("partnersNote")) else "") + "</section>")
    if D.get("paths"):
        b.append(f"<section><h2>{e(T(lang, 'Sizga qaysi yo`l mos?'.replace('`', chr(39))))}</h2>" + "".join(f"<h3>{e(p.get('title'))}</h3><p>{e(p.get('text'))}</p>" for p in D["paths"]) + "</section>")
    for x in D.get("stats") or []:  # a detail that belongs to no fact
        if x.get("info") and x.get("k") not in dict(FACT_NAMES):
            b.append(f"<section><h2>{e(x['info']['title'])}</h2>{ul(x['info']['lines'])}</section>")
    return b


# ---------------------------------------------------------------- pages
def italy_page(lang, site):
    I = fx(content("italy", lang, {}))
    b = overview(lang, "italiya", I)
    for s in I.get("sections") or []:
        b.append(f"<section><h2>{e(s.get('title'))}</h2>" + "".join(block(x) for x in s.get("blocks") or []) + "</section>")
    b.append(sources(lang, I.get("sources")))
    h = T(lang, "Bosh sahifa")
    page(lang, "italiya/", f"{I.get('title')}: {T(lang, 'universitetlar, stipendiya, viza')} | Uniroad", (I.get("inOne") or I.get("lead") or "")[:300], "\n".join(b),
         [(h, ""), (I.get("title"), "italiya/")], "italiya", site=site)


def country_page(lang, site, file, path, uz_name):
    D = content(file, lang, {})
    name = T(lang, uz_name)
    b = overview(lang, path.strip("/"), D)
    steps = D.get("steps") or []
    if steps:
        t = f"<section><h2>{e(T(lang, 'Qadamlar'))}</h2><ol class=\"steps\">"
        for s in steps:
            t += f"<li><h3>{e(s.get('title'))}{(': ' + e(s['sub'])) if s.get('sub') else ''}</h3>" + (f'<p class="when">{e(s["when"])}</p>' if s.get("when") else "")
            if s.get("free"):
                t += "".join(block(x) for x in s.get("blocks") or [])
            else:
                names = ", ".join(x.get("title") for x in s.get("blocks") or [] if isinstance(x, dict) and x.get("title"))
                t += f'<p class="locked">{e(T(lang, "Bu qadam to`liq kursda".replace("`", chr(39))))}{(". " + e(T(lang, "Ichida")) + ": " + e(names)) if names else ""}</p>'
            t += "</li>"
        b.append(t + "</ol></section>")
    for s in D.get("sections") or []:
        b.append(f"<section><h2>{e(s.get('title'))}</h2>" + "".join(block(x) for x in s.get("blocks") or []) + "</section>")
    gr = D.get("scholarships") or []
    if gr:
        b.append(f"<section><h2>{e(T(lang, 'Stipendiyalar'))}</h2>" + "".join(
            f"<h3>{e(g.get('name'))}</h3>" + facts([(T(lang, "Nima beradi"), g.get("amount")), (T(lang, "Kimga"), g.get("who")), (T(lang, "Qachon"), g.get("when"))])
            + (f'<p><a href="{e(safe(g["url"]))}" rel="noopener">{e(safe(g["url"]))}</a></p>' if safe(g.get("url")) else "") for g in gr) + "</section>")
    unis = D.get("unis") or []
    if unis:
        rows = "".join(f"<tr><td><b>{e(u.get('official') or u.get('name'))}</b>{(' <small>(' + e(u['short']) + ')</small>') if u.get('short') and u.get('short') != (u.get('official') or u.get('name')) else ''}<br><small>{e(', '.join(x for x in [u.get('city') or u.get('town'), u.get('land')] if x))}</small></td>"
                       f"<td>{e(u.get('category'))}</td><td>{e(u.get('fee') or u.get('focus') or '')}</td><td>{('<a href=\"' + e(safe(u.get('web'))) + '\" rel=\"noopener\">' + e(re.sub(r'^https://(www\.)?', '', safe(u.get('web')))) + '</a>') if safe(u.get('web')) else ''}</td></tr>" for u in unis)
        third = T(lang, "To'lov") if any(u.get("fee") for u in unis) else T(lang, "Kuchli yo'nalishlar")
        b.append(f"<section><h2>{e(T(lang, 'Universitetlar'))} ({len(unis)})</h2><div class=\"tw\"><table><thead><tr><th>{e(T(lang, 'Universitet'))}</th><th>{e(T(lang, 'Turi'))}</th><th>{e(third)}</th><th>{e(T(lang, 'Sayt'))}</th></tr></thead><tbody>{rows}</tbody></table></div>"
                 + (f'<p class="note">{e(D["uniNote"])}</p>' if D.get("uniNote") else "") + "</section>")
    chk = [u for u in unis if u.get("checked")]
    if chk:
        t = f"<section><h2>{e(T(lang, 'Tekshirilgan ariza muddatlari'))} ({len(chk)})</h2>"
        for u in chk:
            xs = [safe(x) for x in [*(u.get("src") if isinstance(u.get("src"), list) else [u.get("src")]), u.get("semsrc")] if safe(x)]
            hs = [re.sub(r"^https://(www[.])?", "", x).split("/")[0] for x in xs]
            src = " ".join(f'<a href="{e(x)}" rel="noopener">{e(h + (f" ({hs[:i + 1].count(h)})" if hs.count(h) > 1 else ""))}</a>' for i, (x, h) in enumerate(zip(xs, hs)))
            t += f"<h3>{e(u.get('short') or u.get('official'))}</h3>" + facts([(T(lang, "Ariza muddati"), u.get("deadline")), (T(lang, "Qayerga topshiriladi"), u.get("apply")), (T(lang, "Qo'shimcha to'lov"), u.get("semfee")), (T(lang, "Tekshirildi"), u.get("checked"))]) + (f"<p><small>{e(T(lang, 'Manba'))}: {src}</small></p>" if src else "")
        b.append(t + "</section>")
    ks = D.get("kollegs") or []
    if ks:
        rows = "".join(f"<tr><td><b>{e(k.get('official'))}</b><br><small>{e(k.get('city'))}, {e(k.get('land'))}</small></td><td>{e(k.get('courses'))}</td><td>{e(k.get('carrier'))}</td><td>{('<a href=\"' + e(safe(k.get('web'))) + '\" rel=\"noopener\">' + e(re.sub(r'^https://(www\.)?', '', safe(k.get('web'))).split('/')[0]) + '</a>') if safe(k.get('web')) else ''}</td></tr>" for k in ks)
        b.append(f"<section><h2>Studienkolleg ({len(ks)})</h2>" + (f"<p>{e(D.get('kollegIntro'))}</p>" if D.get('kollegIntro') else "")
                 + f"<div class=\"tw\"><table><thead><tr><th>Studienkolleg</th><th>{e(T(lang, 'Kurs'))}</th><th>{e(T(lang, 'Turi'))}</th><th>{e(T(lang, 'Sayt'))}</th></tr></thead><tbody>{rows}</tbody></table></div>"
                 + (f'<p class="note">{e(D["kollegNote"])}</p>' if D.get("kollegNote") else "") + "</section>")
        b.append(sources(lang, D.get("kollegSources")))
    b.append(sources(lang, D.get("uniSources")))
    b.append(sources(lang, D.get("sources")))
    faq = [x for s in D.get("sections") or [] if s.get("id") == "savol" for x in s.get("blocks") or [] if x.get("type") == "text"]
    ld = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q.get("title"), "acceptedAnswer": {"@type": "Answer", "text": re.sub(r"\s+", " ", q.get("body", ""))}} for q in faq]} if faq else None
    page(lang, path, f"{D.get('title')}: {T(lang, 'qadamlar, universitetlar, stipendiyalar')} | Uniroad", (D.get("inOne") or D.get("lead") or "")[:300],
         "\n".join(b), [(T(lang, "Bosh sahifa"), ""), (name, path)], path.strip("/"), ld, site=site)


def uni_pages(lang, site):
    unis = [{k: v for k, v in u.items() if k in UNI_KEYS} for u in content("universities", lang, [])]
    city = {c["id"]: c for c in content("cities", lang, [])}
    h, U = T(lang, "Bosh sahifa"), T(lang, "Universitetlar")
    for u in unis:
        c = city.get(u.get("city"), {})
        short = u.get("short") or u.get("name", "")
        b = [f"<h1>{e(short)}{(' · ' + e(c.get('name'))) if c.get('name') else ''}</h1>"]
        if u.get("intro"):
            b.append(f'<p class="lead">{e(u["intro"])}</p>')
        b.append(facts([(T(lang, "To'liq nomi"), u.get("name")), (T(lang, "Shahar"), ", ".join(x for x in [c.get("name"), c.get("region")] if x)), (T(lang, "Turi"), u.get("type")),
                        (T(lang, "Tashkil topgan"), u.get("founded")), (T(lang, "Reyting"), u.get("rank")), (T(lang, "Ingliz tilidagi dasturlar"), u.get("enCount")), (T(lang, "Ingliz tili"), u.get("english"))]))
        for L in u.get("levels") or []:
            if isinstance(L, dict) and (L.get("req") or L.get("name")):
                b.append(f"<section><h2>{e(L.get('name'))}{(' · ' + e(L['duration'])) if L.get('duration') else ''}</h2>{ul(L.get('req') or [])}</section>")
        if safe(u.get("web")):
            b.append(f'<p class="btns"><a class="btn" href="{e(safe(u["web"]))}" rel="noopener">{e(T(lang, "Universitet sayti"))}</a></p>')
        ld = {"@context": "https://schema.org", "@type": "CollegeOrUniversity", "name": u.get("name"), "alternateName": short, "url": safe(u.get("web")) or None,
              "foundingDate": u.get("founded") or None, "address": {"@type": "PostalAddress", "addressLocality": c.get("name"), "addressRegion": c.get("region"), "addressCountry": "IT"}}
        page(lang, f"uni/{u['id']}/", f"{short}: {T(lang, 'Italiyada o`qish'.replace('`', chr(39)))} | Uniroad", (u.get("intro") or u.get("name", ""))[:300], "\n".join(b),
             [(h, ""), (U, "universitetlar/"), (short, f"uni/{u['id']}/")], "universitetlar", {k: v for k, v in ld.items() if v}, site=site)
    by = {}
    for u in unis:
        by.setdefault(city.get(u.get("city"), {}).get("region") or "", []).append(u)
    b = [f"<h1>{e(T(lang, 'Italiya universitetlari'))} ({len(unis)})</h1>"]
    for reg in sorted(by):
        items = "".join(f'<li><a href="../uni/{e(u["id"])}/">{e(u.get("short") or u["name"])}</a> <small>· {e(city.get(u.get("city"), {}).get("name", ""))}{(" · " + e(u.get("type"))) if u.get("type") else ""}</small></li>' for u in sorted(by[reg], key=lambda x: x.get("short") or x["name"]))
        b.append(f"<section><h2>{e(reg)}</h2><ul class=\"list\">{items}</ul></section>")
    page(lang, "universitetlar/", f"{T(lang, 'Italiya universitetlari')} ({len(unis)}) | Uniroad", f"{T(lang, 'Italiya universitetlari')}: " + ", ".join(u.get("short") or u["name"] for u in unis[:12]) + "…",
         "\n".join(b), [(h, ""), (U, "universitetlar/")], "universitetlar", site=site)


def guide_page(lang, site):
    G = fx(content("guide", lang, {}))
    b = [f"<h1>{e(G.get('title'))}</h1>", f'<p class="lead">{e(G.get("lead"))}</p>']
    if G.get("timeline"):
        b.append(f"<section><h2>{e(T(lang, 'Yo`l xaritasi'.replace('`', chr(39))))}</h2><ol class=\"steps\">" + "".join(f"<li><b>{e(t.get('when'))}: {e(t.get('title'))}.</b> {e(t.get('text'))}</li>" for t in G["timeline"]) + "</ol></section>")
    if G.get("levels"):
        b.append(f"<section><h2>{e(T(lang, 'Sizga qaysi daraja mos?'))}</h2>" + "".join(f"<h3>{e(l.get('title'))}</h3><p>{e(l.get('text'))}</p>" for l in G["levels"]) + "</section>")
    if G.get("budget"):
        b.append(f"<section><h2>{e(T(lang, 'Qancha pul kerak'))}</h2>" + facts([(x.get("item"), " ".join(y for y in [x.get("cost"), x.get("note")] if y)) for x in G["budget"]]) + "</section>")
    if G.get("mistakes"):
        b.append(f"<section><h2>{e(T(lang, 'Eng ko`p uchraydigan xatolar'.replace('`', chr(39))))}</h2>" + ul(G["mistakes"]) + "</section>")
    if G.get("glossary"):
        b.append(f"<section><h2>{e(T(lang, 'Lug`at'.replace('`', chr(39))))}</h2><dl class=\"facts\">" + "".join(f"<div><dt>{e(x.get('term'))}</dt><dd>{e(x.get('def'))}</dd></div>" for x in G["glossary"]) + "</dl></section>")
    b.append(sources(lang, G.get("sources")))
    page(lang, "qollanma/", f"{G.get('title')} | Uniroad", (G.get("lead") or "")[:300], "\n".join(b), [(T(lang, "Bosh sahifa"), ""), (T(lang, "Qo'llanma"), "qollanma/")], "qollanma", site=site)


def parents_page(lang, site):
    P = fx(content("parents", lang, {}))
    b = [f"<h1>{e(P.get('title'))}</h1>", f'<p class="lead">{e(P.get("lead"))}</p>']
    b.append(f"<h2>{e(T(lang, 'Italiyada o`qish'.replace('`', chr(39))))}</h2>")  # these answers are about Italy; the app page has all five countries
    for f in P.get("faq") or []:
        b.append(f"<section><h3>{e(f.get('q'))}</h3>{paras(f.get('a'))}</section>")
    if P.get("warnings"):
        b.append(f"<section><h2>{e(T(lang, 'Ehtiyot bo`ling'.replace('`', chr(39))))}</h2>" + ul(P["warnings"]) + "</section>")
    b.append(sources(lang, P.get("sources")))
    ld = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": f.get("q"), "acceptedAnswer": {"@type": "Answer", "text": re.sub(r"\s+", " ", f.get("a", ""))}} for f in P.get("faq") or []]}
    page(lang, "ota-onalar/", f"{P.get('title')} | Uniroad", (P.get("lead") or "")[:300], "\n".join(b), [(T(lang, "Bosh sahifa"), ""), (P.get("title"), "ota-onalar/")], "ota-onalar", ld, site=site)


def dsu_page(lang, site):
    N = (content("dsu", lang, {}) or {}).get("national") or {}
    title = T(lang, "Italiyada stipendiya (DSU)")
    b = [f"<h1>{e(title)} {e(N.get('year'))}</h1>",
         facts([(T(lang, "O'quv yili"), N.get("year")), (T(lang, "Oiladan uzoqda yashovchi (fuori sede)"), N.get("fuoriSede")), (T(lang, "Qatnab o'qiydigan (pendolare)"), N.get("pendolare")),
                (T(lang, "Shaharda yashovchi (in sede)"), N.get("inSede")), (T(lang, "ISEE chegarasi"), N.get("isee")), (T(lang, "ISPE chegarasi"), N.get("ispe"))])]
    if safe(N.get("sourceUrl")):
        b.append(f'<p class="note">{e(T(lang, "Manba"))}: <a href="{e(N["sourceUrl"])}" rel="noopener">{e(N.get("source"))}</a></p>')
    page(lang, "stipendiya/", f"{title} {N.get('year', '')} | Uniroad", f"{title}: fuori sede {N.get('fuoriSede', '')}, ISEE {N.get('isee', '')}.", "\n".join(b),
         [(T(lang, "Bosh sahifa"), ""), (title, "stipendiya/")], "italiya", site=site)


def main():
    for lang in LANGS:
        site = content("site", lang, {})
        build_fx(site, content("dsu", lang, {}))
        italy_page(lang, site)
        country_page(lang, site, "germany", "germaniya/", "Germaniya")
        country_page(lang, site, "hungary", "vengriya/", "Vengriya")
        country_page(lang, site, "uk", "buyuk-britaniya/", "Buyuk Britaniya")
        country_page(lang, site, "turkey", "turkiya/", "Turkiya")
        uni_pages(lang, site)
        guide_page(lang, site)
        parents_page(lang, site)
        dsu_page(lang, site)
    # sitemap: the app's start page plus every static page, with language alternates
    sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
          f"<url><loc>{BASE}</loc><lastmod>{TODAY.isoformat()}</lastmod><priority>1.0</priority></url>"]
    for p in sorted(PAGES):
        alt = "".join(f'<xhtml:link rel="alternate" hreflang="{HTML_LANG[l]}" href="{url_of(l, p)}"/>' for l in LANGS if l in PAGES[p])
        pr = "0.9" if p in ("italiya/", "germaniya/", "vengriya/", "buyuk-britaniya/", "turkiya/", "universitetlar/") else "0.6" if p.startswith("uni/") else "0.8"
        for l in LANGS:
            if l in PAGES[p]:
                sm.append(f"<url><loc>{url_of(l, p)}</loc><lastmod>{TODAY.isoformat()}</lastmod><priority>{pr}</priority>{alt}</url>")
    sm.append("</urlset>")
    with open(os.path.join(OUT, "sitemap.xml"), "w", encoding="utf-8") as f:
        f.write("\n".join(sm) + "\n")
    with open(os.path.join(OUT, "robots.txt"), "w", encoding="utf-8") as f:
        f.write(f"User-agent: *\nAllow: /\nSitemap: {BASE}sitemap.xml\n")
    n = sum(len(v) for v in PAGES.values())
    print(f"{n} ta sahifa ({len(PAGES)} mavzu x {len(LANGS)} til), sitemap.xml va robots.txt: {OUT}")
    if MISSING:
        print("Tarjimasi yo'q (lug'atga qo'shing):", sorted(MISSING), file=sys.stderr)


if __name__ == "__main__":
    main()
