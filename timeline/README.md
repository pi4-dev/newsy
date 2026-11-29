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
