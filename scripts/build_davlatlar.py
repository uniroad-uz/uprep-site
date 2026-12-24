"""A separate printable guide for each country, from the first decision to the time after graduation.

    python3 scripts/build_davlatlar.py              all five (side by side)
    python3 scripts/build_davlatlar.py turkiya      one of them

    ->  dist/qollanma/uniroad-1-Italiya.pdf ... uniroad-5-Turkiya.pdf

The site's own data (content/): steps, scholarships, universities and content/viza.json (visa by country
of residence, papers, refusal, renewal, the time after graduation, what could not be found).
scripts/qollanma_extra.py adds the cost table.
"""
import os
import subprocess
import sys

import build_qollanma as q
from build_qollanma import C, X, STAGES, block, chapter, e, last_day, link, host, ol, paras, table, ul
from qollanma_extra import COST, FILES

VIZA = q.load("viza")
E = VIZA["countries"]


# a chapter whose last page would hold only a line or two is set a little tighter
SQUEEZE = {"italiya": ["shart"], "germaniya": ["qadam", "viza"], "buyuk-britaniya": ["qadam"], "turkiya": ["qadam"]}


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
    out += "</section>" + dates(cid)
    if it:
        nol = q.load("noldan")
        out += chapter("xato", "Eng ko'p uchraydigan xatolar", "Boshqalar xatosidan o'rganing: bularning hammasi haqiqiy hayotda takrorlanadi.") + ul(nol["mistakes"]) + "</section>"
        out += chapter("lugat", "Lug'at", "Italiya jarayonida uchraydigan atamalar.") + table(["Atama", "Ma'nosi"], [[f"<b>{e(v['term'])}</b>", e(v["def"])] for v in q.load("guide")["glossary"]], "rules") + "</section>"
        links = x.get("sources", []) + nol["sources"] + liv["sources"]
    else:
        links = x["sources"] + x["uniSources"] + liv["sources"]
    out += end(cid, items, links)
    out = "<style>" + "".join(f"#{i}{{font-size:10pt;line-height:1.43}}#{i} h2{{margin-top:13pt}}#{i} h3{{margin-top:11pt}}#{i} h4{{margin-top:7pt}}" for i in SQUEEZE.get(cid, [])) + "</style>" + out
    name = C[cid]["name"]
    return q.frame(out, pages, f"{name}: 0 dan diplomgacha", "Yo'l tanlash, ariza, stipendiya, viza, kelgandan keyingi ishlar va diplomdan keyingi yo'llar. O'zbekiston, Qozog'iston, Tojikiston va Turkiyadan topshiruvchilar uchun.",
                   "Avval «Butun yo'l bir qarashda» bobini o'qing va o'z yo'lingizni tanlang. Keyin qadamlarni tartib bilan bajaring; viza bobida o'zingiz yashaydigan davlat qatoriga qarang.",
                   "viza va yashash bo'limi 24.12.2026 da alohida tekshirilgan. Rasmiy manbalar va topilmagan narsalar ro'yxati oxirgi bobda")


q.CSS += """
.road th:first-child{width:9mm}.road th:last-child{width:58mm}.trio thead{display:none}.trio td:nth-child(1){width:40mm;color:#44566b}.trio td:nth-child(2){width:50mm}
.cost th:first-child{width:62mm}.where th:nth-child(1){width:26mm}.where th:nth-child(3){width:41mm}.where th:nth-child(4){width:35mm}.cal2 th:first-child{width:48mm}.order th:first-child{width:11mm}
#lugat table{font-size:8.7pt}#lugat td{padding:4pt 6pt}
"""

if __name__ == "__main__":
    ids = sys.argv[1:]
    if ids and ids[0] in E:
        q.publish(lambda p: build(ids[0], p), os.path.join(q.OUT, f"uniroad-{FILES[ids[0]]}.pdf"))
    else:
        runs = [subprocess.Popen([sys.executable, __file__, c]) for c in E]
        sys.exit(max(r.wait() for r in runs))
