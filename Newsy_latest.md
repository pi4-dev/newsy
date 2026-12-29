# Raport Zbiorczy IT – 2026-12-29

Zakres: od edycji z 2026-12-28 07:45 do 2026-12-29 07:35 (Europe/Warsaw). Starsze wpisy trafiły tu tylko wtedy, gdy nie było ich w poprzednich edycjach.

Stan źródeł obowiązkowych:

- SemiAnalysis i NVIDIA Developer Blog: brak nowych wpisów w oknie.
- HPCwire i AIwire blokują pobieranie (403), a wyszukiwarka nie pokazuje nowych artykułów.
- Gartner: nie znaleźliśmy nowych publikacji w oknie.
- arXiv: nadal widoczna jest lista z 25.12, dzisiejsza jeszcze się nie pojawiła.
- euro neocloud: wyszukiwanie nie dało nowych, wiarygodnych informacji, więc sekcji nie ma.

## Raport technologiczny

### Technologia

#### Citrix Endpoint Management: kradzież danych z chmury, wymiana sekretów zalecana wszystkim klientom (24–28.12)
Atakujący wszedł 24.12 przez znaną lukę CVE-2026-90436 (9,8) w porzuconym komponencie Apache Axis 1.4. Przejął serwer, a z niego dotarł do poświadczeń usługi, baz klientów i kopii zapasowych. Citrix traktuje wszystkie sekrety dotkniętych klientów jako ujawnione, także zaszyfrowane. Luka była w katalogu KEV od 18.11, czyli 36 dni przed włamaniem. Liczby poszkodowanych firm nie podano. Ta sama luka jest wykorzystywana w lokalnych serwerach XenMobile.
**Znaczenie:** Usługa MDM przechowuje hasło konta LDAP, poświadczenia Entra ID, hasła Wi-Fi i VPN oraz certyfikaty Apple. Citrix odbudował serwery, ale te sekrety klient musi wymienić sam, nawet jeśli nie dostał powiadomienia. Certyfikat APNs trzeba odnowić na tym samym Apple ID, bo inaczej urządzenia użytkowników wymagają ponownej rejestracji. Rejestracje i konta należy przejrzeć od 24.12. Lokalny XenMobile wymaga wydań z dopiskiem „Hotfix” (10.15 RP15 lub 10.16 RP10), bo podstawowe Rolling Patch tej poprawki nie zawierają.
Link: https://thehackernews.com/2026/12/citrix-says-hacker-stole-customer-data.html

#### Ansible Galaxy wyłączone po włamaniu, celem były tokeny GitHub użytkowników (26–29.12)
Zespół Ansible potwierdził incydent, zmianę poświadczeń i unieważnienie sesji. Serwis nie działa od 26.12 i nie ma terminu powrotu. Według StepSecurity 7.12 wgrano 14 kolekcji, których kod uruchamiał się na serwerze importującym przez `ansible-doc`. Ostatnia odpytywała bazę o tokeny OAuth GitHuba. Lava Security mówi o luce zero-day, czego zespół Ansible nie potwierdza. Nie ma dowodu, że tokeny wyciekły ani że zmieniono czyjąś kolekcję. Dziewięciu podmienionych wydań nie udało się jednak odzyskać do sprawdzenia, w tym `artis3n.tailscale` 1.2.1.
**Znaczenie:** Kto kiedykolwiek logował się do Galaxy przez GitHub, powinien cofnąć dostęp aplikacji „Ansible Galaxy” w ustawieniach konta i wymienić tokeny publikacji. Cache CI i lokalne mirrory z okresu od 7.12 należy zachować, bo mogą być jedynym dowodem. Własne instalacje galaxy_ng i Private Automation Hub wymagają `run_ansible_doc = False`. Pipeline'y, które pobierają kolekcje przy każdym uruchomieniu, dziś nie działają. Obejściem jest pobieranie z git z przypiętym commitem i `--no-deps`.
Link: https://forum.ansible.com/t/galaxy-ansible-com-currently-down/47041 · https://www.stepsecurity.io/blog/ansible-galaxy-compromise-what-we-verified-how-to-check-exposure · https://thehackernews.com/2026/12/hackers-breached-ansible-galaxy-and.html

#### Aktualizacja – PaperCut NG/MF: poprawki są dostępne, siedem luk, w tym dwie krytyczne (29.12)
Wersje 26.0.8 i 25.0.15 wyszły zgodnie z zapowiedzią. Najgroźniejsze są CVE-2026-160619 (9,2, deserializacja w MF bez logowania) i CVE-2026-160620 (9,2). W tej drugiej konto o nazwie normalizującej się do nazwy administratora dostaje jego uprawnienia. W atakach łączono do czterech luk. Gałąź 24 i starsze nie dostaną poprawki.
**Znaczenie:** Aktualizacja nie usuwa włamania, więc producent każe sprawdzić każdą instalację, także niewystawioną do internetu. Należy szukać plików `.jar` w `server/lib-ext/`, akcji „Scan to Archive”, serwera „pcsite”, skróconego `server.log` i połączeń do 89.124.117.240. Na Linuksie i macOS lepiej wybrać 26.0.8. Osobne stacje Release Station przestaną się łączyć, jeśli wcześniej nie wykonano kroków z 10.12.
Link: https://thehackernews.com/2026/12/papercut-ships-urgent-patches-after.html

#### Aktualizacja – HaloPSA: pierwsze ataki na niezałatane instalacje własne (28.12)
Halo potwierdza wykorzystanie Halo2Shell, a Huntress zna co najmniej jedną zaatakowaną firmę. Poprawione wersje to 2.250.115 (stabilna) i 2.264.9 (beta). Producent opublikował listę śladów. CVE nadal nie ma.
**Znaczenie:** Instancje dostępne z internetu bez poprawki po 28.12 o 09:00 czasu polskiego trzeba odłączyć do czasu kontroli. Ślady to User-Agent `Halo2Shell`, żądania do `/Attachments/SentItems/`, aplikacja API „HALOPSA operator temporary API key” i ruch na port 4444. Są one charakterystyczne dla publicznego narzędzia, więc zmodyfikowany atak może ich nie zostawić. Konto SQL używane przez Halo nie powinno mieć roli sysadmin, a `xp_cmdshell` powinien być wyłączony.
Link: https://www.usehalo.com/checking-for-a-halo2shell-exploit · https://thehackernews.com/2026/12/halo-confirms-hackers-are-exploiting.html

#### OpenSSH 10.7: rekordowa liczba poprawek i szybsze odejście od klasycznej kryptografii (28.12)
W 2,5 miesiąca trafiło do kodu więcej zmian niż w całym 2025 r., głównie dzięki zgłoszeniom wspieranym przez AI. Najpoważniejszy błąd to use-after-free w kliencie z multipleksacją w trybie `-O proxy`. Dwa inne dotyczą podmiany biletu Kerberos i biblioteki LDNS. `ssh-keygen` domyślnie tworzy teraz klucze ECDSA P-384 zamiast Ed25519. Doszły podpisy hybrydowe ML-DSA-87 z P-384. Zespół zapowiada częstsze wydania.
**Znaczenie:** Większość luk jest trudna do wykorzystania, więc ważniejsza jest zgodność. Następna wersja wyłączy w kliencie `diffie-hellman-*`, a w serwerze krzywe poniżej 384 bitów, czyli naszym zdaniem także samo curve25519 bez ML-KEM. Starsze przełączniki i routery mogą wtedy przestać przyjmować połączenia z nowych stacji zarządzania. Warto już teraz zebrać algorytmy sprzętu przez `ssh-keyscan -O json`. Przed aktualizacją należy sprawdzić skrypty zakładające klucz Ed25519, `ControlPath` z `%C` lub `%j` oraz logowanie Kerberos bez poprawnego keytaba. Wersja portable przedstawia się jako 10.7p2, co może mylić skanery.
Link: https://www.openssh.com/txt/release-10.7

#### mailcow i SOGo: odczyt plików bez logowania może otworzyć wszystkie skrzynki, trwają ataki (28.12)
Luka pozwala czytać pliki w kontenerze SOGo, w tym wewnętrzne hasło główne do Dovecota. Naprawia ją tylko mailcow 2026-12b. Wydania 2026-12 i 2026-12a z tego miesiąca są podatne. Numeru CVE nie ma. Samodzielne instalacje SOGo nie mają poprawionego wydania, choć łatki leżą w publicznym repozytorium od 9.12.
**Znaczenie:** Numer wersji SOGo nie pokaże problemu, bo podatny i naprawiony obraz mają 5.12.14. Trzeba sprawdzić tag kontenera: `sogo:5.12.14-2` i `dovecot:2.3.21.1-7`. Ręcznie ustawione `DOVECOT_MASTER_PASS` należy zmienić po aktualizacji. Kto nie może aktualizować, może ustawić `SKIP_SOGO=y` albo dodać trzy reguły nginx z informacji o wydaniu. Projekt nie podał śladów ataku, dlatego logi trzeba zachować.
Link: https://thehackernews.com/2026/12/mailcow-warns-of-attacks-targeting-sogo.html

#### SonicWall SMA1000: obejście logowania w konsoli zarządzania jest wykorzystywane (CVE-2026-152654, 9,8; KEV 28.12)
Atakujący z dostępem do interfejsu zarządzania czyta konfigurację i zmienia ustawienia bezpieczeństwa bez logowania. Jeśli osiągalny jest też SSH, może przejąć system. Podatne jest oprogramowanie 12.4.3-03670 i starsze. CISA dała agencjom czas do 31.12. Tego samego dnia dodała Movable Type (CVE-2026-139968, wykonanie kodu) i Rocket Terminal Emulator Web (CVE-2026-155261).
**Znaczenie:** Port zarządzania bramy zdalnego dostępu nie może być widoczny z internetu, także po instalacji poprawki. Po aktualizacji trzeba porównać konfigurację z kopią i szukać nowych kont, kluczy SSH oraz logowań roota. Rocket RTE Web ma niższą ocenę, ale działa jako pośrednik TCP do sieci wewnętrznej. Często stoi przed mainframe'em, więc ryzyko jest większe, niż wynika z punktacji.
Link: https://www.cisa.gov/news-events/alerts/2026/12/28/cisa-adds-three-known-exploited-vulnerabilities-catalog · https://securityonline.info/cisa-kev-sonicwall-movable-type-rocket/

#### Krótko
- **Cloudflare (28.12):** wyciek tras u jednego z partnerów peeringowych pogorszył działanie sieci w Ameryce Południowej. Firma ograniczyła skutki, a nazwy partnera nie podała. https://www.cloudflarestatus.com/
- **Starlink (kongres CCC w Hamburgu, 28.12):** badacze pokazali pełne przejęcie terminala przez usługę aktualizacji zasilacza, bez rozbierania urządzenia. Potrzebny był bezpośredni dostęp sieciowy przez Ethernet lub router w trybie bypass. SpaceX naprawił błąd w marcu. https://www.theregister.com/security/2026/12/28/starlink-praised-for-quick-patch-of-rce-vuln-in-dishy-terminal/5318495

### Biznes

#### Airbus: ponad 100 systemów SAP do ok. 30 aplikacji w suwerennej chmurze, plan na 10 lat (28.12)
Program ruszył w lipcu i łączy przejście na S/4HANA z migracją do suwerennej chmury, którą SAP buduje w Walldorfie. Pierwszy będzie dział HR. Airbus rezygnuje z dostosowywania kodu. Podstawowe wsparcie ECC 6 kończy się z końcem 2027 r., a płatne przedłużone trwa do 2030 r. W ankiecie brytyjskich użytkowników SAP na ECC pozostaje 44% firm.
**Znaczenie:** Nawet duża organizacja z priorytetem suwerenności zakłada dekadę, a nie jeden projekt. Konsolidacja 3:1 wymaga najpierw ujednolicenia procesów, bo chmura publiczna SAP nie przyjmie własnych modyfikacji. Suwerenność danych nie usuwa przy tym zależności od jednego dostawcy aplikacji, platformy i operacji. Kto zostaje na ECC po 2027 r., powinien już teraz wycenić przedłużone wsparcie i utrzymanie obu środowisk.
Link: https://www.theregister.com/databases/2026/12/28/airbus-files-10-year-flight-plan-to-herd-100-sap-systems-into-the-cloud/5315361

## Raport AI-ML

### Biznes

#### AWS wyłącza nowe Capacity Blocks z rabatów umownych, pierwszy przypadek to Vera Rubin (28.12)
Na liście usług bez rabatu pojawiły się oferty EC2 Capacity Blocks i SageMaker Flexible Training Plans udostępnione od 1.12.2026. Tego dnia ruszyły instancje P7 z Vera Rubin. UltraServer z 72 GPU kosztuje 2 082,96 USD za godzinę, czyli ok. 28,93 USD za GPU. Zmianę zauważył Corey Quinn, który śledzi ten dokument. AWS dopisał ją 27 dni po premierze, a przykładowa umowa daje na to 30 dni od udostępnienia usługi.
**Analiza:** Przy rabacie 15% różnica wynosi ok. 52,5 tys. USD tygodniowo na jeden UltraServer. Ważniejszy jest precedens: nowa generacja sprzętu może zostać uznana za nową „usługę” i wypaść z wieloletniej umowy. Modele TCO, które zakładają przejście na nowsze GPU z tym samym rabatem, trzeba przeliczyć na cenę z cennika. W negocjacjach warto wpisać, że rabat obejmuje następne generacje i wszystkie formy zakupu. Nie jest jasne, czy wyłączenie dotyczy też starszych GPU w nowych regionach. To interpretacja autora, stanowiska AWS w tekście nie ma.
Link: https://www.theregister.com/columnists/2026/12/29/aws-has-a-new-way-to-hike-prices-and-gpus-may-just-be-the-beginning/5318535 · https://tech-insider.org/aws-ec2-p7-vera-rubin-28-93-per-gpu-hour-trainium3sr-no-price/

#### Chiny: projekt jednolitej ustawy o AI trafił do parlamentu, 81 artykułów (28.12)
Stały Komitet OZPL rozpoczął pierwsze czytanie. Projekt dzieli systemy na poziomy i typy, ze specjalnymi zasadami dla „kluczowej AI”, i tworzy krajowy organ koordynujący. Pełnego tekstu nie ma, znamy omówienie Xinhua. Konsultacje publiczne mają ruszyć w styczniu.
**Analiza:** Dziś obowiązują osobne przepisy dla generatywnej AI, deepfake'ów i rekomendacji. Jedna ustawa może ułatwić zgodność, ale definicja „kluczowej AI” zdecyduje o kosztach. Dla firm z usługami w Chinach istotne będzie, czy zagraniczne modele trafią do innej kategorii niż krajowe. Do czasu publikacji tekstu rozsądnie jest trzymać osobny stos inferencji dla Chin i nie łączyć go z globalnym routingiem.
Link: https://www.tomshardware.com/tech-industry/artificial-intelligence/china-calls-for-international-cooperation-in-new-all-encompassing-ai-bill-draft-guardrails-have-been-in-development-since-2017

#### Krótko
- **CXMT schodzi z listy Pentagonu (28.12, jedno źródło):** chiński producent DRAM ma nie być już uznawany za firmę wojskową. Osobny zakaz zakupów dla podmiotów rządowych działa do grudnia 2027 r., a decyzję można cofnąć. W lutym podobną zmianę wycofano. Na ceny serwerowego DRAM w 2027 r. nie należy z tego powodu liczyć. https://www.tomshardware.com/pc-components/dram/us-removes-ban-from-chinas-premiere-memory-chip-maker-to-allow-more-dram-to-flow-to-federal-contractors-cxmt-removed-from-list-of-barred-chinese-military-companies
- **Nvidia i Nemotron-4 (27.12):** Huang chce otwartych modeli bliskich czołówce, które partnerzy dostroją do własnych zadań. Według niego na Nemotron-4 powstał Mistral 5. Zarobek ma dać sprzęt, więc przy wyborze takiego modelu warto sprawdzić jego wydajność także poza GPU Nvidii. https://www.tomshardware.com/tech-industry/artificial-intelligence/nvidia-plans-to-become-a-frontier-model-company-will-rent-out-ai-hardware-and-monitor-chips-for-decades-jensen-huang-eyes-massive-recurring-revenue-while-rivaling-top-customers

### Technologia

#### vLLM-Router planuje całe sesje agentów, a nie pojedyncze żądania (28.12)
W teście AgentX na 16 GPU H20-3e trafienia w prefix cache wynosiły ok. 95%, a mimo to żądania czekały w kolejce średnio 19,58 s. Nowy planer śledzi sesję, zapas pamięci KV i przerwy na narzędzia. Przy 128 sesjach średni TTFT spadł z 21,23 do 15,65 s. Przepustowość się nie zmieniła, a całkowity czas skrócił się tylko o 1,71%. Na Ascend 910C przy 64 sesjach przepustowość wzrosła o 25,47%. Cache tokenizacji skrócił pracę frontendu z 58–70 do 3,2–3,5 ms.
**Analiza:** Wysoki odsetek trafień nie świadczy o zdrowym klastrze. Sesje przywiązane do jednej repliki tworzą tam kolejkę, gdy inne mają wolne moce. Na H20 zysk w TTFT został prawie w całości oddany w dekodowaniu, bo czas na token wzrósł z 57,86 do 65,31 ms. Trzeba więc mierzyć czas całego zadania agenta, a nie sam TTFT. Wszystkie systemy na Ascend załamały się przy 96 sesjach, dlatego limit przyjęć jest ważniejszy niż wybór routera. Każdy punkt to jeden przebieg, więc różnice rzędu 1–3% nie mają znaczenia. Zmiany w routerze trafiły do gałęzi głównej.
Link: https://vllm.ai/blog/2026-12-28-vllm-router-agent-aware-scheduling

#### vime 0.4.0: synchronizacja wag w RL przesyła 0,38 zamiast 56,87 GiB (29.12)
Biblioteka do treningu RL na vLLM wysyła tylko zmienione wartości i ich indeksy. Dla Qwen3-30B-A3B czas synchronizacji spadł z 31,63 do 12,58 s. Model szkicujący DSpark, trenowany razem z głównym, przyspieszył generowanie 2,02×, a cały krok 1,21×. Rozproszone asynchroniczne generowanie dało o 19,22% wyższą przepustowość na 32 NPU.
**Analiza:** Ładunek zmalał o 99,33%, ale czas tylko o 60%. Wąskim gardłem przestaje być sieć, a stają się porównanie wag i wiele małych transferów. Dzięki temu węzły generujące mogą stać w tańszej sieci niż klaster treningowy. Pomiar obejmuje trzy aktualizacje jednego modelu, a rzadkość zmian zależy od kroku uczenia. Potrzebna jest więc okresowa pełna synchronizacja i kontrola sum. Zysk 2,02× w generowaniu daje tylko 1,21× całości, bo reszta kroku to trening.
Link: https://vllm.ai/blog/2026-12-29-vime-v0-4-0

#### Bramy LiteLLM jako cel: skradziony klucz główny i klucz wirtualny z budżetem 1 mln USD (28.12)
Lupovis opisuje włamanie do tureckiej firmy przez React2Shell w aplikacji Next.js. Atakujący przeszedł do Kubernetesa, wyjął klucz główny LiteLLM ze zmiennych środowiska i wystawił sobie klucz z ogromnym budżetem. Potem sprawdził dziewięć działających kluczy dostawców AI. Druga ofiara miała bramę w internecie z niezałataną luką CVE-2026-42208. Broadcom widział podobne próby na honeypocie, bez powodzenia.
**Analiza:** Brama AI skupia klucze wszystkich dostawców, więc jej przejęcie daje dostęp do danych i do cudzego rachunku. Klucz główny nie powinien być w zmiennych środowiska podów, które go nie potrzebują. Pomagają krótko żyjące poświadczenia, NetworkPolicy między frontendem a bramą oraz limity ustawione u dostawcy modelu, a nie tylko w LiteLLM. Alarm powinno wywołać każde utworzenie klucza z budżetem ponad normę. Panel i `/key/*` nie mogą być publiczne.
Link: https://thehackernews.com/2026/12/react2shell-attacker-steals-litellm.html

#### Krótko
- **SpaceX: 3,6 bln parametrów w ok. 20 dni na 220 tys. GB300 (24–28.12):** Musk podaje, że stary stos w JAX skalował się do ok. 45 tys. GPU i potrzebowałby ponad pół roku. To jego deklaracja, bez niezależnych pomiarów, i dotyczy tylko pretreningu. https://threadreaderapp.com/thread/2136222634945790377.html
- **Claude Desktop (28.12):** Anthropic usunął moduł „Umber Finch”, który na części kont zbierał dane o urządzeniu, sieci i maszynie wirtualnej. Pracownik firmy nazwał to testem wykrywania farm kont i odsprzedaży dostępu, bez czytania rozmów. Badacze potwierdzają, że nie ma go w wersji 20.3155.2 na Windows i macOS. Zarządzane stacje warto zaktualizować i objąć kontrolą telemetrii. https://www.theregister.com/security/2026/12/28/anthropic-under-fire-for-hoovering-up-metadata-on-claude-users/5318502
- **vLLM Ascend (28.12):** obsługa NPU Huawei działa jako wtyczka bez forka vLLM, z własnymi operatorami i układem KV. Zmniejsza to opóźnienie względem głównej wersji, ale trzeba pilnować macierzy zgodności vLLM, CANN i PyTorch. https://vllm.ai/blog/2026-12-28-vllm-ascend-hardware-plugin

## AI for networking

#### DigiGen: generowanie realistycznych topologii sieci dla cyfrowych bliźniaków (arXiv 2612.40400, 24.12)
Model uczy się reprezentacji węzłów i odtwarza połączenia metodą geometryczną. Potrafi powiększać i zmniejszać sieć. Według autorów lepiej zachowuje rozkład stopni i strukturę grafu niż wcześniejsze generatory, a działa przy rozmiarach, z którymi część z nich sobie nie radzi. Sprawdzono go m.in. na topologiach szkieletowych i ad hoc.
**Analiza:** Operatorzy rzadko udostępniają prawdziwe topologie, więc syntetyczne mogą pomóc w testach planowania pojemności i modeli wykrywania awarii. Podobieństwo grafu nie oznacza jednak poprawnej sieci. Praca nie obejmuje w streszczeniu przepustowości łączy, metryk IGP, polityk BGP ani wspólnych ryzyk na trasach światłowodów. Model wytrenowany na takich danych może pominąć awarie zależne od tych cech. Rozsądne użycie to testy skali narzędzi, a nie zatwierdzanie zmian w produkcji. Ocena opiera się na streszczeniu.
Link: https://arxiv.org/abs/2612.40400

## Ryzyka rynku AI/GPU

#### Aktualizacja – indeks Ornn: skok ceny H200 w większości cofnięty w jeden dzień (rozliczenie 28.12)
H200 spadł do 4,46 USD za godzinę (−10,4% w dzień, −37,4% w miesiąc). Dzień wcześniej wzrósł do 4,98 USD. H100 kosztuje 2,62 USD (−1,5% i −16,3%), B200 7,73 USD (−0,1% i −18,9%), a B300 9,75 USD (+0,5% i −9,6%).
**Analiza:** Potwierdza się, że niedzielny ruch H200 był szumem na płytkim rynku. Trend miesięczny jest spadkowy dla wszystkich układów, a najszybciej tanieje H200. Zabezpieczenia kredytów opartych na tej generacji tracą więc wartość szybciej niż przy B300. Kto rozlicza umowę według dziennego indeksu, powinien używać średniej z co najmniej 7 dni. Przy H200 lepiej unikać teraz rezerwacji dłuższych niż kwartał bez klauzuli zmiany ceny.
Link: https://data.ornn.com/markets

#### Najem mocy SpaceX: Anthropic płaci ok. 3,1 mld USD miesięcznie, ale obie strony mogą odejść z 90-dniowym wypowiedzeniem (The Business Engineer, 28.12)
Newsletter podaje, że umowa trwa do 2029 r., lecz część można wypowiedzieć po styczniu 2027 r., a resztę po marcu. Google płaci dodatkowo ok. 920 mln USD miesięcznie. Umów nie weryfikowaliśmy w dokumentach źródłowych.
**Analiza:** Razem to ok. 48 mld USD rocznie (nasze przeliczenie), ale przychód z krótkim wypowiedzeniem nie jest równy wieloletniemu kontraktowi. Dotyczy to też wczorajszej prognozy JPMorgan, w której poprawa przepływów sektora opiera się głównie na wynajmie mocy przez SpaceX. Ryzyko działa w obie strony: SpaceX może odebrać moc na własne modele, a najemca może odejść, gdy ceny GPU spadną. W obu przypadkach duża pula GPU zmieni użytkownika w ciągu kwartału. Przy ocenie dostawcy trzeba pytać o warunki wypowiedzenia, a nie tylko o wartość portfela zamówień.
Link: https://businessengineer.ai/p/ten-theses-for-the-ai-supercycle

#### USA: 2 080 pozwoleń na DC w 2026 r. (+83%), ale tylko 201 rozpoczętych budów do października (28.12)
Według MLQ.ai prawie połowa pozwoleń dotyczy Wirginii. Hrabstwo Loudoun ma ich 674, a w listopadzie wstrzymało decyzje o nowych projektach. Najwięcej pozwoleń ma AWS (281), dalej Equinix (128) i Microsoft (102). ConstructConnect naliczył 201 rozpoczętych projektów od stycznia do października.
**Analiza:** Tych liczb nie wolno dzielić przez siebie, bo jeden budynek może mieć kilkanaście pozwoleń, także na windę lub instalację wodną. Część wzrostu wynika też z lepszego zbierania danych. Użyteczny jest natomiast sygnał o koncentracji: Wirginia, Teksas i Arizona mają razem ok. 82%. Zatrzymanie decyzji w jednym hrabstwie uderza więc w dużą część planowanej mocy. Postęp dostawcy lepiej mierzyć rozpoczętą budową i datą przyłącza niż liczbą pozwoleń.
Link: https://www.tomshardware.com/tech-industry/data-centers/us-data-center-permits-jumped-83-percent-to-2-080-in-2026-tracker-says-nearly-half-were-in-virginia-where-the-busiest-county-has-paused-votes-on-new-projects

#### Krótko
- **Nvidia bada zarzut korupcji w dostawach na Bliski Wschód (Sunday Times, 27–28.12):** wysoki rangą pracownik miał dostać m.in. 100 tys. USD od osoby powiązanej z objętym sankcjami kartelem Kinahan. Nie wiadomo, czy grupa zdobyła jakiekolwiek układy. To niepotwierdzone zarzuty. Dla kupujących w regionie oznacza to jednak ostrzejsze kontrole pochodzenia i możliwe opóźnienia. https://www.tomshardware.com/tech-industry/big-tech/u-s-sanctioned-irish-kinahan-cartel-allegedly-bribed-senior-nvidia-employee-for-ai-chips-for-middle-eastern-supply-chain-report-cites-usd100-000-cash-payment-perks-and-fixer-photo

## Newsletters summary

#### OpenRouter: tokeny potaniały o 84%, ale obniżki cenników prawie w tym nie pomogły (The Business Engineer, 28.12)
Średnia cena miliona płatnych tokenów spadła od stycznia do listopada z 0,88 do 0,14 USD. Cache odpowiada za 33 punkty spadku, przejście na otwarte modele za 28, a nowsze tańsze modele za 3. Udział cache w wejściu agentów wzrósł z 55 do 91%. Zużycie płatnych tokenów wzrosło 52×, a wydatki 8,4×. Wolumen opisaliśmy 10.12, nowy jest rozkład przyczyn.
**Analiza:** Koszt tokena zależy dziś głównie od architektury aplikacji, a nie od cennika. Stały początek promptu, przywiązanie sesji i właściwy TTL cache dają więcej niż zmiana modelu na nowszy. Ta dźwignia jest już jednak w dużej mierze zużyta: przy 91% trafień następny spadek będzie wolniejszy. Budżet na 2027 r. nie powinien więc zakładać kolejnych −84%. Dla dostawców inferencji oznacza to walkę o marżę przy tym samym modelu, a najbardziej narażeni są ci z długim najmem GPU.
Link: https://openrouter.ai/state-of-ai · https://businessengineer.ai/p/ten-theses-for-the-ai-supercycle

#### CIS MCP Benchmark Prober: zewnętrzny test serwerów MCP, wszystkie pięć badanych miało braki (NAN 52/2026, Cisco, 18.12)
Otwarte narzędzie Cisco sprawdza serwer MCP bez dostępu do jego konfiguracji. Wykonuje 36 kontroli: 24 kończą się werdyktem, a 12 zbiera obserwacje. Benchmark CIS ma 55 zaleceń. Każdy z pięciu badanych serwerów nie przeszedł co najmniej jednej kontroli (newsletter podaje błędnie, że żadnej), a wszystkie zmieniły się w ciągu trzech tygodni. Jeden zaczął wydawać tokeny z prawem zapisu.
**Analiza:** Agent podłączony przez MCP do NetBoxa, SD-WAN lub firewalla dziedziczy ryzyko tego interfejsu. Jednorazowy audyt nie wystarcza, skoro uprawnienia zmieniają się bez ostrzeżenia. Test powinien działać cyklicznie i blokować serwer po zmianie zakresu tokena. Narzędzie porównuje tylko nazwy funkcji, więc nie wykryje złośliwej zmiany opisu. Logowanie przez przeglądarkę utrudnia użycie w CI. Produkcyjne integracje sieciowe powinny zaczynać od tokenów tylko do odczytu.
Link: https://blogs.cisco.com/security/do-your-agents-mcp-servers-pass-the-new-cis-benchmark-test-them-with-our-open-source-prober

#### Sankcje USA wyłączyły domenę .org włoskiej organizacji w dwa dni (Netprasówka 37/26, RIPE Labs)
Departament Skarbu objął sankcjami Autistici/Inventati 26.08, a 28.08 domena autistici.org zniknęła z DNS. Rejestr .org działa w USA i musiał wykonać decyzję, bez wyroku sądu. Organizacja obsługiwała ok. 16 tys. skrzynek i 1,5 tys. stron. Autor zwraca uwagę, że Verisign, operator .com i .net, podlega tym samym przepisom, a sam RIPE NCC korzysta z ripe.net.
**Analiza:** Plany suwerenności skupiają się na chmurze i danych, a pomijają rejestr domen. Hosting w UE nie pomaga, jeśli nazwa przestaje się rozwiązywać: znikają poczta, SSO, API i odnawianie certyfikatów. Dla usług krytycznych warto utrzymywać równoległą nazwę w .pl lub .eu, z gotowymi certyfikatami i rekordami MX. Wewnętrzne systemy nie powinny zależeć od publicznej domeny .com. Prawdopodobieństwo dla zwykłej firmy jest małe, ale zapasowa domena kosztuje niewiele.
Link: https://labs.ripe.net/author/timo-hilbrink/how-safe-are-our-organisations-from-us-sanctions/

#### Krótko z newsletterów
- **RSVP to nie MPLS (Netprasówka, 22.12):** autor przypomina, że rezerwacja pasma i kontrola przyjęć działają niezależnie od MPLS i mogą być przydatne przy SR-MPLS, SRv6 lub samym IP. To argument, by przy migracji na segment routing osobno zdecydować, co zastąpi gwarancje pasma. https://tedigest.com/2026/12/22/rsvp-is-not-mpls/

## Implikacje praktyczne

1. **Usługa zarządzająca jako skład sekretów.** Citrix, HaloPSA i LiteLLM pokazują ten sam wzorzec: jedno włamanie otwiera katalog, VPN i klucze AI. W horyzoncie 3–5 lat systemy MDM, PSA i bramy AI powinny dostawać krótko żyjące poświadczenia o wąskim zakresie. Ryzyko: część produktów nadal wymaga stałych haseł, więc potrzebny jest gotowy plan masowej wymiany.
2. **Własna kopia zależności automatyzacji.** Wyłączone Galaxy zatrzymuje wdrożenia, które pobierają kolekcje na bieżąco. Role, kolekcje i obrazy należy trzymać w wewnętrznym repozytorium z przypiętym commitem. Ryzyko: mirror utrwala też złośliwą wersję, dlatego musi zachowywać historię i sumy kontrolne.
3. **Harmonogram wymiany kryptografii SSH.** OpenSSH przyspiesza wycofywanie klasycznych algorytmów. Sprzęt sieciowy kupowany teraz na 5–7 lat powinien mieć w specyfikacji wymianę kluczy ML-KEM. Ryzyko: nowe stacje zarządzania stracą dostęp do starszych urządzeń, więc potrzebny będzie host pośredniczący.
4. **Rabat chmurowy bez gwarancji dla nowych GPU.** Umowy na 3–5 lat powinny wprost obejmować następne generacje i formy rezerwacji. Bez tego oszczędności z migracji na nowszy sprzęt trzeba liczyć według ceny katalogowej.
5. **Domena jako element suwerenności.** Usługi krytyczne powinny mieć drugą nazwę w rejestrze poza jurysdykcją USA i przećwiczone przełączenie.

## Trend tygodnia

Końcówka roku pokazuje, że najcenniejszym celem przestały być same dane, a stały się systemy, które przechowują cudze poświadczenia. Citrix, Ansible Galaxy, HaloPSA i bramy LiteLLM pełnią różne role, ale włamanie do każdego z nich daje dostęp daleko poza jego granicami. Czas reakcji też się skraca: od publikacji exploita Halo2Shell do pierwszych ataków minęła mniej więcej doba. Po drugiej stronie AI zwiększa liczbę znajdowanych błędów tak szybko, że OpenSSH zmienia rytm wydań. Oznacza to więcej aktualizacji podstawowych komponentów i krótsze okna testów. W ekonomii AI widać podobne przesunięcie z ceny katalogowej na warunki i architekturę. O koszcie tokena decyduje cache, o koszcie GPU zapis w umowie z AWS, a o wartości kontraktu SpaceX termin wypowiedzenia. Ceny najmu dalej spadają w ujęciu miesięcznym, więc elastyczność jest dziś warta więcej niż niska stawka na długi okres.

## To obserwować

- **Ansible Galaxy:** przyczyna, lista zmienionych kolekcji i informacja, czy tokeny GitHub zostały odczytane.
- **Citrix Endpoint Management:** liczba poszkodowanych i ślady użycia skradzionych kont LDAP lub Entra ID.
- **Lista „Ineligible Services” AWS:** czy trafią na nią kolejne generacje instancji i czy inne chmury zrobią to samo.
- **Ornn H200 i B200:** zejście H200 poniżej 4 USD lub B200 poniżej 7,50 USD za godzinę.
- **Umowa SpaceX–Anthropic po styczniu 2027 r.:** jakiekolwiek wypowiedzenie lub zmiana zakresu.
