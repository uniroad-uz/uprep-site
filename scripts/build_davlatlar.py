"""A separate printable guide for each country, from the first decision to the time after graduation.

    python3 scripts/build_davlatlar.py              all five (side by side)
    python3 scripts/build_davlatlar.py turkiya      one of them
    QLANG=ru python3 scripts/build_davlatlar.py     in Russian; also kk (Kazakh) and tg (Tajik)

    ->  dist/qollanma/uniroad-1-Italiya.pdf ... uniroad-5-Turkiya.pdf   (uniroad-1-Italiya-ru.pdf ...)

A translation takes the content from content/<lang>/ and the guide's own sentences from scripts/qollanma_<lang>.json;
what is still without a translation is listed in dist/qollanma/*.miss.txt (names of programmes and towns are expected there).

The site's own data (content/): steps, scholarships, universities and content/viza.json (visa by country
of residence, papers, refusal, renewal, the time after graduation, what could not be found).
scripts/qollanma_extra.py adds the cost table. The chapter of programmes (last day, price, language) comes from
content/itprog.json, deprog.json, htprog.json and courses.json.
"""
import os
import re
import subprocess
import sys

import build_qollanma as q
from build_qollanma import C, X, STAGES, block, chapter, e, last_day, link, host, ol, paras, table, ul
from qollanma_extra import COST, FILES

VIZA = q.load("viza")
E = VIZA["countries"]


# a chapter whose last page would hold only a line or two is set a little tighter
SQUEEZE = {"italiya": ["shart"], "germaniya": ["qadam", "viza", "hayot"], "buyuk-britaniya": ["qadam", "viza"], "turkiya": ["qadam"]}


def tight(size, leading, pad, ids):
    return "".join(f"#{i}{{font-size:{size}pt;line-height:{leading}}}#{i} td{{padding:{pad}mm 2mm}}" + (f"#{i} li{{margin-bottom:.6mm}}" if size < 9.5 else "") for i in ids)


def mid(*ids):
    return tight(9.7, 1.38, 1.2, ids)


def small(*ids):
    return tight(9.4, 1.33, 1, ids)


# the translations run longer, each in its own places
_ROW = "#dastur .prog td{line-height:1.27}"
TIGHT = {
    "ru": {"germaniya": mid("viza") + _ROW, "buyuk-britaniya": small("viza"), "turkiya": mid("qadam")},
    "kk": {"germaniya": mid("viza") + _ROW + "#dastur .prog td{padding:2.7pt 5pt}", "buyuk-britaniya": small("viza") + mid("stip"), "turkiya": mid("qadam")},
    "tg": {"germaniya": small("viza") + _ROW + "#dastur .prog td{padding:2.7pt 5pt}", "vengriya": mid("viza"), "buyuk-britaniya": small("viza", "stip") + mid("hayot"), "turkiya": mid("qadam", "viza")},
}.get(q.LANG, {})
if q.LANG != "uz":
    SQUEEZE = {**SQUEEZE, "germaniya": ["qadam", "viza", "hayot", "stip"], "buyuk-britaniya": ["qadam", "viza", "hayot"], "turkiya": ["qadam", "viza"]}


def blocks(items):
    return "".join(block(b) for b in items)


def begin(cid, x, items):
    out = chapter("yol", "Butun yo'l bir qarashda", x["lead"])
    if x.get("inOne"):
        out += f'<div class="note"><p><b>Bir gapda:</b> {e(x["inOne"])}</p></div>'
    if x.get("notice"):
        out += f'<div class="note warn">{paras(x["notice"])}</div>'
    out += "<h2>Yo'l xaritasi</h2>" + table(["", "Bosqich", "Qachon"], [[str(i), f"<b>{e(s['title'])}</b>" + (f"<br>{e(s['sub'])}" if s.get("sub") else ""), e(s["when"])] for i, s in enumerate(items, 1)], "road")
    f = C[cid]["facts"]
    out += "<h2>Asosiy raqamlar</h2>" + table(["", "", ""], [[t, f"<b>{e(f[k]['v'])}</b>", e(f[k].get("n"))] for k, t in q.FACT_ROWS], "trio")
    return out + "<h2>Xarajatlar: arizadan birinchi oygacha</h2>" + table(["Nima uchun", "Qancha"], [[e(a), e(b)] for a, b in COST[cid]], "cost") + "</section>"


def fees(r):
    names = {u["id"]: u.get("short") or u["name"] for u in q.load("universities")}
    return "<br><small>Bakalavr kontrakti, yiliga (2026/27, oila daromadi Italiyadan tashqarida): " + e(", ".join(f"{names[f['uni']]} {f['v']}" for f in r["fees"])) + ".</small>" if r.get("fees") else ""


def paths(cid, x):
    out = chapter("shart", "Kim topshira oladi va qaysi yo'l bilan", "Avval o'z holatingizga mos yo'lni tanlang: keyingi hamma qadam shunga bog'liq.")
    out += "".join(f"<h3>{e(p['title'])}</h3>{paras(p['text'])}" for p in x["paths"])
    if x.get("rules"):
        out += "<h2>Davlatingiz bo'yicha qoida</h2>" + table(["Davlat", "Qoida"], [[f"<b>{e(r['country'])}</b>", e(r["rule"]) + fees(r)] for r in x["rules"]], "rules") + f"<p>{e(x['accessNote'])}</p>"
    if x.get("partners"):
        out += "<h2>Davlatingizdagi yuboruvchi tashkilot</h2>" + table(["Davlat", "Tashkilot", "Izoh"], [[f"<b>{e(r['country'])}</b>", e(r["body"]), e(r["note"])] for r in x["partners"]]) + f"<p>{e(x['partnersNote'])}</p>"
    if cid == "italiya":  # the other countries print these under "Asosiy raqamlar" and in their own chapters
        out += "".join(f"<h2>{e(s['info']['title'])}</h2>" + ul(s["info"]["lines"]) for s in x["stats"])
        out += "".join(f"<h2>{e(s['title'])}</h2>" + blocks(s["blocks"]) for s in x["sections"][:3])
    if x.get("kollegs"):
        out += "<h2>Studienkolleglar</h2>" + paras(x["kollegIntro"]) + ul([f"{k['code']}: {k['text']}" for k in x["kollegCourses"]])
        out += table(["Studienkolleg", "Shahar", "Kurslar"], [[link(k["official"], k["web"]), e(k["city"]), e(k["courses"])] for k in x["kollegs"]]) + paras(x["kollegNote"])
    return out + "</section>"


def visa(cid):
    d = E[cid]
    out = chapter("viza", "Viza: davlatingiz bo'yicha to'liq yo'riqnoma", "Qayerga borish, nima olib borish, pulni qanday ko'rsatish va rad javobi kelsa nima qilish.")
    out += "<h2>Qayerga topshirasiz</h2>" + table(["Qayerda yashaysiz", "Qayerga", "To'lov", "Ko'rib chiqish"], [[f"<b>{e(r['country'])}</b>", e(r["place"]), e(r["pay"]), e(r["term"])] for r in d["where"]], "where")
    out += f"<h2>Apostil va tarjima</h2>{paras(d['apo'])}"
    if d["code"]:
        out += table(["Qayerda", "Ta'lim hujjatiga apostil"], [[f"<b>{e(a['country'])}</b>", e(a["text"])] for a in VIZA["apostille"] if a["code"] in d["code"]], "rules")
    return out + "<h2>Hujjatlar, suhbat, javob</h2>" + blocks(d["docs"] + [VIZA["talk"]] + d["refusal"] + [VIZA["fly"]]) + "</section>"


def dates(cid):
    cal = [(last_day(v["date"]), i, v) for i, v in enumerate(q.load("calendar")) if (v.get("ctry") or "italiya") == cid]
    cal = sorted((r for r in cal if r[0] and r[0] >= q.TODAY), key=lambda r: r[:2])
    if not cal:
        return ""
    return chapter("sana", "Yaqin muddatlar", f"{q.TODAY.strftime('%d.%m.%Y')} dan keyingi asosiy sanalar. Har birini rasmiy sahifada qayta tekshiring.") + table(["Sana", "Nima"], [[f"<b>{e(v['date'])}</b>", e(q.event(v))] for _, _, v in cal], "cal2") + "</section>"


def money(v, cur):
    """the price as it is on the site; other currencies also in euro at the rate of the European Central Bank"""
    if not v:
        return ""
    n = f"{float(v):,.0f}".replace(",", " ")
    if cur == "EUR":
        return f"<b>{n} €</b>"
    t = {"GBP": f"£{n}", "USD": f"{n} $", "TRY": f"{n} TL", "HUF": f"{n} Ft"}[cur]
    return f"<b>{t}</b>" + ("" if cur == "GBP" else f" <i>≈ {float(v) / q.site['rates'][cur]:,.0f} €</i>".replace(",", " "))


def day(w):
    """the last day of a programme as (date to show, a line under it): ~ of last year, dd.mm every year, - not known"""
    w = str(w or "")
    if not w or w == "-":
        return "", ""
    if w[0] == "~":
        return "", f"o'tgan yili: {w[1:]}"
    if len(w) == 5:
        d = last_day(f"{w}.{q.TODAY.year}")
        return f"{w}.{q.TODAY.year + (d < q.TODAY)}", "har yili shu kuni"
    return (w, "") if last_day(w) >= q.TODAY else ("", f"tugagan: {w}")


def uk_day(f, x, ucas):
    own = f[7] if len(f) > 7 else ""
    if own:
        return own.rstrip("r"), "tavsiya etilgan kun" if own.endswith("r") else ""
    if f[0] == "b":
        first, last = ucas.split("|")
        last = x.get("db") or last
        return (first, "") if last_day(first) >= q.TODAY else (last, "faqat joy qolsa")
    v, k = (x.get("dm") or "|").split("|")
    if v and v[0] != "~":
        return v, {"g": "umumiy muddat", "r": "tavsiya etilgan kun"}[k]
    return "", {"n": "qat'iy muddat yo'q", "a": "odatda avgust oxirigacha", "w": "hali e'lon qilinmagan" + (f", o'tgan yili: {v[1:]}" if v else ""), "": ""}[k]


def rows_of(cid, i, u):
    """the programmes of one university: level, name, page, (last day, line), price, English, grade"""
    if cid == "buyuk-britaniya":
        J = PROG[cid]
        x = J["unis"].get(i) or {}
        for r in x.get("t", []):
            f = r.split("|")
            yield f[0], f[1], f[6], uk_day(f, x, J["_"]["ucas"]), money(f[2], "GBP"), f[4], f[3]
    elif cid == "germaniya":
        for r in PROG[cid]["unis"].get(i, []):
            f = (r.split("|") + ["", ""])[:8]
            d, n = day(f[6])
            if f[7]:
                n = "; ".join(t for t in (n, f"bahor: {day(f[7])[0]}" if day(f[7])[0] else "") if t)
            fee = "" if not f[2] else "0 €" if f[2].strip("*") == "0" else money(f[2].strip("*"), "EUR") + ("<small>butun dastur</small>" if f[2][-1] == "*" else "")
            yield f[0], f[1], f[5], (d, n), fee, f[4], f[3].replace(".", ",")
    elif cid == "italiya":
        x = PROG[cid]["unis"].get(i) or {}
        en = {tuple(r.split("|")[:2]): r.split("|") for r in x.get("r", [])}
        for r in x.get("p", []):
            f = r.split("|")
            w = x["w"][f[2]].split("|")
            left = [m for m in (re.match(r"([~+]?)(.*)-(.+)$", k) for k in w[0].split(";")) if last_day(m[3]) >= q.TODAY]
            if not left:
                continue
            a, z = left[0], left[-1]
            n = {"~": "taxminiy sana", "+": "faqat joy qolsa"}.get(a[1], "")
            if len(left) > 1:
                n = "; ".join(t for t in (n, f"eng oxirgisi {z[3]}" + (", joy qolsa" if z[1] == "+" and a[1] != "+" else "")) if t)
            o = en.get((f[0], f[1])) or [""] * 6
            lang = o[2] or "B2"
            name, src = f[1].split("@")[0], (f[3] if len(f) > 3 and f[3] else w[2] if len(w) > 2 and w[2] else x["src"])
            page = next((p.get("url") for p in u.get("programmes", []) if p["name"] == name and (len(f[1].split("@")) < 2 or f[1].split("@")[1] in str(p.get("url")))), "")
            yield f[0], name, page or src, (a[3], n), "", lang, ""
    else:
        x = PROG[cid]["unis"].get(i) or {}
        for r in x.get("p", []):
            f = (r.split("|") + [""] * 3)[:5]
            v = (f[2].split() + ["", ""])[:2]
            yield f[0], f[1], f[3], day(f[4] or x.get("dl")), money(v[0], v[1] or x["cur"]), "", ""


HEADS = {"italiya": ["Eng yaqin oxirgi kun", "Ingliz tili"], "germaniya": ["Oxirgi kun", "O'qish puli, semestriga", "Ingliz tili", "Diplom bahosi"],
         "vengriya": ["Oxirgi kun", "Narxi, yiliga"], "turkiya": ["Narxi, yiliga"], "buyuk-britaniya": ["Oxirgi kun", "Narxi, yiliga", "IELTS", "Kirish bahosi"]}
ABOUT = {"italiya": "muddat va til talabi", "germaniya": "muddat, narx va talab", "vengriya": "muddat va narx", "turkiya": "narxlar", "buyuk-britaniya": "muddat, narx va talab"}
LEVELS = [("b", "Bakalavr"), ("c", "Yagona sikl (5–6 yil)"), ("m", "Magistratura")]
PNOTE = {
    "italiya": ["Bu yerda faqat 2027/28 muddati rasmiy sahifada topilgan dasturlar bor. Sana Yevropa Ittifoqidan tashqarida yashab, vizaga topshiradiganlar uchun. Qolgan dasturlarning muddati saytda, universitet sahifasida.",
                "Kontrakt oila daromadiga qarab hisoblanadi: universitetlar jadvaliga qarang. «IELTS 6.0» kabi yozuv: dastur B2 dan aniq ball so'raydi. «B2»: aniq ball ko'rsatilmagan, odatda IELTS 5.5–6.0.",
                "Eng yaqin muddatga ulgurmasangiz, keyingi oyna ochilishi mumkin: eng oxirgi sanasi yoniga yozilgan. Viza uchun vaqt kerak, shuning uchun birinchi oynalarni tanlang."],
    "germaniya": ["Muddat 2027-yil kuzida boshlanadigan o'qish uchun, Yevropa Ittifoqidan tashqaridagi fuqarolarga. Narx faqat o'qish puli, bir semestr uchun; semestr to'lovi alohida. «Bahor»: bahorda boshlash uchun oxirgi kun.",
                  "B2 IELTS bo'yicha 5.5–6.5, C1 esa 7.0–8.0 ga to'g'ri keladi. Diplom bahosi nemis shkalasida: 1,0 eng yaxshi, 4,0 eng past o'tish bahosi."],
    "vengriya": ["Narx bir o'quv yili uchun, Yevropa Ittifoqidan tashqaridagi talabaga. Stipendium Hungaricum bilan o'qisangiz, bu pul to'lanmaydi, uning muddati ham boshqa: 1.02.2027, 14:00 (CET)."],
    "turkiya": ["Narx bir o'quv yili uchun, xorijlik talabaga. Ko'p universitet 2027/28 narxi va muddatini hali e'lon qilmagan: qaysi yil narxi va 2026-yilda ariza qachon ochilgani universitet nomi yonida."],
    "buyuk-britaniya": ["Narx 2027/28 o'quv yili, chet ellik talaba uchun. Har universitetning asosiy kurslari berilgan, to'liq ro'yxat saytda.",
                        "Bakalavr: UCAS'ning asosiy muddatigacha topshirilgan arizalar teng ko'rib chiqiladi, keyin faqat joy qolgan kurslarga qabul qilinadi (oxirgi sanasi universitet nomi ostida). «Umumiy muddat»: universitetning viza kerak bo'lgan talabalarga umumiy muddati, ayrim kurslar ertaroq yopiladi.",
                        "* universitetning umumiy ingliz tili talabi: ayrim kurslarda balandroq bo'lishi mumkin. AAB, BBC: A-level baholari. 2:1 va 2:2: Britaniya diplomining baho darajalari, 2:1 yuqoriroq."],
}
PROG = {k: q.load(n) for k, n in (("italiya", "itprog"), ("germaniya", "deprog"), ("vengriya", "htprog"), ("turkiya", "htprog"), ("buyuk-britaniya", "courses"))}


def programmes(cid, un):
    """every programme whose price or last day is known, by university; the name opens its official page"""
    H, body, total, cols = HEADS[cid], "", 0, len(HEADS[cid]) + 1
    keep = [0, 2] if cid == "italiya" else list(range(len(H)))
    for u in un:
        rows = list(rows_of(cid, u.get("rid") or u["id"], u))
        if not rows:
            continue
        total += len(rows)
        y = (PROG[cid]["unis"].get(u["id"]) or {}) if cid in ("vengriya", "turkiya") else {}
        year = ", ".join(t for t in (f"{y['y']} narxi" if y.get("y") else "", f"ariza: {u['dueNote']}" if cid == "turkiya" and u.get("dueNote") else "") if t)
        year = f" <span>{e(year)}</span>" if year else ""
        body += f'<tr class="pu"><th colspan="{cols}">{e(u.get("short") or u.get("official") or u["name"])}{year}</th></tr>'
        for k, name in LEVELS:
            part = [r for r in rows if r[0] == k]
            if part:
                x = PROG[cid]["unis"].get(u["id"]) or {}
                ucas = f' <span>UCAS, joy qolsa {x.get("db") or PROG[cid]["_"]["ucas"].split("|")[1]} gacha</span>' if cid == "buyuk-britaniya" and k == "b" else ""
                body += f'<tr class="pl"><td colspan="{cols}">{name}{ucas}</td></tr>'
            for _, n, page, (d, line), *rest in part:
                due = (f"<b>{e(d)}</b>" if d else "" if line else "topilmadi") + (f"<small>{e(line)}</small>" if line else "")
                cells = [rest[0] or "–"] if cid == "turkiya" else [due] + [rest[i - 1] or "–" for i in keep[1:]]
                body += f"<tr><td>{link(n, page)}</td>" + "".join(f"<td>{c}</td>" for c in cells) + "</tr>"
    size = f"{total:,}".replace(",", " ")
    head = "".join(f"<th>{e(h)}</th>" for h in ["Kurs" if cid == "buyuk-britaniya" else "Dastur"] + H)
    note = PNOTE[cid] + ([f"≈ belgisi: Yevropa Markaziy bankining {q.site['rates']['day']} kursi bo'yicha evroda."] if "<i>≈" in body else []) + ["«Topilmadi» yoki «–»: rasmiy sahifada aniq javob topmadik, universitetdan so'rang."]
    return chapter("dastur", f"Dasturlar: {ABOUT[cid]} ({size} ta)", "Ingliz tilidagi dasturlar universitetlar bo'yicha. Nomini bossangiz, rasmiy sahifasi ochiladi: topshirishdan oldin sanani o'sha yerda tekshiring.") + ul(note) + f'<table class="prog p{len(H)}"><thead><tr>{head}</tr></thead><tbody>{body}</tbody></table></section>'


def end(cid, items, links):
    d = E[cid]
    out = chapter("belgi", "Yakuniy ro'yxat va manbalar", "Har bir bosqichni tugatgach belgilang. Belgi qo'yilmagan joy qolsa, o'sha bosqichga qayting.")
    out += ul([f"{s['title']}: {s['when']}" for s in items], "check")
    out += "<h2>Nimani topmadik</h2><p>Bularni taxmin qilib yozmadik. Topshirishdan oldin o'zingiz so'rab aniqlang.</p>" + ul(d["gaps"])
    out += "<h2>Viza va yashash bo'yicha manbalar</h2><p>Hammasi 24.12.2026 da ko'rildi. «O'qildi»: rasmiy sahifaning o'zi ochildi. «Qidiruv nusxasi»: sahifa dasturlarga yopiq, matn qidiruv tizimidagi nusxasidan olindi, shuning uchun uni o'zingiz yana oching.</p>"
    out += "<ul class='src'>" + "".join(f"<li>{link(a, u)} <span>{e(host(u))}, {'o&#x27;qildi' if k == 'page' else 'qidiruv nusxasi'}</span></li>" for a, u, k in ((x["label"], x["url"], x["kind"]) for x in d["sources"] + VIZA["apostilleSources"])) + "</ul>"
    seen, rest = set(), []
    for s in links:
        if s.get("url") and s["url"] not in seen:
            seen.add(s["url"]); rest.append(s)
    return out + q.sources(rest).replace("Rasmiy manbalar", "Universitet, stipendiya va hayot bo'yicha manbalar") + "</section>"


def build(cid, pages):
    q.CHAPTERS.clear()
    x, it = X[cid], cid == "italiya"
    items = STAGES if it else x["steps"]
    out = begin(cid, x, items) + paths(cid, x)
    out += chapter("qadam", "Bosqichma-bosqich: 0 dan talabalikkacha", "Qadamlar vaqt tartibida. Har birida nima qilish, qaysi hujjat kerak va ko'p uchraydigan xatolar yozilgan.")
    out += q.steps(items).replace("<h2>Bosqichma-bosqich</h2>", "", 1)
    if x.get("docsNote"):
        out += f'<div class="note">{paras(x["docsNote"])}</div>'
    out += "</section>" + visa(cid)

    liv = q.load("living") if it else x["living"]
    out += chapter("hayot", "Kelgandan keyin: yashash, o'qish va diplomdan keyin", "Uy, firibgarlardan saqlanish, tibbiyot, ish, ruxsatnomani uzaytirish va diplomdan keyingi yo'llar.")
    out += "<h2>Ruxsatnoma, ish va diplomdan keyin</h2>" + blocks(E[cid]["after"]) + q.living(liv)
    if not it:
        out += "".join(f"<h2>{e(s['title'])}</h2>" + blocks(s["blocks"]) for s in x["sections"])
    out += "</section>"

    out += chapter("stip", "Stipendiyalar", "Har bir stipendiya uchun: summa, kimga, qachon, qanday topshiriladi.")
    if it:
        dsu = q.dsu
        g = dsu["guidesCommon"]
        out += "<h2>Viloyat stipendiyasi (DSU)</h2>" + "".join(f"<h4>{e(v['title'])}</h4>{ul(v['lines'])}" for v in dsu["statInfo"].values())
        out += f"<h3>{e(g['title'])}</h3>{ul(g['items'], 'check')}<h4>Qoidalar</h4>{ul(g['rules'])}"
        out += "<h3>Viloyat idoralari</h3>" + table(["Viloyat", "Idora", "Muddat", "Summa"], [[f"<b>{e(a['region'])}</b>", link(a["name"], a.get("url")), e(a.get("deadline")), e(a.get("amount") or a.get("note"))] for a in dsu["agencies"]], "dsu")
        out += "<h2>Universitetlarning o'z stipendiyalari</h2>" + "".join(f"<p><b>{e(v['title'])}.</b> {e(v['text'])} {link(host(v['url']), v['url'])}</p>" for v in dsu["uniScholarships"])
        out += "<h2>Viloyatlar bo'yicha hujjatlar</h2><p>2026/27 qoidalari. Yangi e'lonlar odatda iyun–sentyabrda chiqadi.</p>"
        for g in dsu["guides"]:
            out += f"<h3>{e(g['region'])}: {e(g['agency'])}</h3>" + table(["", ""], [[t, e(g[k])] for t, k in (("Universitetlar", "unis"), ("Muddat", "deadline"), ("Summa", "amount")) if g.get(k)], "facts")
            out += "<h4>Oila hujjatlari</h4>" + ul(g.get("docs") or [], "check") + "<h4>Qoidalar</h4>" + ul(g.get("rules") or [])
            out += '<p class="lnk">' + ", ".join(link(s["label"], s["url"]) for s in g.get("sources") or []) + "</p>"
    else:
        out += q.grants(x["scholarships"]).replace("<h2>Stipendiyalar</h2>", "", 1)
    out += "</section>"

    un = q.load("universities") if it else x["unis"]
    un = un if isinstance(un, list) else next(v for v in un.values() if isinstance(v, list))
    out += chapter("uni", f"Universitetlar: {len(un)} ta", "Kontrakt, talab va muddat. Nomini bossangiz, rasmiy sayti ochiladi.")
    body = q.unis(un, "Bu reyting emas: biz tanlagan asosiy universitetlar. Kontrakt odatda oila daromadiga qarab hisoblanadi." if it else x["uniNote"], it)
    out += body.replace(f"<h2>Universitetlar ({len(un)} ta)</h2>", "", 1)
    if x.get("order"):
        o, names = x["order"], {u["id"]: u["short"] for u in x["unis"]}
        out += f"<h2>{e(o['title'])}</h2>" + paras(o["lead"]) + table(["", "Universitet", "Talab", "Kontrakt", "Ariza oynasi"], [[str(i), f"<b>{e(names[r['id']])}</b>", e(r["req"]), e(r["fee"]), e(r["win"])] for i, r in enumerate(o["rows"], 1)], "order") + ul(o["tips"]) + paras(o["note"])
    out += "</section>" + programmes(cid, un) + dates(cid)
    if it:
        nol = q.load("noldan")
        out += chapter("xato", "Eng ko'p uchraydigan xatolar", "Boshqalar xatosidan o'rganing: bularning hammasi haqiqiy hayotda takrorlanadi.") + ul(nol["mistakes"]) + "</section>"
        out += chapter("lugat", "Lug'at", "Italiya jarayonida uchraydigan atamalar.") + table(["Atama", "Ma'nosi"], [[f"<b>{e(v['term'])}</b>", e(v["def"])] for v in q.load("guide")["glossary"]], "rules") + "</section>"
        links = x.get("sources", []) + nol["sources"] + liv["sources"]
    else:
        links = x["sources"] + x["uniSources"] + liv["sources"]
    out += end(cid, items, links)
    out = "<style>" + "".join(f"#{i}{{font-size:10pt;line-height:1.43}}#{i} h2{{margin-top:13pt}}#{i} h3{{margin-top:11pt}}#{i} h4{{margin-top:7pt}}" for i in SQUEEZE.get(cid, [])) + TIGHT.get(cid, "") + "</style>" + out
    name = C[cid]["name"]
    return q.frame(out, pages, f"{name}: 0 dan diplomgacha", "Yo'l tanlash, ariza, stipendiya, viza, kelgandan keyingi ishlar va diplomdan keyingi yo'llar. O'zbekiston, Qozog'iston, Tojikiston va Turkiyadan topshiruvchilar uchun.",
                   "Avval «Butun yo'l bir qarashda» bobini o'qing va o'z yo'lingizni tanlang. Keyin qadamlarni tartib bilan bajaring; viza bobida o'zingiz yashaydigan davlat qatoriga qarang.",
                   "viza va yashash bo'limi 24.12.2026 da alohida tekshirilgan. Rasmiy manbalar va topilmagan narsalar ro'yxati oxirgi bobda")


q.CSS += """
.road th:first-child{width:9mm}.road th:last-child{width:58mm}.trio thead{display:none}.trio td:nth-child(1){width:40mm;color:#44566b}.trio td:nth-child(2){width:50mm}
.cost th:first-child{width:62mm}.where th:nth-child(1){width:26mm}.where th:nth-child(3){width:41mm}.where th:nth-child(4){width:35mm}.cal2 th:first-child{width:48mm}.order th:first-child{width:11mm}
.prog{font-size:8.4pt;line-height:1.3}.prog td{padding:3pt 5pt}.prog small,.road small{display:block;font-size:7.5pt;color:#5c6d80}.prog td:first-child a{color:#14283F}
.prog i{font-style:normal;color:#5c6d80;white-space:nowrap}.p1 th:nth-child(2){width:52mm}.p2 th:nth-child(2){width:46mm}.p2 th:nth-child(3){width:38mm}.p4 th:nth-child(2){width:38mm}.p4 th:nth-child(3){width:25mm}.p4 th:nth-child(4){width:22mm}.p4 th:nth-child(5){width:24mm}
.pu th{padding:9pt 5pt 3pt;background:none;color:#14283F;font:900 11pt/1.3 L;border-bottom:1.2pt solid #007F78}.pu span{font:400 8.4pt L;color:#5c6d80}.pl span{font-weight:400;color:#5c6d80}.pl td{padding:4pt 5pt 2pt;border:0;color:#00655f;font-weight:700}.pu,.pl{break-after:avoid}
#lugat table{font-size:8.7pt}#lugat td{padding:4pt 6pt}
"""

if __name__ == "__main__":
    ids = sys.argv[1:]
    if ids and ids[0] in E:
        q.publish(lambda p: build(ids[0], p), os.path.join(q.OUT, f"uniroad-{FILES[ids[0]]}{'' if q.LANG == 'uz' else '-' + q.LANG}.pdf"))
    else:
        runs = [subprocess.Popen([sys.executable, __file__, c]) for c in E]
        sys.exit(max(r.wait() for r in runs))
