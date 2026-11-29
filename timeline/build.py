#!/usr/bin/env python3
"""Buduje timeline/data.js z raportów Newsy (*.md) – wydarzenia związane z Nvidią.

Użycie:  python3 timeline/build.py
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = Path(__file__).resolve().parent / "data.js"

HEAD_KW = re.compile(r"nvidia|jensen|huang|blackwell|rubin|vera\b|cuda|nvlink|gb[23]00|b[23]00\b|h[12]00|h20\b|spectrum-x|dgx|hgx|nvl\d+|dynamo|nemo|nim\b|groot|cosmos|omniverse|feynman|mellanox|bluefield|connectx", re.I)
NV = re.compile(r"nvidi|jensen|huang", re.I)
LINK = re.compile(r"\[([^\]]+)\]\((https?://[^)\s]+)\)")

CATS = [
    ("zarząd", r"jensen|huang|\bceo\b|rada nadzorcz|\brad[ay]\b|rezygn|kress|dochodzeni[ea] rady|ład korporac|zarząd|general counsel"),
    ("regulacje", r"eksport|kongres|\\bdoj\\b|entity list|megaspeed|senat|bis\b|licencj|sankc|antymonopol|samr|ftc|doj|chiny|chin|przesłuch|ustaw|regulac|cło|taryf|śledztw|szpieg|wywiad|fbi|biały dom|lutnick|trump"),
    ("finanse", r"wynik|przychód|kwarta|q[1-4]\b|fy2\d|marż|akcj|kurs|kapitaliz|rating|s&p|creditwatch|10-q|obligac|dług|kredyt|wycen|inwest|backstop|finansow|dywidend|buyback|mld usd"),
    ("partnerstwa", r"przejęci|przejmuje|kupuje|zakup|umow|kontrakt|partner|współprac|sojusz|alians|udział|akwizyc|zamówien"),
    ("produkty", r"blackwell|rubin|vera|gpu|układ|chip|nvlink|cuda|hbm|spectrum|dgx|hgx|nvl|architektur|premier|ogłasza|wprowadza|launch|sdk|framework|model|dynamo|nim\b|platform|superchip|cpo|ethernet|infiniband"),
    ("bezpieczeństwo", r"cve-|podatno|luka|exploit|atak|zero-day|łatk|poprawk|bezpiecze"),
]

def clean(md):
    md = LINK.sub(r"\1", md)
    md = re.sub(r"\*\*|__|`", "", md)
    md = re.sub(r"<[^>]+>", "", md)
    return re.sub(r"[ \t]+", " ", md).strip()

def split_sections(text):
    lines = text.splitlines()
    secs, cur, report, sub = [], None, "", ""
    for ln in lines:
        m = re.match(r"^(#{1,4})\s+(.*)", ln)
        if m:
            lvl, title = len(m.group(1)), m.group(2).strip()
            if cur: secs.append(cur); cur = None
            low = title.lower()
            generic = re.match(r"(implikacje|trend|to obserwować|wnioski|raporty pominięte|biznes|technologia|źródła|podsumowanie)", low)
            if lvl == 1 or (lvl == 2 and (low.startswith("raport") or low in ("newsletters summary", "euro neocloud", "ai for networking", "ryzyka rynku ai/gpu"))):
                if lvl == 2: report = re.sub(r"^raport\s*", "", title, flags=re.I).strip() or title
                continue
            if generic and lvl <= 3:
                sub = title; continue
            if generic: continue
            cur = {"title": title, "report": report, "body": []}
        elif cur is not None:
            cur["body"].append(ln)
    if cur: secs.append(cur)
    return secs

def categorize(t, b):
    text = (t + " " + b).lower()
    head = t.lower()
    scores = []
    for name, rx in CATS:
        h = len(re.findall(rx, head)); a = len(re.findall(rx, text))
        scores.append((h * 4 + a, name))
    scores.sort(key=lambda x: (-x[0], [c[0] for c in CATS].index(x[1])))
    return scores[0][1] if scores[0][0] else "produkty"

def summary(body):
    paras = [p for p in re.split(r"\n\s*\n", body) if p.strip()]
    main, analysis = [], ""
    for p in paras:
        c = re.split(r"\n?\s*(?:Źródła?|Sources?)\s*(?:\([^)]*\))?\s*:", clean(p))[0].strip()
        if not c: continue
        if re.match(r"^(źródł|\[?źródło|source)", c, re.I) or c.startswith("Źródł"): continue
        m = re.match(r"^(Analiza[^:]*|Znaczenie[^:]*|Wniosek|Implikacj[^:]*):\s*(.*)", c, re.S)
        if m: analysis = analysis or m.group(2); continue
        if c.startswith("---") or c.startswith("<hr"): continue
        main.append(c)
    return "\n\n".join(main).strip(), analysis.strip()

TAGS = [
    ("Jensen Huang", r"jensen|huang"), ("Hugging Face", r"hugging face"), ("Vera Rubin", r"rubin|\\bvera\\b"),
    ("Blackwell", r"blackwell|gb[23]00|b[23]00"), ("Eksport / Chiny", r"eksport|chin|\\bbis\\b|entity list|h20\\b|h200"),
    ("Neocloudy", r"neocloud|coreweave|nebius|lambda|nscale|backstop"), ("Wyniki kwartalne", r"q[1-4] fy20|wyniki nvidia|10-q|raportuje q"),
    ("Kubernetes / software", r"kubernetes|k8s|cncf|run:ai|dynamo|cuda|openshell|dsx os"),
    ("Sieć / NVLink", r"nvlink|spectrum|infiniband|connectx|bluefield|cpo|photonics|linkx"),
    ("Rynek akcji", r"akcj[ie]|\\bnvda\\b|kapitalizac|najlepsza sesja|wyprzedaż|rajd|odbicie|kapitulacj|sox"),
]

def norm(t):
    return set(w for w in re.findall(r"\w{4,}", t.lower()))

events = []
files = sorted(ROOT.glob("2026/*/Newsy_*.md")) + sorted(ROOT.glob("20[2-9][0-9]/*/Newsy_*.md"))
seen_files = set()
for f in files:
    if f in seen_files: continue
    seen_files.add(f)
    date = re.search(r"(\d{4}-\d{2}-\d{2})", f.name).group(1)
    day = []
    for s in split_sections(f.read_text(encoding="utf-8")):
        body = "\n".join(s["body"])
        title = re.sub(r"^\d+\.\s+", "", clean(s["title"]))
        if not (HEAD_KW.search(title) and (NV.search(title) or len(NV.findall(body)) >= 1)) and len(NV.findall(body)) < 3:
            continue
        if not NV.search(title) and len(NV.findall(body)) < 3:
            continue
        text, analysis = summary(body)
        if len(text) < 60: continue
        if re.match(r"(nie wykryto|przetworzone wyżej|brak zmian)", text, re.I): continue
        links = []
        for lab, url in LINK.findall(body):
            if url not in [l["url"] for l in links]:
                links.append({"label": clean(lab)[:80], "url": url})
        ev = {"date": date, "title": title, "report": s["report"], "text": text,
              "analysis": analysis, "links": links[:6], "category": categorize(title, text),
              "mentions": len(NV.findall(title + body)),
              "tags": [n for n, rx in TAGS if re.search(rx, title, re.I) or len(re.findall(rx, text, re.I)) >= 3], "file": str(f.relative_to(ROOT))}
        # deduplikacja w obrębie dnia (ten sam temat w kilku raportach)
        dup = None
        for d in day:
            a, b = norm(d["title"]), norm(title)
            if a and b and len(a & b) / min(len(a), len(b)) >= 0.5: dup = d; break
        if dup:
            if len(ev["text"]) > len(dup["text"]): dup.update({k: ev[k] for k in ("text", "analysis", "title", "category")})
            for l in ev["links"]:
                if l["url"] not in [x["url"] for x in dup["links"]] and len(dup["links"]) < 8: dup["links"].append(l)
            continue
        day.append(ev)
    events.extend(day)

for i, e in enumerate(events):
    e["id"] = f"{e['date']}-{i}"
    e["key"] = bool(re.search(r"wyniki nvidia|q3 fy2027: |przejęci[ae] hugging|ogłasza umowę przejęcia|przesłuch|przed kongres|creditwatch|rezygnuje|przywraca jensena|doj bada|kapitulacja|odbicie po|wstrzymuje autoryzację|bis zatwierdził|niezależne dochodzenie|komitet rady", e["title"], re.I))

OUT.write_text("// Wygenerowano przez timeline/build.py – nie edytować ręcznie\nwindow.NVIDIA_EVENTS = " +
               json.dumps(events, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
from collections import Counter
print(len(events), "wydarzeń;", dict(Counter(e["category"] for e in events)), "kluczowe:", sum(e["key"] for e in events), file=sys.stderr)
