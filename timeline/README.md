# AI – oś czasu

Interaktywna oś czasu **wszystkich wydarzeń związanych z AI** z raportów `RRRR/MM/Newsy_*.md`:
modele i agenci, chipy i sprzęt, infrastruktura i centra danych, finanse, przejęcia, regulacje, bezpieczeństwo.

**Strona:** https://pi4-dev.github.io/newsy/

## Funkcje

- wyszukiwarka z podświetlaniem trafień,
- filtry: **firmy** (Nvidia, Anthropic, OpenAI, Google, Microsoft…), **kategorie**, **wątki** (IPO Anthropic, Vera Rubin, Eksport / Chiny, Neocloudy, Energia…), „tylko kluczowe”,
- wykres aktywności dziennej w podziale na kategorie (klik → przejście do dnia),
- rozwijane karty z analizą, linkami do źródeł i odnośnikiem do raportu,
- filtry zapisywane w adresie – np. [oś czasu Nvidii](https://pi4-dev.github.io/newsy/#firma=Nvidia), [tylko kluczowe](https://pi4-dev.github.io/newsy/#kluczowe=1), [IPO Anthropic](https://pi4-dev.github.io/newsy/#watek=IPO%20Anthropic),
- jasny/ciemny motyw, wersja mobilna,
- kanały RSS: [wszystkie wydarzenia](https://pi4-dev.github.io/newsy/feed.xml) (150 najnowszych) i [tylko kluczowe](https://pi4-dev.github.io/newsy/feed-kluczowe.xml) (100 najnowszych).

## Dane

`build.py` czyta raporty, wybiera sekcje dotyczące AI (wszystkie z raportów AI-ML, Ryzyka rynku AI/GPU,
euro neocloud, AI for networking oraz sekcje raportu technologicznego i newsletterów ze słowami kluczowymi AI),
usuwa duplikaty w obrębie dnia, przypisuje kategorię, firmy i wątki, oznacza wydarzenia kluczowe
i zapisuje wynik do `data.js` oraz kanały RSS `feed.xml` i `feed-kluczowe.xml`. Lokalnie:

```bash
python3 timeline/build.py
```

## GitHub Pages

Workflow `.github/workflows/timeline-pages.yml` przy każdym pushu nowego raportu na `main`
(oraz codziennie o 7:17 UTC i ręcznie przez *Run workflow*) uruchamia `build.py` i publikuje stronę.
