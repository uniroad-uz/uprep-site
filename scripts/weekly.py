#!/usr/bin/env python3
"""Haftalik ma'lumot tekshiruvi uchun yordamchi.
  python3 scripts/weekly.py list [N] [davlatlar]  yaqin/o'tgan muddatlar va eng uzoq vaqt tekshirilmagan N ta universitet
  python3 scripts/weekly.py finish                tarjima, kalendar va JSON tekshiruvi; xato bo'lsa 1 kodi bilan tugaydi
"""
import json, os, re, subprocess, sys
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
os.chdir(ROOT)
FILES = {"germaniya": "germany", "vengriya": "hungary", "buyuk-britaniya": "uk", "turkiya": "turkey", "italiya": "universities"}
PAGES = dict(FILES, italiya="italy")
LANGS = ("ru", "en", "kk", "tg", "tr")
DAY = re.compile(r"^(\d{1,2})\.(\d{1,2})\.(\d{4})")
TODAY = datetime.now(timezone(timedelta(hours=5))).date()


def day(s):
    m = DAY.match(str(s or "").strip())
    try:
        return date(int(m[3]), int(m[2]), int(m[1])) if m else None
    except ValueError:
        return None


def unis(name):
    d = json.loads(Path(f"content/{name}.json").read_text())
    return d if isinstance(d, list) else d.get("unis") or next(v for v in d.values() if isinstance(v, list))


def urls(u):
    out = []
    def walk(x, key=""):
        if isinstance(x, dict):
            for k, v in x.items():
                walk(v, k)
        elif isinstance(x, list):
            for v in x:
                walk(v, key)
        elif isinstance(x, str) and x.startswith("http") and (key.endswith("src") or key.lower().endswith("url")) and x not in out:
            out.append(x)
    walk(u)
    return out


def listing(n, countries):
    near, passed, order = [], [], []
    for c in countries:
        for u in unis(FILES[c]):
            for x in u.get("due", []) + u.get("deadlines", []):
                d = day(x.get("date"))
                if d and TODAY <= d <= TODAY + timedelta(days=60):
                    near.append((d, c, u["id"], x.get("label", "")))
                elif d and d < TODAY:
                    passed.append((d, c, u["id"], x.get("label", "")))
            order.append((day(u.get("checked") or u.get("admUpdated")) or date(2000, 1, 1), c, u))
    for x in json.loads(Path("content/calendar.json").read_text()):
        d = day(x.get("date"))
        if d and x.get("ctry", "italiya") in countries and TODAY <= d <= TODAY + timedelta(days=60):
            near.append((d, x.get("ctry", "italiya"), "calendar.json", x.get("tag", "") + ": " + x.get("text", "")))
    for title, rows in (("60 KUN ICHIDAGI MUDDATLAR", near), ("O'TGAN MUDDATLAR", passed)):
        print(f"\n== {title}: {len(rows)}")
        for d, c, i, t in sorted(rows, key=lambda r: r[:3]):
            print(f"{d:%d.%m.%Y} | {c} | {i} | {t}")
    if "italiya" in countries:
        it_listing()
    order.sort(key=lambda r: r[0])
    print(f"\n== NAVBATDAGI {min(n, len(order))} TA UNIVERSITET (eng eski tekshirilgani birinchi)")
    for d, c, u in order[:n]:
        print(f"{c} | {u['id']} | tekshirilgan {d:%d.%m.%Y}")
        for x in urls(u):
            print("   ", x)
    print("\n== DAVLAT SAHIFASI: OGOHLANTIRISH VA NARX MISOLLARI (hali to'g'rimi?)")
    for c in countries:
        x = json.loads(Path(f"content/{PAGES[c]}.json").read_text())
        if x.get("notice"):
            print(f"{c} | {PAGES[c]}.json notice | {x['notice']} {(x.get('noticeLink') or {}).get('url', '')}")
            print("    eskirgan bo'lsa matnini yangilang; kerak bo'lmasa notice va noticeLink ni olib tashlang")
        for r in x.get("rules", []):
            if r.get("fees"):
                print(f"{c} | {PAGES[c]}.json rules {r['code']} | " + ", ".join(f"{f['uni']} {f['v']}" for f in r["fees"]))


def it_listing():
    """what to re-check in content/itprog.json: calls that close soon, expected dates, universities that have not published theirs"""
    D = json.loads(Path("content/itprog.json").read_text())
    print(f"\n== ITALIYA DASTURLARI MUDDATI (content/itprog.json, tekshirilgan {D['checked']})")
    print("shakl: w = {chaqiriq: 'dan-gacha;dan-gacha|soat|rasmiy sahifa'}, ~ taxminiy, + joy qolsa; p = ['b/m/c|dastur nomi|chaqiriq']. Faqat chet elda yashaydigan, viza kerak bo'lgan talabalar uchun sanalar. O'zgarsa universities.json deadlines ham birga yangilanadi")
    for i, x in D["unis"].items():
        for k, w in x["w"].items():
            q = (w.split("|") + ["", ""])[:3]
            for r in q[0].split(";"):
                d = day(r.split("-")[-1])
                if d and (r[0] == "~" or TODAY <= d <= TODAY + timedelta(days=60)):
                    n = sum(y.split("|")[2] == k for y in x["p"])
                    print(f"{d:%d.%m.%Y} | {i} {k} | {n} ta dastur{' | taxminiy sana, tasdiqlang' if r[0] == '~' else ''} | {q[2] or x['src']}")
    for u in unis("universities"):
        if u["id"] not in D["unis"]:
            print(f"sanasi hali yo'q | {u['id']} | " + " ".join(urls(u)[:2]))


def fee_examples():
    """country page fee examples (rules[].fees) must repeat the tuition text of the same university"""
    out, U = [], {u["id"]: u for u in unis("universities")}
    num = lambda t: [int(re.sub(r"\D", "", x)) for x in re.findall(r"\d{1,3}(?:[ \u00a0\u202f]\d{3})+|\d+", t)]
    for r in json.loads(Path("content/italy.json").read_text())["rules"]:
        for f in r.get("fees", []):
            have = num(str((U.get(f["uni"]) or {}).get("tuition")))
            for n in num(f["v"]):
                if n not in have and n - 156 not in have:  # 156 = regional tax 140 + stamp duty 16, listed apart by Sapienza
                    out.append(f"italy.json rules {r['code']}: {f['uni']} {f['v']} universitet kontrakt matnida yo'q (ikkalasi birga yangilanadi)")
    return out


def i18n(lang, *args):
    r = subprocess.run([sys.executable, "scripts/i18n.py", *args], env=dict(os.environ, I18N_LANG=lang), capture_output=True, text=True)
    return r.stdout + r.stderr, r.returncode


def grant_dates():
    """scholarship search tags (_g): every o/d date must also stand in the text of the same entry"""
    out, nz = [], lambda t: {tuple(map(int, x)) for x in re.findall(r"(?<!\d)(\d{1,2})\.(\d{1,2})(?=\D|$)", t)}
    for n in ("germany", "hungary", "uk", "turkey", "dsu"):
        D = json.loads(Path(f"content/{n}.json").read_text())
        rows = D.get("scholarships", []) + [u["sch"] for u in D.get("unis", []) if u.get("sch")] + D.get("uniScholarships", [])
        for x in rows:
            text = nz(json.dumps({k: v for k, v in x.items() if k not in ("_g", "src", "url")}, ensure_ascii=False))
            for v in x.get("_g", []):
                for k in "od":
                    if v.get(k) and tuple(map(int, v[k].split(".")[:2])) not in text:
                        out.append(f"{n}: {x.get('name') or x.get('title') or x.get('text', '')[:40]}: _g.{k} = {v[k]} matnda yo'q (matn va _g birga yangilanadi)")
    return out


def match_numbers():
    """university match test tags (_m): every number must also stand in the text of the same university"""
    out = []
    for n in ("universities", "hungary", "uk", "turkey"):
        D = json.loads(Path(f"content/{n}.json").read_text())
        for u in D if isinstance(D, list) else D["unis"]:
            m = u.get("_m")
            if not m:
                continue
            text = json.dumps([u.get(k) for k in ("req", "reqNote", "pg", "exam", "til", "acad", "english", "fnd")], ensure_ascii=False)
            nums = {float(x.replace(",", ".")) for x in re.findall(r"\d+(?:[.,]\d+)?", text)}
            want = [x for r in m.get("i", {}).values() for x in r if not (x == 5.5 and "B2" in text)]
            want += [x for k in "gal" for x in m.get(k, {}).values() if x] + m.get("y", []) + [m[k] for k in "s" if m.get(k)]
            for v in want:
                if not any(abs(v - k) < 0.01 or abs(v - k * 20) < 0.6 or abs(v - k * 25) < 0.6 for k in nums):
                    out.append(f"{n}/{u['id']}: _m dagi {v} matnda yo'q (talab matni va _m birga yangilanadi)")
    return out


def uni_counts():
    """countries.json "n" (shown on the home page) must equal the real number of universities"""
    out = []
    files = {"italiya": "universities", "germaniya": "germany", "vengriya": "hungary", "buyuk-britaniya": "uk", "turkiya": "turkey"}
    C = json.loads(Path("content/countries.json").read_text())
    for c in C if isinstance(C, list) else C["countries"]:
        D = json.loads(Path(f"content/{files[c['id']]}.json").read_text())
        n = len(D if isinstance(D, list) else D["unis"])
        if c.get("n") != n:
            out.append(f"countries.json: {c['id']} n={c.get('n')}, aslida {n} ta universitet")
    return out


def uni_facts():
    """short values of the university pages: fee per country (by), application fee (afs), deadline level (lv), living cost (live)"""
    out, C = [], json.loads(Path("content/countries.json").read_text())
    def nums(t):
        return {float(x.replace("\u00a0", "").replace(" ", "").replace(",", ".")) for x in re.findall(r"\d+(?:[ \u00a0]\d{3})*(?:,\d+)?", str(t))}
    for u in unis("universities"):
        text = nums([u.get(k) for k in ("tuition", "fee", "feeNote", "tuitionNote")])
        for c, v in (u.get("by") or {}).items():
            for x in nums(v):
                # the page adds the regional tax and the stamp (156 EUR) when the text gives them apart
                if not any(abs(x - t) < 1 or abs(x - 156 - t) < 1 for t in text):
                    out.append(f"universities/{u['id']}: by.{c} dagi {x:g} kontrakt matnida yo'q")
        for x in nums(json.dumps(u.get("afs") or "", ensure_ascii=False)):
            if x not in nums(u.get("fee")):
                out.append(f"universities/{u['id']}: afs dagi {x:g} ariza to'lovi matnida yo'q")
    for n in ("universities", "germany", "hungary", "uk", "turkey"):
        for u in unis(n):
            for x in u.get("deadlines") or []:
                t = x.get("label", "").lower()
                ba, ma = "bakalavr" in t, "magistr" in t
                if x.get("lv") == "ma" and ba and not ma or x.get("lv") == "ba" and ma and not ba:
                    out.append(f"{n}/{u['id']}: lv={x['lv']}, matnda esa: {x['label'][:60]}")
    K = json.loads(Path("content/cost.json").read_text())
    for c in C if isinstance(C, list) else C["countries"]:
        want = {round(x["v"]) for x in K[c["id"]]["live"] if isinstance(x.get("v"), (int, float))} | nums(json.dumps(K[c["id"]]["live"], ensure_ascii=False))
        for k in ("v", "lon"):
            for x in nums((c["facts"].get("live") or {}).get(k, "")):
                if not any(abs(x - w) < 1 for w in want):
                    out.append(f"countries.json: {c['id']} live.{k} = {x:g} cost.json da yo'q")
    return out


def uk_courses():
    """uk.json "cn" (courses shown on the pages: bachelor, master, 1 = the master list is partial) must equal content/courses.json"""
    out, C = [], json.loads(Path("content/courses.json").read_text())["unis"]
    for u in unis("uk"):
        x = C.get(u["id"])
        want = x and [len(x["b"]), len(x["m"])] + ([1] if x.get("mp") else [])
        if u.get("cn") != want:
            out.append(f"uk.json: {u['id']} cn={u.get('cn')}, courses.json da {want}")
        for r in (x or {}).get("b", []) + (x or {}).get("m", []):
            if not re.fullmatch(r"[^|]{2,140}(\|[A-Za-z()/ ]*(\|f?p?)?)?", r):
                out.append(f"courses.json: {u['id']} qator noto'g'ri: {r[:60]}")
        # the main courses: level|name|fee|grades|IELTS|lowest part|official page|deadline
        for r in (x or {}).get("t", []):
            if not re.fullmatch(r"[bm]\|[^|]{2,140}\|(\d{5})?\|[^|]{0,40}\|([5-8]\.[05]\*?)?\|[^|]{0,40}\|https://[^|\s]+(\|\d\d\.\d\d\.\d{4}r?)?", r):
                out.append(f"courses.json: {u['id']} asosiy kurs qatori noto'g'ri: {r[:60]}")
        # the general last days: dm (master's) "date|kind", db (bachelor's, the university's own second day); the ones that have passed must be renewed
        dm, db = (x or {}).get("dm", ""), (x or {}).get("db", "")
        if not re.fullmatch(r"(\d\d\.\d\d\.\d{4}\|[gr]|(~\d\d\.\d\d\.\d{4})?\|w|\|[na])?", dm) or not re.fullmatch(r"(\d\d\.\d\d\.\d{4})?", db):
            out.append(f"courses.json: {u['id']} umumiy muddat noto'g'ri: {dm} {db}")
        d = dm.split("|")[0]
        due = [y["date"] for y in u.get("due", []) if y.get("pg")]
        if d and d[0] != "~" and d not in due:
            out.append(f"{u['id']}: magistratura muddati ikki joyda har xil: courses.json {d}, uk.json {due}")
    return out


def de_progs():
    """content/deprog.json: every row well formed and its course in the list of that university; dates that have passed"""
    bad, old, C = [], [], json.loads(Path("content/deprog.json").read_text())["unis"]
    G = {u["id"]: u for u in unis("germany")}
    today = date.today()
    for i, rows in C.items():
        for r in rows:
            # level|name|tuition per semester (* = whole course)|lowest German grade|English|page|deadline autumn (~ = last year)|deadline spring
            if not re.fullmatch(r"[bm]\|[^|]{2,140}\|(\d{1,5}\*?)?\|([1-4]\.\d{1,2})?\|(IELTS [4-9]\.[05]|A2|B1|B2|C1|C2)?\|https://[^|\s]+(\|(~?\d\d\.\d\d\.\d{4})?(\|\d\d\.\d\d(\.\d{4})?)?)?", r):
                bad.append(f"deprog.json: {i} qator noto'g'ri: {r[:60]}")
                continue
            p = r.split("|") + ["", ""]
            if p[1] not in ((G.get(i) or {}).get("enb" if p[0] == "b" else "enm") or {}).get("list", []):
                bad.append(f"deprog.json: {i} ro'yxatda yo'q dastur: {p[1]}")
            for d in p[6:8]:
                if re.fullmatch(r"\d\d\.\d\d\.\d{4}", d) and date(int(d[6:]), int(d[3:5]), int(d[:2])) < today:
                    old.append(f"{i}: {p[1]} {d}")
    return bad, old


def ht_progs():
    """content/htprog.json (Hungary, Turkey): well formed, the same courses as the lists, no fee below the "from" price of the university; dates that have passed"""
    bad, old, C = [], [], json.loads(Path("content/htprog.json").read_text())["unis"]
    G = {u["id"]: u for f in ("hungary", "turkey") for u in unis(f)}
    rate = {**json.loads(Path("content/site.json").read_text())["rates"], "EUR": 1}
    if set(C) != set(G):
        bad.append(f"htprog.json: universitetlar mos emas: {sorted(set(C) ^ set(G))}")
    for i, x in C.items():
        u, names = G.get(i) or {}, {"b": [], "m": []}
        for r in x["p"]:
            # level|name|yearly fee[ currency]|page|last day
            if not re.fullmatch(r"[bmc]\|[^|]{2,140}(\|(\d{2,8}( [A-Z]{3})?)?(\|(https://[^|\s]+)?(\|(-|\d\d\.\d\d|~?\d\d\.\d\d\.\d{4}))?)?)?", r):
                bad.append(f"htprog.json: {i} qator noto'g'ri: {r[:60]}")
                continue
            p = r.split("|") + [""] * 4
            names["m" if p[0] == "m" else "b"].append(p[1])
            if p[2] and i in {k for k in G if G[k].get("sh") is not None}:
                v, cur = (p[2].split() + [x["cur"]])[:2]
                if int(v) / rate[cur] < u["fy"] * 0.5:
                    bad.append(f"htprog.json: {i} {p[1]} narxi universitetning eng past narxidan ancha arzon: {p[2]}")
            if len(p[4]) == 10 and date(int(p[4][6:]), int(p[4][3:5]), int(p[4][:2])) < date.today():
                old.append(f"{i}: {p[1]} {p[4]}")
        for k, key in (("b", "enb"), ("m", "enm")):
            if sorted(names[k]) != sorted((u.get(key) or {}).get("list") or []):
                bad.append(f"htprog.json: {i} {key} ro'yxati mos emas: {sorted(set(names[k]) ^ set((u.get(key) or {}).get('list') or []))[:4]}")
        if x.get("dl") and not re.fullmatch(r"\d\d\.\d\d|~?\d\d\.\d\d\.\d{4}", x["dl"]):
            bad.append(f"htprog.json: {i} dl noto'g'ri: {x['dl']}")
        if len(x.get("dl") or "") == 10 and date(int(x["dl"][6:]), int(x["dl"][3:5]), int(x["dl"][:2])) < date.today():
            old.append(f"{i}: hamma dasturlar {x['dl']}")
    return bad, old


def it_progs():
    """content/itprog.json (Italy): every row names a programme of that university once, every window is a real one; programmes whose last window has passed"""
    bad, old, level = [], [], {"b": "Bakalavr", "m": "Magistratura", "c": "Yagona sikl"}
    G = {u["id"]: u for u in unis("universities")}
    for i, x in json.loads(Path("content/itprog.json").read_text())["unis"].items():
        last, seen = {}, set()
        for k, w in x["w"].items():
            days = []
            for r in w.split("|")[0].split(";"):
                m = re.fullmatch(r"[~+]?(\d\d\.\d\d\.\d{4})?-(\d\d\.\d\d\.\d{4})", r)
                a, b = (day(m[1]), day(m[2])) if m else (None, None)
                if not b or (m[1] and not a) or (a and a > b) or (days and b <= days[-1]):
                    bad.append(f"itprog.json: {i} {k} oynasi noto'g'ri: {r}")
                    continue
                days.append(b)
            if not re.fullmatch(r"[^|]+(\|(\d\d:\d\d)?(\|https://[^|\s]+)?)?", w):
                bad.append(f"itprog.json: {i} {k} qatori noto'g'ri: {w[:80]}")
            last[k] = days[-1] if days else None
        for r in x["p"]:
            p = r.split("|")
            name, _, part = (p[1] if len(p) > 2 else "").partition("@")
            hit = [n for n, q in enumerate((G.get(i) or {}).get("programmes", [])) if q["level"] == level.get(p[0]) and q["name"] == name and part in q.get("url", "")]
            if len(p) not in (3, 4) or not hit or seen & set(hit) or p[2] not in last:
                bad.append(f"itprog.json: {i} qator mos emas: {r[:80]}")
                continue
            seen |= set(hit)
            if last[p[2]] and last[p[2]] < TODAY:
                old.append(f"{i}: {name} {last[p[2]]:%d.%m.%Y}")
        seen = set()  # "r": who can apply, one row per programme
        for r in x.get("r", []):
            p = (r.split("|") + [""] * 6)[:6]
            name, _, part = p[1].partition("@")
            hit = [n for n, q in enumerate((G.get(i) or {}).get("programmes", [])) if q["level"] == level.get(p[0]) and q["name"] == name and part in q.get("url", "")]
            fine = re.fullmatch(r"(C1, )?(IELTS \d\.\d)?|C1", p[2]) and re.fullmatch(r"~|((g[12346]|[1-9]\d?)\.?)*(k((g[12346]|[1-9]\d?)\.?)+)?", p[3]) and re.fullmatch(r"(\*?\d+(\.\d)?/(110|30|10))?", p[4]) and re.fullmatch(r"(https://\S+)?", p[5])
            if r.count("|") > 5 or not hit or seen & set(hit) or not fine or any(int(n) > 43 for n in re.findall(r"(?<!g)\b\d+", p[3])):
                bad.append(f"itprog.json: {i} talab qatori mos emas: {r[:90]}")
            seen |= set(hit)
        if not str(x.get("src", "")).startswith("https://") or set(last) - {r.split("|")[2] for r in x["p"] if r.count("|") > 1}:
            bad.append(f"itprog.json: {i}: manba yo'q yoki ishlatilmagan chaqiriq bor")
    return bad, old


def finish():
    bad = []
    names = sorted(p.stem for p in Path("content").glob("*.json") if p.stem not in ("photos", "courses", "deprog", "htprog", "itprog"))
    for p in Path("content").rglob("*.json"):
        try:
            json.loads(p.read_text())
        except ValueError as e:
            bad.append(f"JSON buzilgan: {p}: {e}")
    if not bad:
        for lang in LANGS:
            for n in names:
                out, code = i18n(lang, "todo", n, "3000")
                m = re.search(r"# (\d+) ta", out)
                if code or not m:
                    bad.append(f"{lang}/{n}: todo ishlamadi")
                elif int(m[1]):
                    bad.append(f"{lang}/{n}: {m[1]} ta matn tarjima qilinmagan")
            out, code = i18n(lang, "build")
            if code:
                bad.append(f"{lang}: build ishlamadi: {out[-200:]}")
            for n in ("photos", "courses", "deprog", "htprog", "itprog"):
                Path(f"content/{lang}/{n}.json").unlink(missing_ok=True)
        r = subprocess.run([sys.executable, "scripts/build_ics.py"], capture_output=True, text=True)
        print(r.stdout.strip()[-120:])
        if r.returncode:
            bad.append("build_ics ishlamadi: " + r.stderr[-200:])
        r = subprocess.run(["node", "scripts/build_shell.mjs"], capture_output=True, text=True)
        print(r.stdout.strip()[-120:])
        if r.returncode:
            bad.append("build_shell ishlamadi: " + r.stderr[-200:])
    (dbad, dold), (hbad, hold), (ibad, iold) = de_progs(), ht_progs(), it_progs()
    bad += grant_dates() + match_numbers() + uni_counts() + fee_examples() + uni_facts() + uk_courses() + dbad + hbad + ibad
    if dold:
        print(f"deprog.json: {len(dold)} ta muddat o'tgan, yangi sanani tekshiring: " + "; ".join(dold[:12]))
    if hold:
        print(f"htprog.json: {len(hold)} ta muddat o'tgan, yangi sanani tekshiring: " + "; ".join(hold[:12]))
    ukw = [i for i, x in json.loads(Path("content/courses.json").read_text())["unis"].items() if x.get("m") and (x.get("dm", "|").endswith("|w") or not x.get("dm"))]
    if ukw:
        print(f"courses.json: {len(ukw)} ta universitetning magistratura muddati (dm) hali yo'q, rasmiy sahifani tekshiring: " + ", ".join(ukw))
    if iold:
        print(f"itprog.json: {len(iold)} ta dasturning oxirgi oynasi o'tgan, yangi sanani tekshiring: " + "; ".join(iold[:12]))
    if "noindex" not in Path("index.html").read_text():
        bad.append("index.html da noindex yo'q")
    print("\n".join("XATO " + b for b in bad) if bad else "HAMMASI JOYIDA")
    return 1 if bad else 0


if __name__ == "__main__":
    a = sys.argv[1:]
    if a[:1] == ["finish"]:
        sys.exit(finish())
    if a[:1] != ["list"]:
        sys.exit(__doc__)
    n = int(a[1]) if len(a) > 1 else 30
    cs = a[2].split(",") if len(a) > 2 else list(FILES)
    listing(n, cs)
