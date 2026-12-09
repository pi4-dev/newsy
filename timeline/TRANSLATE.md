# Tłumaczenie osi czasu na angielski (bez klucza API)

Angielską wersję treści wydarzeń tłumaczy sesja Claude, która pisze codzienny raport.
Tłumaczenia leżą w repozytorium w `timeline/en.json`; workflow strony tylko składa z nich
`data-en.js` i `feed-en*.xml`. Wydarzenia bez tłumaczenia strona angielska pokazuje po polsku (plakietka „PL”).

## Procedura (po zapisaniu raportu `Newsy_RRRR-MM-DD.md`)

1. `python3 timeline/build.py` – odśwież `data.js` o nowy raport.
2. `python3 timeline/translate.py --pending 100 --out /tmp/pending.json` – lista do przetłumaczenia
   (najpierw najnowsze, potem zaległe archiwum; na stderr łączna liczba zaległych).
3. Przetłumacz każdą pozycję i zapisz `/tmp/translated.json` jako listę
   `[{"id": "...", "title": "...", "text": "...", "analysis": "..."}]` (te same `id`). Zasady:
   - naturalny, zwięzły angielski dla technicznego odbiorcy; nic nie dodawaj, nie pomijaj, nie streszczaj;
   - nazwy firm, produktów i modeli, liczby, jednostki, waluty i daty bez zmian; zapis liczb po angielsku
     (`12,9 mld USD` → `USD 12.9 bn`, `bln` → `trillion`, `1,5 tys.` → `1.5k`);
   - zachowaj podział na akapity / linie (`\n`); etykiety w treści tłumacz (`Analiza:` → `Analysis:`,
     `Znaczenie:` → `Why it matters:`, `Źródło` → `Source`);
   - puste pole zostaw puste.
   Pracuj paczkami (np. po 20 pozycji) i zapisuj plik po każdej paczce – jeśli zabraknie czasu,
   zaimportuj to, co jest gotowe; reszta wróci w kolejnym `--pending`.
4. `python3 timeline/translate.py --import /tmp/translated.json` – dopisuje do `en.json`
   i buduje `data-en.js`, `feed-en.xml`, `feed-en-key.xml`.
5. Commit na `main`: `timeline/en.json timeline/data-en.js timeline/feed-en.xml timeline/feed-en-key.xml`
   (komunikat np. „Oś czasu: tłumaczenia EN RRRR-MM-DD”). Push uruchamia publikację strony.

Tłumaczenie jest dodatkiem: jego błąd nie może zablokować raportu ani maila – opisz go w podsumowaniu sesji.

Opcjonalnie, z kluczem API: `ANTHROPIC_API_KEY=... python3 timeline/translate.py --api`.
