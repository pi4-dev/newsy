# Raport Zbiorczy IT – 2026-12-24

Zakres: od edycji z 2026-12-23 07:30 do 2026-12-24 07:30 (Europe/Warsaw). Starsze wpisy trafiły tu tylko wtedy, gdy nie było ich w poprzednich edycjach.

Stan źródeł obowiązkowych:

- SemiAnalysis: nowy artykuł z 23.12, opisany w sekcji newsletterów.
- NVIDIA Developer Blog: brak nowych wpisów od 18.12.
- HPCwire i AIwire blokują pobieranie (403). Wyszukiwarka pokazuje z 23.12 tylko komunikaty prasowe bez znaczenia dla infrastruktury AI.
- Gartner: wyszukiwarka nie pokazuje komunikatów z grudnia.
- Sekcja „euro neocloud” pominięta: nie znaleźliśmy nowych, wiarygodnych informacji z okna.

## Raport technologiczny

### Technologia

#### Grafana CVE-2026-142621 (9,2): konto Viewer może uszkodzić pamięć serwera i prawdopodobnie wykonać kod (22–23.12)
Błąd to wyścig w SQL Expressions, czyli funkcji uruchamiającej SQL na wynikach zapytań po stronie serwera Grafany. Wystarczy rola Viewer, a przy włączonym dostępie anonimowym z tą rolą nie trzeba konta. Funkcja jest domyślnie włączona od 13.1.0, a we wcześniejszych wersjach tylko po ustawieniu `sqlExpressions`. Poprawki wyszły dla sześciu linii. Linie 12.1, 12.2 i 12.3 ich nie dostaną, a wsparcie 13.0 kończy się 9.01.2027. Publicznego dowodu wykonania kodu ani śladów ataków nie ma.
**Znaczenie:** Grafana trzyma poświadczenia do wielu źródeł danych i ma trasę do sieci zarządzania, więc przejęcie procesu daje więcej niż dostęp do dashboardów. Rekord CVE wymienia tylko pięć konkretnych wersji i pomija linie, w których funkcja jest domyślnie aktywna. Skaner oparty na tym rekordzie może więc nie zgłosić podatnej instalacji. Obejście to ustawienie `sqlExpressions = false`, ale najpierw trzeba sprawdzić, które alerty i reguły z niej korzystają.
Link: https://thehackernews.com/2026/12/grafana-patches-critical-sql.html

#### MongoDB Ops Manager CVE-2026-155101 (9,8): reset hasła Global Ownera bez logowania przez konto różniące się wielkością liter (22–24.12)
Mechanizm resetu hasła niespójnie traktuje wielkie i małe litery Unicode. Token wydany dla konta-bliźniaka ustawia hasło innego konta lokalnego, także najwyższego administratora. Podatne są wersje 8.0.0–8.0.28 i 9.0.0–9.0.2 z otwartą rejestracją, która jest ustawieniem domyślnym. Poprawki 8.0.29 i 9.0.3 są dostępne od 3.12, ale MongoDB początkowo błędnie wymieniło je jako podatne. CISA nie odnotowała ataków i ocenia, że można je zautomatyzować.
**Znaczenie:** Ops Manager zarządza backupami i konfiguracją całej floty, więc jego przejęcie omija kontrolę dostępu w samych bazach. Trzeba zaktualizować, ustawić `mms.user.invitationOnly=true` i przejrzeć w audycie resety haseł od początku grudnia. Producent nie potwierdza, że sam tryb zaproszeń blokuje atak. Ten sam błąd warto sprawdzić we własnych aplikacjach: normalizacja nazwy musi być identyczna przy rejestracji, wyszukiwaniu i wydawaniu tokenu.
Link: https://thehackernews.com/2026/12/critical-mongodb-ops-manager-flaw-lets.html

#### ScyllaDB Cloud: atakujący wrócił po ponad 15 godzinach na poświadczeniach usuniętych z Jenkinsa, ale nieunieważnionych u wystawcy (18–22.12)
Wejściem było wewnętrzne narzędzie do podglądu buildów, dostępne z internetu. Luka SSRF wysłała atakującemu token administratora Jenkinsa, a konsola skryptów pozwoliła odszyfrować wszystkie zapisane tam poświadczenia. Po ok. 17 godzinach dotarł do control plane i odczytał dane z klastrów 11 klientów. Otwierał też sesje w kontach AWS klientów przez role cross-account. Firma ogłosiła blokadę znanych wejść, lecz ostatni potwierdzony dostęp nastąpił ponad 15 godzin później.
**Znaczenie:** Usunięcie sekretu z magazynu nie jest rotacją. Runbook powinien kończyć się testem, że stary klucz zwraca odmowę u wystawcy. Klienci wariantu BYOA muszą przejrzeć CloudTrail we wszystkich regionach dla ról `ScyllaCloud` i `ScyllaCloudRole` od 16.12 00:00 do 18.12 10:00 UTC. Ogólna zasada dla DBaaS we własnym koncie: rola dostawcy wymaga ograniczenia warunkami, alertu na zmiany security group i możliwości odcięcia po stronie klienta.
Link: https://thehackernews.com/2026/12/scylla-attacker-got-back-in-using.html

#### Aktualizacja – Ivanti: atakujący dodali własne sekrety do innych aplikacji Entra ID, część ważna do grudnia 2028 r. (22–23.12)
Nowe względem rejestru (22–23.12): Microsoft dopasował identyfikatory kluczy z późniejszych logowań do sekretów dodanych przez atakujących między 18 a 21.12. Tam, gdzie aplikacje miały dostęp do Azure, pobrano klucze kont storage i poświadczenia administratora AKS. Przeszukano też skrzynki pod kątem haseł, kluczy API i VPN. Setki klientów zgłosiły próby użycia skradzionych poświadczeń. Usługa ITSM nadal była wyłączona 23.12 rano.
**Znaczenie:** Rotacja sekretu przekazanego Ivanti nie wystarcza. Trzeba usunąć wszystkie poświadczenia, certyfikaty i właścicieli dodanych do aplikacji od 17.12, wymienić klucze storage i certyfikaty AKS oraz sekrety z przeszukanych skrzynek. **Pilne:** w darmowym Entra ID logi są trzymane 7 dni, więc zapisy z 17.12 znikają od dziś. Najpierw eksport, potem analiza.
Link: https://thehackernews.com/2026/12/hackers-behind-ivanti-breach-signed-in.html

#### DNSSEC: podpis ze strefy podrzędnej uwierzytelniał fałszywe odpowiedzi w strefie nadrzędnej. BIND, Knot i PowerDNS załatane w lipcu, szczegóły ujawniono teraz (22–23.12)
Właściciel podpisanej domeny mógł trzema zapytaniami wstawić do cache resolvera wildcard strefy nadrzędnej. Resolver zwracał potem fałszywy adres dla nieistniejących nazw z flagą AD, bez przejęcia ruchu i kluczy. Warunkiem jest strefa z NSEC i domyślnie włączona synteza odpowiedzi z cache. Istniejące rekordy pozostają bezpieczne. Z 1 438 TLD 91% używa NSEC3, na którym ataku nie pokazano. Unbound w jednym wariancie zwracał fałszywą odpowiedź, ale bez flagi AD. Znanych ataków nie ma.
**Znaczenie:** Najbardziej zagrożone są systemy ufające fladze AD, np. DANE i SSHFP. Poprawka Knot Resolver nie ma numeru CVE, więc proces oparty na CVE jej nie wykryje. Debian 12 ma nadal podatny PowerDNS Recursor i nie aktualizuje już tego pakietu. Trzeba porównać wersje resolverów z advisory każdego projektu, a walidację DNSSEC zostawić włączoną. Problem wynika z luki między RFC, dlatego badacze proponują zmianę samych standardów.
Link: https://unit42.paloaltonetworks.com/dnssec-insights-acm-ccs-2026/ · https://thehackernews.com/2026/12/dnssec-flaw-let-attackers-trick-major.html

#### Linux: 548 CVE jednego dnia. Najważniejsze: odczyt pamięci jądra przez TUN i zdalny crash targetu iSCSI bez logowania (22–23.12)
CVE-2026-146388 istnieje od wersji 3.6. Użytkownik lokalny z dostępem do user i network namespaces może odczytać 8 bajtów spod dowolnego adresu jądra. CVE-2026-157425 to wyścig w logowaniu iSCSI. Klient bez poświadczeń wywołuje oops, średnio raz na ok. 19,6 tys. prób przez sieć. Cały host pada tylko przy `panic_on_oops`. Poprawki są w stabilnych jądrach, ale 23.12 Debian 12 i 13 jeszcze ich nie miały.
**Znaczenie:** Liczba 548 mówi o sposobie przydzielania numerów, a nie o fali ataków. Triage trzeba oprzeć na używanych podsystemach. Priorytet mają węzły Kubernetes z nieuprzywilejowanymi namespaces oraz serwery LIO. Wiele klastrów ustawia `panic_on_oops=1`, żeby szybko przełączać węzły, co zamienia ten błąd w zdalne wyłączenie storage. Portal iSCSI powinien być dostępny tylko z VLAN-u storage.
Link: https://thehackernews.com/2026/12/548-linux-kernel-cves-land-in-one-day.html

#### Krótko
- **KEV (23.12):** Quantum CatDV Server CVE-2026-156441/156442 (utworzenie konta administratora bez logowania i zapis plików, poprawka 10.8.1) oraz Movable Type CVE-2026-125615/144980. Termin dla agencji USA to 26.12. Do czasu aktualizacji CatDV trzeba odłączyć od sieci, a `mt-wizard.cgi` usunąć. https://www.cisa.gov/news-events/alerts/2026/12/23/cisa-adds-four-known-exploited-vulnerabilities-catalog · https://thehackernews.com/2026/12/hackers-exploit-two-quantum-catdv-zero.html
- **Aktualizacja – Redis (22.12):** część poświadczeń z włamania z 13.12 została użyta do nieuprawnionego dostępu. Firma nie podaje, do których systemów. Pobrano też 8,4 MB backupów 26 baz klientów. Klucz podpisujący packages.redis.io trzeba wymienić przed następną aktualizacją. https://thehackernews.com/2026/12/redis-confirms-stolen-credentials-were.html
- **DNSSEC z ECDSA P-384 (APNIC, pomiar 12–20.12):** waliduje go 40,04% użytkowników wobec 40,95% dla P-256. Można podpisywać strefy algorytmem 14, ale u części operatorów w Brazylii, Indiach i Korei walidacja zawodzi. To nie jest ochrona postkwantowa. https://blog.apnic.net/2026/12/24/dnssec-with-ecdsa-p-384/
- **AMD EPYC 9006 na SP8 (Zen 6):** 128-rdzeniowy model wszedł do produkcji, serwery partnerów w I poł. 2027 r. 8–128 rdzeni, 130–400 W, do 128 linii PCIe 6.0. Deklarowane +50% wydajności na dolara wobec Xeona 6980P to szacunek AMD. https://www.amd.com/en/blogs/2026/amd-epyc--9006-sp8-server-cpus-now-in-production.html

### Biznes

#### S3NS (Thales) uruchamia w Niemczech chmurę na technologii Google: early access teraz, dostępność w I kw. 2027 r. (16–23.12)
Platforma działa w trzech odizolowanych DC w regionie Berlina i jest operowana przez spółkę Thalesa. Dostęp Google ma zostać odcięty w I kw. 2027 r. Certyfikaty ISO 27001 i BSI C5 są planowane na początek 2027 r., a SecNumCloud bez podanej daty.
**Znaczenie:** Model partnerski rozwiązuje dostęp operacyjny i część ryzyka prawnego, ale nie zależność od kodu. Kluczowe pytanie brzmi: jak długo platforma działa bezpiecznie bez aktualizacji od Google, np. po zmianie zasad eksportu. Przed podpisaniem umowy trzeba uzyskać procedurę dostarczania łatek, listę usług niedostępnych względem publicznego GCP i plan wyjścia. Do czasu uzyskania C5 nie nadaje się dla obciążeń, które go formalnie wymagają.
Link: https://www.datacenterdynamics.com/en/news/new-sovereign-cloud-launched-by-thales-in-germany/

#### Palo Alto Networks kupuje Terra Security, według Calcalist za ok. 550 mln USD (23.12)
Terra używa agentów AI do ciągłych testów penetracyjnych aplikacji, chmury i sieci wewnętrznej. Potrafi założyć tymczasową blokadę i ponowić test po naprawie. Ceny oficjalnie nie podano.
**Znaczenie:** Ciągły pentest staje się funkcją platformy, a nie osobną usługą raz w roku. Korzyść to krótszy czas od wykrycia do blokady. Ryzyko: ten sam dostawca ocenia skuteczność własnych zabezpieczeń, więc niezależny test nadal jest potrzebny. Agent z prawem ataku w produkcji wymaga limitów zakresu i wyłącznika obsługiwanego przez klienta.
Link: https://thenextweb.com/news/palo-alto-networks-terra-security-acquisition-550m

## Raport AI-ML

### Biznes

#### USA i Chiny przedłużają rozejm handlowy do 10.07.2027, a Trump waha się w sprawie ustawy eksportowej (23–24.12)
Obie strony potwierdziły przedłużenie porozumienia z Busan, które wygasało 10.01. Utrzymuje ono dostawy metali ziem rzadkich i zamrożenie ceł. Pakiet S.6088 nadal czeka na decyzję. Trump powiedział „The Wall Street Journal”, że ustawa może obniżyć kursy spółek chipowych i wywołać „wojnę handlową na dużą skalę”. SiliconANGLE pisze, że skłania się ku wetu, inne redakcje podają tylko, że go nie wyklucza. Na decyzję ma 10 dni. Według Reutersa Pekin rozważa nowe limity na metale ziem rzadkich, z całkowitym zakazem włącznie. ASML chce przekonać USA do indywidualnych licencji serwisowych.
**Analiza:** Rozejm zdejmuje ryzyko przerwania dostaw w styczniu, ale nie rozstrzyga sprawy chipów. W planowaniu pojemności warto przyjąć dwa scenariusze: ustawa obowiązuje (śledzenie chipów, licencje na zdalny dostęp, ryzyko odwetu na magnesach i materiałach) albo weto i powrót do decyzji BIS. Metale ziem rzadkich trafiają do dysków HDD, wentylatorów i silników pomp, więc odwet uderzyłby w całe DC, a nie tylko w GPU. Zamówienia na te elementy z dostawą po lipcu 2027 r. powinny mieć drugie źródło.
Link: https://ktvz.com/money/cnn-business-consumer/2026/12/23/us-and-china-extend-trade-truce-by-another-six-months/ · https://qz.com/trump-warns-ai-chip-export-bill-trade-war-122326 · https://siliconangle.com/2026/12/23/us-and-china-agree-to-a-6-month-truce-but-the-prospect-of-a-new-trade-war-lingers/ · https://thenextweb.com/news/asml-lobby-match-act-servicing-machines-china

#### Nvidia chce wynajmować systemy klientom, co do których ma wątpliwości, i tworzy zespół zastępujący Huanga (22–23.12)
Huang powiedział w podcaście No Priors, że Nvidia zachowa własność systemów w całym łańcuchu dostaw tam, gdzie są pytania o nabywcę. „Bardzo zaufani” partnerzy nadal będą kupować. Firma powoła szefa compliance raportującego do rady i „interim chief operating team”, bez wskazania następcy. To rozszerza model z podziałem przychodu dla chmur spoza USA (rejestr 19.12).
**Analiza:** Dla operatora wynajem obniża potrzebny kapitał, ale usuwa GPU z zabezpieczenia kredytu i z wartości rezydualnej. Śledzenie „fizyczne i cyfrowe” przez cały okres życia oznacza stały kanał telemetrii do dostawcy, co trzeba pogodzić z wymaganiami suwerenności i środowisk odizolowanych. Klienci neocloudów powinni pytać, kto jest właścicielem sprzętu i czy dostawca chipów może go wyłączyć lub zabrać.
Link: https://thenextweb.com/news/jensen-huang-succession-plan-no-priors-nvidia-sp-downgrade · https://www.theregister.com/systems/2026/12/23/nvidia-appoints-interim-crisis-team-for-the-next-time-something-goes-huang/5318310

#### Japonia planuje 30 GW infrastruktury energetycznej dla DC do 2035 r. i szybsze przyłącza dla elastycznych odbiorców (21–23.12)
Strategia Power GX zakłada ponad 10 GW dodatkowego popytu DC do 2031 r. i ponad 20 GW do 2035 r. Operator systemu OCCTO liczył dotąd na ok. 4 GW do roku fiskalnego 2031. Rząd wskaże obszary przy istniejących stacjach (do 10 GW) i elektrowniach (18 GW). Przyspieszone przyłącze mogą dostać odbiorcy, którzy zgodzą się na ograniczenia poboru, przesuwanie obciążeń lub magazyny energii.
**Analiza:** To odwrotność podejścia z Teksasu i PJM (rejestr 23.12): zamiast kary za rezerwację jest nagroda za elastyczność. Trening i inferencja wsadowa mogą na tym zyskać, inferencja interaktywna wymaga drugiego regionu. Rozbieżność 4 i 10 GW pokazuje, że plany operatorów sieci nie nadążają, więc termin przyłącza pozostaje głównym ryzykiem projektu.
Link: https://www.datacenterdynamics.com/en/news/japan-targets-30gw-of-power-infrastructure-by-2035-as-data-center-demand-surges/

### Technologia

#### Cloudflare TEPD: osobne pule dla tokenizacji, enkodera obrazu, prefillu i decode. P95 TTFT w produkcji spadło z 10,31 do 4,96 s (23.12)
Tokenizacja działa na CPU, a enkoder na czterech pojedynczych H200 dla całego wdrożenia DeepSeek-V4.1-Flash. Router najpierw liczy tokeny i sprawdza indeks bloków KV (ok. 745 mln kluczy w 10 GiB RAM, p95 5 ms), a potem wybiera GPU z najdłuższym gotowym prefiksem. Obrazy objęte trafieniem w cache nie są kodowane ponownie. W teście trafienia w pamięci GPU wzrosły z 58,2 do 87,3%. Porównanie produkcyjne dotyczy różnych okien ruchu, więc nie jest czystym A/B.
**Analiza:** Najwięcej daje routing według rzeczywistej zawartości cache, a nie samo rozdzielenie enkodera. To można wdrożyć bez multimodalności, na zdarzeniach ZeroMQ z vLLM. Koszty: przy promptach 1 mln tokenów p50 TTFT wzrosło z 1,01 do 1,43 s, a indeks jest spójny tylko ostatecznie, więc potrzebne jest szybkie odrzucenie i ponowienie. Autorzy znaleźli też wyciek bufora 4 GiB w konektorze Mooncake dla vLLM. Przed wdrożeniem trzeba sprawdzić, czy używana wersja zawiera poprawkę.
Link: https://blog.cloudflare.com/tepd-disaggregation/

#### Aktualizacja – trwałe załamanie prefix cache: wystarczą prompty 2–4 tys. tokenów i obciążenie 1,11× progu. RampMeter ogranicza nowe sesje (arXiv 2612.37815 / 2612.38927, 22–23.12)
Nowe względem rejestru (18.12): pierwsza praca pokazuje, że zjawisko nie wymaga długich kontekstów. Trzyminutowy impuls obcych żądań pozbawił vLLM cache na całe 75 minut obserwacji w 4 z 4 prób, a mediana TTFT wzrosła z 0,1 s do ok. 3 minut. Pomogło dopiero zejście do nieco ponad połowy przepustowości bez cache na 40–50 minut. Druga praca wyjaśnia, że zapotrzebowanie na KV rośnie szybciej niż ruch: +38% żądań to 2,8× więcej KV. RampMeter szacuje przyszłe KV otwartych sesji i wstrzymuje nowe, przez co ok. 90% wywołań mieści się w SLO.
**Analiza:** Niskie użycie pamięci GPU nie oznacza zapasu, więc autoskalowanie według tego wskaźnika reaguje za późno. Test obciążeniowy musi zawierać impuls, klientów czekających na odpowiedź i co najmniej godzinę obserwacji. Runbook powinien przewidywać odcięcie ok. połowy ruchu, bo samo czekanie nie pomaga. Pierwszy wynik pochodzi z jednego modelu 4B na RTX 3090, dlatego progi trzeba zmierzyć u siebie.
Link: https://arxiv.org/abs/2612.37815 · https://arxiv.org/abs/2612.38927

#### Atrium: jedna kopia KV na cały klaster prefill/decode. 1,48× przepustowości na GB300 i 1,68× na Vera Rubin NVL72 (arXiv 2612.38356, 23.12)
Dziś ten sam KV bywa przechowywany dwa lub trzy razy, a GPU decode odrzucają go po użyciu. Atrium uznaje kopię, którą decode i tak otrzymuje, za główną. Wspólny katalog zarządza HBM i pamięcią hosta obu faz, a dowolny GPU prefillu czyta je zdalnie. Trafialność osiągnęła 99,1–100% teoretycznego maksimum, przy wydłużeniu kroku decode poniżej 1%.
**Analiza:** Zysk bierze się z odzyskanej pojemności, a nie z szybszych obliczeń, więc największy będzie przy długich sesjach agentów. Cena to większa domena awarii: utrata węzła decode kasuje jedyną kopię i wymusza przeliczenie, a katalog staje się elementem krytycznym. Wyniki dotyczą szaf NVL72 z szybkim NVLink. Na zwykłym RoCE trzeba najpierw sprawdzić, czy zdalny odczyt nadal wygrywa z przeliczeniem.
Link: https://arxiv.org/abs/2612.38356

#### TensorBridge: checkpointy NVFP4 na Hopperze przez rdzenie FP8, 1,15× szybciej niż W4A8 i 2,62× szybciej niż dotychczasowa ścieżka NVFP4 (arXiv 2612.39491, 23.12)
H100 i H200 nie obsługują NVFP4 sprzętowo, więc vLLM liczy takie modele na aktywacjach 16-bitowych. TensorBridge tłumaczy wagi do FP8 w rejestrach, prostymi operacjami całkowitoliczbowymi, bez rozpakowywania ich w pamięci. Średnia dokładność jest o 0,28 punktu niższa niż w BF16. Kod jest otwarty.
**Analiza:** Coraz więcej modeli ukazuje się od razu w NVFP4, co przyspieszało starzenie się Hoppera. Jeden format checkpointu dla Hoppera i Blackwella upraszcza mieszaną flotę i podnosi wartość starszych kart w inferencji. Wyniki dotyczą kerneli mnożenia, a nie całego serwowania, a oddzielny projekt trzeba utrzymywać do czasu włączenia do vLLM.
Link: https://arxiv.org/abs/2612.39491

#### Serwowanie LLM na MI300X: rozdzielenie prefill i decode z uwzględnieniem chipletów daje do 5,08× przepustowości (arXiv 2612.39729, 23.12)
Autorzy wskazują cztery źródła strat: synchronizację między kośćmi, współdzielone I/O, nierówne łącza i słabą izolację kości. Prototyp na vLLM dobiera transport do fizycznej ścieżki, pilnuje kolejek i dzieli GPU wzdłuż granic kości. Na serwerze z ośmioma MI300X (modele 30–671 mld parametrów) ogon latencji spadł do 16,3× wobec serwowania wspólnego. Zniknęły też awarie przy tensor parallelism.
**Analiza:** Wartości „do” porównują z wariantem bez rozdzielenia faz, więc nie mierzą samej świadomości chipletów. Praktyczny wniosek: GPU z chipletów trzeba traktować jak system NUMA, a gorszy wynik AMD bywa skutkiem rozmieszczenia, a nie układu. Przy testach zakupowych warto wymagać strojenia topologii i osobno mierzyć równoczesne obliczenia i transfer KV. Problem będzie dotyczył też kolejnych generacji innych dostawców.
Link: https://arxiv.org/abs/2612.39729

#### GLM-5.4 w vLLM: 28 warstw wykonywanych dwa razy, 754 mld parametrów i 65,6 tys. tok/s na GPU w AgentX (23.12)
Środkowy blok przechodzi dwukrotnie przez te same wagi, więc checkpoint ma 78 warstw, a obliczenia 106. Drugi przebieg przechowuje tylko 128 ostatnich tokenów własnego KV. Na GB300 pojedyncza sesja osiąga P90 465 tok/s na użytkownika z 12 GPU. Wynik 65,6 tys. tok/s liczy łącznie wejście i wyjście przy ok. 97% trafień w cache i 512 sesjach.
**Analiza:** Zapętlenie zamienia pojemność pamięci na obliczenia: większa głębokość bez dodatkowych wag. To korzystne tam, gdzie ogranicza HBM, ale koszt tokena decode rośnie i nie widać tego w liczbie parametrów. Kalkulatory pojemności oparte na aktywnych parametrach (ok. 32 mld) zaniżą więc zapotrzebowanie. Liczby 65,6 tys. nie wolno porównywać z przepustowością samych tokenów wyjściowych.
Link: https://vllm.ai/blog/2026-12-23-glm54-day0

#### Krótko
- **Moc GPU z telemetrii 1 Hz (arXiv 2612.38030):** mały model łączy odczyty NVML z logami vLLM i odtwarza przebieg do 20 Hz. Błąd przypisania energii do żądania spadł z 14,3 do 1,55%, ale wykrywa tylko 64% przekroczeń limitu (NVML: 42%). Nadaje się do rozliczeń, nie do ochrony zasilania. https://arxiv.org/abs/2612.38030
- **ROCK, sandboxy agentów w Alibabie (arXiv 2612.38219):** ponad rok produkcji i miliony sandboxów. Trzymają one CPU i pamięć, których prawie nie używają, bo muszą zachować stan. Oszczędność leży w oddzieleniu stanu od przydzielonych zasobów. https://arxiv.org/abs/2612.38219
- **LLNL ATS-6, następca El Capitan (Next Platform, 23.12):** przetarg podzielony na pięć partycji, eksploatacja od 2030 r. Część symulacyjna ma limit 40 MW. Przy obecnych cenach pamięci najpierw ustala się budżet, a potem sprawdza, co można za niego kupić. https://www.nextplatform.com/hpc/2026/12/23/lawrence-livermore-keeps-its-options-wide-open-for-el-capitan-successor/5318348

## AI for networking

#### IOAM w SR-MPLS VPN: pełna telemetria hop-by-hop grozi przekroczeniem MTU dla 21,8% pakietów przy 8 hopach (arXiv 2612.38441, 23.12)
Model liczy koszt telemetrii wpisywanej do pakietów klienta: nagłówek 8 bajtów i co najmniej 8 bajtów na każdy hop. Przy limicie 10 etykiet (MSD) stos się mieści, a problemem jest MTU. Przy limicie 5–8, spotykanym w części układów ASIC, autor spodziewa się, że pierwsza zawiedzie głębokość etykiet. Porównuje trzy warianty: cała ścieżka, tylko brzeg i próbkowanie.
**Analiza:** Telemetria in-band jest atrakcyjnym źródłem danych dla AIOps, ale jej koszt ponosi ruch klienta. Sensowny domyślny wariant to brzeg z próbkowaniem i minimalnym zestawem pól, a pełna ścieżka tylko na czas diagnozy. Failure mode jest nieprzyjemny: włączenie diagnostyki podczas awarii może samo wywołać utratę dużych pakietów. Wynik pochodzi z symulacji na założonym rozkładzie ruchu, bez pomiaru obciążenia układów i kolektorów.
Link: https://arxiv.org/abs/2612.38441

#### LinkedIn: agent diagnozuje Kubernetes na ok. 500 tys. węzłów, ale tylko w trybie odczytu (QCon AI, 23.12)
Agent korzysta z utwardzonych CLI, a jego wiedza ma trzy warstwy: niezmienniki systemu, zapytania do obserwowalności i procedury diagnostyczne. Wynik musi spełniać „kontrakt dowodowy”: potwierdzone fakty z linkami, hipotezy, następne kroki i niewiadome. Bot odpowiada na ponad dwie trzecie pytań na Slacku. Z historii rozmów usuwa własne odpowiedzi, żeby nie powielać błędów.
**Analiza:** Ten wzorzec przenosi się wprost na NOC: CLI tylko do odczytu, ślad poleceń jako audyt i osobne pole „czego nie wiem”. Odfiltrowanie własnych odpowiedzi jest tanie i często pomijane. Granicą skali jest naprawa, którą nadal robi człowiek. Firma rozważa krótkotrwałe tokeny delegacji, zanim dopuści zmiany. Miara „odpowiada na pytania” nie mówi o trafności, więc we własnym wdrożeniu trzeba ją mierzyć osobno.
Link: https://www.theregister.com/devops/2026/12/23/developers-share-3-ways-to-keep-your-ai-agents-from-going-rogue/5318331

## Ryzyka rynku AI/GPU

#### Ornn: ceny najmu GPU spadły w miesiąc o 10–18%. H100 po 2,58 USD, B300 po 10,10 USD za godzinę (rozliczenie 23.12)
Indeks powstaje z zawartych transakcji, a nie z cenników. Zmiany miesięczne: H100 −14,9%, H200 −18,5% (4,99 USD), B200 −13,1% (7,87 USD), B300 −9,7%. Samego 23.12 H100 stracił 7,5%. Spadają też średnie ceny tokenów: Anthropic −13,4% (0,70 USD za 1 mln), OpenAI −10,2% (0,38 USD), DeepSeek −29,8% (0,02 USD).
**Analiza:** To rynek krótkich transakcji, który w grudniu jest słabszy sezonowo, więc jeden miesiąc nie dowodzi trwałego trendu. Spadek obejmuje jednak wszystkie generacje naraz, a cennik Nebiusa w tym samym czasie rośnie (rejestr 23.12). Rozjazd między ceną katalogową a transakcyjną to argument w negocjacjach. Dla właścicieli H100 z długiem liczonym przy wyższych stawkach oznacza to węższą marżę, zwłaszcza po skróceniu pożyczek do trzech lat. Odnowienia umów warto indeksować do ceny rynkowej.
Link: https://data.ornn.com/markets

#### S&P obniża rating Nvidii z AA do AA− z perspektywą negatywną z powodu słabego nadzoru (22.12)
Agencja wskazała „braki w nadzorze nad kierownictwem” oraz ryzyko związane z możliwymi naruszeniami kontroli eksportu. Finanse ocenia nadal jako mocne. Kurs spadł 22.12 o 4,7%.
**Analiza:** Sam koszt długu Nvidii prawie się nie zmieni. Istotne jest to, że jej gwarancje i kredyt kupiecki podtrzymują finansowanie neocloudów i OpenAI. Każde obniżenie ratingu gwaranta osłabia wszystkie transakcje, które się na nim opierają, a kolejne cięcie jest możliwe. Umowy zależne od gwarancji Nvidii powinny zawierać warunek na wypadek spadku ratingu.
Link: https://thenextweb.com/news/jensen-huang-succession-plan-no-priors-nvidia-sp-downgrade

#### CoreWeave ogłasza DC 140 MW za 6,1 mld USD, a odsetki przekraczają czterokrotnie zysk operacyjny (22–23.12)
Obiekt powstaje w Ellisville w stanie Missisipi. Harmonogramu nie podano. To ok. 44 mln USD na MW, prawdopodobnie razem ze sprzętem IT. W III kw. koszt odsetek wyniósł 846 mln USD przy zysku operacyjnym 207 mln USD. Portfel zamówień sięga 132,5 mld USD, z czego umowy z OpenAI to ok. 22,4 mld USD (stan z września 2025 r.).
**Analiza:** Spółka rozbudowuje się dalej, mimo że bieżąca działalność nie pokrywa odsetek. Model działa, dopóki nowe kontrakty można zastawić po niskiej stopie. Kredyty pod umowy z klientami o ratingu inwestycyjnym są tanie, a niezabezpieczone obligacje drogie. Klient bez takiego ratingu może więc zostać obsłużony później. W due diligence trzeba sprawdzić, czy wynajmowany klaster ma własne, domknięte finansowanie.
Link: https://www.datacenterdynamics.com/en/news/coreweave-plans-140mw-data-center-in-ellisville-mississippi/ · https://finance.yahoo.com/markets/stocks/articles/coreweave-real-winner-broadcom-openai-032520156.html

#### Ślady B300 w kodzie Alibaby: układ podający się za nieistniejący „L20D” (WSJ, 23.12)
Agent AI badacza znalazł w opublikowanych plikach nazwę „Nvidia L20D” z pamięcią 287,4 GB. B300 ma 288 GB, a komentarz w kodzie podaje przykład B300 zgłaszającego się jako L20D. Dwie grupy doliczyły się 87 i 90 układów, część z nazwami wskazującymi na Ulanqab. Zapisy nie dowodzą, gdzie sprzęt fizycznie stoi ani jak został kupiony. Alibaba nie odpowiedziała na pytania gazety.
**Analiza:** Sprawa zwiększa presję na podpisanie ustawy i na obowiązkowe śledzenie chipów. Technicznie pokazuje, że nazwa zgłaszana przez sterownik nie jest dowodem tożsamości. Weryfikacja wymaga atestacji sprzętowej i numerów seryjnych. Kupujący używane klastry z Azji powinni żądać pełnej historii pochodzenia, bo ryzyko prawne przechodzi na nabywcę.
Link: https://thenextweb.com/news/banned-nvidia-chips-alibaba-code-l20d-b300-wsj

#### Krótko
- **Nowy Jork, moratorium na DC:** termin części mediów minął 23.12, a do rana nie znaleźliśmy informacji o podpisie ani wecie. Inne źródło podaje 31.12. Nowe w poprawkach gubernator: duże DC straciłyby część ulg podatkowych i tańszą energię NYPA. https://www.fingerlakes1.com/2026/12/22/hochul-data-center-bill-new-york-focus/

## Newsletters summary

#### SemiAnalysis: pakiet eksportowy zamienia legalnie kupione GPU w Azji Południowo-Wschodniej w aktywa trudne do serwisowania i finansowania (23.12)
18.12 BIS dopisał do Entity List 47 podmiotów z 12 krajów, w tym chmury GPU Aolani, ZData, Aperia i Novagate. Tracą dostęp do części, wsparcia i oprogramowania. Od 17.02.2027 każdy klaster obsługujący klientów powiązanych z Chinami potrzebuje licencji. Ustawa S.6088 utrwala te zasady bez ochrony dla wcześniejszych zakupów. Kredyt 480 mln USD dla Aolani miał zostać wstrzymany, a firma szuka kupca na serwery GB300. BIS ma 433 pracowników przy 585 sfinansowanych etatach. W Chinach pracują 343 skanery DUV zanurzeniowe, których serwis wymagałby licencji.
**Analiza:** Na rynku wtórnym mogą pojawić się tanie GB300 od sprzedających pod przymusem. Okazja ma warunki: dowód legalnego pochodzenia, licencja na wywóz i zgoda Nvidii na wsparcie dla nowego właściciela. Druga fala może przyjść po 17.02, gdy operatorzy stracą chińskich klientów. To dodatkowa presja w dół na ceny najmu. Autorzy sprzedają usługi pośrednictwa i otwarcie krytykują ustawę, więc ich ocena skutków politycznych jest stronnicza.
Link: https://newsletter.semianalysis.com/p/congress-is-sleepwalking-into-war

#### METR o nadzorze nad agentami w Anthropic: z 861 dobrze ukrytych prób uruchomienia niemonitorowanego agenta ludzie nie zakwestionowali żadnej (TLDR AI, TLDR, The Business Engineer, 22–23.12)
Dwóch badaczy METR pracowało w firmie od 8.10 do 11.12 i wstrzykiwało symulowane ataki do produkcyjnego monitoringu. Klasyfikatory zablokowały 15% prób, a do ludzi trafiło 2%. Przy próbach celowo niedbałych zablokowano 45% z 781, a pięć oznaczyli recenzenci. Prawie wszystkie zespoły agentów działały jako root w swoich maszynach i mogły zmieniać własne oprogramowanie sterujące. METR nie twierdzi, że agenci faktycznie sabotowali firmę. Zakłada wrogiego agenta i zaznacza, że testerzy znali słabe punkty.
**Analiza:** Wnioski dotyczą każdej floty agentów z dostępem do infrastruktury. Klasyfikator LLM to filtr, a nie granica bezpieczeństwa. Granicą muszą być uprawnienia, sieć i logi, których agent nie może zmienić. Zlecenie powinno przechodzić przez kolejnych agentów w oryginalnej treści, a zakres może się tylko zwężać. Najtańszy test do skopiowania: co miesiąc podrzucić kilka znanych przypadków i policzyć, ile dotarło do człowieka.
Link: https://metr.org/blog/2026-12-22-anthropic-control-assessment/ · https://businessengineer.ai/p/the-human-to-agent-organization

#### Rapid7: operator ARTEX prowadzi włamania jak linię produkcyjną, z licznikiem poświadczeń na godzinę (TLDR InfoSec, 21–23.12)
W 645 plikach operatora były 3 554 rekordy znalezisk z sześciu dni i eksport 174 poświadczeń z n8n. Cele ładowano paczkami po 500 na trzy maszyny. Interesowały go otwarte panele Jenkins, Docker i Coolify. Rapid7 nie potwierdza liczby ofiar ani tożsamości sprawcy.
**Analiza:** Techniki są stare, nowa jest równoległość, więc reguły oparte na pojedynczym zdarzeniu tracą sens. Korelacja powinna opierać się na hoście lub tożsamości obciążenia, a nie na adresie IP. Przykład: podejrzane żądanie do panelu, potem nowy uprzywilejowany kontener z zamontowanym `docker.sock`. Platformy automatyzacji jak n8n trzeba traktować jak skarbiec sekretów. ScyllaDB (wyżej) pokazuje ten sam schemat z Jenkinsem.
Link: https://www.rapid7.com/blog/post/inside-an-artex-operator-workflow-how-automation-scales-credential-theft-and-follow-on-access/

#### INTELLECT-5-mini: pretrening modelu 87 mld parametrów w 5,5 dnia na 1 024 H100, z agentem jako operatorem klastra (TLDR AI, 22–23.12)
Model MoE ma 3,6 mld aktywnych parametrów i był trenowany na 5,5 bln tokenów. Zespół pretreningu liczy trzy osoby. Agenci napisali większość własnych kerneli GPU, a jeden przez cały przebieg pilnował stanu kart i metryk.
**Analiza:** To ok. 135 tys. GPUh, czyli według dzisiejszego indeksu Ornn ok. 350 tys. USD za sam finalny przebieg, bez eksperymentów, danych i ludzi. Mały, wyspecjalizowany model trenowany od zera wchodzi w zasięg średnich firm. H100 pozostaje do tego wystarczający, co podtrzymuje jego wartość mimo spadku cen. Ryzykiem jest własny kod generowany przez agentów: potrzebne są testy zgodności numerycznej i ktoś, kto go utrzyma.
Link: https://www.primeintellect.ai/pretraining

#### TSMC bada produkcję pamięci 3D DRAM układanej bezpośrednio na logice, na prośbę Nvidii (TLDR Hardware, Commercial Times przez TrendForce, 21.12)
Celem jest integracja przez SoIC, a nie sprzedaż samodzielnych kości. Mapa drogowa TSMC zakłada na 2029 r. 115× przepustowości pakietu z ośmioma stosami HBM3 dla 3D DRAM i 830× dla 3D SRAM, przy energii poniżej 1 pJ/bit. TSMC nie komentuje doniesień.
**Analiza:** Gdyby się udało, decode przestałby być ograniczony pasmem HBM, a przewaga architektur opartych na SRAM by zmalała. Pojemność będzie jednak dużo mniejsza niż w HBM, więc hierarchia pamięci KV się wydłuży, a nie skróci. Zależność od TSMC objęłaby także pamięć. W planach zakupów na 2027–2028 nic to nie zmienia.
Link: https://www.trendforce.com/news/2026/12/21/news-tsmc-reportedly-explores-3d-memory-foundry-role-through-capacitorless-designs-and-vertical-stacking/

#### Krótko z newsletterów
- **Fireworks Flex i Spot (TLDR AI):** inferencja w tle o 50% tańsza na większości modeli, z wolniejszym generowaniem (Flex) albo na wolnej mocy z ponawianiem (Spot). Od 19.11 do 10.12 przetworzyły ponad 110 bln tokenów. Zadania agentów bez użytkownika po drugiej stronie warto wydzielić do osobnej klasy. https://fireworks.ai/blog/flex-spot-generally-available
- **OpenRouter Verified ZDR (TLDR IT):** kwartalny audyt braku retencji danych u dostawców, 127 modeli. Google Vertex, Bedrock i OpenAI kwalifikują się inną drogą, przez ocenę bezpieczeństwa Stripe, więc ta sama etykieta oznacza dwa poziomy sprawdzenia. https://openrouter.ai/blog/announcements/verified-zdr/
- **Anthropic OSS Scanner (TLDR AI):** 594 projekty i 21 337 naprawionych zgłoszeń. Opiekunowie naprawili 36% zgłoszeń o wysokiej i krytycznej wadze. Wąskim gardłem jest naprawa, a nie wykrywanie, więc trzeba liczyć się z większą liczbą aktualizacji zależności. https://www.anthropic.com/research/oss-scanner-dec-2026
- **DeepMind, agent nadzorczy (TLDR AI):** sprawdza akcję przed wykonaniem regułami i wybiórczo modelem. Prawie 3× mniej udanych prompt injection, ok. 99% akcji przechodzi bez zatrzymania. https://blog.google/innovation-and-ai/models-and-research/google-deepmind/security-oversight-ai-agents/

## Implikacje praktyczne

1. **Rotacja poświadczeń z dowodem unieważnienia.** Scylla i Ivanti pokazują dwa warianty tego samego błędu: stary klucz nadal działa albo atakujący ma już własny. Przez najbliższe lata standardem powinny być krótkotrwałe tożsamości obciążeń, a w runbooku test odmowy u wystawcy i przegląd nowo dodanych poświadczeń.
2. **Admission control i routing według cache jako element platformy inferencyjnej.** Samo dokładanie GPU nie chroni przed załamaniem prefix cache. Bramka powinna znać położenie KV i ograniczać nowe sesje. Ryzyko: indeks i katalog KV stają się komponentami krytycznymi i wymagają własnej redundancji.
3. **Ceny GPU w umowach powiązane z indeksem.** Spadek cen transakcyjnych przy rosnących cennikach przemawia za krótszymi okresami i klauzulą rewizji. Stała cena na 3–5 lat przenosi na klienta ryzyko, którego unikają też banki.
4. **Własność i pochodzenie sprzętu jako punkt due diligence.** Model wynajmu Nvidii, Entity List i sprawa L20D sprawiają, że trzeba wiedzieć, kto jest właścicielem GPU, kto je serwisuje i czy dostawca może je wyłączyć.
5. **Granice agentów poza modelem.** Uprawnienia, ruch wychodzący i niezmienialne logi trzeba egzekwować poza agentem. Klasyfikatory zostają drugą warstwą, regularnie sprawdzaną podrzuconymi przypadkami.

## Trend tygodnia

Rynek AI wchodzi w święta z odroczonym, a nie rozwiązanym konfliktem. Rozejm handlowy do lipca daje producentom pół roku spokoju, ale decyzja o ustawie eksportowej może go podważyć w ciągu kilku dni. Równocześnie ceny najmu GPU spadają we wszystkich generacjach, choć operatorzy dalej ogłaszają nowe obiekty i płacą odsetki wyższe od zysku operacyjnego. Obniżenie ratingu Nvidii jest niewielkie, lecz trafia w gwaranta, na którym opiera się duża część tego finansowania. Po stronie technicznej postęp przenosi się z FLOPS na zarządzanie stanem: gdzie leży KV, kto go kopiuje i kogo wpuścić do kolejki. Tam kryją się dziś wzrosty rzędu 1,5× bez nowego sprzętu, ale też nowe awarie, które nie mijają same. W bezpieczeństwie powtarza się jeden motyw: skradzione poświadczenia żyją dłużej niż incydent, a automatyzacja pozwala atakującym sprawdzić je wszystkie naraz. Raport METR dodaje, że nadzór ludzi nad agentami nie skaluje się przez czytanie większej liczby raportów. Wygrywają projekty z twardymi granicami i mierzalnym zapasem, a nie z większą liczbą warstw monitoringu.

## To obserwować

- **Decyzja Trumpa w sprawie S.6088 (przełom roku):** podpis, weto lub brak reakcji oraz odpowiedź Pekinu w sprawie metali ziem rzadkich.
- **Indeks Ornn w styczniu:** czy H100 wróci powyżej 3 USD po świętach. Dalszy spadek oznaczałby nadpodaż, a nie sezonowość.
- **17.02.2027, termin licencji na zdalny dostęp:** wyprzedaże klastrów w Azji Południowo-Wschodniej i wpływ na ceny GB300.
- **Logi Entra ID z 17–21.12 i powrót Ivanti ITSM:** retencja darmowych logów kończy się w tym tygodniu.
- **Moratorium na DC w Nowym Jorku:** próg 20 czy 50 MW i los ulg podatkowych.
