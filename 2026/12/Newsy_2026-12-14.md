# Raport Zbiorczy IT – 2026-12-14

Zakres: od edycji 2026-12-13 do 2026-12-14 07:30 (Europe/Warsaw); poniedziałek po weekendzie. Pozycje z 10–11.12 to zdarzenia lub szczegóły, których nie ma w rejestrze. Dostępność źródeł obowiązkowych:
- HPCwire (oba feedy) nadal zwraca 403. Newsroom Gartnera nie ma komunikatów nowszych niż prognoza z 21.10, która jest już w rejestrze.
- NVIDIA Technical Blog: ostatni wpis 11.12 (Nemotron dla retailu), bez wartości infrastrukturalnej. SemiAnalysis: brak tekstu nowszego niż 12.12 (omówiony w poprzedniej edycji).
- arXiv cs.NI: lista z 14.12 (7 nowych prac i 3 cross-listy). Poniżej trzy prace istotne dla profilu.
- Sekcja „euro neocloud” jest pominięta. W oknie 12–14.12 nie znaleziono nowych, zweryfikowanych informacji o Nebius, Nscale, Fluidstack, Mistral Compute, Scaleway, OVHcloud, Evroc ani Northern Data/Quake AI. Doniesienia o „drugim kontrakcie Nscale–Anthropic” i o rundzie Fluidstack 1,5 mld USD są starsze albo niepotwierdzone.

## Raport technologiczny

### Technologia

#### Contracon: odsłonięty serwer atakującego ujawnia sesje administratorów 238 FortiGate'ów i zestaw narzędzi do ESXi, vCenter i Veeam (SOCRadar, 10.12)
Atakujący wystawił katalog roboczy przez nieuwierzytelniony serwer HTTP w Pythonie. Były w nim dane z 03–07.10.2026: przejęte sesje administratorów 238 urządzeń FortiGate, 60 wyeksportowanych konfiguracji oraz według jednego z podsumowań 316 zestawów ciasteczek sesyjnych z 27 krajów. SOCRadar nie ustalił wektora pierwotnego dostępu. W części zbadanych konfiguracji znaleziono ukrytych administratorów i mechanizmy samoodtwarzania backdoora. Szyfratory marki Contracon (Windows i VMware ESXi, rozszerzenie `.t3zkep`) to zmodyfikowane wersje ransomware The Gentlemen. Narzędzia do kradzieży danych pochodzą z operacji Krybit. Na serwerze leżały też narzędzia do dostępu do vCenter, eksploatacji Veeam Backup i wyłączania EDR. Zbiór jest historyczny i nie dowodzi, że wszystkie 238 urządzeń jest nadal skompromitowanych. To osobna kampania od FortiBleed, który rejestr już opisywał.

**Znaczenie:** Łańcuch firewall → vCenter → Veeam → ESXi to dziś standardowa ścieżka do zaszyfrowania całej warstwy wirtualizacji razem z kopiami zapasowymi. Przejęte sesje administratora omijają MFA, więc rotacja haseł nie wystarczy. Trzeba unieważnić sesje i tokeny API, przejrzeć listę kont administracyjnych i porównać z konfiguracją wzorcową (szukać kont i skryptów automatyzacji, których nie było). Backup musi być w osobnej domenie uwierzytelniania i niezmienialny. Konsole zarządcze Forti, vCenter i Veeam nie powinny być osiągalne z segmentu, w którym ląduje VPN.
Link: https://www.scworld.com/brief/exposed-server-reveals-campaign-targeting-fortinet-firewalls-with-contracon-ransomware · https://www.bleepingcomputer.com/news/security/exposed-ransomware-server-reveals-238-compromised-fortigate-firewalls/

#### DNS over QUIC przy postkwantowym DNSSEC: rozwiązywanie o 43–57% szybsze niż UDP z fallbackiem na TCP, kosztem CPU (arXiv 2612.18118, lista 14.12)
Podpisy PQC wybrane przez NIST (ML-DSA, SLH-DSA, Falcon) przekraczają typowe limity rozmiaru odpowiedzi DNS. Klasyczny DNS przechodzi wtedy z obciętej odpowiedzi UDP na TCP, co dokłada RTT i zwiększa udział zapytań TCP. Autorzy zbudowali testbed z obsługą QUIC i stanem kwantowo-bezpiecznym, rozproszony po kilku regionach AWS, i porównali tryby resolver↔autorytatywny. DoQ z 0-RTT przy hybrydowych podpisach DNSSEC rozwiązuje nazwy o 43–57% szybciej niż DNS z fallbackiem na TCP. Wariant DoQ mieści się w 4–5 ms od podpisów klasycznych lub DNS bez DNSSEC. DoQ zwiększa jednak zużycie CPU, a autorzy nie ustalili przyczyny.

**Znaczenie:** Przy migracji DNSSEC na podpisy PQC nie będzie problemu kryptografii, tylko problem transportu: rozmiaru odpowiedzi, fragmentacji i fallbacku na TCP. Operatorzy resolverów rekursywnych i autorytatywnych powinni planować DoQ (RFC 9250) między resolverem a serwerem autorytatywnym jako ścieżkę docelową. W capacity planningu trzeba uwzględnić wyższy koszt CPU na zapytanie i stan sesji QUIC, a 0-RTT wymaga kontroli ryzyka replay. To uzupełnia obserwację z poprzedniej edycji: koszt PQC ma charakter schodkowy i zależy od progów transportu.
Link: https://arxiv.org/abs/2612.18118

## Raport AI-ML

### Biznes

#### NDAA FY2027 utknęła w Izbie Reprezentantów (rule 197–224); pakiet kontroli eksportu chipów (AI Overwatch, Chip Security, MATCH, BLADE) czeka (10.12)
Izba odrzuciła regułę (rule) dla H.R. 11244 stosunkiem głosów 197–224: 14 republikanów głosowało razem z 210 demokratami. Bezpośrednią przyczyną był spór o powiązanie z reautoryzacją FISA, nie polityka chipowa. Tytuł CIII zawiera identyczne zapisy w wersjach Izby i Senatu:
- **Chip Security Act:** mechanizmy weryfikacji eksportowanych układów (lokalizacja lub inwentaryzacja na poziomie rozporządzeń Commerce).
- **Najwyższy tier akceleratorów:** odmowa licencji dla podmiotów powiązanych z krajami „of concern”. Progi można zmieniać dopiero po 18 miesiącach od wejścia w życie, więc klasa Blackwell zostaje objęta.
- **Niższy tier:** wysyłki do Chin i Makau ograniczone do 50% porównywalnego wolumenu w USA, z wcześniejszym powiadomieniem Kongresu.
- **MATCH Act:** wyrównanie kontroli narzędzi litograficznych i serwisu (ASML, Tokyo Electron).
- **BLADE Act:** przeciwdziałanie masowej destylacji modeli (przeglądy, Entity List, sankcje).
- **Zdalny dostęp:** licencjonowanie według łańcucha własności użytkownika, a nie lokalizacji serwera, dla firm z krajów „of concern” i ich zagranicznych spółek zależnych wynajmujących moc.
Wiele przepisów ma terminy wykonawcze 60–150 dni lub do roku. Jeśli Izba nie przyjmie nowej reguły przed przerwą, pakiet przejdzie na kolejny cykl legislacyjny.

**Analiza:** Zapis o zdalnym dostępie według łańcucha własności dotyczy bezpośrednio neocloudów, także europejskich, które mają najemców z kapitałem chińskim (przypadek Nscale/ByteDance i klauzula Macquarie z rejestru). Due diligence KYC musi wtedy sięgać do beneficjenta rzeczywistego, nie tylko do kraju rejestracji najemcy. Razem z wymogiem Fleet Intelligence od Nvidii daje to dwie warstwy kontroli: telemetrię lokalizacji GPU i weryfikację własności klienta. Opóźnienie ustawy nie zmniejsza ryzyka, tylko je odsuwa: kontrakty najmu GPU zawierane teraz na lata 2027–2029 powinny mieć klauzule wyjścia na wypadek zmiany przepisów eksportowych. Limit 50% wolumenu dla niższego tieru utrzymuje niepewność popytu w Chinach na H20/H200-class i odpowiedniki AMD.
Link: https://chipdispatch.com/articles/197224-house-vote-leaves-chip-export-controls-in-ndaa-limbo · https://www.trendforce.com/news/2026/12/10/news-u-s-ndaa-heads-for-house-vote-eyes-18-month-blackwell-ban-on-china-and-tighter-curbs-on-asml/ · https://theedgemalaysia.com/node/829013

#### AWS: od umowy najmu do gotowej mocy w ok. 12 miesięcy zamiast 30, ok. 50% prac elektryczno-mechanicznych w fabrykach (re:Invent, szczegóły 11.12)
Matt Wood (CTO ds. AI i technologii AWS) i Vijay Kalyanaraman (VP Infrastructure Services) podali, że czas od podpisania najmu do działającej mocy spadł z ok. 30 do ok. 12 miesięcy. Na wykresie 12-miesięczny słupek opisano jednak jako „pad-ready”, a tekst i wykres nie są ze sobą spójne. Mechanizm:
- ok. 50% prac elektrycznych i mechanicznych przeniesiono do fabryk, równolegle z budową;
- typowe DC ma 60–70 MW w halach po ok. 5 MW, uruchamianych jak „point releases”;
- grunty kupowane z wyprzedzeniem w miejscach z wolną mocą sieci.
Dodatkowe liczby: +750 MW użytecznej mocy rocznie, ok. +14% mocy z istniejącego sprzętu dzięki dynamicznemu przekierowaniu zasilania, fragmentacja niższa o 15% dzięki modelowi rozmieszczenia, PUE floty 1,14. Trainium3 trafił do usług o 30% szybciej niż Trainium2, a własne rozdzielnice dostarczono o 44% szybciej. Celem jest kolejne skrócenie czasu o połowę dzięki mniejszym modułom, bez podanego terminu. Wszystkie dane pochodzą od AWS i nie zostały niezależnie zweryfikowane. Nie wiadomo też, których regionów dotyczą.

**Analiza:** Hala 5 MW jako jednostka uruchomienia zmienia capacity planning z „kampus naraz” na przyrosty co kilka miesięcy, co lepiej pasuje do tempa dostaw akceleratorów. Rośnie jednak zależność od fabryk prefabrykatów i własnych rozdzielnic, czyli koncentracja dostawców. Te 12 miesięcy nie obejmuje pozyskania przyłącza. W Europie (moratoria w Szwecji, średnio 6,1 roku na przyłącze ≥100 MW według AVK) wąskim gardłem pozostaje sieć, nie budowa. Dla neocloudów to presja konkurencyjna: hyperscaler oddaje moc w rytmie, którego projekty finansowane project finance (Monarch, Vineland) nie są w stanie dorównać.
Link: https://itdaily.com/blogs/datacenter/aws-data-center-construction-modules/ · https://www.datacenterdynamics.com/en/news/aws-reduces-data-center-development-timeline-to-12-months

### Technologia

#### Karman Industries: 320 mln USD (Series B, wycena 1,6 mld USD) na bezwodne pompy ciepła z nadkrytycznym CO2 o mocy 10 MW na jednostkę (11.12)
Rundę poprowadziły Interlagos i Riot Ventures, a wzięli w niej udział Google, Microsoft, Jane Street i Vertiv. Heat Processing Unit (HPU) to zamknięty obieg z CO2 jako czynnikiem roboczym i turbosprężarką o prędkości rzędu dziesiątek tysięcy obr./min. Jedna jednostka ma odprowadzać 10 MW ciepła i zastępować ok. 5 konwencjonalnych chillerów. Karman deklaruje o ok. 10% niższy pobór mocy niż chillery i o 80% mniejszą powierzchnię. Nie podano COP ani zakresów temperatur. Pierwsze jednostki komercyjne mają zejść z linii fabryki Gigawerx-1 (Los Angeles) latem 2027 r. Deklarowany popyt to ponad 3 GW. Dane nie są spójne: przy 10 MW na jednostkę 3 GW to ok. 300 HPU, a artykuł podaje ok. 3 000.

**Analiza:** Przy gęstościach Rubin/Vera Rubin (ponad 200 kW na szafę) i limitach wodnych (warunki dla Colossus 3, sprzeciw lokalny) bezwodne odprowadzanie ciepła przestaje być wyborem ekologicznym, a staje się warunkiem zgody na budowę. Obieg CO2 przy wysokiej temperaturze otoczenia traci jednak sprawność (regime transkrytyczny). Raport ERCOT zauważa, że rozwiązania niskowodne w Teksasie zwiększają pobór energii w najgorętsze dni, czyli dokładnie przy szczycie sieci. Do tego dochodzi ryzyko technologiczne: brak referencji produkcyjnych, turbomaszyny o dużej prędkości (serwis, MTBF) i pojedynczy dostawca. Udział Vertiv sugeruje drogę integracji z CDU i katalogiem dużego dostawcy. Realistycznie to opcja dla projektów z oddaniem w 2028 r. lub później, a nie zamiennik chillerów w trwających budowach.
Link: https://techcrunch.com/2026/12/11/spacex-inspired-heat-pump-startup-raises-320m-to-cool-data-centers/ · https://thenextweb.com/news/karman-industries-320m-series-b-1-6b-data-centre-cooling

## AI for networking

#### HIFI: ROV egzekwowane niejednolicie w obrębie AS – 104 z 2 668 sieci filtruje tylko na części grup wejściowych (arXiv 2612.17866, lista 14.12)
Dotychczasowe metody wnioskowania o Route Origin Validation zakładają, że AS filtruje jednakowo na wszystkich łączach. HIFI zamienia obserwacje ścieżek z wielu punktów wejścia w dowody filtrowania ograniczone topologią. Następnie stosuje odporną na błędy tomografię boolowską, żeby ustalić, które grupy wejściowe (ingress groups) egzekwują ROV. Wyniki dla 2 668 AS-ów wskazują 104 AS-y z częściowym ROV. Rozbieżności z zewnętrznymi pomiarami na poziomie AS da się wyjaśnić tym, że różne grupy wejściowe zachowują się różnie. Feedback operatorów wskazuje przyczyny operacyjne: inne polityki na sesjach peeringowych i tranzytowych, routery bez wsparcia oraz wyjątki dla klientów. Symulacje pokazują, że te luki znacząco zwiększają globalną propagację nieważnych tras.

**Analiza:** Odpowiedź „tak, robimy ROV” na pytanie do dostawcy tranzytu nie wystarcza. Trzeba weryfikować per sesja, per PoP i per typ sąsiada, najlepiej testowym prefiksem RPKI-invalid (beacon) ogłaszanym przez różne punkty styku. We własnej sieci luki pojawiają się zwykle przy migracjach platform (starsze routery brzegowe bez RTR) i przy wyjątkach dla klientów. Warto mieć test automatyczny w CI konfiguracji, który sprawdza obecność polityki `invalid → reject` na każdej sesji eBGP. Metoda jest pasywna i skalowalna, ale przy rzadkich obserwacjach zależy od widoczności kolektorów.
Link: https://arxiv.org/abs/2612.17866

#### Beam Decision Tree: 77 reguł wyjaśniających naruszenia SLA w sieci telekomunikacyjnej w niecałą minutę wobec 2 reguł w 5 godzin (arXiv 2612.17432, lista 14.12)
Autorzy twierdzą, że metody XAI projektowane pod cel predykcyjny dają niepełne wyjaśnienia incydentów. Beam Decision Tree rozszerza indukcję drzewa decyzyjnego o zachowywanie top-k podziałów na każdym poziomie (beam search). Powstaje kilka alternatywnych, komplementarnych zestawów reguł czytelnych dla operatora. Na danych o naruszeniach SLA metoda generuje 77 reguł w czasie poniżej 1 minuty. Najlepszy porównywany model potrzebował 5 godzin na 2 reguły. Abstrakt nie opisuje zbiorów danych ani metryk jakości reguł.

**Analiza:** W AIOps dla sieci wąskim gardłem MTTR jest wyjaśnienie, nie detekcja. Wiele alternatywnych reguł lepiej oddaje rzeczywistość, w której to samo naruszenie SLA ma kilka przyczyn (przeciążenie łącza, zmiana konfiguracji, degradacja optyki). Reguły w postaci warunków na telemetrii (gNMI, liczniki interfejsów, KPI RAN) można bezpośrednio przełożyć na alerty i runbooki. To tańsze i bardziej audytowalne niż analiza przyczyn przez LLM. Zgadza się to z wnioskiem z rejestru (09.12), gdzie drzewo decyzyjne osiągnęło 98,8% w diagnostyce O-RAN wobec 40% u LLM. Ryzyko: przy dużej liczbie reguł operator dostaje kolejną listę do przeglądania, więc potrzebny jest ranking reguł według pokrycia incydentów.
Link: https://arxiv.org/abs/2612.17432

#### Astraea: routing w konstelacji LEO na zredukowanej topologii – 9 602 satelitów → średnio 3 110 kluczowych, Dijkstra 6,12× szybciej (arXiv 2612.18034, lista 14.12)
Hierarchiczna architektura routingu uwzględniająca ruch. Wybiera satelity krytyczne dla popytu przy ograniczeniach widoczności, buduje z nich rzadką topologię logiczną i mapuje trasy logiczne na wykonalne ścieżki wieloskokowe. Topologia logiczna i ścieżki fizyczne między satelitami kluczowymi są liczone offline, a online działa tylko obliczenie hierarchiczne. Redukcja skali topologii wynosi 3,09×, a obliczanie ścieżek przyspiesza 6,12×. To krótka praca (6 stron, IEEE Satellite 2026), bez opisu modelu ruchu ani kosztu suboptymalności tras.

**Analiza:** Ten sam wzorzec (sparsyfikacja topologii według popytu i prekomputacja offline) da się przenieść na TE w dużych fabricach i sieciach WAN łączących kampusy AI, gdzie kontroler przelicza ścieżki przy każdej zmianie. Kosztem jest zależność od prognozy ruchu: przy nagłej zmianie wzorca (np. przełączenie zadania treningowego) zredukowana topologia może nie zawierać potrzebnych węzłów. Wtedy trzeba mieć fallback na pełny graf i budżet czasu na rekomputację. Wraz z Caerus/Aqua (rejestr 12.12) to kolejny sygnał, że routing LEO dojrzewa jako osobna domena TE.
Link: https://arxiv.org/abs/2612.18034

## Ryzyka rynku AI/GPU

#### Aktualizacja – ERCOT Data Center State and Community Impact Report: 177,4 GW wniosków przy szczycie 91,1 GW, ok. 74% chce zasilania do końca 2028 r., tylko 47 obiektów planuje demand response (10.12)
Nowe względem wpisu o Batch Zero w rejestrze (11.12):
- **Popyt:** w ankiecie z października 429 projektów zgłosiło 177,4 GW. Szczyt brutto w 2032 r. łącznie z generacją on-site to 184,3 GW. Ok. 131 GW (74%) ma być zasilone do końca 2028 r.
- **Elastyczność:** tylko 47 obiektów planuje udział w programach demand response. Mediana ceny dobrowolnego ograniczenia poboru to ok. 1 500 USD/MWh. Magazyny energii (głównie w PPA) to 24 GW.
- **Capex i chłodzenie:** deklarowane ok. 4 bln USD nakładów w Teksasie, z czego 37% trafi do teksańskich dostawców. Planowane zużycie wody to ok. 0,1% zużycia Teksasu z 2024 r. Większość obiektów planuje zamknięte, nieodparowujące obiegi.
- **Ograniczenia danych:** dane są deklarowane przez deweloperów. Na ujawnienie szczegółów projektów zgodę dało dotąd 55 projektów (termin 15.12), a dane per projekt będą w styczniu 2027 r. PUCT omówi raport 17.12.

**Analiza:** 131 GW do 2028 r. to ok. 1,4× obecny szczyt systemu. Z perspektywy sieci te wnioski są w większości niewykonalne w deklarowanym terminie, więc portfel projektów zawiera dużą część opcji, a nie kontraktów. To ten sam rozjazd „rozpoczęte vs oddane”, który rynek wycenia po pauzie Monarch. Mediana 1 500 USD/MWh przy obecnych cenach ERCOT oznacza, że DC praktycznie nie zamierzają się dobrowolnie ograniczać, a przy tak małej elastyczności regulator prawdopodobnie narzuci obowiązkową przerywalność jako warunek przyłącza (wzorzec SB6). Dla modeli finansowych neocloudów i dzierżawców w Teksasie oznacza to dwa nowe ryzyka: przymusowe ograniczenia w szczycie (utrata przychodu z GPUh, kary SLA) oraz ryzyko, że przyłącze zostanie przesunięte za projekty z umową DR.
Link: https://www.tdworld.com/policy/news/55424602/report-texas-ai-data-center-boom-could-nearly-double-grids-all-time-peak-tripling-load-demand-by-2032 · https://www.ercot.com/files/docs/2026/12/10/Cover-Letter-for-PUC-Filing-of-Data-Center-State-and-Community-Impact-Report.pdf

#### Kontrola eksportu jako ryzyko popytu i kontraktów (powiązane z NDAA, 10.12)
Pakiet NDAA (opisany w sekcji AI-ML) zablokowano proceduralnie, a nie merytorycznie. Identyczny tekst w obu izbach oznacza wysokie prawdopodobieństwo uchwalenia w tym lub następnym cyklu.

**Analiza:** Dla dostawców GPU to ryzyko trwałej utraty części popytu z Chin (limit 50% dla niższego tieru, 18 miesięcy zamrożenia progów). Dla neocloudów zapis o zdalnym dostępie według łańcucha własności może wykluczyć część obecnych najemców i wymusić renegocjację kontraktów. Ma to znaczenie przy już napiętej płynności segmentu (rejestr: Nscale/Macquarie, 10-Q Nvidii). Ryzyko dotyczy też łańcucha dostaw narzędzi (MATCH Act i serwis ASML/TEL) i przez reakcję Chin (metale, ziemie rzadkie, rejestr 05.12) może przenieść się na koszty komponentów serwerów.
Link: https://chipdispatch.com/articles/197224-house-vote-leaves-chip-export-controls-in-ndaa-limbo

## Newsletters summary

#### The Business Engineer – „The State of the Forward Deployed Engineer” (13.12)
Ogłoszenia o pracę z „forward deployed” w nazwie stanowiska: 58 w X.2024, 6 084 w X.2026. W I–XI.2026 było 35 745 ofert (6,1× r/r) przy płaskiej liczbie ofert dla klasycznych inżynierów oprogramowania. Tytuł FDE nosi ok. 16 800 osób, z czego 73% przyjęło go w 2026 r. Najwięcej ofert publikują konsultingi i integratorzy, nie laboratoria AI. Rola nie daje stałej premii płacowej. OpenAI utworzyło Deployment Company (ponad 4 mld USD, przejęcie Tomoro, ok. 150 inżynierów wdrożeniowych). Anthropic powołał Ode (1,5 mld USD, z Blackstone, H&F i Goldman Sachs). Według szefa FDE w OpenAI w ok. 80% nieudanych projektów AI w przedsiębiorstwach problemem jest wdrożenie, a nie model.

**Analiza:** Dla architekta infrastruktury to sygnał, że w perspektywie 1–3 lat ograniczeniem adopcji AI w przedsiębiorstwach będzie integracja z danymi, uprawnieniami i procesami, a nie dostępność mocy obliczeniowej. Przekłada się to na popyt na inferencję wolniej, niż zakładają plany capex (zgodne z danymi o tokenach i wydatkach z rejestru 12.12). Praktycznie: wdrożenia przez FDE dostawcy oznaczają ryzyko lock-in na poziomie integracji (konektory, polityki, ewaluacje pisane pod jedną platformę). Warto wymagać, żeby artefakty wdrożenia (prompty, ewaluacje, definicje narzędzi, polityki dostępu) trafiały do repozytorium klienta w przenośnym formacie.
Link: https://businessengineer.ai/p/the-state-of-the-forward-deployed

## Implikacje praktyczne

1. **Kontrakty GPU z klauzulą zmiany przepisów eksportowych i KYC beneficjenta rzeczywistego.** Zapis NDAA o zdalnym dostępie według łańcucha własności oraz Fleet Intelligence od Nvidii tworzą podwójną kontrolę: lokalizację GPU i własność najemcy. Dla umów na lata 2027–2029 (dostawca i najemca) trzeba dodać prawo wyjścia lub przeniesienia mocy przy zmianie regulacji oraz udokumentowaną weryfikację najemców.
2. **Plan przyłącza z założeniem obowiązkowej przerywalności.** ERCOT pokazuje 177 GW wniosków przy niemal zerowej dobrowolnej elastyczności (47 obiektów z DR, mediana 1 500 USD/MWh). W horyzoncie 3–5 lat regulatorzy (Teksas, Nordyki, UK) uzależnią przyłącze od DR. Architektura DC i harmonogramowanie zadań (trening przerywalny, checkpointy, przenoszenie inferencji między regionami) powinny to wytrzymać bez naruszenia SLA.
3. **Moduły hal 5 MW zamiast „kampus naraz”.** Model AWS (prefabrykacja ok. 50% instalacji, hale uruchamiane przyrostowo) zmniejsza ryzyko rozjazdu między dostawami GPU a gotowością budynku. Przy własnych projektach lub kolokacji warto negocjować oddawanie mocy etapami i nie wiązać płatności z pełną mocą kampusu. Rośnie jednak koncentracja na dostawcach prefabrykatów.
4. **Chłodzenie bezwodne jako opcja w projektach na 2028+, nie w trwających budowach.** Karman (CO2, 10 MW na jednostkę) i podobne rozwiązania nie mają referencji produkcyjnych. W hot climate płacą energią w szczycie. Specyfikacje powinny przewidywać miejsce i przyłącza dla alternatywnych rejectorów ciepła bez wiązania się z jedną technologią.
5. **Przegląd ścieżki firewall → vCenter → backup oraz weryfikacja ROV per sesja.** Contracon i HIFI pokazują ten sam problem: deklarowana kontrola (MFA, ROV) nie działa w całej powierzchni. Trzeba unieważnić sesje urządzeń brzegowych, oddzielić domenę uwierzytelniania backupu i automatycznie testować politykę `invalid → reject` na każdej sesji eBGP oraz u dostawców tranzytu (beacony RPKI-invalid).

## Trend tygodnia

Nowy tydzień zaczyna się bez nowych sygnałów od neocloudów, ale z wyraźniejszym obrazem ograniczeń zewnętrznych, które będą decydować o tempie rozbudowy mocy AI. Pierwsze to sieć energetyczna: raport ERCOT pokazuje, że deklarowany popyt DC w Teksasie to dwukrotność rekordowego szczytu, a branża nie oferuje w zamian prawie żadnej elastyczności. Regulacje przyłączeniowe będą więc coraz częściej wymuszać przerywalność i kolejność. Drugie to regulacje eksportowe: pakiet NDAA utknął z przyczyn proceduralnych, ale jego treść (licencje według łańcucha własności, 18 miesięcy zamrożenia progów, limity wolumenu) praktycznie przesądza o kierunku i przenosi ryzyko compliance na operatorów chmur, nie tylko na producentów chipów. Trzecie to fizyka budowy: AWS skraca cykl do ok. 12 miesięcy przez prefabrykację i małe moduły, co pogłębia przewagę hyperscalerów nad neocloudami zależnymi od project finance. Po stronie technologii odpowiedzią na limity wody i gęstości mocy są nowe obiegi chłodzenia (CO2), a po stronie sieci i bezpieczeństwa narasta świadomość, że zadeklarowane mechanizmy (ROV, MFA na brzegu) są wdrożone tylko częściowo. Wspólny mianownik: w najbliższych latach przewagę dadzą realnie dostarczone megawaty i weryfikowalne mechanizmy kontroli, a nie deklaracje i kontrakty.

## To obserwować

- **Oracle FQ2 FY27 (14.12 po sesji w USA):** capex względem planu 90–95 mld USD, FCF, RPO i jego zależność od OpenAI, reakcja CDS (rekord ok. 385 pb w rejestrze).
- **Micron FQ1 FY27 (17.12):** ceny i alokacja HBM/DRAM na 2027 r., komentarz o HBM4/HBM4E dla Trainium4 i Rubin. To wskaźnik dla kosztu serwerów AI.
- **PUCT 17.12 i ERCOT:** decyzje w sprawie pauzy energizacji, ewentualne wymogi DR lub przerywalności dla dużych odbiorców, liczba projektów, które ujawnią dane do 15.12.
- **NDAA FY2027:** nowa reguła w Izbie przed przerwą świąteczną albo przesunięcie pakietu chipowego na 2027 r. Ostateczne brzmienie zapisu o zdalnym dostępie.
- **Contracon i FortiGate:** komunikat Fortinetu o wektorze dostępu, IOC dla ukrytych kont administracyjnych, ewentualne wpisy do CISA KEV.
