# Raport Zbiorczy IT – 2026-12-31

Zakres: od edycji z 2026-12-30 07:50 do 2026-12-31 07:40 (Europe/Warsaw). Starsze wpisy trafiły tu tylko wtedy, gdy nie było ich w poprzednich edycjach.

Stan źródeł obowiązkowych:

- SemiAnalysis i NVIDIA Developer Blog: brak nowych wpisów w oknie.
- HPCwire i AIwire blokują pobieranie (403).
- Gartner: nie znaleźliśmy nowych publikacji w oknie. Jedną jego prognozę podajemy za źródłem wtórnym.
- arXiv: lista z 31.12. Prace oceniamy na podstawie streszczeń.

## Raport technologiczny

### Technologia

#### NIST skraca życie P-256 i Ed25519 o osiem lat: koniec nowych podpisów i kluczy 31.12.2027 (30.12)
Krzywe poniżej 384 bitów są od wczoraj przestarzałe. Po 31.12.2027 nie wolno ich używać do nowych podpisów i uzgadniania kluczy, chyba że razem z algorytmem postkwantowym. RSA od 2048 bitów, P-384 i P-521 będą przestarzałe od 2029 r., a według planu niedozwolone od 2033 r. Weryfikacja starych podpisów pozostaje dozwolona. Pięć agencji USA każe natychmiast usunąć DSA, grupy IKE 22, 23 i 24 oraz kryptografię opartą na parowaniach. Powodem są odkrycia matematyczne laboratoriów AI, ale nie podano, o ile osłabiają algorytmy. Ataku na działający system nie opisano.
**Znaczenie:** Daty wiążą systemy federalne USA. Pozostałych dosięgną przez audyty, umowy i certyfikację FIPS. Hybrydowa wymiana kluczy, np. X25519MLKEM768, może zostać. Trudniejsze są podpisy: certyfikaty z kluczem P-256, podpisywanie firmware'u i klucze urządzeń, których nie da się wymienić zdalnie. Pierwszy krok na dziś to przegląd konfiguracji IPsec pod kątem grup 22–24. Przejście na P-384 daje tylko kilka lat, więc nowy sprzęt powinien już obsługiwać ML-DSA. Brytyjskie NCSC swoich terminów nie zmienia. Stron NIST nie udało się nam otworzyć, terminy podajemy za dwiema niezależnymi analizami.
Link: https://postquantum.com/pqc-migration-timelines/nist-cryptographic-transition-timeline/ · https://symbolic.software/blog/2026-12-31-usg-post-quantum-follow-up/ · https://thehackernews.com/2026/12/nsa-cisa-urge-immediate-action-on-3.html

#### NetScaler: 94 przejęte sesje w osiem sekund, luka była załatana od sierpnia (CVE-2026-19490, 9,3; atak 24.12, opis 30.12)
Atakujący sprawdził 9 337 bramek w 69 krajach. Podatnych było 98, a 94 oddały ważną sesję bez logowania. Od startu skanowania do gotowego raportu minęło 18 minut. Próba zdobycia roota na sześciu urządzeniach przez CVE-2026-88771 się nie udała. Dwie bramki prawdopodobnie przekazywały ruch atakującego dalej. SOCRadar podejrzewa udział agenta AI. Wiele podatnych urządzeń stoi w Niemczech, Austrii, Francji, Hiszpanii i Szwajcarii.
**Znaczenie:** Podatny był ok. 1% badanych urządzeń, ale automat znajduje je wszystkie. Katalog z wynikami był publiczny, więc mogły z niego skorzystać inne grupy. Sama aktualizacja nie zamyka sprawy: trzeba zakończyć wszystkie sesje, sprawdzić logi od 24.12 i zweryfikować wersję także pod kątem wrześniowych luk CVE-2026-88771, 88772 i 88773. Niewyjaśnione restarty mogą być śladem prób, bo jeden z exploitów zawiesza urządzenie.
Link: https://thehackernews.com/2026/12/hacker-exploits-critical-citrix.html

#### UniFi OS: trzy luki krytyczne, dwie prowadzą do zmian kont w zewnętrznym katalogu (30.12)
CVE-2026-162355 i 162356 (po 9,6) wymagają dostępu do sieci i niskich uprawnień. Ujawniają dane, które pozwalają zmieniać konta w zewnętrznym katalogu użytkowników. CVE-2026-162357 (9,0) pozwala w pewnych warunkach obejść logowanie. Poprawki są w UniFi OS 6.1.13, dla Express 7 w 5.2.18, a dla UniFi OS Server w 6.0.27. Ataków nie zgłoszono.
**Znaczenie:** Skutek wychodzi poza sam router, bo atak sięga katalogu tożsamości. Najbardziej narażone są firmy, które połączyły UniFi z katalogiem i dały mu prawo zapisu. Do czasu aktualizacji warto ograniczyć konto integracji do odczytu, a panel przenieść do osobnej sieci zarządzania. W oddziałach te urządzenia często działają poza centralnym procesem łatek, więc trzeba je najpierw policzyć.
Link: https://thehackernews.com/2026/12/ubiquiti-patches-critical.html · https://www.networkworld.com/article/4265768/ubiquiti-patches-critical-flaws-in-its-unifi-routers-firewalls-and-gateways-2.html

#### CISA: osiem wykorzystywanych luk, w tym nowa w vCenter (CVE-2026-149566, 7,2; KEV 30.12)
Luka w vCenter pozwala administratorowi wykonać polecenia systemowe przez mechanizm wysyłki poczty. Poprawki to 8.0 U3n, 9.0.2.0400 i 9.1.2.0100, według źródła wtórnego. Pozostałe wpisy to trzy luki Trellix HX i cztery PaperCut, o których pisaliśmy 25 i 29.12.
**Znaczenie:** Ocena 7,2 wynika z wymogu konta administratora, ale w łańcuchu ataku to wystarcza. Kto ma sfałszowany token SSO, przechodzi tędy z konsoli do systemu serwera. Po aktualizacji trzeba sprawdzić numer kompilacji, a nie tylko status zadania. Przy Trellix osobnej kontroli wymaga urządzenie w DMZ: producent każe odłączyć HX-DMZ 10.0.4 i 10.0.5 do czasu instalacji poprawki.
Link: https://www.cisa.gov/news-events/alerts/2026/12/30/cisa-adds-eight-known-exploited-vulnerabilities-catalog · https://qcsstudio.com/security-advisories/security-brief-31-december-2026

#### Aktualizacja – HaloPSA: agent AI badał to samo API 24 dni przed ujawnieniem luki (30–31.12)
Lupovis opisał narzędzie Numa, które 3.12 pobrało publiczną dokumentację OpenAPI i wysłało 1 506 zapytań do jednej instalacji. Bez logowania odpowiedziało 48 z nich. Agent znalazł anonimowe tworzenie zgłoszeń, czyli początek późniejszego łańcucha Halo2Shell, ale nie doszedł do klucza administratora. Osobna grupa atakuje już HaloPSA, PaperCut i ActiveMQ, żeby instalować koparkę Monero.
**Znaczenie:** Logi trzeba przejrzeć od 1.12, a nie od ujawnienia, szukając słów „numa” i „authorized assessment”. Halo zaleca pozostawić funkcje bez logowania wyłączone. Ten sam test warto zrobić u siebie: przejść całą specyfikację API bez tokenu i wyjaśnić każdą odpowiedź inną niż 401. Agent robi to tanio i kompletnie, więc zapomniany endpoint przestaje być małym ryzykiem.
Link: https://thehackernews.com/2026/12/ai-assisted-hackers-abused-halopsa.html

#### Krótko
- **Alwaysdata (Francja, włamanie 15–16.12, opis 30.12):** atakujący miał ok. 30 godzin dostępu do platformy hostingowej i szukał poświadczeń w plikach klientów. Klienci muszą wymienić hasła, klucze SSH i sekrety z konfiguracji. Przyczyny firma nie podała. https://sekurak.pl/wlamanie-do-infrastruktury-alwaysdata-atakujacy-uzyskal-dostep-do-danych-klientow/
- **Wyoming (28–30.12):** gubernator ogłosił cyberkryzys po serii ataków od 8.12. Celem były klucze maszynowe, a aplikacje są odbudowywane od zera na czystej infrastrukturze. To właściwy wzorzec, bo z wykradzionym kluczem atakujący wraca mimo łatki. https://securityaffairs.com/206926/cyber-crime/wyoming-declares-cyber-emergency-after-wave-of-attacks-on-state-systems.html

### Biznes

#### Zoho: skradziono dane rozliczeniowe klientów po przejęciu kont dwóch pracowników (30–31.12)
Atakujący użył socjotechniki i skopiował dane z systemu obsługi klientów. Obejmują one kontakty, faktury, płatności, terminy odnowień i umowy. Hasła, tokeny i dane z aplikacji klientów według firmy nie wyciekły. Liczby poszkodowanych ani daty włamania nie podano.
**Znaczenie:** Prawdziwy numer faktury i termin odnowienia wystarczą do wiarygodnego oszustwa „na zmianę konta”. Dział finansowy powinien potwierdzać każdą zmianę rachunku telefonicznie, pod numerem z własnej bazy. Przełom roku to szczyt odnowień, więc ostrzeżenie warto wysłać od razu. Przy ocenie dostawców SaaS trzeba pytać także o ochronę ich własnego CRM.
Link: https://thehackernews.com/2026/12/zoho-confirms-hackers-stole-customer.html

## Raport AI-ML

### Biznes

#### Aktualizacja – Gemini 4: FBI ma badać kradzież kodu, sprawa wag nadal otwarta (FT, 29–30.12)
Google zawiadomił FBI i współpracuje, a biuro nie potwierdza śledztwa. Wag modeli nie wspomina ani wpis na blogu, ani dokument dla regulatora giełdowego. Według osoby znającej sprawę odtworzenie modeli z samego kodu byłoby trudne.
**Analiza:** Przemilczenie wag w obu dokumentach jest istotne, bo klienci nie mogą ocenić ryzyka modelu bez zabezpieczeń. Dla użytkowników Gemini nic się dziś nie zmienia operacyjnie. Kto sam utrzymuje wagi, powinien umieć odpowiedzieć na pytanie, którego Google unika: czy logi pokazują każdy odczyt pliku wag, także w środowisku testowym.
Link: https://thenextweb.com/news/fbi-investigates-google-gemini-code-theft · https://decrypt.co/385781/fbi-investigates-hack-stole-code-google-most-powerful-ai-model

### Technologia

#### Lambda o przełącznikach CPO w produkcji: do 10,1% niższe opóźnienia, ale awaria silnika zabiera wiele portów (30.12)
Lambda używa przełączników Nvidia Quantum-X z optyką w obudowie układu. W małej skali opóźnienie spadło o 3,8%, w większych klastrach o 10,1%. Moduł wymienny 800 Gb/s pobiera do 30 W, co przy przełączniku 115,2 Tb/s daje ok. 4,3 kW na samą optykę. Nvidia deklaruje do 3,5× lepszą efektywność energetyczną.
**Analiza:** To jedna z pierwszych relacji operatora, a nie producenta, choć Lambda korzysta wyłącznie z Nvidii. Zyskiem jest moc dla GPU i mniej elementów do montażu. Kosztem jest obszar awarii: zepsuty moduł to jeden port, a zepsuty silnik optyczny może wyłączyć dziesiątki. Zapas powinien więc obejmować całe przełączniki, a topologia musi przetrwać utratę jednego z nich bez przerwania treningu. Lambda przyznaje, że wieloletnich danych o niezawodności nie ma. Przełączniki CPO i zwykłe mogą działać w jednej sieci, co pozwala zacząć od jednego modułu klastra. Alternatywą są układy Broadcoma, m.in. w sprzęcie Celestica.
Link: https://www.theregister.com/networks/2026/12/30/less-power-less-complexity-less-latency-lambda-sings-praise-for-cpo-switching/5318365

#### Meta TLX na MI350X: 1,26–2,6× szybszy decode Muse Spark Open kosztem sześciokrotnie mniejszego cache KV (30.12)
Nowe kernele zastępują większość kerneli SGLang 1.0.0 na węźle z ośmioma GPU. Czas na token spadł z 9,34 do 3,59 ms przy jednym żądaniu i z 25,38 do 20,47 ms przy 64. Jakość odpowiedzi się nie pogorszyła. Wagi zajmują jednak 186,5 zamiast 87,4 GB na GPU, a pula KV maleje z 19,2 do 3,1 mln tokenów.
**Analiza:** Największy zysk jest przy małych partiach, czyli tam, gdzie liczy się szybkość jednej sesji. Przy 64 żądaniach zostaje 26% przepustowości na GPU. Test miał ok. 8 tys. tokenów wejścia. Agenci kodujący pracują na znacznie dłuższych kontekstach i tam mniejszy cache może zjeść cały zysk przez ponowne liczenie prefiksów. Część zużycia pamięci wynika z obecnej integracji, więc może się zmniejszyć. Kernele nie są jeszcze w głównej gałęzi SGLang, a na zwykłym Tritonie działają wolniej. Wynik pokazuje, ile wydajności AMD zostaje w oprogramowaniu.
Link: https://pytorch.org/blog/faster-muse-spark-open-decoding-on-amd-mi350x-with-tlx-kernels/

#### Routing i cache KV sterowane razem: 1,33–1,82× przepustowości dla agentów, a trafienia w cache mylą (arXiv 2612.48021, 30.12)
Planer wspólnie wybiera węzeł prefill i decyduje, które prefiksy zostają w DRAM i na SSD. Korzysta z jednego modelu czasu do pierwszego tokenu. Wobec najmniej obciążonego węzła zysk to 1,33–1,82×, a wobec przywiązania sesji 1,49–2,50×. Wyniki pochodzą z symulacji 3 i 8 instancji, częściowo na prawdziwych sesjach Claude Code.
**Analiza:** Najważniejsza obserwacja dotyczy metryk: przy podobnym odsetku trafień, 92–94%, pojemność systemu wyraźnie się różniła. Panel z samym hit rate nie nadaje się więc do planowania mocy. Trzeba mierzyć przepustowość przy zadanym P95 lub P99 TTFT i transfer KV między węzłami. Wariant DB-MinWork zmniejszał ten transfer o 41–54% względem drugiej metody autorów, co ma znaczenie przy wspólnej sieci. Metoda potrzebuje prognozy powrotu sesji, a przy złych danych wraca do LRU. W prawdziwym klastrze jej nie sprawdzono.
Link: https://arxiv.org/abs/2612.48021

#### AgentSession: agent wysyła tylko przyrost rozmowy, żądanie jest 72× mniejsze (arXiv 2612.48137, 30.12)
Dziś agent przy każdym kroku przesyła całą historię, a bramka ponownie ją tokenizuje. Protokół utrzymuje sesję z dzierżawą kontekstu i sprawdza zgodność tokenów. Przy 38 tys. tokenów dane w sieci spadły ze 121,7 do 1,69 KB, a mediana TTFT z 390 do 253 ms. Test wykonano na jednym A100.
**Analiza:** Oszczędność transferu jest efektowna, ale w centrum danych mało znaczy. Ważniejsze są 35% krótszy TTFT i mniejsze obciążenie CPU bramki. Ceną jest stan po stronie serwera: load balancer musi kierować sesję do właściwej repliki, a awaria wymaga pełnego odtworzenia. Dzierżawy blokują pamięć, gdy narzędzie działa długo, więc potrzebny jest limit na klienta. Bez wspólnego standardu to kolejny element wiążący z jednym silnikiem.
Link: https://arxiv.org/abs/2612.48137

#### Broadcom i Frore: płyta chłodząca dla układów 3 kW, szafa z 72 takimi układami to 216 kW na same akceleratory (30.12)
Płyta LiquidJet jest projektowana pod nadchodzące układy 3.5D XDSiP z maks. 6 000 mm² krzemu i 12 stosami HBM. Punktowo odbiera ponad 400 W/cm² z układu obliczeniowego i ponad 100 W/cm² z HBM. Chłodziwo trafia najpierw w najgorętsze miejsca. Frore deklaruje opór 0,0079°C/W i do 25% więcej tokenów na wat.
**Analiza:** Przy 3 kW ten opór oznacza ok. 24°C różnicy między chłodziwem a najgorętszym punktem, jeśli liczyć go wprost. To pozwala utrzymać cieplejszą wodę i ograniczyć pracę agregatów. Dane o tokenach pochodzą od producenta i nie dotyczą konkretnie tego układu. Obiekt projektowany dziś na 130–150 kW na szafę nie przyjmie tej generacji bez przebudowy obiegu i zasilania. Drobne struktury są też wrażliwe na zanieczyszczenia, więc filtracja i jakość chłodziwa stają się warunkiem gwarancji. Płyta jest szyta pod mapę mocy jednego układu, co utrudnia zmianę dostawcy.
Link: https://www.tomshardware.com/pc-components/liquid-cooling/broadcoms-upcoming-ai-chip-packages-to-consume-3-000w-ai-xpus-pack-6-000-mm2-of-stacked-silicon-and-12-hbm-stacks-frores-multistage-liquidjet-coldplates-step-in-to-cool-extreme-hotspots

#### Krótko
- **TokenArb (arXiv 2612.48596, 30.12):** duży model zaczyna każdy krok agenta, a mały kończy go w kilku równoległych próbach. Zadanie kosztuje o 34–65% mniej, ale system rozwiązuje 85,1–99,5% tego co sam duży model. Dolna granica jest zbyt niska dla zadań bez automatycznej kontroli wyniku. https://arxiv.org/abs/2612.48596
- **WaveFit (arXiv 2612.48034, lista 31.12):** kernel uwagi dla cache KV w INT4 na H200, który przy partiach o różnej długości daje w vLLM 1,65–1,85× przepustowości FOSCAR. Zysk dotyczy długich kontekstów, gdy cache wypełnia pamięć. https://arxiv.org/abs/2612.48034
- **LastKV (UW-Madison i Adobe, nowy kod 30.12):** dla starszego tekstu zostaje cache tylko z ostatniej warstwy, 3,75 zamiast 36 GiB przy 128 tys. tokenów. Test objął model 3B, a istniejące modele wymagają dotrenowania. Hasło „rozwiązaliśmy problem KV” jest więc na wyrost. https://www.tomshardware.com/tech-industry/artificial-intelligence/ai-researcher-claims-to-have-completely-solved-the-kv-cache-problem-with-10x-savings-lastkvs-memory-cut-is-conditionally-valid-but-the-post-follows-a-trend-of-hype
- **Innosilicon (30.12):** chińska firma pokazała układ z DRAM ułożonym na logice i deklaruje 32 TB/s, tyle co 16 stosów HBM4. Pojemności, klienta i zastosowania nie podała, a redakcja dopuszcza literówkę w specyfikacji. https://www.tomshardware.com/pc-components/dram/chinas-innosilicon-demos-shipping-dram-on-logic-chip-with-32-tb-s-of-bandwidth-matches-16-stacks-of-hbm4-mystery-client-and-application-kept-under-wraps

## euro neocloud

### Gigafabryki AI w UE

#### Sprostowanie i aktualizacja – Włochy jednak złożyły ofertę, w sumie jest pięć na maks. trzy obiekty (30.12)
Wczoraj podaliśmy za Bloombergiem, że Włochy rezygnują. Wycofał się TIM, a ofertę złożyła mediolańska firma Domyn (Reuters, źródło anonimowe). Komisja potwierdza pięć ofert z Niemiec, Włoch, Hiszpanii i Portugalii. Każdy obiekt ma zacząć od mocy co najmniej 40 tys. H100 i docelowo osiągnąć 100 tys. Wsparcie UE w pierwszej fazie to maks. 200 mln EUR lub 17% kosztu infrastruktury obliczeniowej. Oferty na mniejsze obiekty można składać do 4.02.2027.
**Ocena analityczna:**
- **Sygnały ostrzegawcze:** TIM zrezygnował z powodu wątpliwości co do zwrotu. Dalsze 800 mln EUR na projekt zależy od przyszłego budżetu UE. Domyn jest twórcą modeli, a o jego partnerach finansowych i operatorze obiektu nie wiemy nic.
- **Ocena ryzyka: Wysokie.** Konkurencja o miejsca jest realna, ale pewne pieniądze pokrywają mniejszą część kosztu. Mocy z tego programu nie należy wpisywać do planów na lata 2027–2028. Dla prywatnych neocloudów to zarazem konkurent z dopłatą i możliwy klient.
- Linki: https://live.euronext.com/en/financial-news/domyn-leads-italys-bid-host-eu-ai-gigafactory · https://uk.lapresse.it/economy-en/2026/12/30/ai-italy-also-submits-bid-for-eu-gigafactory/ · https://techhelp.ca/eu-ai-gigafactories-five-bids/

### Nscale (Londyn)

#### Aktualizacja – Monarch: luty jako termin, po którym Anthropic może odejść (The Verge, 30.12)
Według The Verge Anthropic może rozwiązać umowę, jeśli Nscale nie zamknie finansowania do lutego. Budowa stoi od 9.12, a firma spodziewa się pieniędzy w I kw. 2027 r. Kampus to ponad jedna trzecia zakontraktowanej mocy Nscale. Analityk Marc Rubinstein szacuje dług na co najmniej 9 mld USD, bez 3,4 mld USD obligacji zamiennych na akcje przy IPO. Terminu lutowego nie potwierdziliśmy w dokumentach spółki.
**Ocena analityczna:**
- **Sygnały ostrzegawcze:** plan firmy (I kw.) sięga dalej niż możliwe wyjście klienta (luty). IPO, które ma zamienić dług na akcje, zależy od tego samego projektu.
- **Ocena ryzyka: Krytyczne** dla kampusu Monarch, **Wysokie** dla całej firmy. Klienci europejskich lokalizacji powinni sprawdzić, czy ich sprzęt nie jest zabezpieczeniem długu grupy, i przygotować wyjście przed końcem stycznia.
- Linki: https://www.theverge.com/ai-artificial-intelligence/1063028/nvidia-neocloud-coreweave-financing · https://gazewire.com/technology-innovation/ai-and-automation/nvidia-s-shift-could-leave-ai-cloud-providers-exposed-in-2027

## AI for networking

#### AnchorMap: wykrywanie strat przy rozpraszaniu pakietów RDMA bez zmian w przełącznikach (arXiv 2612.48102, 30.12)
Gdy pakiety jednego przepływu idą wieloma ścieżkami, luka w numeracji może oznaczać stratę albo zwykłe przestawienie. Nadawca dopisuje więc cztery bajty wskazujące dwa poprzednie pakiety na tej samej ścieżce. Odbiorca rozpoznaje stratę jednym sprawdzeniem mapy bitowej. W symulacji 16 kolejnych strat wystarczyło jedno powiadomienie, a czas przepływu spadł z 491,85 do 346,72 µs.
**Analiza:** W treningu o czasie kroku decyduje najwolniejszy przepływ, więc uniknięcie timeoutu liczy się bardziej niż średnie opóźnienie. Logika działa w kartach sieciowych i mieści się w polu producenta w Ultra Ethernet, ale wymaga, żeby obsługiwały ją obie strony. Metoda zakłada zachowanie kolejności na jednej ścieżce. Przełączenie trasy po awarii łącza może to złamać i wywołać zbędne retransmisje. Wynik pochodzi ze stałego rozdzielania pakietów po kolei, a nie z trybu adaptacyjnego, dla którego metoda powstała. Testu na sprzęcie nie ma.
Link: https://arxiv.org/abs/2612.48102

#### Łączenie NetFlow z alertami IDS po cichu miesza sesje (arXiv 2612.48033, 30.12)
Autorzy porównali rekordy z eksporterów i Suricaty z pełnym zapisem pakietów w 576 uruchomieniach. Reużycie adresów i portów, NAT oraz okna eksportu sprawiają, że jedno dopasowanie może opisywać kilka sesji. W pięciu z 12 scenariuszy każde pojedyncze dopasowanie było błędne lub mieszane, a system tego nie sygnalizował.
**Analiza:** Problem dotyka każdego SOC, który trenuje model na etykietach z takiego łączenia. Błąd trafia wtedy do danych uczących i nie widać go w metrykach. Jedno dopasowanie nie jest dowodem zgodności. Sam filtr świeżości nie pomógł, zmniejszył tylko liczbę odpowiedzi. W praktyce trzeba skrócić okna eksportu, zachować dane translacji NAT, zsynchronizować zegary i używać wspólnego identyfikatora przepływu, np. Community ID, pamiętając, że reużycia portów on nie rozwiąże. Automatyczna blokada na podstawie jednego skorelowanego rekordu jest ryzykowna.
Link: https://arxiv.org/abs/2612.48033

#### Glare: radio 5G i LLM na jednym GPU z dotrzymaniem terminów w 99,999% (arXiv 2612.47705, lista 31.12)
Dotychczasowe systemy spóźniały przetwarzanie sygnału w 5,4–37,9% szczelin 1 ms. Powodem jest zmiana przydziału GPU, która trwa od milisekund do sekund. Glare dzieli pracę LLM na fragmenty krótsze niż szczelina i przełącza przydział bez przeładowania. Przepustowość LLM wzrosła maks. 3,85×. Test użył Nvidia Aerial.
**Analiza:** Dla operatorów to warunek sensu AI-RAN: bez niego GPU w stacji stoi bezczynnie albo psuje radio. 99,999% nadal oznacza ok. jedną spóźnioną szczelinę na 100 s przy szczelinie 1 ms, co dla ruchu o najwyższych wymaganiach może nie wystarczyć. Rozwiązanie jest związane z CUDA i Aerial. Przy planowaniu mocy LLM w stacji trzeba traktować jako obciążenie, które w szczycie radiowym znika.
Link: https://arxiv.org/abs/2612.47705

#### Krótko
- **Agent do eksperymentów w GNS3 (arXiv 2612.48025, 30.12):** gotowe działania i procedury zamiast surowego dostępu skróciły czas o 47% i zużycie tokenów o 81%. To badanie wstępne, ale wniosek pasuje do NetOps: agent powinien dostać wąskie narzędzia, a nie CLI. https://arxiv.org/abs/2612.48025

## Ryzyka rynku AI/GPU

#### CoreWeave: ok. 46 mld USD wydatków i ponad 27 mld USD spalonej gotówki w 2027 r. (szacunek Bloomberga, via The Verge, 30.12)
Dług firmy w rok wzrósł ponad trzykrotnie. CoreWeave twierdzi, że emisja akcji za 3 mld USD zabezpiecza finansowanie na cały 2027 r. Analityk cytowany przez The Verge odpowiada, że firma nie emitowałaby akcji, gdyby mogła pożyczyć. Gartner spodziewa się, że do 2030 r. samodzielnie będzie działać 20% obecnych neocloudów.
**Analiza:** 3 mld USD to ok. jedna dziewiąta prognozowanego ubytku gotówki. Reszta musi pochodzić z przyznanych już linii kredytowych, a te są uruchamiane wraz z oddawaniem obiektów. Każde opóźnienie budowy uderza więc jednocześnie w przychód i dostęp do długu. Do tego Nvidia sama wchodzi w najem i zaostrza warunki wsparcia. Klient powinien żądać informacji, które klastry są już sfinansowane i oddane, i tylko na nich opierać plan. Liczby to szacunki analityków, a nie prognoza spółki.
Link: https://www.theverge.com/ai-artificial-intelligence/1063028/nvidia-neocloud-coreweave-financing · https://gazewire.com/technology-innovation/ai-and-automation/nvidia-s-shift-could-leave-ai-cloud-providers-exposed-in-2027

#### Mieszkańcy pozywają centra danych z ustaw o przestępczości zorganizowanej: Vantage w Wirginii i OpenAI w Georgii (30.12)
Pozew federalny zarzuca Vantage, że obiecywał zasilanie z sieci, choć od dawna wiedział, że przyłącza nie będzie, i zbudował głośne turbiny gazowe. Firma odpowiada, że działa zgodnie z prawem i zlikwiduje elektrownię, gdy dostanie przyłącze. W Georgii podobny pozew dotyczy projektu Camellia: 3,2 GW za 20–30 mld USD.
**Analiza:** RICO trudno udowodnić, ale ujawnienie dokumentów w procesie samo jest kosztem i może opóźnić pozwolenia. Tymczasowe zasilanie na miejscu, które miało skrócić budowę, staje się osobnym ryzykiem prawnym. Przy najmie warto sprawdzić, na jakim zasilaniu obiekt faktycznie działa, czy pozwolenie na turbiny jest prawomocne i co się stanie z umową, gdy sąd ograniczy ich pracę. Ryzyko dotyczy zwłaszcza kampusów blisko domów.
Link: https://www.tomshardware.com/tech-industry/data-centers/residents-of-virginia-suburb-sue-vantage-data-centers-for-noisy-gas-turbines-plaintiffs-invoke-federal-rico-laws-claim-pattern-of-deception · https://www.tomshardware.com/tech-industry/data-centers/georgia-politicians-openai-slapped-with-racketeering-lawsuit-over-3-2-gigawatt-ai-data-centers-plaintiffs-allege-multiple-violations-were-part-of-a-coordinated-scheme-to-get-project-camellia-approved

#### Aktualizacja – indeks Ornn: stare GPU odbijają, B300 spada dalej (rozliczenie 30.12)
H100 kosztuje 2,77 USD za godzinę (+3,4% w dzień, −11,5% w miesiąc), a H200 4,81 USD (+1,3% i −28,2%). B200 to 7,77 USD (−0,9% i −16,0%), B300 9,50 USD (−1,8% i −12,1%). Średnia cena tokenów OpenAI wzrosła w miesiąc o 34,8%, do 0,47 USD za milion.
**Analiza:** B300 stracił w miesiąc więcej niż H100, a wczoraj było odwrotnie. Presja przesuwa się więc na sprzęt, który zabezpiecza najnowsze kredyty. Dwa dni wzrostu H100 na przełomie roku, przy małym obrocie, nie są jeszcze zmianą kierunku. Wzrost ceny tokenów OpenAI może wynikać ze zmiany udziału droższych modeli, a nie z podwyżek. Sam indeks tego nie rozdziela.
Link: https://data.ornn.com/markets

#### Krótko
- **Aktualizacja – Oracle (30.12):** istnienie kredytu potwierdza dokument giełdowy spółki. Do 15,7 mld USD można pobierać do 29.03.2029 i spłacić w maks. 20 ratach na 5,5%, a zabezpieczeniem jest kupiony sprzęt. Przeznaczenie na układy Jalapeño nadal opiera się na doniesieniach The Information. https://siliconangle.com/2026/12/30/oracle-reportedly-borrowing-up-to-15-7b-from-broadcom-to-buy-openai-chips
- **SpaceX i turbiny w Teksasie (30.12):** kongresmen pyta regulatora o przyspieszone pozwolenie na maks. 129 turbin gazowych zgłoszonych przez spółkę założoną w lipcu. Opłaty zapłacił SpaceX. Oznaczenie turbin jako „przenośne” pozwoliłoby je przestawiać bez konsultacji. https://www.datacenterdynamics.com/en/news/texas-congressman-challenges-permitting-process-of-spacex-linked-gas-plant/

## Newsletters summary

#### Co zatrzymałoby AI: 43 z 44 dostawców wpływa tylko na przyszłą moc, najgroźniejsza jest folia Ajinomoto (The Business Engineer, 30.12)
Autor wyłączał w modelu po jednym dostawcy. Działające dziś AI ogranicza tylko brak gazu w USA: szacunkowo piąta część światowej mocy w ciągu dnia. Nową moc najmocniej ucina folia izolacyjna Ajinomoto z udziałem ponad 95%: spadek o 95% po ok. pięciu miesiącach. Kolejna fabryka folii ma ruszyć w 2032 r. Brak TSMC daje −90% po czterech miesiącach, a optyki dla ASML dopiero po 19.
**Analiza:** Podział na „działające” i „planowane” dobrze nadaje się do rejestru ryzyk. Moc już zainstalowana jest odporna na kryzys na Tajwanie, ale nie na lokalny brak energii. Plan wzrostu ma odwrotny profil. W umowie warto więc rozdzielić GPU uruchomione od obiecanych i dać im różne kary za opóźnienie. Zapasy materiałów i zależności między firmami to w dużej części szacunki autora. Model bada też jedną awarię naraz, a kryzys na Tajwanie uderzyłby w produkcję, pakowanie i gaz jednocześnie.
Link: https://businessengineer.ai/p/what-would-stop-ai

#### Alternatywy dla GitHuba pod ruch agentów: Entire ma ponad 400 pushy na sekundę, ale rynek jest niedojrzały (TLDR, 30.12)
Pragmatic Engineer podaje dostępność GitHuba poniżej 95% i tłumaczy ją co najmniej dziesięciokrotnym wzrostem kodu od agentów. Anthropic i OpenAI zbudowały własne systemy, Scion i Pando, oba zamknięte. Entire, firma byłego szefa GitHuba, trzyma repozytoria także w Europie. Origin nie ma SSO ani logów audytu, a Cloudflare Artifacts jest w becie. Autor jest inwestorem Entire.
**Analiza:** Zmiana hostingu Git jest prosta, trudne są pipeline'y, uprawnienia, webhooki i skanery wokół niego. Rozsądny pierwszy krok to lokalny mirror, z którego czytają CI i agenci, oraz procedura wdrożenia bez GitHuba. To zmniejsza ruch i skutki awarii bez migracji. Osobny limit pushy dla agentów chroni przed zapchaniem kolejki. Deklaracje wydajności pochodzą od strony zainteresowanej, więc wymagają własnego testu.
Link: https://blog.pragmaticengineer.com/github-alternatives-for-the-ai-era/

#### Osobna tożsamość GitHub dla agentów, klucz zostaje na hoście (TLDR AI, 30.12)
Agent działa w kontenerze i ma własne konto oraz klucz SSH, ale klucza nie widzi. Podpisywanie commitów i połączenia SSH przechodzą przez pośrednika na hoście, który sprawdza autora i listę dozwolonych repozytoriów.
**Analiza:** W audycie widać wtedy, co zrobił człowiek, a co agent, i można odebrać dostęp jednemu z nich. Wstrzyknięte polecenie nie wykradnie klucza, choć nadal może wypchnąć zły kod. Dlatego konieczna jest ochrona gałęzi i przegląd przez człowieka. Pośrednik nie ogranicza HTTPS, więc wyciek danych trzeba blokować osobno na wyjściu z sieci. W większej skali ten sam efekt dają aplikacje GitHub z krótkimi tokenami.
Link: https://www.alexghr.me/blog/coding-agent-identity

#### Krótko z newsletterów
- **AI21 ADR (TLDR AI, 30.12):** jeden agent szuka sposobów na oszukanie oceny, a drugi ją poprawia, zanim ruszy trening RL. Ten sam trik znaleziono po ok. 92 próbach zamiast ok. 5 800 w treningu, co oszczędza godziny GPU. Dane pochodzą od producenta. https://www.ai21.com/blog/find-reward-hacks-before-rl-training
- **Redwood Research o kradzieży własności intelektualnej (TLDR, 30.12):** ochrona samych wag nie wystarczy, bo kod treningu, dane i wyniki badań też pozwalają dogonić lidera. Dla firm wniosek jest prosty: repozytorium treningowe wymaga tej samej klasy ochrony co model. https://blog.redwoodresearch.org/p/could-chinese-ip-theft-destroy-the

Newsletter DCD (30.12) dotyczy głównie małych projektów, a japoński plan 30 GW opisaliśmy 24.12.

## Implikacje praktyczne

1. **Wymiana kryptografii w dwóch falach.** Do końca 2027 r. trzeba usunąć samodzielne P-256 i Ed25519 z nowych podpisów, a do 2032 r. także RSA i P-384. Nowe urządzenia z cyklem życia 5–7 lat powinny mieć aktualizowalny mechanizm podpisu i obsługę ML-DSA. Ryzyko: sprzęt z kluczem w pamięci jednokrotnego zapisu trzeba będzie wymienić fizycznie.
2. **Czas łatki na brzegu sieci liczony w godzinach.** Atak na NetScaler objął ponad 9 tys. urządzeń w 18 minut. Bramki VPN powinny mieć automatyczne aktualizacje, wymuszone kończenie sesji i zapasową ścieżkę dostępu. Ryzyko: automatyczna łatka może przerwać zdalny dostęp, więc potrzebna jest para urządzeń aktualizowana po kolei.
3. **Umowy na GPU dzielone na moc oddaną i obiecaną.** Nscale i CoreWeave pokazują, że obiekt bez finansowania to opcja, a nie zasób. Plan krytyczny powinien opierać się tylko na mocy oddanej. Ryzyko: gotowa moc jest droższa i szybciej się starzeje.
4. **Planowanie inferencji według przepustowości przy SLO, a nie trafień w cache.** Dla agentów liczą się pamięć na KV, transfer między węzłami i powroty sesji. Ryzyko: szybsze kernele potrafią zabrać pamięć potrzebną na cache.
5. **Rezerwa na szafy powyżej 200 kW.** Układy 3 kW wymagają innego obiegu wody i zasilania. Nowy obiekt powinien mieć miejsce na większe CDU i rozdzielnice. Ryzyko: przewymiarowanie zamrozi kapitał, jeśli popyt zostanie przy inferencji w szafach 100–150 kW.

## Trend tygodnia

Ostatni tydzień roku pokazuje, że AI skraca terminy, które branża uważała za stałe. NIST przesunął koniec P-256 z 2035 na 2027 r., powołując się między innymi na odkrycia laboratoriów AI. Po stronie ataków automat sprawdził tysiące bramek NetScaler w kilkanaście minut, a inny agent sam doszedł do słabego punktu HaloPSA trzy tygodnie przed badaczem. Obrona nadal działa w rytmie okien serwisowych i kwartalnych przeglądów. Finansowanie AI ma odwrotny problem: tam potrzebny jest czas, którego brakuje. Nscale czeka na pieniądze dłużej, niż może czekać jego klient, a CoreWeave ma spalić w rok wielokrotność tego, co zebrał z akcji. Ceny najmu B300 spadają, choć to na tym sprzęcie opierają się najnowsze kredyty. Europa dostała pięć ofert na gigafabryki, ale wycofanie się TIM pokazuje, że chętnych do poniesienia ryzyka jest mniej niż chętnych do budowy. W 2027 r. najcenniejszą cechą infrastruktury będzie możliwość szybkiej zmiany: klucza, dostawcy i wersji oprogramowania.

## To obserwować

- **Nowe wersje SP 800-131A i IR 8547:** czy NIST potwierdzi w nich daty 2027 i 2028 oraz poda skalę osłabienia krzywych.
- **Nscale Monarch:** finansowanie lub wypowiedzenie umowy przez Anthropic do końca lutego.
- **Otwarcie ofert na gigafabryki 7.01.2027:** skład konsorcjów, zwłaszcza partnerzy Domyn.
- **Ornn B300:** zejście poniżej 9 USD za godzinę i nowe stawki AWS Capacity Blocks od 7.01.
- **Google Gemini 4:** wyjaśnienie, czy skradziono wagi, i wynik ewentualnego śledztwa FBI.
