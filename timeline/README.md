# Nvidia – oś czasu

Interaktywna oś czasu wydarzeń związanych z Nvidią, zbudowana z raportów `2026/*/Newsy_*.md`.

- **Podgląd:** otwórz `timeline/index.html` w przeglądarce (działa lokalnie, bez serwera).
- **Aktualizacja danych:** po dodaniu nowych raportów uruchom

  ```bash
  python3 timeline/build.py
  ```

  Skrypt wyszukuje sekcje raportów dotyczące Nvidii, usuwa duplikaty w obrębie dnia,
  przypisuje kategorię (zarząd, regulacje, finanse, przejęcia, technologia, bezpieczeństwo),
  wątki (np. Jensen Huang, Hugging Face, Vera Rubin, eksport) i oznacza wydarzenia kluczowe,
  a wynik zapisuje do `timeline/data.js`.

Funkcje: wyszukiwarka, filtry kategorii i wątków, tryb „tylko kluczowe”, wykres aktywności
dziennej (klik przenosi do dnia), rozwijane karty z analizą i linkami do źródeł, jasny/ciemny motyw.

## GitHub Pages

Workflow `.github/workflows/timeline-pages.yml` przy każdym pushu nowego raportu na `main`
(oraz codziennie o 7:17 UTC i ręcznie przez *Run workflow*) uruchamia `build.py`
i publikuje stronę pod adresem **https://pi4-dev.github.io/newsy/**.

Jednorazowo w ustawieniach repozytorium: *Settings → Pages → Build and deployment → Source: GitHub Actions*.
