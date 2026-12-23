#!/usr/bin/env python3
"""Builds subscribable calendar feeds (iCalendar .ics) from the site's data:
  cal/muhim.ics          - key dates from content/calendar.json (visa, Universitaly, DSU, big universities)
  cal/<country>.ics      - the same dates for one country
  cal/uni/<id>.ics       - each university's application deadlines (Italy: <id>, elsewhere: <country>-<id>)
  cal/<lang>/...         - the same files in ru, en, kk, tg, tr (Uzbek is the root)
People subscribe once (Google / Apple / Outlook) and their calendar refreshes by itself when we update the data.
Deterministic output: a file is rewritten only when one of its dates or texts changed (no git churn).
Run after editing content: python3 scripts/build_ics.py
"""
import datetime, hashlib, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "cal")
SITE = "https://uniroad-uz.github.io/uprep-site/"  # redirects to the custom domain once it is connected
COUNTRIES = {"italiya": None, "germaniya": "germany", "vengriya": "hungary", "buyuk-britaniya": "uk", "niderlandiya": "netherlands"}
# fixed words: country names in COUNTRIES order, then the rest
W = {
    "uz": {"c": ["Italiya", "Germaniya", "Vengriya", "Buyuk Britaniya", "Niderlandiya"], "key": "Asosiy muddatlar", "what": "viza, stipendiya va ariza muddatlari", "uni": "ariza muddatlari",
           "week": "1 hafta qoldi", "day": "Ertaga", "all": "Barcha muddatlar", "apply": "Ariza", "req": "Talablar va hujjatlar"},
    "ru": {"c": ["Италия", "Германия", "Венгрия", "Великобритания", "Нидерланды"], "key": "Основные сроки", "what": "сроки виз, стипендий и заявок", "uni": "сроки подачи заявок",
           "week": "Осталась 1 неделя", "day": "Завтра", "all": "Все сроки", "apply": "Заявка", "req": "Требования и документы"},
    "en": {"c": ["Italy", "Germany", "Hungary", "United Kingdom", "Netherlands"], "key": "Key dates", "what": "visa, scholarship and application deadlines", "uni": "application deadlines",
           "week": "1 week left", "day": "Tomorrow", "all": "All deadlines", "apply": "Apply", "req": "Requirements and documents"},
    "kk": {"c": ["Италия", "Германия", "Венгрия", "Ұлыбритания", "Нидерланд"], "key": "Негізгі мерзімдер", "what": "виза, стипендия және өтінім мерзімдері", "uni": "өтінім мерзімдері",
           "week": "1 апта қалды", "day": "Ертең", "all": "Барлық мерзімдер", "apply": "Өтінім", "req": "Талаптар мен құжаттар"},
    "tg": {"c": ["Италия", "Германия", "Маҷористон", "Британияи Кабир", "Нидерланд"], "key": "Мӯҳлатҳои асосӣ", "what": "мӯҳлатҳои раводид, стипендия ва ариза", "uni": "мӯҳлатҳои ариза",
           "week": "1 ҳафта монд", "day": "Фардо", "all": "Ҳамаи мӯҳлатҳо", "apply": "Ариза", "req": "Талабот ва ҳуҷҷатҳо"},
    "tr": {"c": ["İtalya", "Almanya", "Macaristan", "Birleşik Krallık", "Hollanda"], "key": "Önemli tarihler", "what": "vize, burs ve başvuru tarihleri", "uni": "başvuru tarihleri",
           "week": "1 hafta kaldı", "day": "Yarın", "all": "Tüm tarihler", "apply": "Başvuru", "req": "Şartlar ve belgeler"},
}
KEEP_PAST_DAYS = 45  # recently passed dates stay visible for a while, older ones drop out


def overlay(b, o):
    """Same rule as the site (overlay() in app.js): translated strings replace the Uzbek ones, lists match by id, else by position."""
    if o is None:
        return b
    if isinstance(b, str):
        return o if isinstance(o, str) and o.strip() else b
    if isinstance(b, list):
        if not isinstance(o, list):
            return b
        by = {x["id"]: x for x in o if isinstance(x, dict) and "id" in x} if any(isinstance(x, dict) and "id" in x for x in b) else None
        return [overlay(x, by.get(x["id"]) if by is not None and isinstance(x, dict) and "id" in x else (o[i] if i < len(o) else None)) for i, x in enumerate(b)]
    if isinstance(b, dict) and isinstance(o, dict):
        return {k: overlay(v, o.get(k)) for k, v in b.items()}
    return b


def load(name, lang="uz"):
    with open(os.path.join(ROOT, "content", name + ".json"), encoding="utf-8") as f:
        base = json.load(f)
    p = os.path.join(ROOT, "content", lang, name + ".json")
    if lang == "uz" or not os.path.exists(p):
        return base
    with open(p, encoding="utf-8") as f:
        return overlay(base, json.load(f))


def last_date(text):
    """Same rule as the site (deadline() in app.js): the last DD.MM.YYYY in the text is the deadline."""
    found = re.findall(r"\b(\d{1,2})\.(\d{1,2})\.(\d{4})\b", text or "")
    if not found:
        return None
    d, m, y = found[-1]
    try:
        return datetime.date(int(y), int(m), int(d))
    except ValueError:
        return None


def esc(t):
    return str(t or "").replace("\\", "\\\\").replace(";", "\\;").replace(",", "\\,").replace("\r\n", "\n").replace("\n", "\\n")


def fold(line):
    """RFC 5545: lines longer than 75 octets are folded with CRLF + space (never splitting a UTF-8 character)."""
    out, cur, size = [], "", 0
    for ch in line:
        n = len(ch.encode("utf-8"))
        if size + n > (75 if not out else 74):
            out.append(cur)
            cur, size = "", 0
        cur += ch
        size += n
    out.append(cur)
    return "\r\n ".join(out)


def calendar(w, name, desc, events, stamp):
    L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Uniroad//Muddatlar//" + w["code"], "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
         "X-WR-CALNAME:" + esc(name), "X-WR-CALDESC:" + esc(desc), "X-WR-TIMEZONE:Asia/Tashkent",
         "REFRESH-INTERVAL;VALUE=DURATION:P1D", "X-PUBLISHED-TTL:P1D"]
    for e in sorted(events, key=lambda x: (x["d"], x["title"])):
        nxt = e["d"] + datetime.timedelta(days=1)
        uid = hashlib.sha1((e["key"]).encode("utf-8")).hexdigest()[:20] + "@uniroad"
        L += ["BEGIN:VEVENT", "UID:" + uid, "DTSTAMP:" + stamp,
              "DTSTART;VALUE=DATE:" + e["d"].strftime("%Y%m%d"), "DTEND;VALUE=DATE:" + nxt.strftime("%Y%m%d"),
              "SUMMARY:" + esc(e["title"]), "DESCRIPTION:" + esc(e["desc"]), "URL:" + e["url"], "TRANSP:TRANSPARENT"]
        for trig, label in (("-P6DT15H", w["week"]), ("-PT15H", w["day"])):  # 9:00, seven days and one day before
            L += ["BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + esc(label + ": " + e["title"]), "TRIGGER:" + trig, "END:VALARM"]
        L.append("END:VEVENT")
    L.append("END:VCALENDAR")
    return "\r\n".join(fold(x) for x in L) + "\r\n"


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    old = None
    if os.path.exists(path):
        with open(path, encoding="utf-8", newline="") as f:
            old = f.read()
    if old is None or re.sub(r"DTSTAMP:\S+", "", old) != re.sub(r"DTSTAMP:\S+", "", text):
        with open(path, "w", encoding="utf-8", newline="") as f:
            f.write(text)
        return True
    return False


def build(lang, stamp, cutoff):
    w, out, changed = dict(W[lang], code=lang.upper()), OUT if lang == "uz" else os.path.join(OUT, lang), 0
    site = SITE if lang == "uz" else SITE + "?lang=" + lang
    names = dict(zip(COUNTRIES, w["c"]))

    # 1. key dates (ids come from the Uzbek texts, so they are the same in every language)
    ev = []
    for u, c in zip(load("calendar"), load("calendar", lang)):
        d = last_date(u.get("date", ""))
        if not d or d < cutoff:
            continue
        tag, text = str(c.get("tag", "")).strip(), str(c.get("text", "")).strip()
        ev.append({"c": u.get("ctry") or "italiya", "d": d, "title": (tag + ": " if tag and not text.startswith(tag) else "") + text, "key": "cal|" + u.get("date", "") + "|" + u.get("text", ""),
                   "desc": text + " (" + str(c.get("date", "")) + ")\n\n" + w["all"] + ": " + site + "#kalendar", "url": site + "#kalendar"})
    changed += write(os.path.join(out, "muhim.ics"), calendar(w, "Uniroad · " + w["key"], ", ".join(w["c"]) + ": " + w["what"] + ". Uniroad.", ev, stamp))
    for slug, name in names.items():
        changed += write(os.path.join(out, slug + ".ics"), calendar(w, "Uniroad · " + name, name + ": " + w["what"] + ". Uniroad.", [e for e in ev if e["c"] == slug], stamp))

    # 2. per university
    ids = []
    todo = [(u, x, "", "#uni-%s/qabul") for u, x in zip(load("universities"), load("universities", lang))]
    for slug, f in COUNTRIES.items():
        if f:
            todo += [(u, x, slug + "-", "#" + slug + "/universitetlar/%s") for u, x in zip(load(f).get("unis") or [], load(f, lang).get("unis") or [])]
    for u, tr, pre, page in todo:
        rid = re.sub(r"[^\w-]", "-", str(u.get("id", "")))
        if not rid:
            continue
        uid, page = pre + rid, site + page % rid
        ids.append(uid)
        name = str(tr.get("short") or tr.get("official") or tr.get("name") or uid).strip()
        apply = u.get("applyUrl") or u.get("portalUrl") or ""
        ev = []
        for x, y in zip(u.get("deadlines") or u.get("due") or [], tr.get("deadlines") or tr.get("due") or []):
            if x.get("open"):  # an opening date, not a deadline
                continue
            d = last_date(x.get("date", ""))
            if not d or d < cutoff:
                continue
            label = str(y.get("label", "")).strip()
            desc = label + " (" + str(y.get("date", "")) + ")"
            if apply:
                desc += "\n" + w["apply"] + ": " + apply
            desc += "\n\n" + w["req"] + ": " + page
            ev.append({"d": d, "title": name + ": " + label, "key": "uni|" + uid + "|" + str(x.get("label", "")).strip() + "|" + str(x.get("date", "")), "desc": desc, "url": page})
        changed += write(os.path.join(out, "uni", uid + ".ics"), calendar(w, "Uniroad · " + name, name + ": " + w["uni"] + ". Uniroad.", ev, stamp))

    # remove feeds of universities that no longer exist
    for f in os.listdir(os.path.join(out, "uni")):
        if f.endswith(".ics") and f[:-4] not in ids:
            os.remove(os.path.join(out, "uni", f))
            changed += 1
    return 1 + len(COUNTRIES) + len(ids), changed


def main():
    upd = last_date(load("site").get("updated", "")) or datetime.date.today()
    stamp, cutoff = upd.strftime("%Y%m%d") + "T000000Z", upd - datetime.timedelta(days=KEEP_PAST_DAYS)
    done = [build(lang, stamp, cutoff) for lang in W]
    print("ics feeds:", sum(n for n, _ in done), "| changed:", sum(c for _, c in done))


if __name__ == "__main__":
    main()
