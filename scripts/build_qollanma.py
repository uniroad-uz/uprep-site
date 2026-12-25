"""One printable guide for the five countries, made only from the checked data in content/.

    python3 scripts/build_qollanma.py      ->  dist/qollanma/uniroad-toliq-qollanma.pdf

Needs Node with Playwright (Chromium) and poppler's pdftotext. The page is printed twice: the first
pass finds the page of every chapter, the second one writes these numbers into the table of contents.
The file is not linked from the site: the owner decides who gets it.
"""
import datetime
import html
import json
import os
import re
import subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "dist", "qollanma")
PDF = os.path.join(OUT, "uniroad-toliq-qollanma.pdf")
SITE = "https://uniroad-uz.github.io/uprep-site/"
LANG = os.environ.get("QLANG", "uz")  # uz, or ru: the site's translations + scripts/qollanma_<lang>.json for the words of the guide itself
TODAY = datetime.date.today()


def read(*path):
    with open(os.path.join(ROOT, *path), encoding="utf-8") as f:
        return json.load(f)


def overlay(b, o):
    """the same merge as overlay() in assets/app.js: a translated string takes the place of the Uzbek one"""
    if o is None:
        return b
    if isinstance(b, str):
        return o if isinstance(o, str) and o.strip() else b
    if isinstance(b, list):
        if not isinstance(o, list):
            return b
        ids = {x["id"]: x for x in o if isinstance(x, dict) and x.get("id") is not None} if any(isinstance(x, dict) and x.get("id") is not None for x in b) else None
        return [overlay(x, ids.get(x["id"]) if ids is not None and isinstance(x, dict) and x.get("id") is not None else o[i] if i < len(o) else None) for i, x in enumerate(b)]
    if isinstance(b, dict) and isinstance(o, dict):
        return {k: overlay(v, o.get(k)) for k, v in b.items()}
    return b


def load(name):
    base = read("content", name + ".json")
    path = ("content", LANG, name + ".json")
    return overlay(base, read(*path)) if LANG != "uz" and os.path.exists(os.path.join(ROOT, *path)) else base


WORDS = {"s": {}, "p": [], "swap": []} if LANG == "uz" else read("scripts", f"qollanma_{LANG}.json")
if LANG != "uz":
    UI = read("assets", "i18n", LANG + ".json")
    WORDS["s"] = {**UI["s"], **WORDS["s"]}
    WORDS["p"] = [(re.compile(a), b) for a, b in WORDS["p"]]


def tr(s):
    """a piece of text written in these scripts, in the language of the guide"""
    if LANG == "uz" or not s.strip():
        return s
    t = html.unescape(s).strip()
    v = WORDS["s"].get(t)
    if v is None:
        v = next((re.sub(r"\$(\d)", lambda g, m=m: tr(m[int(g[1])]).strip(), b) for a, b in WORDS["p"] for m in [a.fullmatch(t)] if m), None)
    if v is None:
        if not re.search("[Ѐ-ӿ]{2}", t) or re.search(r"[og]'|\b(va|uchun|bilan|dan|gacha|kerak|yiliga|narxi|ariza|qadam|sahifa\w*)\b", t):
            MISS.add(t)
        return s
    lead = len(s) - len(s.lstrip())
    return s[:lead] + html.escape(v) + s[len(s.rstrip()):]


MISS = set()


def localize(page):
    """the content is translated already; what the scripts themselves wrote is translated here, text by text"""
    if LANG == "uz":
        return page
    head, body = page.split("<body>", 1)
    return re.sub(r"<title>(.*?)</title>", lambda m: f"<title>{tr(m[1])}</title>", head).replace('lang="uz"', f'lang="{LANG}"') + "<body>" + re.sub(r">([^<]+)<", lambda m: f">{tr(m[1])}<", body)


site, dsu = load("site"), load("dsu")
NAT = dsu["national"]
FACTS = dict(site["facts"], isee=NAT["isee"], ispe=NAT["ispe"], stip=NAT["fuoriSede"], pend=NAT["pendolare"], dsuYil=NAT["year"])
COUNTRIES = load("countries")
C = {c["id"]: c for c in COUNTRIES}
# sentences that point at a place on the site, turned to the place in this guide
SWAP = [
    ("Germaniya sahifasidagi \"Siz uchun\" qismida davlatingizni tanlab,", "«Davlatingiz bo'yicha qoida» jadvalida"),
    ("Buyuk Britaniya sahifasidagi \"Siz uchun\" qismida davlatingizni tanlab,", "«Davlatingiz bo'yicha qoida» jadvalida"),
    ("(Vengriya sahifasidagi \"Siz uchun\" qismiga qarang)", "(«Davlatingizdagi yuboruvchi tashkilot» jadvaliga qarang)"),
    ("«Qadamlar» bo'limida: 1–6-qadamlar", "shu bobdagi 1–6-qadamlarda"),
    ("«Stipendiyalar» sahifasida", "shu bobdagi viloyatlar jadvalida"),
    ("\"Universitetlar\" bo'limidagi ro'yxat", "Shu bobdagi universitetlar ro'yxati"),
    ("(havola universitet sahifasidagi «Ariza sahifasi» tugmasida)", "(havola shu bobdagi universitetlar jadvalida)"),
    ("Universitet sahifasida «Yo'nalishlar» va «Qabul va talablar» bo'limlarini o'qing", "Universitetning rasmiy sahifasini o'qing"),
    ("Universitet sahifasidagi havolaga qarang.", "Universitetning rasmiy saytiga qarang."),
    ("universitet sahifasidagi «Qayerga topshiriladi» qatoriga qarang", "shu bobdagi universitetlar jadvaliga qarang"),
]


def fx(s):
    s = re.sub(r"\{\{(\w+)\}\}", lambda m: FACTS[m.group(1)], str(s or ""))
    for a, b in SWAP if LANG == "uz" else WORDS["swap"]:
        s = s.replace(a, b)
    return s


def e(s):
    return html.escape(fx(s))


def url(u):
    u = str(u or "")
    return SITE + u if u.startswith("#") else u if u.startswith("http") else ""


def link(label, u):
    u = url(u)
    return f'<a href="{html.escape(u)}">{e(label)}</a>' if u else e(label)


def host(u):
    return re.sub(r"^www\.", "", re.sub(r"^https?://", "", u).split("/")[0])


def paras(s):
    return "".join(f"<p>{e(x)}</p>" for x in fx(s).split("\n\n") if x.strip())


def ul(items, cls=""):
    """an item that starts with "# " is the name of the group below it"""
    out, run = "", []
    for x in list(items or []) + ["# "]:
        if not fx(x).startswith("# "):
            run.append(f"<li>{e(x)}</li>")
            continue
        out += f'<ul class="{cls}">{"".join(run)}</ul>' if run else ""
        out += f'<p class="grp">{e(x[2:])}</p>' if x[2:] else ""
        run = []
    return out


def ol(items):
    return "<ol>" + "".join(f"<li>{e(x)}</li>" for x in items) + "</ol>" if items else ""


def table(head, rows, cls=""):
    h = "".join(f"<th>{x}</th>" for x in head)
    return f'<table class="{cls}"><thead><tr>{h}</tr></thead><tbody>' + "".join(
        "<tr>" + "".join(f"<td>{x}</td>" for x in r) + "</tr>" for r in rows) + "</tbody></table>"


def block(b):
    t, title = b.get("type"), f"<h4>{e(b['title'])}</h4>" if b.get("title") else ""
    if t == "text":
        return title + paras(b.get("body"))
    if t == "list":
        style = b.get("style")
        return title + (ol(b["items"]) if style == "steps" else ul(b["items"], "check" if style == "checklist" else ""))
    if t == "callout":
        return f'<div class="note {b.get("style", "")}">{paras(b["text"])}</div>'
    if t == "stats":
        return table(["Raqam", "Nima"], [[f"<b>{e(x['big'])}</b>", e(x["small"])] for x in b["items"]], "kv")
    if t == "cards":
        return title + "".join(f"<p><b>{e(x['title'])}.</b> {e(x['text'])}</p>" for x in b["items"])
    if t == "button":
        note = f" ({e(b['note'])})" if b.get("note") else ""
        return f'<p class="lnk">{link(b["label"], b["url"])}{note}</p>'
    if t == "file":
        return f'<p class="lnk"><a href="{SITE}{html.escape(b["file"])}">{e(b["label"])}</a></p>'
    raise SystemExit(f"unknown block: {t}")


CHAPTERS = []


def chapter(cid, title, lead=""):
    CHAPTERS.append((cid, title))
    intro = f'<p class="lead">{e(lead)}</p>' if lead else ""
    return f'<section class="ch" id="{cid}"><h1>{e(title)}</h1>{intro}'


def sources(items):
    return "<h2>Rasmiy manbalar</h2><ul class='src'>" + "".join(
        f"<li>{link(s['label'], s['url'])} <span>{e(host(s['url']))}</span></li>" for s in items if url(s.get("url"))) + "</ul>"


def last_day(text):
    found = re.findall(r"(\d{1,2})\.(\d{1,2})\.(\d{4})", text)
    if not found:
        return None
    d, m, y = map(int, found[-1])
    return datetime.date(y, m, d)


def numbers(x):
    out = "<h2>Asosiy raqamlar</h2>"
    for s in x["stats"]:
        lines = ul((s.get("info") or {}).get("lines") or [])
        out += f'<div class="num"><h4>{e(s["big"])}</h4><p class="when">{e(s["small"])}</p>{lines}</div>'
    return out


def steps(items):
    out = "<h2>Bosqichma-bosqich</h2>"
    for i, s in enumerate(items, 1):
        out += f'<h3>{i}-qadam. {e(s["title"])}</h3><p class="when">Qachon: {e(s["when"])}</p>'
        out += paras(s.get("intro")) + "".join(block(b) for b in s["blocks"])
        if s.get("srcUrl"):
            out += f'<p class="lnk">Manba: {link(s.get("srcLabel") or host(s["srcUrl"]), s["srcUrl"])}</p>'
    return out


def grants(items):
    out = "<h2>Stipendiyalar</h2>"
    for g in items:
        how = g.get("how") or {}
        out += f"<h3>{e(g['name'])}</h3>" + table(["", ""], [
            ["Summa", e(g["amount"])], ["Kimga", e(g["who"])], ["Muddat", e(g["when"])],
            ["Rasmiy sahifa", link(host(g["url"]), g["url"])]], "facts")
        for t, k, fn in (("Qanday topshiriladi", "steps", ol), ("Hujjatlar", "docs", lambda v: ul(v, "check")), ("Maslahat", "tips", ul)):
            if how.get(k):
                out += f"<h4>{t}</h4>" + fn(how[k])
        if how.get("checked"):
            out += f'<p class="when">Tekshirilgan sana: {e(how["checked"])}</p>'
    return out


def living(x):
    out = f"<h2>{e(x['title'])}</h2><p>{e(x['lead'])}</p>"
    for s in x["sections"]:
        out += f"<h3>{e(s['title'])}</h3>" + paras(s.get("intro")) + ul(s.get("items") or [])
        out += "".join(block(b) for b in s.get("blocks") or [])
    return out


def due(u):
    """only the dates that are still ahead; otherwise what the data says about them"""
    rows = [f"{d['date']}: {d['label']}" for d in (u.get("due") or u.get("deadlines") or [])
            if (last_day(d["date"]) or TODAY) >= TODAY and not re.search("o'tgan yil|прошл|өткен жыл|соли гузашта", d["label"])]
    return "<br>".join(e(r) for r in rows) or e(u.get("dueNote") or u.get("deadline") or u.get("deadlineNote"))


def unis(items, note, italy=False):
    out = f"<h2>Universitetlar ({len(items)} ta)</h2><p>{e(note)}</p>"
    rows = []
    for u in items:
        name = u.get("short") or u.get("official") or u["name"]
        page = [u.get("web") or u.get("applyUrl")] if italy else [u.get("web")]
        town = CITY.get(u.get("city"), u.get("city") or u.get("town") or "")
        qs = "" if u.get("qs") in (None, "", "-") else f"<br>QS 2027: {e(u['qs'])}"
        rows.append([f"<b>{link(name, page[0])}</b><br>{e(town)}{qs}", e(u.get("feeShort") or "Oila daromadiga qarab"), e(u.get("req")), due(u)])
    return out + table(["Universitet", "Kontrakt", "Bakalavr uchun talab" if not italy else "Talab", "Muddat"], rows, "uni")


cities = load("cities")
CITY = {c["id"]: c["name"] for c in (cities if isinstance(cities, list) else next(v for v in cities.values() if isinstance(v, list)))}
X = {"italiya": load("italy"), "germaniya": load("germany"), "vengriya": load("hungary"), "buyuk-britaniya": load("uk"), "turkiya": load("turkey")}
STAGES = load("stages")


def event(x):
    """the tag in front of the text, unless the text names it already"""
    tag, text = x.get("tag") or "", x["text"]
    return text if tag in ("", "Germaniya", "Vengriya", "Viza", "Германия", "Венгрия", "Виза", "Олмон", "Маҷористон", "Раводид") or tag.split(",")[0] in text else f"{tag}: {text}"


def overview():
    """the same work in every country, with the time each country's own steps give"""
    w = {s["id"]: s["when"] for s in STAGES}
    for k in ("germaniya", "vengriya", "buyuk-britaniya", "turkiya"):
        w.update({s["id"]: s["when"] for s in X[k]["steps"]})
    w.update(til="Arizadan oldin", vizada="Viza hujjatlari bilan birga", alohida="Har birida alohida", daad=X["germaniya"]["scholarships"][0]["when"],
             tb=next(g["when"] for g in X["turkiya"]["scholarships"] if g["name"].startswith("Türkiye")))
    plan = [
        ("Yo'lni aniqlash", "Attestat yoki diplomingiz nimaga yetadi: bakalavrmi, tayyorlov kursimi yoki magistraturami", "s0 de1 hu1 uk1 tr1"),
        ("Til va imtihon", "Dastur tilidagi sertifikat, Turkiyada TR-YÖS yoki SAT", "til de2 hu5 uk3 tr2"),
        ("Universitet tanlash", "3–5 ta universitet: talabi, narxi va muddati bilan", "s0 de3 hu2 uk2 tr1"),
        ("Hujjatlar", "Pasport, attestat yoki diplom, baholar, apostil va tarjima", "s2 de4 hu3 uk3 tr3"),
        ("Ariza", "Universitet portali yoki davlatning yagona tizimi orqali", "s1 de5 hu4 uk4 tr4"),
        ("Stipendiya", "Muddati ko'pincha universitet arizasidan alohida", "s5 daad hu4 alohida tb"),
        ("Pul isboti", "Hisobdagi mablag', homiylik yoki stipendiya xati", "vizada de6 vizada uk6 tr5"),
        ("Viza", "O'qish vizasi: turistik viza bilan yozilib bo'lmaydi", "s4 de7 hu7 uk7 tr6"),
        ("Kelgandan keyin", "Yashash ruxsati, universitetga yozilish, bank, sug'urta", "s6 de8 hu8 uk8 tr7"),
    ]
    rows = []
    for t, d, ids in plan:
        rows.append([f"<b>{e(t)}</b><br>{e(d)}"] + [e(w[i]) for i in ids.split()])
    return table(["Ish"] + [e(c["name"]) for c in COUNTRIES], rows, "wide")


FACT_ROWS = [("fee", "Yillik kontrakt"), ("funds", "Viza uchun pul"), ("tongue", "O'qish tili"), ("after", "11 yillik attestat bilan"),
             ("work", "O'qish paytida ish"), ("stay", "Diplomdan keyin qolish"), ("grant", "Asosiy stipendiya"), ("due", "Ariza muddati")]


def build(pages):
    CHAPTERS.clear()
    out = chapter("b1", "Umumiy yo'l: arizadan talabalikkacha", "Beshala davlatda ish tartibi o'xshash, lekin muddat, imtihon va pul talabi boshqacha. Avval shu bobni o'qing, keyin tanlagan davlatingiz bobiga o'ting.")
    out += "<h2>9 ta ish va ularning vaqti</h2>" + overview()
    out += "<h2>Davlatlarni solishtirish</h2>" + table([""] + [e(c["name"]) for c in COUNTRIES], [[f"<b>{t}</b>"] + [e(c["facts"][k]["v"]) for c in COUNTRIES] for k, t in FACT_ROWS], "wide")
    out += "<h2>Raqamlarga izoh</h2>"
    for c in COUNTRIES:
        out += f"<h4>{e(c['name'])}</h4>" + ul([f"{t}: {c['facts'][k]['v']}. {c['facts'][k].get('n') or ''}".strip() for k, t in FACT_ROWS])
    out += "</section>"

    out += chapter("b2", "Yaqin muddatlar", f"{TODAY.strftime('%d.%m.%Y')} dan keyingi asosiy sanalar. Ariza berishdan oldin sanani rasmiy sahifada yana tekshiring.")
    cal = [(last_day(x["date"]), i, x) for i, x in enumerate(load("calendar"))]
    cal = sorted((r for r in cal if r[0] and r[0] >= TODAY), key=lambda r: r[:2])
    out += table(["Sana", "Davlat", "Nima"], [[f"<b>{e(x['date'])}</b>", e(C[x["ctry"]]["name"]) if x.get("ctry") in C else "", e(event(x))] for _, _, x in cal], "cal") + "</section>"

    # Italy keeps its steps in the course stages and its living part in a file of its own
    it, liv = X["italiya"], load("living")
    out += chapter("italiya", "Italiya", it["lead"])
    out += "<div class='note'><p>Elchixona, DoV va viza qadamlari O'zbekistonda yashovchilar uchun yozilgan (Toshkentdagi elchixona). Boshqa davlatda yashasangiz, o'z davlatingizdagi Italiya elchixonasi tartibini oling.</p></div>"
    out += "<h2>Kirish yo'llari</h2>" + "".join(f"<h4>{e(p['title'])}</h4>{paras(p['text'])}" for p in it["paths"])
    out += "<h2>Davlatingiz bo'yicha qoida</h2>" + table(["Davlat", "Qoida"], [[f"<b>{e(r['country'])}</b>", e(r["rule"])] for r in it["rules"]], "rules") + f"<p>{e(it['accessNote'])}</p>"
    out += "".join(f"<h2>{e(s['info']['title'])}</h2>" + ul(s["info"]["lines"]) for s in it["stats"])
    out += "".join(f"<h2>{e(s['title'])}</h2>" + "".join(block(b) for b in s["blocks"]) for s in it["sections"][:3])
    out += steps(STAGES)
    out += "<h2>Viloyat stipendiyasi (DSU)</h2>" + "".join(f"<h4>{e(v['title'])}</h4>{ul(v['lines'])}" for v in dsu["statInfo"].values())
    g = dsu["guidesCommon"]
    out += f"<h3>{e(g['title'])}</h3>{ul(g['items'], 'check')}<h4>Qoidalar</h4>{ul(g['rules'])}"
    out += "<h3>Viloyat idoralari</h3>" + table(["Viloyat", "Idora", "Muddat", "Summa"], [[f"<b>{e(a['region'])}</b>", link(a["name"], a.get("url")), e(a.get("deadline")), e(a.get("amount") or a.get("note"))] for a in dsu["agencies"]], "dsu")
    out += "<h3>Universitetlarning o'z stipendiyalari</h3>" + "".join(f"<p><b>{e(x['title'])}.</b> {e(x['text'])} {link(host(x['url']), x['url'])}</p>" for x in dsu["uniScholarships"])
    out += living(liv)
    un = load("universities")
    out += unis(un if isinstance(un, list) else next(v for v in un.values() if isinstance(v, list)), "Bu reyting emas: biz tanlagan asosiy universitetlar. Kontrakt odatda oila daromadiga qarab hisoblanadi.", True)
    nol = load("noldan")
    out += "<h2>Eng ko'p uchraydigan xatolar</h2>" + ul(nol["mistakes"]) + sources(it.get("sources", []) + nol["sources"] + liv["sources"]) + "</section>"

    for cid in ("germaniya", "vengriya", "buyuk-britaniya", "turkiya"):
        x = X[cid]
        out += chapter(cid, C[cid]["name"], x["lead"]) + f'<div class="note"><p><b>Bir gapda:</b> {e(x["inOne"])}</p></div>'
        if x.get("notice"):
            out += f'<div class="note warn">{paras(x["notice"])}</div>'
        out += "<h2>Kirish yo'llari</h2>" + "".join(f"<h4>{e(p['title'])}</h4>{paras(p['text'])}" for p in x["paths"])
        if x.get("rules"):
            out += "<h2>Davlatingiz bo'yicha qoida</h2>" + table(["Davlat", "Qoida"], [[f"<b>{e(r['country'])}</b>", e(r["rule"])] for r in x["rules"]], "rules") + f"<p>{e(x['accessNote'])}</p>"
        if x.get("partners"):
            out += "<h2>Davlatingizdagi yuboruvchi tashkilot</h2>" + table(["Davlat", "Tashkilot", "Izoh"], [[f"<b>{e(r['country'])}</b>", e(r["body"]), e(r["note"])] for r in x["partners"]]) + f"<p>{e(x['partnersNote'])}</p>"
        out += numbers(x) + steps(x["steps"])
        if x.get("docsNote"):
            out += f'<div class="note">{paras(x["docsNote"])}</div>'
        if x.get("kollegs"):
            out += "<h2>Studienkolleglar</h2>" + paras(x["kollegIntro"]) + ul([f"{k['code']}: {k['text']}" for k in x["kollegCourses"]])
            out += table(["Studienkolleg", "Shahar", "Kurslar"], [[link(k["official"], k["web"]), e(k["city"]), e(k["courses"])] for k in x["kollegs"]]) + paras(x["kollegNote"])
        if x.get("order"):
            o, names = x["order"], {u["id"]: u["short"] for u in x["unis"]}
            out += f"<h2>{e(o['title'])}</h2>" + paras(o["lead"]) + table(["", "Universitet", "Talab", "Kontrakt", "Ariza oynasi"], [[str(i), f"<b>{e(names[r['id']])}</b>", e(r["req"]), e(r["fee"]), e(r["win"])] for i, r in enumerate(o["rows"], 1)]) + ul(o["tips"]) + paras(o["note"])
        out += "".join(f"<h2>{e(s['title'])}</h2>" + "".join(block(b) for b in s["blocks"]) for s in x["sections"])
        out += grants(x["scholarships"]) + living(x["living"]) + unis(x["unis"], x["uniNote"])
        out += sources(x["sources"] + x["uniSources"] + x["living"]["sources"]) + "</section>"

    out += chapter("dsu", "Ilova: Italiya viloyatlarida stipendiya hujjatlari", "2026/27 qoidalari. Yangi e'lonlar odatda iyun–sentyabrda chiqadi: raqam va muddatni yangi bandodan qayta tekshiring.")
    for g in dsu["guides"]:
        out += f"<h2>{e(g['region'])}: {e(g['agency'])}</h2>" + table(["", ""], [["Universitetlar", e(g.get("unis"))], ["Muddat", e(g.get("deadline"))], ["Summa", e(g.get("amount"))]], "facts")
        out += "<h4>Oila hujjatlari</h4>" + ul(g.get("docs") or [], "check") + "<h4>Qoidalar</h4>" + ul(g.get("rules") or [])
        out += '<p class="lnk">' + ", ".join(link(s["label"], s["url"]) for s in g.get("sources") or []) + "</p>"
    out += "</section>"
    out += chapter("lugat", "Lug'at", "Italiya jarayonida uchraydigan atamalar.") + table(["Atama", "Ma'nosi"], [[f"<b>{e(x['term'])}</b>", e(x["def"])] for x in load("guide")["glossary"]]) + "</section>"

    return frame(out, pages, "Chet elda o'qish: to'liq qo'llanma", "Italiya, Germaniya, Vengriya, Buyuk Britaniya va Turkiya. Yo'l tanlashdan chet eldagi birinchi haftalargacha.",
                 "1-bobda umumiy tartib va davlatlar solishtirilgan. Keyin faqat o'zingiz tanlagan davlat bobini boshidan oxirigacha o'qing: qadamlar vaqt tartibida.")


def frame(out, pages, title, sub, how, where="har bobning oxirida rasmiy manbalar bor"):
    toc = "".join(f'<li><a href="#{i}"><span>{e(t)}</span><span class="pn">{pages.get(i, "")}</span></a></li>' for i, t in CHAPTERS)
    with open(os.path.join(ROOT, "media", "favicon.svg"), encoding="utf-8") as f:
        mark = f.read()
    date = TODAY.strftime("%d.%m.%Y")
    return f"""<!DOCTYPE html><html lang="uz"><head><meta charset="utf-8"><title>Uniroad: {e(title)}</title><style>{CSS}</style></head><body>
<section class="cover"><div class="mark">{mark}<b>Uniroad</b></div><h1>{e(title)}</h1><p>{e(sub)}</p><p class="d">{date} holati</p></section>
<section class="toc"><h1>Mundarija</h1><ol>{toc}</ol>
<div class="note"><p><b>Qanday foydalaniladi.</b> {e(how)}</p>
<p><b>Ma'lumot qayerdan.</b> Matn Uniroad saytining tekshirilgan ma'lumotidan olingan, {e(where)}. Bu kafolat emas: qabul va viza qarorini universitet va elchixona chiqaradi. Narx va muddat har yili o'zgaradi, topshirishdan oldin rasmiy sahifani oching. Jadvalda 2027 sanasi ko'rinmasa, universitet uni hali e'lon qilmagan yoki rasmiy sahifadan topilmagan.</p></div></section>
{out}</body></html>"""


CSS = """
@page{size:A4;margin:18mm 16mm 18mm}
@page :first{margin:0}
""" + "".join(
    f"@font-face{{font-family:L;font-weight:{w};src:url(file://{ROOT}/media/fonts/lato-{s}-{w}-normal.woff2);unicode-range:{r}}}"
    for w in (400, 700, 900) for s, r in (("latin-ext", "U+0100-02BA,U+02BD-02C5,U+1E00-1EFF,U+20A0-20AB,U+20AD-20C0"), ("latin", "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+2000-206F,U+20AC,U+2122,U+2212"))) + "".join(
    f"@font-face{{font-family:L;font-weight:{w};src:url(file://{ROOT}/scripts/fonts/lato2-{w}.woff2);unicode-range:U+0100-024F,U+02BB-02BC,U+0400-04FF,U+1E00-1EFF,U+20B8,U+20BA,U+2116,U+2190-2193,U+2248,U+2264-2265}}" for w in (400, 700, 900)) + """
*{box-sizing:border-box}body{margin:0;font:10.5pt/1.5 L,sans-serif;color:#14283F}
a{color:#00655f;text-decoration:none}p{margin:0 0 6pt;orphans:3;widows:3}
.cover{height:297mm;padding:34mm 24mm;background:#14283F;color:#fff;display:flex;flex-direction:column;-webkit-print-color-adjust:exact}
.cover .mark{display:flex;align-items:center;gap:10pt;font-size:20pt}.cover svg{width:44pt;height:44pt}.cover h1{margin:auto 0 12pt;font:900 40pt/1.12 L;max-width:150mm}.cover p{font-size:15pt;line-height:1.5;max-width:140mm;margin:0}.cover .d{margin-top:14pt;color:#9FD6D1}
.toc{break-before:page}.toc ol{margin:0 0 20pt;padding:0;list-style:none}.toc li a{display:flex;justify-content:space-between;gap:12pt;padding:8pt 0;border-bottom:.6pt solid #d6dfe0;color:#14283F;font-size:12.5pt}.pn{font-weight:700}
.ch{break-before:page}h1{margin:0 0 8pt;font:900 25pt/1.2 L}.lead{font-size:12.5pt;color:#44566b;margin-bottom:12pt}
h2{margin:17pt 0 7pt;padding-top:9pt;border-top:1.4pt solid #007F78;font:900 16pt/1.3 L}h3{margin:14pt 0 3pt;font:700 12.8pt/1.35 L}h4{margin:9pt 0 3pt;font:700 10.8pt/1.4 L}h1,h2,h3,h4{break-after:avoid}
.grp{margin:6pt 0 2pt;font-weight:700;font-size:9.8pt;break-after:avoid}.when{break-after:avoid;margin:0 0 5pt;color:#00655f;font-weight:700;font-size:9.8pt}
ul,ol{margin:0 0 7pt;padding-left:16pt}li{margin:0 0 2.6pt;break-inside:avoid}li::marker{color:#007F78;font-weight:700}
ul.check{list-style:none;padding-left:0}ul.check li{padding-left:16pt;position:relative}ul.check li::before{content:"";position:absolute;left:0;top:3pt;width:8pt;height:8pt;border:1pt solid #007F78;border-radius:2pt}
.note{margin:6pt 0 9pt;padding:8pt 11pt 3pt;background:#E9F4F3;border-radius:5pt;break-inside:avoid;-webkit-print-color-adjust:exact}.note.warn{background:#FBEEDD}
table{width:100%;margin:4pt 0 10pt;border-collapse:collapse;font-size:9.3pt;line-height:1.42;table-layout:fixed;overflow-wrap:anywhere}th{text-align:left;padding:5pt 6pt;background:#14283F;color:#fff;font-weight:700;-webkit-print-color-adjust:exact}td{padding:5pt 6pt;vertical-align:top;border-bottom:.6pt solid #d6dfe0}tr{break-inside:avoid}thead{display:table-header-group}
.facts thead,.kv thead{display:none}.facts td:first-child{width:30mm;color:#44566b}.kv td:first-child{width:46mm}.wide{font-size:8.2pt;line-height:1.36}.wide th:first-child{width:46mm}.wide td{padding:4pt 5pt}
.uni th:nth-child(1){width:44mm}.uni th:nth-child(2){width:31mm}.uni th:nth-child(3){width:44mm}.cal th:nth-child(1){width:38mm}.cal th:nth-child(2){width:30mm}.rules th:first-child{width:28mm}
.num{break-inside:avoid}.lnk{font-size:9.8pt}.src{font-size:9.4pt}.src span{color:#5c6d80}
"""

PRINT = """
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage();
await p.goto('file://'+process.argv[1]);await p.evaluate(()=>document.fonts.ready);
await p.pdf({path:process.argv[2],preferCSSPageSize:true,printBackground:true,outline:true,tagged:true,displayHeaderFooter:true,headerTemplate:'<span></span>',
footerTemplate:'<div style="width:100%;padding:0 16mm;font:8pt sans-serif;color:#5c6d80;display:flex;justify-content:space-between"><span>Uniroad</span><span class="pageNumber"></span></div>'});await b.close()})()
"""


def render(pages, make, pdf):
    src = pdf[:-4] + ".html"
    with open(src, "w", encoding="utf-8") as f:
        f.write(localize(make(pages)))
    subprocess.run(["node", "-e", PRINT, src, pdf], check=True)
    os.remove(src)
    return subprocess.run(["pdftotext", "-layout", pdf, "-"], check=True, capture_output=True, text=True).stdout.split("\f")


def find(text):
    """a chapter starts on the page whose first line is its title"""
    got = {}
    for cid, title in CHAPTERS:
        for n, page in enumerate(text, 1):
            first = " ".join(page.split())
            if n > 2 and first.replace("’", "'").startswith(html.unescape(tr(title))):
                got.setdefault(cid, n)
    missing = [c for c, _ in CHAPTERS if c not in got]
    if missing:
        raise SystemExit(f"chapter page not found: {missing}")
    return got


def publish(make, pdf):
    os.makedirs(OUT, exist_ok=True)
    pages = find(render({}, make, pdf))
    text = render(pages, make, pdf)
    if find(text) != pages:
        raise SystemExit("page numbers moved between the two passes")
    left = [x for x in ("{{", "None", "undefined") if any(x in p for p in text)]
    if MISS:
        with open(pdf[:-4] + ".miss.txt", "w", encoding="utf-8") as f:
            f.write("\n".join(sorted(MISS)))
    print(pdf, len([p for p in text if p.strip()]), "bet", "| boblar:", pages, "| shubhali matn:", left or "yo'q")


if __name__ == "__main__":
    publish(build, PDF)
