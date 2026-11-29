#!/usr/bin/env python3
"""Buduje timeline/data.js z raportów Newsy (RRRR/MM/Newsy_*.md) – wszystkie wydarzenia związane z AI.

Użycie:  python3 timeline/build.py
"""
import hashlib, json, re, sys
from datetime import datetime, timezone
from email.utils import format_datetime
from html import escape
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = Path(__file__).resolve().parent / "data.js"
SITE = "https://pi4-dev.github.io/newsy/"
REPO = "https://github.com/pi4-dev/newsy/blob/main/"
CAT_LABELS = {"modele": "Modele i badania", "agenci": "Agenci i narzędzia", "sprzęt": "Chipy i sprzęt",
              "infrastruktura": "Infrastruktura i DC", "finanse": "Finanse i rynek", "umowy": "Przejęcia i umowy",
              "regulacje": "Regulacje i polityka", "bezpieczeństwo": "Bezpieczeństwo"}

LINK = re.compile(r"\[([^\]]+)\]\((https?://[^)\s]+)\)")

# Raporty, z których bierzemy wszystkie sekcje (są z definicji o AI)
AI_REPORTS = re.compile(r"ai-ml|ryzyk|neocloud|ai for networking|nvidia", re.I)
# Słowa świadczące o związku z AI (dla raportu technologicznego i newsletterów)
AI_KW = re.compile(
    r"\bAI\b|\bA\.I\.|sztuczn\w+ inteligenc|\bLLM|\bGPU|\bTPU|\bNPU|\bASIC|\bHBM|agent\w*|model\w* (językow|jęz\.|AI|frontier|open)|"
    r"nvidia|openai|anthropic|claude|gemini|deepseek|qwen|mistral|llama|copilot|chatgpt|gpt-\d|inferenc|trening\w* model|"
    r"neocloud|coreweave|nebius|hugging ?face|machine learning|uczeni\w+ maszynow|\bML\b|\bRAG\b|token\w*|prompt|"
    r"blackwell|rubin|trainium|inferentia|mi\d{3}x?\b|ai factory|fabryk\w+ AI|datacenter|centr\w+ danych|\bMCP\b|vLLM|SGLang|CUDA",
    re.I)

SKIP_TITLES = re.compile(
    r"^(implikacje|trend|to obserwować|wnioski|raporty pominięte|biznes|technologia|źródł|podsumowanie|kontrola źródeł|"
    r"błędy wykonania|zmienione|usunięte|wybrane informacje|tldr summary|przetworzone|sprawdzone|metodologia|nowe|bez zmian|uwagi)", re.I)

CATS = [  # kolejność = priorytet przy remisie
    ("regulacje", r"eksport|kongres|senat|\bbis\b|entity list|licencj|sankc|antymonopol|\bsamr\b|\bftc\b|\bdoj\b|\bke\b|komisj\w+ europejsk|ai act|ustaw|regulac|rozporządz|cło|taryf|śledztw|szpieg|wywiad|fbi|biały dom|trump|przesłuch|zakaz|pozew|sąd|prawa autorsk|rząd|ministerstw|dhs|pentagon|federaln"),
    ("bezpieczeństwo", r"cve-|podatno|\bluk[ai]\b|exploit|atak\w*|zero-day|ransomware|malware|phishing|prompt injection|jailbreak|bezpieczeństw\w*(?! narodow)|wyciek|kompromit|backdoor|supply chain|kradzież"),
    ("finanse", r"wynik|przychód|przychod|kwarta|\bq[1-4]\b|fy2\d|marż|akcj[ie]|kurs\w*|kapitaliz|rating|s&p|creditwatch|10-q|obligac|dług|kredyt|wycen|inwestor|backstop|finansow|ipo\b|s-1|f-1|lock-up|cds\b|rentowno|giełd|nasdaq|wyprzeda|rajd|runda|seria [a-h]\b|capex|strat\w+ netto"),
    ("umowy", r"przejęci|przejmuje|przejąć|kupuje|akwizyc|fuzj|umow\w*|kontrakt|partnerstw|partner\w*|współprac|sojusz|alians|zamówieni|offtake|porozumieni"),
    ("sprzęt", r"\bgpu|\btpu|\bnpu|asic|\bhbm|chip|układ\w*|procesor|akcelerator|blackwell|rubin|\bvera\b|trainium|maia|\bmi\d{3}|nvlink|\bcpo\b|fotonik|photonics|transceiver|półprzewodnik|litograf|tsmc|wafer|dram|pamięć|nand|superchip|nvl\d+|gb[23]00|h[12]00|b[23]00"),
    ("infrastruktura", r"centr\w+ danych|data ?cent|\bdc\b|kampus|\bmw\b|\bgw\b|energi|zasilani|chłodzen|neocloud|klaster|kubernetes|\bk8s|slurm|sieć|sieci|ethernet|infiniband|rdma|storage|chmur|cloud|ai factory|capacity|scheduler|orchestrac"),
    ("agenci", r"agent\w*|\bmcp\b|copilot|asystent|narzędzi\w* (dla|do) (programist|kodowani)|kodując|coding|sandbox|workflow|automatyzacj"),
    ("modele", r"model\w*|\bllm|benchmark|reasoning|rozumowani|trening|fine-tun|\brl\b|open[- ]?weight|open source|paper|badani|arxiv|multimodal|dyfuzyj|moe\b|parametr|kontekst|tokenizer|inferenc|kv cache|kwantyzac|nvfp4|fp8|attention"),
]
CAT_ORDER = [c for c, _ in CATS]

COMPANIES = [
    ("Nvidia", r"nvidi|jensen|huang\b"), ("OpenAI", r"openai|chatgpt|gpt-\d|sam altman|stargate"),
    ("Anthropic", r"anthropic|claude"), ("Google", r"google|deepmind|gemini|\btpu|alphabet|waymo"),
    ("Microsoft", r"microsoft|azure|copilot|\bmai-"), ("Meta", r"\bmeta\b|llama|zuckerberg"),
    ("Amazon / AWS", r"amazon|\baws\b|trainium|bedrock|re:invent"), ("AMD", r"\bamd\b|instinct|\bmi\d{3}"),
    ("Intel", r"\bintel\b|gaudi"), ("TSMC", r"tsmc"), ("Apple", r"\bapple\b"), ("xAI", r"\bxai\b|grok"), ("SpaceX", r"spacex|starbase|starlink"),
    ("DeepSeek", r"deepseek"), ("Alibaba", r"alibaba|qwen"), ("Huawei", r"huawei|ascend"),
    ("Mistral", r"mistral"), ("Hugging Face", r"hugging ?face"), ("CoreWeave", r"coreweave"),
    ("Nebius", r"nebius"), ("Nscale", r"nscale"), ("Lambda", r"(?<!aws )\blambda\b(?! managed| function)"), ("Oracle", r"oracle|\boci\b"),
    ("Samsung", r"samsung"), ("SK hynix", r"sk ?hynix"), ("Cisco", r"cisco"), ("IBM", r"\bibm\b"),
    ("Broadcom", r"broadcom"), ("Moonshot", r"moonshot|kimi"), ("Cerebras", r"cerebras"), ("Groq", r"\bgroq\b"),
    ("HPE", r"\bhpe\b|hewlett"), ("Dell", r"\bdell\b"), ("Supermicro", r"supermicro"), ("Marvell", r"marvell"),
    ("Qualcomm", r"qualcomm"), ("MediaTek", r"mediatek"), ("Cloudflare", r"cloudflare"), ("Perplexity", r"perplexity"),
    ("ByteDance", r"bytedance|tiktok"), ("Cursor", r"\bcursor\b|anysphere"), ("Thinking Machines", r"thinking machines"),
    ("Reflection AI", r"reflection"), ("Tenstorrent", r"tenstorrent"), ("SoftBank", r"softbank"),
    ("Apollo", r"\bapollo\b"), ("Goldman Sachs", r"goldman"), ("JPMorgan", r"jpmorgan|jp morgan"), ("Citi", r"\bciti(group|bank)?\b"),
    ("HSBC", r"\bhsbc\b"), ("Blackstone", r"blackstone"), ("Nokia", r"\bnokia"), ("Z.ai", r"\bz\.ai\b|zhipu|\bglm-"), ("Decart", r"decart"), ("World Labs", r"world labs"),
]

RELATIONS = [  # kolejność = priorytet
    ("przejęcie", r"przejęci|przejmuje|przejmie|przejąć|kupuje|kupi\b|akwizyc|fuzj|ofert\w* (za|do)|zakup\w* (spółki|firmy)"),
    ("finansowanie", r"inwest|udział\w*|obligac|runda|seri[ai] [a-h]\b|finansow|backstop|gwarancj|kredyt|pożycz|dług|wycen\w+ .*mld|kapitał|lewar"),
    ("kontrakt", r"kontrakt|umow|zamówieni|offtake|pojemno|compute|najem|leasing|dostaw|rezerwac|wypowiada|rezygnuje z"),
    ("partnerstwo", r"partner|współprac|sojusz|integrac|konsorcj|wspóln\w* (projekt|inwest|ofert)|dołącza do|na platformie|w ofercie|włącza"),
]

TAGS = [
    ("Jensen Huang", r"jensen|huang\b"), ("IPO Anthropic", r"anthropic.{0,40}(ipo|s-1|lock-up|akcj)|(ipo|s-1|lock-up).{0,40}anthropic"),
    ("Vera Rubin", r"rubin|\bvera\b"), ("Blackwell", r"blackwell|gb[23]00|b[23]00"),
    ("Eksport / Chiny", r"eksport|\bbis\b|entity list|h20\b|h200|chińsk|chiny|chin\b"),
    ("Neocloudy", r"neocloud|coreweave|nebius|nscale|lambda|backstop"), ("Energia", r"energi|zasilani|\bgw\b|\bmw\b|bess|elektrown|jądrow|turbin"),
    ("Kubernetes", r"kubernetes|\bk8s|cncf"), ("Open source", r"open[- ]?source|open[- ]?weight|otwart\w+ model"),
    ("Agenci AI", r"agent\w* ai|agentow|\bmcp\b|agenci"), ("Benchmarki", r"mlperf|benchmark"),
    ("Kredyt i dług AI", r"cds\b|obligac|kredyt\w* pod gpu|rentowno|dług"), ("Pamięć HBM", r"\bhbm"),
]

KEY = re.compile(
    r"wyniki (nvidia|kwartaln|finansow|q[1-4])|q[1-4] fy20\d\d|\bq[1-4] 20\d\d|ipo\b|s-1\b|przejęci|przejmuje|ogłasza umowę|rezygnuje|przywraca|kapitulacja|odbicie po|"
    r"creditwatch|przed kongres|przesłuch|bis zatwierdził|entity list|zakaz|niezależne dochodzenie|wstrzymuje autoryzację|"
    r"premiera|debiut|(?-i:\bGA\b)|\d{2,4} mld usd|lock-up|ai act|pozew", re.I)


def clean(md):
    md = LINK.sub(r"\1", md)
    md = re.sub(r"\*\*|__|`", "", md)
    md = re.sub(r"<[^>]+>", "", md)
    return re.sub(r"[ \t]+", " ", md).strip()


def split_sections(text):
    secs, cur, report = [], None, ""
    for ln in text.splitlines():
        m = re.match(r"^(#{1,4})\s+(.*)", ln)
        if not m:
            if cur is not None:
                cur["body"].append(ln)
            continue
        if cur:
            secs.append(cur)
            cur = None
        lvl, title = len(m.group(1)), m.group(2).strip()
        low = title.lower()
        if lvl == 1:
            continue
        if lvl == 2 and (low.startswith("raport") or low in ("newsletters summary", "euro neocloud", "ai for networking",
                                                            "ryzyka rynku ai/gpu", "nvidia interconnects")):
            report = re.sub(r"^raport\s*", "", re.sub(r"\s+[—–-]\s+\d{4}.*$", "", title), flags=re.I).strip() or title
            report = report[:1].upper() + report[1:]
            continue
        if SKIP_TITLES.match(low):
            continue
        cur = {"title": title, "report": report, "body": []}
    if cur:
        secs.append(cur)
    return secs


def score_pick(title, text, table, order):
    head, full = title.lower(), (title + " " + text).lower()
    scores = []
    for name, rx in table:
        h = len(re.findall(rx, head)); a = len(re.findall(rx, full))
        scores.append((h * 6 + a, name))
    scores.sort(key=lambda x: (-x[0], order.index(x[1])))
    return scores[0][1] if scores[0][0] else "modele"


def summary(body):
    main, analysis = [], ""
    for p in re.split(r"\n\s*\n", body):
        if not p.strip():
            continue
        # usuń „Źródło: …” do końca linii (linki są osobno w polu links)
        c = re.sub(r"[ \t]*(?:Źródł\w*|Sources?|Sprawdzone źródła)[ \t]*(?:\([^)]*\))?[ \t]*:[^\n]*", "", clean(p)).strip()
        if not c or c.startswith("---") or re.fullmatch(r"[-–—\s]+", c):
            continue
        m = re.match(r"^(Analiza[^:]*|Znaczenie[^:]*|Wniosek|Implikacj[^:]*):\s*(.*)", c, re.S)
        if m:
            analysis = analysis or m.group(2).strip()
            continue
        main.append(c)
    return "\n\n".join(main).strip(), analysis


def words(t):
    return {w for w in re.findall(r"\w{4,}", t.lower())}


def main():
    events = []
    files = sorted({f for f in ROOT.glob("20[0-9][0-9]/*/Newsy_*.md")})
    for f in files:
        m = re.search(r"(\d{4}-\d{2}-\d{2})", f.name)
        if not m:
            continue
        date, day = m.group(1), []
        for s in split_sections(f.read_text(encoding="utf-8")):
            body = "\n".join(s["body"])
            title = re.sub(r"^\d+\.\s+", "", clean(s["title"]))
            text, analysis = summary(body)
            if len(text) < 60 or re.match(r"(nie wykryto|przetworzone wyżej|brak zmian|brak nowych)", text, re.I):
                continue
            from_ai_report = bool(AI_REPORTS.search(s["report"]))
            hits_title, hits_body = len(AI_KW.findall(title)), len(AI_KW.findall(body))
            if not (from_ai_report or hits_title or hits_body >= 3):
                continue
            links = []
            for lab, url in LINK.findall(body):
                if url not in {l["url"] for l in links}:
                    links.append({"label": clean(lab)[:80], "url": url})
            blob = title + " " + text
            companies = [n for n, rx in COMPANIES if re.search(rx, title, re.I) or len(re.findall(rx, text, re.I)) >= 2]
            title_cos = [n for n, rx in COMPANIES if re.search(rx, title, re.I)]
            rel_cos = title_cos if len(title_cos) >= 2 else (companies if 2 <= len(companies) <= 3 else [])
            rel = None
            if rel_cos and len(rel_cos) <= 4 and not re.search(r"\bvs\.?\b|porówn|konkuren|\bkontra\b|versus|ranking", title, re.I):
                rel = next((n for n, rx in RELATIONS if re.search(rx, title, re.I)), None)
            # pary zapisane jako „A–B” w tytule mają pierwszeństwo przed „każdy z każdym”
            pairs = []
            for a, b in re.findall(r"([\w.&/ ]{2,30}?)\s?[–—-]\s?([\w.&/ ]{2,30})", title):
                ca = [n for n, rx in COMPANIES if re.search(rx, a.split()[-1] if a.split() else a, re.I)]
                cb = [n for n, rx in COMPANIES if re.search(rx, b.split()[0] if b.split() else b, re.I)]
                if ca and cb and ca[0] != cb[0]:
                    pairs.append([ca[0], cb[0]])
            if pairs and not rel:
                rel = next((n for n, rx in RELATIONS if re.search(rx, title + " " + text[:400], re.I)), "kontrakt")
            if rel and not pairs:
                pairs = [[a, b] for i, a in enumerate(rel_cos) for b in rel_cos[i + 1:]]
            eid = date + "-" + hashlib.sha1((s["report"] + "|" + title).encode("utf-8")).hexdigest()[:7]
            ev = {
                "id": eid, "date": date, "title": title, "report": s["report"], "text": text, "analysis": analysis,
                "links": links[:6], "category": score_pick(title, text, CATS, CAT_ORDER),
                "companies": companies,
                "tags": [n for n, rx in TAGS if re.search(rx, title, re.I) or len(re.findall(rx, text, re.I)) >= 3],
                "file": str(f.relative_to(ROOT)),
                "key": bool(KEY.search(title)) and bool(companies),
                "rel": rel, "relPairs": pairs if rel else [],
            }
            # deduplikacja w obrębie dnia (ten sam temat w kilku raportach)
            dup = None
            for d in day:
                a, b = words(d["title"]), words(title)
                common = len(a & b)
                if common >= 3 and common / min(len(a), len(b)) >= 0.5:
                    dup = d
                    break
            if dup:
                if len(text) > len(dup["text"]):
                    dup.update({k: ev[k] for k in ("text", "analysis", "title", "category")})
                dup["companies"] = sorted(set(dup["companies"]) | set(companies), key=[c for c, _ in COMPANIES].index)
                dup["tags"] = sorted(set(dup["tags"]) | set(ev["tags"]), key=[t for t, _ in TAGS].index)
                dup["key"] = dup["key"] or ev["key"]
                if not dup["rel"] and ev["rel"]:
                    dup["rel"], dup["relPairs"] = ev["rel"], ev["relPairs"]
                for l in links:
                    if l["url"] not in {x["url"] for x in dup["links"]} and len(dup["links"]) < 8:
                        dup["links"].append(l)
                continue
            day.append(ev)
        events.extend(day)

    for i, e in enumerate(events):
        e["n"] = i
    seen = Counter()
    for e in events:  # gwarancja unikalności id
        seen[e["id"]] += 1
        if seen[e["id"]] > 1:
            e["id"] += f"-{seen[e['id']]}"

    OUT.write_text("// Wygenerowano przez timeline/build.py – nie edytować ręcznie\nwindow.AI_EVENTS = "
                   + json.dumps(events, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    write_rss(events, OUT.parent / "feed.xml", "AI – oś czasu (Newsy)",
              "Wydarzenia ze świata AI z codziennych raportów Newsy.", 150)
    write_rss([e for e in events if e["key"]], OUT.parent / "feed-kluczowe.xml", "AI – oś czasu: kluczowe (Newsy)",
              "Tylko kluczowe wydarzenia ze świata AI z codziennych raportów Newsy.", 100)
    print(f"{len(events)} wydarzeń, kluczowe: {sum(e['key'] for e in events)}", file=sys.stderr)
    print("kategorie:", dict(Counter(e["category"] for e in events)), file=sys.stderr)
    print("firmy:", dict(Counter(c for e in events for c in e["companies"]).most_common(12)), file=sys.stderr)


CAT_LABELS_EN = {"modele": "Models & research", "agenci": "Agents & tools", "sprzęt": "Chips & hardware",
                 "infrastruktura": "Infrastructure & DC", "finanse": "Finance & markets", "umowy": "Deals & M&A",
                 "regulacje": "Regulation & policy", "bezpieczeństwo": "Security"}
TAG_EN = {"IPO Anthropic": "Anthropic IPO", "Eksport / Chiny": "Export controls / China", "Neocloudy": "Neoclouds",
          "Energia": "Energy", "Agenci AI": "AI agents", "Benchmarki": "Benchmarks", "Kredyt i dług AI": "AI credit & debt",
          "Pamięć HBM": "HBM memory"}


def write_rss(events, path, title, desc, limit, lang="pl", tr=None):
    """Kanał RSS 2.0 z najnowszymi wydarzeniami (data publikacji = data raportu, 7:00 UTC).
    lang="en" + tr={id: {title, text, analysis}} daje wersję angielską (brak tłumaczenia → tekst polski)."""
    en, tr = lang == "en", tr or {}
    items = sorted(events, key=lambda e: (e["date"], -e["n"]), reverse=True)[:limit]
    def pub(e):
        return format_datetime(datetime.fromisoformat(e["date"] + "T07:00:00").replace(tzinfo=timezone.utc))
    out = ['<?xml version="1.0" encoding="UTF-8"?>',
           '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">', "<channel>",
           f"<title>{escape(title)}</title>", f"<link>{SITE}{'?lang=en' if en else ''}</link>",
           f"<description>{escape(desc)}</description>", f"<language>{lang}</language>",
           f'<atom:link href="{SITE}{path.name}" rel="self" type="application/rss+xml"/>',
           f"<lastBuildDate>{pub(items[0]) if items else format_datetime(datetime.now(timezone.utc))}</lastBuildDate>"]
    for e in items:
        t = tr.get(e["id"], {}) if en else {}
        e_title, e_text, e_an = t.get("title") or e["title"], t.get("text") or e["text"], t.get("analysis") or e["analysis"]
        guid = hashlib.sha1((e["date"] + "|" + e["title"]).encode("utf-8")).hexdigest()[:16] + ("-en" if en else "")
        html = "".join(f"<p>{escape(p)}</p>" for p in e_text.split("\n\n"))
        if e_an:
            html += f"<p><strong>{'Analysis' if en else 'Analiza'}:</strong> {escape(e_an)}</p>"
        if e["links"]:
            html += f"<p>{'Sources' if en else 'Źródła'}: " + " · ".join(
                f'<a href="{escape(l["url"])}">{escape(l["label"])}</a>' for l in e["links"]) + "</p>"
        html += f'<p><a href="{REPO}{e["file"]}">{"Report" if en else "Raport"} {e["date"]}</a></p>'
        cat = (CAT_LABELS_EN if en else CAT_LABELS).get(e["category"], e["category"])
        cats = [cat] + e["companies"] + [TAG_EN.get(x, x) if en else x for x in e["tags"]]
        out += ["<item>", f"<title>{escape(('★ ' if e['key'] else '') + e_title)}</title>",
                f"<link>{SITE}{'?lang=en' if en else ''}#ev={e['id']}</link>",
                f'<guid isPermaLink="false">newsy-ai-{guid}</guid>', f"<pubDate>{pub(e)}</pubDate>",
                *[f"<category>{escape(c)}</category>" for c in cats],
                f"<description><![CDATA[{html.replace(']]>', ']]&gt;')}]]></description>", "</item>"]
    out += ["</channel>", "</rss>"]
    path.write_text("\n".join(out) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
