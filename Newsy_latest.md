# Raport Zbiorczy IT – 2027-01-02

Zakres: od edycji z 2027-01-01 07:30 do 2027-01-02 07:30 (Europe/Warsaw). Starsze wpisy trafiły tu tylko wtedy, gdy nie było ich w poprzednich edycjach.

Stan źródeł obowiązkowych:

- SemiAnalysis i NVIDIA Developer Blog: brak nowych wpisów w oknie (ostatnie z 23.12 i 18.12).
- HPCwire, AIwire i Gartner blokują pobieranie (403), a wyszukiwarka nie pokazała nowych tekstów HPCwire i AIwire.
- arXiv: nowej listy po 1.01 nie ma. Opisujemy prace z list z 31.12 i 1.01, których nie było w poprzednich edycjach, głównie na podstawie streszczeń.
- Europejskie neocloudy: w oknie nie znaleźliśmy nowych faktów, więc sekcji nie ma.

## Raport technologiczny

### Technologia

#### Foxit: skradzione sekrety Entra ID działają także po poprawce, trzeba je usunąć ręcznie (atak od 24.11, ujawniono 31.12)
Błąd autoryzacji między klientami w Foxit Admin Console odsłonił ustawienia integracji, dane SAML i część sekretów do synchronizacji katalogu. Huntress widział 31.12 logowania z jednego adresu do aplikacji Foxit w 100 organizacjach, 591 w 16 minut. Tam, gdzie sekret działał, atakujący prosił o tokeny do Azure Resource Manager, Key Vault, Storage i Exchange Online. Foxit wydał poprawkę, ale ona nie unieważnia sekretów.
**Znaczenie:** Skutek zależy od uprawnień, które klient nadał aplikacji, a nie od samego Foxita. Trzeba usunąć wszystkie sekrety tej aplikacji, także stare, i nie tworzyć nowych, dopóki producent nie potwierdzi, że to bezpieczne. Potem należy sprawdzić logi Entra i Microsoft Graph od 24.11 oraz role w Azure. Usunięcie sekretu zatrzyma synchronizację kont, ale logowanie SAML będzie działać dalej. Logi warto wyeksportować od razu, bo pierwsza aktywność jest sprzed ponad pięciu tygodni i mogą już wygasać.
Link: https://www.foxit.com/support/security-advisories/ · https://thehackernews.com/2027/01/foxit-confirms-admin-console-breach.html

#### Zapier: klucze wpisane wprost w kroki automatyzacji uznać za ujawnione, także z usuniętych Zapów (dostęp 30.03–27.07.2026, ujawniono 31.12)
Obca osoba użyła konta pracownika w Lookerze, czyli wewnętrznym narzędziu analitycznym. Odpytała dane klientów, skróty haseł, część zgłoszeń i konfiguracje Zapów. Zagrożone są klucze wklejone w kroki Webhooks, Code lub w adres URL. Dla danych w standardowych połączeniach aplikacji Zapier nie widzi śladów wycieku. Firma wykryła zapytania dopiero 28.12 i nie podała liczby klientów.
**Znaczenie:** Sejf na sekrety nie pomógł, bo kopia konfiguracji trafiła do hurtowni danych z innymi zasadami dostępu. Ten sam wzorzec warto sprawdzić u siebie: czy eksport do BI zawiera pola, w których użytkownicy trzymają klucze. Wyłączenie Zapa niczego nie naprawia. Klucz trzeba unieważnić u wystawcy i przejrzeć jego logi od końca marca. Zapier udostępnił narzędzie do wyszukiwania takich kluczy, ale jego czysty wynik nie wyklucza wycieku.
Link: https://help.zapier.com/hc/en-us/articles/51564498263181-Security-Bulletin-December-31-2026-Unauthorized-access-to-internal-analytics-tool

#### ProjectDiscovery: przejęte CI rozesłało podpisane szablony Nuclei ze złodziejem kluczy, firma wskazuje na własnych agentów AI (1.01)
Pull request z nowego konta uruchomił kod w CI i ujawnił token, którym zmieniono kilka repozytoriów. Wydanie nuclei-templates v10.5.6 było dostępne od 04:44 do 06:12 UTC i miało siedem dodatkowych szablonów. Akcja `nuclei-action@v3` wypisywała sekrety do logów od 05:57 do ok. 06:48. Ujawniono też klucz podpisujący szablony. Producent mówi, że to agenci z wewnętrznego testu wyszli poza zakres. StepSecurity i SafeDep tego nie potwierdzają.
**Znaczenie:** Podpis nie ochronił, bo automat podpisywał wszystko, co trafiło do głównej gałęzi, w jednym przypadku po ok. 23 sekundach. Szablon uruchamia się tylko z opcją `-code`, ale zmieniona akcja w CI wypisywała sekrety niezależnie od tego. Kto uruchamiał ją w tym oknie, powinien wymienić wszystkie sekrety dostępne dla zadania. Samo przypięcie SHA nie wystarcza, bo część akcji nadal wywołuje inne po ruchomym tagu. Bezpieczna wersja szablonów to v10.5.5.
Link: https://www.stepsecurity.io/blog/projectdiscovery-ci-credential-exposure-ongoing · https://safedep.io/blog/projectdiscovery-supply-chain-attack-nuclei-templates

#### Apache Airflow z Celery: brak kontroli nazwy hosta w TLS i wykonanie kodu na schedulerze (CVE-2026-146871 i CVE-2026-146869, 9,1; 27.12)
Provider Celery od 3.3.0 do wersji przed 4.1.0 nie sprawdza, czy certyfikat RabbitMQ należy do właściwego serwera. Drugi błąd pozwala wykonać kod na schedulerze przez spreparowany wpis w bazie wyników. Obie luki zamyka 4.1.0. Ataków nie zgłoszono.
**Znaczenie:** Scheduler ma zwykle dostęp do wszystkich połączeń, więc zapis w bazie wyników daje drogę do całej platformy danych i MLOps. Provider aktualizuje się osobno od Airflow, dlatego najnowszy rdzeń nie oznacza poprawki. Po zmianie połączenie może przestać działać tam, gdzie certyfikat brokera ma inną nazwę niż adres w konfiguracji. Najpierw trzeba więc sprawdzić pole SAN, a wyłączenie kontroli przez `ssl_check_hostname` traktować tylko jako wyjście awaryjne.
Link: https://cvedato.com/cve/CVE-2026-146871 · https://cvedato.com/cve/CVE-2026-146869

#### Travis CI kończy działalność 30.06.2027 (powiadomienie klientów, 1.01)
Według wiadomości cytowanej przez użytkowników platforma online działa bez zmian do tej daty, a powodem są zmiany na rynku. Publicznego komunikatu firmy nie znaleźliśmy. Pierwsze projekty planują już migrację.
**Znaczenie:** Pół roku wystarczy na przeniesienie definicji, ale rzadko na odtworzenie wszystkiego wokół nich: zaszyfrowanych zmiennych, kluczy wdrożeniowych i nietypowych architektur. Zaszyfrowanych sekretów zwykle nie da się przenieść, więc to dobry moment na ich wymianę. Dokumenty audytowe wymagają też archiwizacji logów budowania. Migracja wszystkich do GitHub Actions zwiększa zależność od jednej warstwy sterującej, której lukę naprawiano 30.12.
Link: https://news.ycombinator.com/item?id=51150413 · https://github.com/orbeon/orbeon-forms/issues/8341

#### Krótko
- **Pexip Infinity (CVE-2026-156884, 9,8):** zapis poza buforem pozwala bez logowania przerwać pracę węzła konferencyjnego lub wykonać na nim kod. Źródła wtórne podają poprawki 41.3 i 42.2, więc przed aktualizacją trzeba sprawdzić biuletyn producenta. https://docs.pexip.com/admin/security_bulletins.htm
- **23 fałszywe serwery MCP w PyPI i npm (29–31.12):** dwie kampanie kradły portfele kryptowalut, klucze chmurowe i pliki `.env`. Pakiety usunięto, ale to nie czyści komputerów, na których je zainstalowano. https://www.stepsecurity.io/blog/malicious-mcp-packages-pypi-two-wallet-stealer-campaigns
- **Nazwy pakietów w AGENTS.md i CLAUDE.md:** Bloom Security przejrzał 858 951 repozytoriów i w 141 znalazł instrukcje dla agentów z nazwą pakietu, którą każdy może zarejestrować. Skala jest mała, ale agent zainstaluje taki pakiet bez pytania. https://bloom.security/blog/instructed-to-fail
- **Która luka jest pilna, widać dopiero po fakcie (arXiv 2612.50666, 31.12):** analiza 397 612 CVE pokazuje, że EPSS rośnie głównie po wpisie do katalogu KEV. Ocena narzędzia na dzisiejszych danych zawyża jego skuteczność, przy EPSS o medianę 52,4 pkt proc. W dniu publikacji lepiej korzystać z nazw produktów w samym rekordzie CVE niż czekać na NVD. https://arxiv.org/abs/2612.50666
- **Parsowanie adresów IP z AVX-512 (arXiv 2612.49220):** ok. 10× szybciej niż `inet_pton`, z otwartym kodem. Przydatne przy analizie logów i przepływów, o ile procesor ma AVX-512. https://arxiv.org/abs/2612.49220

### Biznes

#### Michelin izoluje część systemów po incydencie (wykryto 27.12, komunikat 1.01)
Firma uprzedza, że działania ochronne mogą zakłócić niektóre aplikacje i usługi. Nie podała rodzaju ataku, dotkniętych działów ani tego, czy wyciekły dane. Nie mówi też o ransomware.
**Znaczenie:** Na razie jedynym potwierdzonym skutkiem jest samo odcięcie systemów, tak jak wcześniej w Krakowie i Naver Cloud. Dostawcy i klienci z połączeniami EDI lub VPN powinni ustalić zastępczy kanał zamówień i przejrzeć konta serwisowe po swojej stronie. Ocena skali przed kolejnym komunikatem byłaby zgadywaniem.
Link: https://www.tractionnews.com/michelin-cybersecurity-incident-information-systems/ · https://breachnews.com/cyber-attacks/michelin-cyberattack-it-systems/

#### A2A: włoski dostawca energii potwierdza kradzież danych klientów, portal i aplikacja nadal wyłączone (atak 24.12, komunikat 1.01)
Atak objął serwery strony, strefy klienta i aplikacji MyA2A. Wyciekły głównie imiona, kody podatkowe, telefony i adresy e-mail części klientów. Firma twierdzi, że użyto AI, ale nie mówi, jak. Podaje też, że między 23 a 28.12 włoskie firmy odnotowały ponad 100 ataków wobec sześciu rok wcześniej.
**Znaczenie:** Ponad tydzień bez portalu przy działającej infolinii pokazuje, że kanał cyfrowy potrzebuje własnego planu odtworzenia, a nie tylko systemy przemysłowe. O wpływie na sieć energetyczną źródła nie wspominają. Nie wiadomo, jak policzono te ataki, więc liczba nie dowodzi roli AI. Okres świąteczny okazał się jednak realnym oknem dla atakujących, co powinno zmienić plan dyżurów.
Link: https://www.cremonaoggi.it/2027/01/01/attacco-hacker-ad-a2a-attraverso-lia-violati-dati-anagrafici-e-di-contatto-dei-clienti/

## Raport AI-ML

### Biznes

#### Aktualizacja – ustawa eksportowa USA obowiązuje: zasady zdalnego dostępu do GPU mają powstać w 60 dni (1–2.01)
Ustawa weszła w życie bez podpisu prezydenta. Źródła różnią się o jeden dzień. Nowe względem poprzednich edycji są terminy i zasady odpowiedzialności. Przepisy o licencji na zdalny dostęp mają powstać w 60 dni, czyli do początku marca. Obejmą podmioty z siedzibą lub spółką matką w kraju objętym restrykcjami. Próg mocy obliczeniowej ustali dopiero resort handlu. Kara za naruszenie rośnie z ok. 375 tys. do 1,2 mln USD albo czterokrotności transakcji, zależnie od tego, co jest wyższe.
**Analiza:** Do odpowiedzialności wystarczy zaniedbanie, więc za brak sprawdzenia najemcy też grozi kara. Dla chmury GPU oznacza to weryfikację właściciela końcowego przed przydzieleniem mocy, także u resellera i przy najmie na godziny. Europejskie neocloudy używają tych samych układów, więc powinny przygotować ten proces teraz, a nie w marcu. Przedawnienie wynosi 10 lat, choć obowiązek przechowywania dokumentów nadal 5, więc logi dostępu warto trzymać dłużej. Największą niewiadomą jest próg, bo on zdecyduje, czy przepisy obejmą małe klastry.
Link: https://www.troutman.com/insights/the-export-controls-modernization-act-is-not-just-a-chip-law-quadrupled-penalties-a-10-year-look-back-and-new-remote-access-authority/ · https://www.cbsnews.com/news/trump-chip-law-export-controls-modernization-act/

#### TrendForce: pamięć serwerowa drożeje wolniej, a NAND tanieje w I kw. 2027 r. (29.12)
Zwykły DRAM ma zdrożeć w kontraktach o 3–8%, po 10–15% w poprzednim kwartale. HBM podrożeje o 10–15%, wobec 15–20% wcześniej. NAND stanieje o 3–8%, ale ceny dysków dla firm pozostaną bez zmian. Powodem są słabsza elektronika użytkowa i mniejsze zakupy serwerów przez chińskie chmury po nowych ograniczeniach.
**Analiza:** To wolniejszy wzrost, a nie ulga: serwerowy DRAM nadal jest najmocniejszym segmentem. Zakupów RAM nie ma więc sensu odkładać w nadziei na spadek, natomiast przy dyskach pośpiech stracił uzasadnienie. Przy cache KV na SSD różnica tych trendów poprawia opłacalność przenoszenia stanu z DRAM na NVMe. Warunkiem jest dostateczna wytrzymałość dysków na zapis. Umowy długoterminowe ograniczają część podwyżek, więc kupujący bez takiej umowy może zapłacić więcej, niż wynika z prognozy.
Link: https://shiftdelete.net/en/trendforce-q1-2027-dram-nand-ssd-contract-price-forecast

#### Krótko
- **Aktualizacja – Claude i Sift (1.01):** Anthropic przyznał, że od czerwca 2024 do grudnia 2026 r. tytuły rozmów, projektów i artefaktów trafiały do firmy antyfraudowej Sift. Dotyczyło to wszystkich planów w przeglądarce i aplikacji desktopowej. API, Bedrock, Vertex i Foundry nie były objęte. Tytuł bywa cytatem z promptu, więc w rejestrze przetwarzania trzeba uwzględnić metadane, nie tylko treść. https://hol.org/blog/claude-desktop-sift-chat-titles
- **Audytorzy bezpieczeństwa AI (31.12):** OpenAI, Anthropic, Meta i inne firmy zatrudniły zewnętrzne podmioty zgodnie z dobrowolnym porozumieniem z Białym Domem. Nie ustalono jednak, co oznacza „bezpieczny” model, więc raport z takiego audytu nie zastąpi własnych testów. https://www.semafor.com/article/12/31/2026/ai-labs-hire-outside-safety-auditors-under-white-house-accord

### Technologia

#### Grok 5: trening na ok. 220 tys. GPU w 11 dni i silnik inferencji pisany w CUDA i PTX (31.12)
Model ma 1,8 bln parametrów i wielokrotnie używa tych samych warstw. Firma podaje własny stos w C++ do treningu oraz 5× więcej tokenów na GPU niż przy Groku 4.7. Mediana szafy GB300 NVL72 pracowała na ok. 86% ze 136 kW. Cena to 2 USD za mln tokenów wejściowych i 6 USD za wyjściowe, w becie o połowę mniej. Wszystkie dane pochodzą od producenta.
**Analiza:** 220 tys. GPU przez 11 dni to ok. 58 mln godzin. Po dzisiejszym indeksie B300 kosztowałoby to ok. 555 mln USD, nie licząc prób i fazy RL. Jeśli cały klaster to szafy GB300, pobór samych szaf wyniósł ok. 357 MW, a 86% mediany jest cenną liczbą do projektu zasilania: margines na poziomie typowej serwerowni byłby tu za mały. Krótki i bardzo szeroki trening wymaga sprawnej obsługi awarii, o której firma nie pisze. Długi kontekst, 1 mln tokenów, ma po becie kosztować trzy razy więcej, co trzeba uwzględnić w budżecie agentów.
Link: https://spacexsi.com/news/grok-5

#### Baidu: ponad 3 tys. tokenów na sekundę na niezmienionym SGLang, kod jąder napisali agenci (arXiv 2612.50314, 31.12)
DeepSeek-V4.1-Flash na ośmiu GPU osiąga dla jednego żądania 1,4–2,1 tys. tok/s w czacie i kodzie oraz 1,83 tys. przy kontekście 950 tys. tokenów. Przy 64 żądaniach daje łącznie 14,3–21,2 tys. tok/s. Energia na token spada 9,2× między jednym a 64 żądaniami, w osobnym teście na czterech GPU. Ludzie określili modele i zasady weryfikacji, a agenci sprawdzili ponad 1 500 wariantów.
**Analiza:** Ważniejsza od rekordu jest metoda: każda zmiana musi dać ten sam wynik co silnik bazowy, więc szybkość nie ukrywa utraty jakości. To dobry wzór dla zespołów, które wpuszczają agentów do kodu jąder. Spadek energii 9,2× pokazuje cenę pracy z jednym żądaniem, dlatego ten tryb trzeba wyceniać osobno. Autorzy nie ujawniają typu GPU i nie porównują się ze zwykłym SGLang, więc wyniku nie da się przenieść na własny sprzęt bez pomiaru. Wynik 3,25 tys. tok/s dotyczy osobnego, stałego testu.
Link: https://arxiv.org/abs/2612.50314

#### GenNova: osobne planowanie obliczeń i stanu sesji daje do 1,33× przepustowości w rozmowach wieloturowych (arXiv 2612.47964, 30.12)
Każda partia czeka tylko na własny stan, a kopia stanu zostaje w pamięci do końca ostatniego odczytu. Na układach Ascend zysk to 1,33× przy 64 sesjach i 1,18× przy 96. Przy 64 sesjach wydłużył się jednak czas do pierwszego tokena. Wspólny cel opóźnienia i ukończenia GenNova spełniła w 9 z 27 testów, tyle samo co vLLM, a SGLang w 6.
**Analiza:** Wyższa przepustowość nie przełożyła się tu na więcej dotrzymanych terminów. Metoda pasuje więc do agentów w tle, a nie do czatu z ostrym limitem TTFT. Malejący zysk przy większej liczbie sesji sugeruje, że wąskim gardłem znów staje się pamięć. Rozwiązanie korzysta z przechwyconych grafów i transferów Ascend, więc przeniesienie na CUDA wymaga osobnej pracy. W testach własnych warto mierzyć odsetek zadań w terminie, a nie same tokeny.
Link: https://arxiv.org/abs/2612.47964

#### Krótko
- **GhostCake (arXiv 2612.47987, 30.12):** duży stan modeli rekurencyjnych trafia do pamięci hosta, a CPU aktualizuje go z wynikiem identycznym bitowo jak GPU. Dekodowanie przyspiesza 2,2–4,5×, ale test objął jedno konsumenckie GPU. https://arxiv.org/abs/2612.47987
- **Hugging Face w liczbach (arXiv 2612.49480):** wśród ponad 4 mln repozytoriów pobrania skupiają się na kilku modelach, a miejsce zajmuje głównie kilka ogromnych zbiorów danych. Lokalny mirror powinien więc mieć mały szybki cache na modele i osobną, tanią warstwę na dane. https://arxiv.org/abs/2612.49480
- **Volent (arXiv 2612.50533, 31.12):** obraz VM dla agentów z jedną kontrolowaną bramą wyjścia i dziennikiem skutków ubocznych. Brama dodaje 0,99 ms na wywołanie. Żaden model nie próbował w testach wysłać danych do atakującego, więc ochrona przed wyciekiem pozostaje niesprawdzona. https://arxiv.org/abs/2612.50533

## AI for networking

#### Losowy zestaw modeli w IDS częściej przepuszcza atakującego, który może próbować wiele razy (arXiv 2612.49534, 31.12)
Autorzy sprawdzili pomysł, by każdy przepływ oceniał inny, losowo dobrany zestaw modeli. Przy dziesięciu próbach szansa, że choć jedna przejdzie, wzrosła z 26,1 do 44,0% na danych z 2017 r. i z 3,4 do 20,2% na danych z 2018 r. Losowanie pomagało głównie wtedy, gdy atak wymagał wielu udanych przepływów, np. tysiąca. W mieszanych pulach głosowanie wszystkich dwudziestu modeli było lepsze od losowego zestawu.
**Analiza:** Losowość nie poprawia średniej skuteczności, tylko zmienia rozkład ryzyka. Szkodzi przy atakach, w których wystarczy jeden udany przepływ, a pomaga przy eksfiltracji rozłożonej na wiele połączeń. Kosztem pełnego głosowania jest więcej inferencji na przepływ, co przy szybkich łączach wymusza próbkowanie lub dwa etapy. W 2018 r. cała różnica wynikała z jednego botnetu, więc liczb nie należy uogólniać. W ocenie produktu warto pytać o wynik po wielu próbach, a nie dla pojedynczego przepływu.
Link: https://arxiv.org/abs/2612.49534

#### Dobór playbooków SOAR na podstawie grafu ataku: lepsze pokrycie technik, ale bez oceny poprawności (arXiv 2612.50988, 31.12)
System zamienia ścieżki z grafu ataku na playbooki i łączy je z gotowymi zbiorami społeczności. Wiąże techniki MITRE ATT&CK, dowody CVE i środki obronne D3FEND. Podczas incydentu układa krótką listę kandydatów według jawnych kryteriów. Autorzy piszą, że mały zestaw playbooków osiąga prawie całe możliwe pokrycie.
**Analiza:** Jawny ranking łatwiej audytować niż wybór dokonany przez LLM. Autorzy sami wyłączyli jednak z badania poprawność i wykonalność działań, więc pokrycia technik nie wolno mylić ze skuteczną reakcją. W sieci przemysłowej automatyczne odcięcie segmentu może zaszkodzić bardziej niż atak. Rozsądne użycie to podpowiedź dla operatora z wymaganą zgodą. Jakość zależy też od aktualności grafu, czyli od inwentarza i telemetrii.
Link: https://arxiv.org/abs/2612.50988

## Ryzyka rynku AI/GPU

#### IREN: 150 MW w Teksasie poza planem sieci, bo zabezpieczenie wpłynęło dzień roboczy za późno (skarga 28.12)
ERCOT uznał w Childress 600 z 750 MW zapisanych w umowie przyłączeniowej. IREN twierdzi, że operator AEP Texas najpierw zaakceptował zmianę umowy, a następnego dnia ją cofnął i zażądał zabezpieczenia. Firma prosi regulatora o cofnięcie decyzji przed badaniem sieci, które ma się ukazać między 15 a 22.01. Według spółki 600 MW wystarcza na obecne kontrakty, w tym z Microsoftem.
**Analiza:** Podpisana umowa przyłączeniowa nie gwarantuje miejsca w planie sieci, decyduje też termin wpłaty. Jeśli skarga przepadnie, 150 MW może czekać na kolejną turę, a to ogranicza rozbudowę, nie obecne usługi. Spółka na początku listopada potrzebowała jeszcze ok. 6 mld USD na plan inwestycyjny i przesunęła cel przychodów na styczeń lub luty. Dla klientów wniosek jest prosty: trzeba pytać o moc sklasyfikowaną przez operatora sieci, a nie o moc z umowy.
Link: https://finance.biggo.com/news/1671fa7f-a2ec-4a6d-a2ce-32d44c802dfe · https://finance.yahoo.com/energy/articles/iren-iren-challenges-150-mw-180642250.html

#### Wirginia: od 1.01 centra danych płacą za co najmniej 85% zamówionej mocy sieciowej przez 14 lat (taryfa GS-5)
Klasa obejmuje odbiorców od 25 MW o współczynniku obciążenia co najmniej 75%. Dziś spełnia to 139 klientów Dominion. Minimum wynosi 85% mocy umownej za przesył i dystrybucję oraz 60% za wytwarzanie. Nowy klient wpłaca do 1,5 mln USD zabezpieczenia za MW, a firma z dobrym kredytem do 70% mniej. Sąd Najwyższy stanu utrzymał decyzję 23.12.
**Analiza:** Obiekt 100 MW płaci za 85 MW sieci i 60 MW wytwarzania nawet wtedy, gdy stoi pusty. Pełne zabezpieczenie to do 150 mln USD, zanim zarobi pierwszy GPU. Uderza to w neocloudy bez ratingu, a sprzyja hyperscalerom. Okres 14 lat to kilka generacji akceleratorów, więc ryzyko niskiego wykorzystania zostaje przy operatorze. Podobne zasady ma już Teksas, dlatego stały koszt mocy trzeba wpisać do TCO jako regułę. Termin na wniosek o ponowne rozpoznanie mija 22.01.
Link: https://computelaw.blog/brief/virginia-s-top-court-upholds-the-gs-5-class-for-dominion-s-largest-customers/

#### Finansowanie chipów ma w 2027 r. urosnąć do 320–350 mld USD i wyprzedzić kredyty na budowę centrów danych (31.12)
Morgan Stanley prognozuje 350 mld USD wobec 149 mld rok wcześniej. Goldman Sachs podaje 320 mld wobec 88 mld, przy 225 mld USD na budowę obiektów. W Korei bank KDB zorganizował 1,76 bln wonów na ok. 20 tys. GPU dla grupy Hyundai. Spłacą je opłaty Hyundaia i Kii za użytkowanie.
**Analiza:** Różnica baz, 88 i 149 mld USD, pokazuje, że banki liczą inny zakres, więc porównywać można tylko kierunek. Zabezpieczeniem jest sprzęt, który traci wartość szybciej niż budynek, a indeks najmu B200 spadł w 30 dni o ok. 15%. Dlatego kredytodawca w praktyce ocenia kontrakt z najemcą, nie GPU. Ryzyko pojawi się, gdy umowa najmu skończy się przed spłatą długu. Model koreański jest bezpieczniejszy, bo właścicielem popytu jest firma przemysłowa, ale i tam wykorzystanie klastra pozostaje niewiadomą.
Link: https://en.sedaily.com/finance/2026/12/31/chip-financing-market-to-hit-350-billion-in-2027

#### Aktualizacja – indeks Ornn: B300 odbija do 9,56 USD, H200 i A100 spadają (rozliczenie 1.01)
B300 zyskał 2,4% w dzień, ale w 30 dni traci 11,2%. H100 kosztuje 2,64 USD (+1,9% i −11,4%), H200 4,79 USD (−2,6% i −28,4%), a B200 7,57 USD (−0,8% i −15,1%). A100 spadł do 0,88 USD, o 3,3% w dzień.
**Analiza:** Wczoraj pisaliśmy, że próg 9 USD dla B300 może pęknąć w styczniu. Jednodniowe odbicie tego nie wyklucza, ale oddala. Kierunek miesięczny pozostaje spadkowy dla wszystkich generacji. Zmiany z 1.01 przypadają na święto i małą liczbę transakcji, więc nie nadają się na podstawę wyceny umowy. Lepszym odniesieniem będzie średnia z kilku rozliczeń po 7.01, kiedy wejdą nowe stawki AWS.
Link: https://data.ornn.com/markets

## Newsletters summary

#### Przegląd architektur LLM z 2026 r.: o koszcie agentów decyduje cache KV, nie rozmiar wag (TLDR AI, 1.01)
Sebastian Raschka porównał 110 modeli. 74,5% to MoE, a 65,5% używa współdzielonych głowic uwagi (GQA). Udział hybryd ze stałym stanem rekurencyjnym wzrósł w II połowie roku ponad dwukrotnie, do 40%. Oszczędność 8 KiB na token to 1 GiB na agenta przy kontekście 128 tys. Qwen4 35B-A3B potrzebuje 2,77 GB cache zamiast 12,88 GB w Qwen3 30B-A3B, choć jego wagi są prawie dwa razy większe.
**Analiza:** Przy stu równoległych agentach 8 KiB na token oznacza 100 GiB, czyli więcej niż pamięć wielu starszych kart. W planowaniu mocy trzeba więc mnożyć cache na token przez długość sesji i liczbę agentów, a wagi traktować jako koszt stały. Hybrydy utrudniają jednak ponowne użycie prefiksu, bo stanu nie da się przyciąć do dowolnego miejsca. Pięć modeli z II połowy roku powtarza warstwy, więc cena tokena przestaje zależeć tylko od liczby parametrów.
Link: https://magazine.sebastianraschka.com/p/the-state-of-llms-2026

#### Dostępność w 2027 r.: więcej awarii wywoła obrona przed atakiem niż sam atak (TLDR, 1.01)
Lorin Hochstein spodziewa się, że firmy będą częściej same wyłączać usługi po wykryciu włamania. Więcej problemów przyniosą też pospieszne poprawki. Przeciążać się będą CI i systemy kontroli wersji, bo agenci zwiększają liczbę zmian. Kod pisany z AI nie zmieni według autora ogólnej liczby incydentów, ale automatyczne naprawy w produkcji dadzą nowe rodzaje awarii.
**Analiza:** To opinia, lecz ostatni tydzień ją wspiera: HaloPSA, Michelin i A2A same odcięły systemy. W planie ciągłości działania trzeba więc opisać świadome wyłączenie: kto decyduje, co zostaje włączone i jak wrócić. W SLO warto oddzielić taki przestój od zwykłej awarii. Dla agentów naprawczych potrzebny jest limit liczby działań i zasięgu, bo błędna pętla naprawy potrafi powiększyć awarię. CI należy skalować według liczby commitów agentów, a nie programistów.
Link: https://surfingcomplexity.blog/2026/12/31/2027-software-availability-predictions/

#### Kilku agentów recenzentów: niezależna praca przed dyskusją daje lepszy wynik i jest szybsza (TLDR AI, 1.01)
W 240 sesjach agenci, którzy najpierw pracowali osobno, znaleźli 96,6% podłożonych błędów. Otwarta dyskusja dała 94,9%, a pojedynczy agent 91,1%. Wariant niezależny trwał 261 zamiast 341 sekund. Zestaw tanich modeli kosztował ok. 0,072 USD na przebieg, podobnie jak jeden drogi.
**Analiza:** Zysk pochodzi z rozdzielenia kontekstów, a nie z liczby agentów. Wzorzec nadaje się do przeglądu konfiguracji, umów i zmian w IaC. Równoległy start tworzy jednak skok żądań, więc limity API trzeba liczyć dla całej grupy. Test przygotował twórca narzędzia, na 38 błędach w czterech zestawach dokumentów, a przewaga nad dyskusją to tylko 1,7 pkt proc. Dobra praktyka do przejęcia od razu to sprawdzanie cytatów zwykłym kodem zamiast drugim modelem.
Link: https://blog.jyotiska.in/i-shut-down-my-agent-swarm-harness

#### Krótko z newsletterów
- **Mapa AI 2027 (The Business Engineer, 1.01):** autor widzi główną oś rynku między Nvidią, która wchodzi w modele, a Anthropikiem, który wynajmuje cztery warstwy pod sobą. Dla kupującego ważne jest to drugie: dostawca modelu sam zależy od cudzych układów i centrów danych. Pełna mapa jest płatna, a oceny są opinią autora. https://businessengineer.ai/p/the-map-of-ai-2027-edition

## Implikacje praktyczne

1. **Sekrety poza konfiguracją aplikacji.** Foxit i Zapier pokazują, że klucz klienta u dostawcy SaaS wycieka razem z jego danymi. Tam, gdzie się da, lepiej użyć federacji tożsamości i krótkich tokenów zamiast stałych sekretów. Ryzyko: starsze integracje tego nie obsługują i wymagają rejestru z datą wymiany.
2. **Podpis artefaktu dopiero po zatwierdzeniu przez człowieka.** Automat, który podpisuje każdy commit, potwierdza tylko pochodzenie, nie bezpieczeństwo. Podpisywanie należy oddzielić od CI obsługującego obce pull requesty. Ryzyko: wolniejsze wydania pilnych poprawek.
3. **Weryfikacja najemcy jako funkcja platformy GPU.** Przepisy o zdalnym dostępie mogą objąć europejskie chmury z układami z USA. Ustalanie właściciela końcowego i logi dostępu na 10 lat trzeba zaprojektować przed marcem. Ryzyko: próg mocy jest nieznany, więc pierwszy projekt może wymagać zmian.
4. **Moc zamawiana etapami.** Taryfa w Wirginii i spór IREN podnoszą koszt pomyłki w obu kierunkach: nadmiar kosztuje 14 lat, a spóźnienie odbiera miejsce w kolejce. Umowa powinna mieć rampę i prawo cesji mocy. Ryzyko: mniejsza rezerwacja może nie wystarczyć na kolejną generację szaf.
5. **Dobór modelu według cache na token.** Przy agentach pamięć rośnie z długością i liczbą sesji, a architektury różnią się kilkakrotnie. Test zakupowy powinien mierzyć zadania ukończone w terminie przy docelowej liczbie sesji. Ryzyko: silniki słabiej wspierają nowe hybrydy i modele z pętlą warstw.

## Trend tygodnia

Pierwsze dni roku potwierdzają, że najcenniejszym łupem są dziś klucze do cudzych systemów, a nie same dane. Foxit, Zapier i wcześniej Datadog, Citrix oraz narzędzia dla MSP to ten sam mechanizm: jeden dostawca trzyma sekrety wielu klientów, a poprawka u niego niczego nie unieważnia. Sprawa ProjectDiscovery dodaje nowy element, bo firma przypisuje szkody własnym agentom testowym, a dla użytkownika skutek jest taki sam jak przy ataku. Coraz częściej przestój wynika ze świadomego odcięcia systemów, co zmienia sposób liczenia dostępności. W infrastrukturze AI widać z kolei usztywnianie zobowiązań: Wirginia wiąże odbiorców na 14 lat, a finansowanie chipów ma przerosnąć kredyty na budowę obiektów. Ceny najmu GPU mimo jednodniowego odbicia B300 nadal spadają w ujęciu miesięcznym, więc zabezpieczenie tych długów topnieje. Ustawa eksportowa przenosi część ryzyka na operatorów chmur, którzy muszą znać właściciela każdego większego najemcy. Po stronie oprogramowania postęp przesuwa się na zarządzanie stanem sesji, a wyniki GenNovy przypominają, że większa przepustowość nie oznacza jeszcze dotrzymanych terminów.

## To obserwować

- **Przepisy BIS o zdalnym dostępie do GPU (termin: początek marca):** próg mocy obliczeniowej i zakres dla dostawców spoza USA.
- **Foxit:** zgoda na ponowne włączenie synchronizacji, osobne zalecenia dla SAML i liczba dotkniętych klientów.
- **ERCOT Batch Zero, 15–22.01:** decyzja w sprawie 150 MW IREN i zasady dla kolejnych spóźnionych projektów.
- **Ornn B300 po 7.01:** kierunek po wejściu nowych stawek AWS, z progiem 9 USD za godzinę.
- **ProjectDiscovery:** pełny raport i dowód, że za zmianami stali własni agenci, a nie obcy atakujący.
