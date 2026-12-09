#!/usr/bin/env python3
"""Tłumaczy wydarzenia z timeline/data.js na angielski i zapisuje timeline/data-en.js + feed-en.xml + feed-en-key.xml.

Tłumaczenia są przechowywane w repozytorium w timeline/en.json (klucz = id, pole "h" = skrót treści PL),
więc tłumaczone są tylko nowe lub zmienione wydarzenia. Tłumaczy je sesja Claude, która pisze codzienny raport
(procedura: timeline/TRANSLATE.md) – bez klucza API:

  python3 timeline/translate.py --pending 100 --out /tmp/pending.json   # wydarzenia do przetłumaczenia
  python3 timeline/translate.py --import /tmp/translated.json            # dopisz tłumaczenia i zbuduj pliki EN

Bez argumentów skrypt tylko buduje data-en.js i feed-en*.xml z en.json (tak działa workflow strony).
Opcjonalnie, gdy ustawiony jest ANTHROPIC_API_KEY, `--api` tłumaczy brakujące pozycje przez Claude API.
Dla wydarzeń bez tłumaczenia strona angielska pokazuje tekst polski (plakietka „PL”).
"""
import argparse, hashlib, json, os, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from build import write_rss  # noqa: E402

MODEL = "claude-opus-5-5"
BATCH = 8
WORKERS = 4

SYSTEM = (
    "You translate items from a Polish IT/AI industry news digest into natural, concise English for a technical "
    "audience. Keep company, product and model names, numbers, units, currencies and dates exactly as they are "
    "(convert Polish number formatting: '12,9 mld USD' -> 'USD 12.9 bn', 'bln' -> 'trillion', '1,5 tys.' -> '1.5k'). "
    "Keep paragraph breaks (blank lines). Do not add, drop or summarise information. "
    "Return every item with the same id; if a field is empty, return it empty."
)

SCHEMA = {
    "type": "object",
    "properties": {"items": {"type": "array", "items": {
        "type": "object",
        "properties": {"id": {"type": "string"}, "title": {"type": "string"},
                       "text": {"type": "string"}, "analysis": {"type": "string"}},
        "required": ["id", "title", "text", "analysis"], "additionalProperties": False}}},
    "required": ["items"], "additionalProperties": False,
}


def load_events():
    raw = (HERE / "data.js").read_text(encoding="utf-8")
    return json.loads(raw.split("=", 1)[1].strip().rstrip(";"))


def digest(e):
    return hashlib.sha1((e["title"] + "\n" + e["text"] + "\n" + e["analysis"]).encode("utf-8")).hexdigest()[:12]


def translate_batch(client, batch):
    import anthropic
    payload = [{"id": e["id"], "title": e["title"], "text": e["text"], "analysis": e["analysis"]} for e in batch]
    try:
        resp = client.beta.messages.create(
            model=MODEL,
            max_tokens=16000,
            system=SYSTEM,
            betas=["server-side-fallback-2026-07-01"],
            fallbacks="default",
            output_config={"effort": "low", "format": {"type": "json_schema", "schema": SCHEMA}},
            messages=[{"role": "user", "content": "Translate these items to English:\n" + json.dumps(payload, ensure_ascii=False)}],
        )
    except anthropic.RateLimitError as err:
        print(f"  limit zapytań – pomijam paczkę ({err})", file=sys.stderr)
        return {}
    except anthropic.APIStatusError as err:
        print(f"  błąd API {err.status_code} – pomijam paczkę", file=sys.stderr)
        return {}
    except anthropic.APIConnectionError:
        print("  błąd połączenia – pomijam paczkę", file=sys.stderr)
        return {}
    if resp.stop_reason in ("refusal", "max_tokens"):
        print(f"  stop_reason={resp.stop_reason} – pomijam paczkę", file=sys.stderr)
        return {}
    text = next((b.text for b in resp.content if b.type == "text"), "")
    try:
        items = json.loads(text)["items"]
    except (ValueError, KeyError):
        print("  niepoprawny JSON – pomijam paczkę", file=sys.stderr)
        return {}
    ids = {e["id"] for e in batch}
    return {i["id"]: {"title": i["title"], "text": i["text"], "analysis": i["analysis"]} for i in items if i["id"] in ids}


def save_cache(path, cache):
    # jeden wpis na linię, posortowane – czytelne diffy w repozytorium
    path.parent.mkdir(parents=True, exist_ok=True)
    lines = [json.dumps(k, ensure_ascii=False) + ":" + json.dumps(cache[k], ensure_ascii=False) for k in sorted(cache)]
    path.write_text("{\n" + ",\n".join(lines) + "\n}\n", encoding="utf-8")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--cache", default=str(HERE / "en.json"))
    ap.add_argument("--limit", type=int, default=0, help="maks. liczba wydarzeń do przetłumaczenia (0 = bez limitu)")
    ap.add_argument("--pending", type=int, metavar="N",
                    help="wypisz N wydarzeń bez aktualnego tłumaczenia (najnowsze najpierw) jako JSON i zakończ")
    ap.add_argument("--out", help="plik wyjściowy dla --pending (domyślnie stdout)")
    ap.add_argument("--import", dest="imp", metavar="PLIK",
                    help='dopisz tłumaczenia z pliku JSON: [{"id","title","text","analysis"}, ...]')
    ap.add_argument("--api", action="store_true", help="tłumacz brakujące pozycje przez Claude API (wymaga klucza)")
    args = ap.parse_args()

    events = load_events()
    by_id = {e["id"]: e for e in events}
    cache_path = Path(args.cache)
    cache = json.loads(cache_path.read_text(encoding="utf-8")) if cache_path.exists() else {}
    todo = [e for e in events if cache.get(e["id"], {}).get("h") != digest(e)]
    # kolejność jak na stronie: najnowszy dzień najpierw, w obrębie dnia rosnąco po "n"
    todo.sort(key=lambda e: (-int(e["date"].replace("-", "")), e.get("n", 0)))

    if args.pending is not None:
        items = [{"id": e["id"], "title": e["title"], "text": e["text"], "analysis": e["analysis"]}
                 for e in todo[:args.pending]]
        out = json.dumps(items, ensure_ascii=False, indent=1)
        if args.out:
            Path(args.out).write_text(out, encoding="utf-8")
        else:
            print(out)
        print(f"Do przetłumaczenia: {len(todo)} (wypisano {len(items)})", file=sys.stderr)
        return

    if args.imp:
        items = json.loads(Path(args.imp).read_text(encoding="utf-8"))
        ok = 0
        for i in items:
            e = by_id.get(i.get("id"))
            if not e or not str(i.get("title", "")).strip() or (e["text"].strip() and not str(i.get("text", "")).strip()):
                print(f"  pomijam niekompletną/nieznaną pozycję: {i.get('id')}", file=sys.stderr)
                continue
            cache[e["id"]] = {"title": i["title"].strip(), "text": i["text"].strip(),
                              "analysis": (i.get("analysis") or "").strip() if e["analysis"].strip() else "",
                              "h": digest(e)}
            ok += 1
        save_cache(cache_path, cache)
        print(f"Zaimportowano {ok}/{len(items)} tłumaczeń", file=sys.stderr)
        todo = []

    if args.limit:
        todo = todo[:args.limit]
    has_key = any(os.environ.get(k) for k in ("ANTHROPIC_API_KEY", "ANTHROPIC_AUTH_TOKEN"))
    if todo and args.api and has_key:
        import anthropic
        client = anthropic.Anthropic()
        from concurrent.futures import ThreadPoolExecutor, as_completed
        print(f"Tłumaczę {len(todo)} wydarzeń…", file=sys.stderr)
        batches = [todo[i:i + BATCH] for i in range(0, len(todo), BATCH)]
        cache_path.parent.mkdir(parents=True, exist_ok=True)
        with ThreadPoolExecutor(max_workers=WORKERS) as pool:
            futures = {pool.submit(translate_batch, client, b): b for b in batches}
            for done, fut in enumerate(as_completed(futures), 1):
                batch = futures[fut]
                for eid, t in fut.result().items():
                    e = next(x for x in batch if x["id"] == eid)
                    cache[eid] = {**t, "h": digest(e)}
                # zapis po każdej paczce – przerwane uruchomienie nie traci pracy
                save_cache(cache_path, cache)
                print(f"  paczka {done}/{len(batches)}", file=sys.stderr)
    elif todo:
        print(f"Bez tłumaczenia: {len(todo)} wydarzeń (procedura: timeline/TRANSLATE.md).", file=sys.stderr)

    tr = {e["id"]: {k: cache[e["id"]][k] for k in ("title", "text", "analysis")}
          for e in events if e["id"] in cache}
    (HERE / "data-en.js").write_text(
        "// Wygenerowano przez timeline/translate.py – nie edytować ręcznie\nwindow.AI_EVENTS_EN = "
        + json.dumps(tr, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    write_rss(events, HERE / "feed-en.xml", "AI timeline (Newsy)",
              "AI industry events from the daily Newsy digest.", 150, lang="en", tr=tr)
    write_rss([e for e in events if e["key"]], HERE / "feed-en-key.xml", "AI timeline: key events (Newsy)",
              "Key AI industry events from the daily Newsy digest.", 100, lang="en", tr=tr)
    print(f"Przetłumaczone: {len(tr)}/{len(events)}", file=sys.stderr)


if __name__ == "__main__":
    main()
