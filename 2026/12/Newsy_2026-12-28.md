# Raport Zbiorczy IT – 2026-12-28

Zakres: od edycji z 2026-12-27 07:30 do 2026-12-28 07:45 (Europe/Warsaw). Starsze wpisy trafiły tu tylko wtedy, gdy nie było ich w poprzednich edycjach.

Stan źródeł obowiązkowych:

- SemiAnalysis i NVIDIA Developer Blog: brak nowych wpisów w oknie.
- HPCwire i AIwire blokują pobieranie (403), a wyszukiwarka nie pokazuje nowych artykułów.
- Gartner: nie znaleźliśmy nowych publikacji w oknie.
- arXiv: dzisiejsza lista jest pusta, prace pochodzą z 21–24.12.

## Raport technologiczny

### Technologia

#### HaloPSA: publiczny exploit bez logowania, producent wyłączył całą chmurę na noc (Halo2Shell, 27–28.12)
Badacz opublikował 27.12 ok. 21:35 czasu polskiego działający łańcuch ataku na system obsługi zgłoszeń używany przez dostawców usług IT. Zaczyna się od SQL injection w `/api/tickets`, a kończy wykonaniem kodu przez `wkhtmltoimage`, w testach z uprawnieniami SYSTEM. Halo o 23:37 wyłączyło wszystkie instancje w chmurze, a w trakcie prac potwierdziło kolejne luki. Dziś rano instancje wróciły z poprawkami, a pliki nowej wersji dla instalacji własnych są już dostępne. Numeru CVE nie ma. Halo i Huntress nie widzą śladów ataków.
**Znaczenie:** System przechowuje poświadczenia do Microsoft 365, RMM i środowisk klientów, więc jeden serwer otwiera drogę do wielu firm. Instalacje własne trzeba zaktualizować dziś. Jeśli to niemożliwe, należy je wyłączyć albo zablokować na WAF żądania POST do `/api/tickets` i `/api/kbarticle/vote`. Poprawka nie usuwa wcześniejszego dostępu: przed aktualizacją warto zabezpieczyć logi IIS, a potem szukać nieznanych aplikacji API z prawami administratora. Publicznego exploita nie wolno używać jako testu, bo resetuje hasło administratora. Firmy korzystające z zewnętrznego IT powinny zapytać dostawcę, czy używa HaloPSA.
Link: https://status.halopsa.com · https://www.huntress.com/blog/halo2shell-halopsa · https://thehackernews.com/2026/12/halo-takes-its-entire-hosted-psa.html

#### Kraków: urząd miasta odcięty od internetu po cyberataku z 23–24.12 (komunikat 27.12)
Miasto odłączyło infrastrukturę w uzgodnieniu z CSIRT NASK. Nie działa większość e-usług, poczta urzędu i część funkcji mKraków, a rejestracja urodzeń jest zawieszona. Nie stwierdzono zaszyfrowania ani masowego zniszczenia danych. Wycieku danych osobowych urząd nie potwierdza, ale też go nie wyklucza. Sprawą zajmuje się CBZC. Drogi wejścia, sprawcy i terminu powrotu nie podano.
**Znaczenie:** Większość systemów jest sprawna, a usługi stoją z powodu izolacji. To scenariusz, którego plany ciągłości często nie obejmują: serwery działają, ale nie ma internetu, poczty i zdalnego dostępu. Warto sprawdzić, które usługi mogą pracować w odciętej strefie i czy jest zapasowy kanał kontaktu. Podmioty z połączeniami do systemów miasta powinny przejrzeć tunele i konta serwisowe oraz ostrożnie traktować korespondencję „z urzędu”.
Link: https://krakow.pl/aktualnosci/351190,29,komunikat,cyberatak_na_urzad_miasta_krakowa___informacje_o_funkcjonowaniu_urzedu_od_28_grudnia_i_dostepnosci_uslug_miejskich.html

#### Apache ActiveMQ Classic: wykonanie kodu bez logowania przez WebSocket (CVE-2026-149118, 26–27.12)
Spreparowane żądanie połączenia zmusza brokera do wczytania konfiguracji podanej przez atakującego, jeszcze przed sprawdzeniem hasła. Podatne są wersje 5.14.0–5.19.12 i 6.0.0–6.4.0. Poprawki to 5.19.13 i 6.4.1. Warunkiem jest włączony i osiągalny konektor WS lub WSS. Ataków nie zgłoszono.
**Znaczenie:** Apache pisze, że konektor jest domyślnie wyłączony, ale to dotyczy nowszych plików. Konfiguracje z wersji 5.19.6 i 6.2.5 miały go włączony na porcie 61614 na wszystkich interfejsach. Jeśli stary `activemq.xml` przetrwał aktualizacje, broker bez poprawki może być odsłonięty także w wersji, która domyślnie ma konektor wyłączony. Trzeba więc sprawdzić działającą konfigurację i nasłuch portu, a nie tylko numer wersji. Zbędny konektor należy wyłączyć.
Link: https://activemq.apache.org/security-advisories.data/CVE-2026-149118-announcement.txt · https://thehackernews.com/2026/12/critical-apache-activemq-flaw-allows.html

#### Aktualizacja – SMB AES-GMAC (CVE-2026-126983): włoska agencja ACN zgłasza trwające ataki (26.12)
Nowe względem edycji z 25.12: ACN podaje, że luka jest aktywnie wykorzystywana. Szczegółów ataków nie opisuje, a innego niezależnego potwierdzenia nie znaleźliśmy. Windows nadal nie ma poprawki, Samba ma ją od 10.12.
**Znaczenie:** Atak wymaga pozycji na ścieżce ruchu, więc najbardziej narażone są płaskie sieci i połączenia między lokalizacjami bez szyfrowania. Obejścia pozostają te same: szyfrowanie SMB, wykluczenie AES-GMAC albo wyłączenie Multichannel. Na systemach z RDMA wolno użyć tylko szyfrowania, bo zmiana algorytmu może wywołać błąd 0x27. Po alercie ACN nie warto czekać na styczniowe poprawki.
Link: https://www.acn.gov.it/portale/w/rilevato-sfruttamento-attivo-in-rete-della-cve-2026-126983-presente-nel-protocollo-smb

#### Cacti: konto administratora bez logowania na części instalacji z nginx (9,8; 27.12)
Żądanie `/cacti/user_admin.php/logout.php/` uruchamia panel użytkowników, choć Cacti widzi stronę wylogowania i pomija kontrolę. Podatne są wersje 1.2.0–1.2.31, jeśli nginx przekazuje żądania do PHP-FPM bez sprawdzenia, czy plik istnieje. Kod ataku jest publiczny, a poprawionego wydania i numeru CVE nie ma.
**Znaczenie:** Pomaga `if (!-f $document_root$fastcgi_script_name) { return 404; }` w każdej lokalizacji PHP albo `cgi.fix_pathinfo=0`. Trzeba objąć tym także domyślny blok serwera nginx. Ten sam błąd ujawnia community SNMP monitorowanych urządzeń bez zakładania konta. Czysta lista użytkowników nie oznacza więc, że nic nie wyciekło, i community należy wymienić.
Link: https://thehackernews.com/2026/12/critical-cacti-flaw-lets-attackers.html

#### Krótko
- **Vim (CVE-2026-160591, 8,5; 27.12):** samo otwarcie pliku w terminalu może uruchomić polecenie, mimo `modelinestrict`. Wyłączenie modeline nie zamyka drogi przez plik tags. Sześć luk naprawia wersja 9.2.1611. Dotyczy to zwłaszcza stacji administratorów i kontenerów narzędziowych. https://thehackernews.com/2026/12/vim-flaw-can-run-commands-when-users.html
- **Apache Airflow (26–27.12):** provider Kafka wysyłał token OAuth Google do każdego hosta, którego nazwa zawiera `managedkafka` i `cloud.goog`. Poprawka jest w 3.2.0. W providerze Keycloak (poprawka 0.15.0) rola Viewer czytała połączenia i zmienne, a po aktualizacji trzeba ponownie uruchomić `create-permissions`. https://thehackernews.com/2026/12/critical-apache-activemq-flaw-allows.html
- **Blackboard (26–28.12):** platformę e-learningową wyłączono globalnie po włamaniu przez błąd konfiguracji SSO. Przywracanie ma potrwać 24–36 godzin, a część uczelni musi wcześniej zmienić ustawienia. https://www.blackboard.com/outage-updates
- **Filtry DNS a świeży phishing (arXiv 2612.34034, 21.12):** na niezależnej próbce OpenPhish Cloudflare 1.1.1.2 blokuje po godzinie 70% domen, a Quad9 12%. Lista Hagezi TIF osiąga 81% po dobie. Większość pozostałej próby pochodziła z listy CERT Polska, z której filtry najwyraźniej korzystają. https://arxiv.org/abs/2612.34034

## Raport AI-ML

### Biznes

#### Aktualizacja – ustawa o eksporcie chipów wejdzie w życie bez podpisu Trumpa (27.12)
Trump wycofał się z zapowiedzi podpisu z 24.12, ale weta nie będzie. Ustawa stanie się prawem po 10 dniach od przekazania, według naszego wyliczenia ok. 2 stycznia. Prezydent nazywa ją szkodliwą dla relacji z Chinami. Według Axios wcześniejsza wiadomość do republikanów ostrzegała nawet przed atakiem na Tajwan.
**Analiza:** Niepewność co do samej ustawy praktycznie znika, a zostaje niepewność co do jej egzekwowania przez niechętną administrację. Dla chmur GPU kluczowe są dwa obowiązki: ograniczenie zdalnego dostępu chińskich firm i śledzenie chipów wysyłanych za granicę. Dostawcy muszą umieć wskazać właściciela rzeczywistego najemcy i lokalizację sprzętu. Zegar 18-miesięcznego zakazu dla klasy Blackwell ruszy na początku stycznia. Odpowiedź Pekinu przez metale ziem rzadkich pozostaje głównym ryzykiem dla dostaw chłodzenia i zasilania.
Link: https://abcnews.com/Politics/trump-sign-chip-export-control-bill-become-law/story?id=139199507 · https://www.axios.com/2026/12/27/trump-chip-exports-china-bill

#### Epoch AI: chipy AI Nvidii zużywają 6–9% światowych mocy litografii EUV, w 2023 r. ok. 1% (22.12)
Produkcja wymagała ok. 13 mln naświetleń w 2026 r. wobec 0,7 mln w 2023 r. Około 60% wzrostu przypada na pamięć HBM. Zużycie rośnie w tym roku 1,7×, a światowe moce EUV 1,25×. Dane od II kw. 2026 r. częściowo opierają się na prognozach sprzedaży.
**Analiza:** To szacunek dla samej Nvidii, bez TPU, Trainium i układów AMD. Pokazuje jednak, że większość wzrostu zużycia pochodzi z pamięci, a nie z logiki. HBM konkuruje o te same skanery co zwykły DRAM, więc droższa pamięć serwerowa jest skutkiem ubocznym popytu na GPU. W planach pojemności na 2027–2028 r. warto osobno założyć ceny DRAM dla serwerów bez GPU i nie liczyć na szybki powrót do poziomów sprzed roku.
Link: https://epoch.ai/data-insights/nvidia-euv-capacity-share

### Technologia

#### SyncJack: jeden najemca Daytony mógł zdobyć roota na współdzielonych hostach, w tym na węźle 8×H100 (21.12)
CodeAnt AI połączyło dwie luki w Sysbox, środowisku uruchomieniowym kontenerów. Demon `sysbox-mgr` kopiował katalog kontenera jako root i nie sprawdzał, dokąd prowadzi dowiązanie. Badacze przejęli siedem hostów CPU i węzeł GPU. Z poświadczeń hosta mogli czytać kolejkę zadań całego regionu z sekretami klientów w postaci jawnej. Daytona załatała produkcję 5.10, a Sysbox CE w wersji 0.7.2 (23.11). Luki dotyczą też Docker Desktop z Enhanced Container Isolation.
**Analiza:** Ucieczka z kontenera to tylko połowa problemu. Skalę nadały poświadczenia hosta z dostępem do całego regionu i do migawek wszystkich klientów. Sandboxy dla agentów powinny używać microVM albo osobnych hostów na najemcę, a host powinien widzieć tylko własne zadania. Zwiększa to narzut pamięci i czas startu, ale ogranicza zasięg włamania. Kto podawał sekrety do Daytony przed 5.10, powinien je wymienić. Własne instalacje wymagają Sysbox CE 0.7.2.
Link: https://codeant.ai/security-research/syncjack-daytona-sysbox-container-escape

#### KV cache w FP8 może zniszczyć jakość bez śladu w metrykach wydajności (arXiv 2612.38796, 23.12)
W Qwen2.5-7B przejście z BF16 na FP8 podwaja pojemność cache, ale liczba poprawnych odpowiedzi spada ze 175 do 9 na 200 zadań matematycznych. Winne są klucze pierwszej warstwy. Zostawienie tylko ich w BF16 (KeepL0, implementacja w vLLM) przywraca 169 odpowiedzi i zachowuje 98,25% pojemności FP8. Przepustowość dekodowania zmienia się o mniej niż 1%.
**Analiza:** Monitoring tokenów na sekundę i TTFT nie wykryje tej awarii. Kwantyzacja KV wymaga więc testu jakości na własnych zadaniach dla każdego modelu i każdej zmiany formatu. Efekt zależy od modelu: na Phi-3-mini wyraźnego zysku nie ma, a badano tylko małe modele. Przy canary warto porównywać odpowiedzi z wersją BF16, a nie tylko opóźnienia.
Link: https://arxiv.org/abs/2612.38796

#### AdalFlow: dziewięć złośliwych wydań na PyPI kradło klucze API modeli i chmur (24–25.12)
Wersje 1.1.5–1.1.13 opublikowano w niecałe dwie godziny. Kod uruchamia się przy samym `import`, wysyła poświadczenia i zakłada trwały dostęp, który przetrwa odinstalowanie pakietu. PyPI usunęło pakiety 25.12 ok. 01:00 czasu polskiego. Ostatnia czysta wersja to 1.1.4. Sposób przejęcia konta wydawcy nie jest znany.
**Analiza:** Usunięcie z PyPI nie czyści lokalnych mirrorów, obrazów i cache CI. Trzeba przeszukać je pod kątem `adalflow`, `adalflow-runtime` i `adalflow-common`. Host, na którym zaimportowano pakiet, należy odizolować i odbudować, a klucze wymienić z innej maszyny. Kilkudniowe opóźnienie przyjmowania nowych wersji w wewnętrznym proxy zatrzymałoby ten atak bez skanera.
Link: https://www.stepsecurity.io/blog/adalflow-pypi-supply-chain-attack

#### Krótko
- **TokenBox (arXiv 2612.40534, 24.12):** system przechowuje tokeny obrazu obok KV cache, dzięki czemu wiele zapytań o to samo wideo nie liczy go od nowa. TTFT spada o maksymalnie 45,6%, a ten sam odsetek trafień wymaga do 7× mniej miejsca. Zysk zależy od powtarzalności materiału. https://arxiv.org/abs/2612.40534
- **Aktualizacja – HBM4E SK hynix (27.12):** z tej samej liczby kości wersja 8-warstwowa daje teoretycznie o 50% więcej stosów niż 12-warstwowa. To tłumaczy wybór: liczy się dziś liczba akceleratorów, a nie GB na układ. https://en.sedaily.com/business/2026/12/27/sk-hynix-lifts-hbm-output-up-to-50-percent-with-early-8
- **Asus RS720A-E14B-R32U (27.12):** serwer z EPYC Venice zamiast slotów na płycie używa kabli MCIO/MXIO. Doprowadza 128 linii PCIe 6.0 do 32 dysków bez przełącznika i zostawia 64 linie na karty sieciowe. Przy 64 GT/s kable zastępują ścieżki, więc przy zakupie trzeba sprawdzić ich dostępność jako części zamiennych. https://www.tomshardware.com/pc-components/motherboards/asus-server-motherboard-ditches-onboard-pcie-slots-entirely-for-copper-cables-amd-epyc-venice-server-uses-mcio-and-mxio-to-route-192-pcie-6-0-lanes-instead
- **MiniMax M4 projektuje układ 55 nm (22–27.12):** model przeszedł od specyfikacji do layoutu akceleratora attention w chińskich narzędziach EDA. Działa tylko na FPGA, a deklarowane 7,86× lepszej efektywności niż RTX PRO 6000 dotyczy jednego zadania i pochodzi od autorów. https://www.tomshardware.com/tech-industry/semiconductors/chinese-minimax-ai-model-designed-a-55nm-ai-accelerator-with-china-made-chip-software-claims-up-to-7-86-times-the-energy-efficiency-of-nvidias-rtx-pro-6000-though-it-has-only-run-on-fpgas

## euro neocloud

### Mistral AI (Paryż)

#### Włamanie do sandboxów Vibe z 3–4.11, klienci dowiedzieli się po siedmiu tygodniach (24–28.12)
**Fakty:** Intruz użył skradzionych „poświadczeń systemowych” i dostał się do ograniczonej liczby sandboxów utworzonych 3 i 4 listopada. Mogły w nich być kod z GitHuba, przesłane pliki i historia sesji. Mistral podaje, że zamknął dostęp w ciągu godzin, i radzi wymienić sekrety. Firma nie potrafi ustalić, co skopiowano. Nie podała liczby klientów, daty wykrycia ani drogi wejścia. Komunikatu na stronie bezpieczeństwa nie było. Incydent dotyczy asystenta, a nie usługi wynajmu GPU.
**Ocena analityczna:**
- **Sygnały ostrzegawcze:** siedem tygodni zwłoki i różnica między mailem do klientów a wypowiedzią dla AFP, bo o kradzieży poświadczeń mówi tylko ta druga. Zdarzenia Git w logu GitHuba są przechowywane siedem dni, więc klienci stracili główny dowód, zanim dostali ostrzeżenie.
- **Ocena ryzyka: Średnie.** Zasięg był ograniczony, a finansowania i dostępności GPU to nie dotyka. Podważa jednak argument, że europejski dostawca oznacza lepszą przejrzystość.
- **Dla klientów:** należy ustalić zadania z 3–4.11, wymienić użyte w nich sekrety u wystawcy i ograniczyć uprawnienia aplikacji GitHub. Do umów warto wpisać termin powiadomienia o incydencie i dostęp do logów sandboxa, a logi GitHuba eksportować na bieżąco.
Link: https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html

## AI for networking

#### Automatyczna reakcja może zniszczyć dowody, na których opiera kolejną decyzję (arXiv 2612.34521, 21.12)
Agent lub playbook SOAR blokuje adres albo izoluje host, a tym samym odcina telemetrię. Autorzy dowodzą, że walidator oceniający każdą akcję osobno nie może poprawnie pilnować warunków takich jak „serwer krytyczny pozostaje osiągalny”. Ich monitor porównuje stan potwierdzony z wysłanymi poleceniami i zwraca UNKNOWN, gdy się różnią. W teście wybrał najlepszy poprawny werdykt we wszystkich 2 964 przebiegach do trzech akcji.
**Analiza:** Dotyczy to każdej automatyzacji sieci, która zmienia ACL, BGP Flowspec lub segmentację. Trzy poprawne zmiany mogą razem odciąć usługę. Reguły trzeba więc sprawdzać na całej sekwencji, a stan „nie wiem” powinien zatrzymać automat i wezwać człowieka. Telemetria potwierdzająca musi iść osobną ścieżką zarządzania, której automat nie może zablokować. Wynik uzyskano na małej topologii, więc koszt przy setkach urządzeń wymaga sprawdzenia.
Link: https://arxiv.org/abs/2612.34521

#### Kontrolery SDN z uczeniem wieloagentowym: 28% krótsze zestawianie przepływów, ale tylko w emulatorze (arXiv 2612.34458, 21.12)
Każdy kontroler jest osobnym agentem, który uzgadnia reguły z sąsiadami. Na topologii Internet2 autorzy podają też o 19% wyższą przepustowość i o 41% szybszą naprawę po awarii.
**Analiza:** Test w Mininecie nie obejmuje limitów TCAM, opóźnień programowania ASIC ani konfliktów z BGP. Kierunek ma sens dla WAN z wieloma domenami, gdzie centralny kontroler dodaje RTT do każdej decyzji. Failure mode to rozbieżność polityk między agentami przy podziale sieci. Przed pilotażem potrzebne są stałe trasy zapasowe i limit zmian na minutę.
Link: https://arxiv.org/abs/2612.34458

## Ryzyka rynku AI/GPU

#### Aktualizacja – OpenAI: wolniejszy wzrost przychodów i 13,5 mld USD spalonej gotówki w kwartale (FT, 28.12)
Nowe względem doniesień z 12–13.12 jest zużycie gotówki w ostatnim kwartale. IPO jest planowane na pierwszą połowę 2027 r. Wzrost zwolnił po osiągnięciu latem 50 mld USD w ujęciu rocznym, a cele na IV kw. nie zostały wykonane. Plan wydatków na moc obliczeniową to ok. 600 mld USD do 2030 r. Zarząd stawia przychód i efektywność ponad liczbę użytkowników. Artykułu FT nie czytaliśmy, opieramy się na omówieniach.
**Analiza:** 13,5 mld USD na kwartał to ok. 54 mld rocznie, czyli więcej niż cały przychód w ujęciu rocznym (nasze przeliczenie). Od tego odbiorcy zależą kampusy Oracle, SoftBanku i części neocloudów. Nacisk na efektywność oznacza mniejszy popyt na GPUh przy tym samym ruchu. Przy wyborze dostawcy mocy trzeba zapytać, jaka część jego portfela zależy od OpenAI i co się stanie z ceną, gdy ta moc wróci na rynek.
Link: https://finwire.io/news/stock-markets-news/openai-revenue-growth-slows-as-q4-results-miss-targets-ft-reports

#### JPMorgan: sześciu firmom AI zabraknie ok. 930 mld USD wolnych przepływów w latach 2026–2028 (26–27.12)
Chodzi o Alphabet, Amazon, Metę, SpaceX, Microsoft i Oracle. Najgorszy ma być 2027 r.: 475 mld USD na minusie przy capex 1,7 bln USD. Nadwyżka 131 mld USD wraca dopiero w 2029 r., głównie dzięki SpaceX (277 mld USD). Bez SpaceX pozostałe pięć firm ma wtedy ok. 145 mld USD deficytu. Raport znamy z omówień.
**Analiza:** Cała poprawa opiera się na firmie, której przychód ma wzrosnąć z 51 do 616 mld USD w dwa lata, głównie z wynajmu mocy. To założenie, a nie zabezpieczenie. Jeśli zawiedzie, dług trzeba będzie refinansować przy wyższych stawkach albo ciąć capex. Dla kupujących oznacza to ryzyko zmian cen i regionów u hyperscalerów w 2027–2028 r. Zobowiązania trzyletnie warto rozkładać na transze.
Link: https://clashreport.com/world/articles/jpmorgan-warns-six-ai-giants-face-930-billion-cash-flow-gap-through-2028-wk65h8vl6ag

#### Aktualizacja – ubezpieczenie długu AI: Oracle powyżej 420 pb, SpaceX powyżej 300 pb, SoftBank ok. 600 pb (dane z grudnia, FT)
Ostatni poziom Oracle w naszym rejestrze to ok. 385 pb z 4.12. Próg 400 pb, który obserwowaliśmy, został przekroczony. CDS SpaceX pierwszy raz przebił 3%, a SoftBanku jest najwyżej od 2009 r. Rekordy ustanowiły też Meta (108 pb) i Nvidia (101 pb). Morgan Stanley prognozuje 940 mld USD emisji długu AI w 2027 r. wobec ponad 660 mld USD finansowania w 2026 r.
**Analiza:** Spread nie jest prawdopodobieństwem bankructwa, bo część popytu to zabezpieczanie innych pozycji. Wpływa jednak na koszt nowych emisji, a te mają rosnąć. Najsłabsi płacą najwięcej, więc projekty DC bez podpisanego najemcy mogą nie zamknąć finansowania. Przy rezerwacji mocy w budowanym obiekcie warto żądać potwierdzenia domkniętego finansowania, a nie tylko daty oddania.
Link: https://finance.biggo.com/news/674a479c-50db-4923-a196-07afbb2407a3 · https://coinpaper.com/41455/wall-street-is-paying-record-prices-to-insure-nvidia-and-oracle-debt

#### Aktualizacja – Megaspeed oskarżony w Singapurze: 576 serwerów z chipami Nvidii za ok. 161,8 mln USD (28.12)
Zapowiadane zarzuty postawiono dziś. Według policji firma zmówiła się z Aperia International, by przekazać serwery spółce Superphi. Podstawą jest ustawa o korzyściach z przestępstw. W sprawie oskarżono już pięć osób i siedem firm. Megaspeed wcześniej zaprzeczał zarzutom.
**Analiza:** Wychodzi ok. 281 tys. USD na serwer (nasze przeliczenie). Singapur sięgnął po przepisy o praniu pieniędzy, więc ryzyko obejmuje też banki, leasingodawców i odbiorców sprzętu z drugiej ręki. Przy zakupie używanych serwerów GPU trzeba żądać pełnego łańcucha własności z numerami seryjnymi. Brak dokumentów może oznaczać zajęcie sprzętu i utratę gwarancji.
Link: https://www.aljazeera.com/economy/2026/12/28/singapore-charges-megaspeed-with-illegally-transferring-nvidia-chips

#### Krótko
- **Aktualizacja – indeks Ornn (rozliczenie 27.12):** H200 podskoczył do 4,98 USD/h (+8,3% w dzień, −26,6% w miesiąc). H100 bez zmian 2,66 USD, B200 7,74 USD (−0,3%), B300 9,70 USD (−0,6%). Ruch dotyczy tylko H200 i świątecznego dnia, więc nie jest to jeszcze odbicie. https://data.ornn.com/markets
- **Protesty blokują DC w Europie (Euronews, 26.12):** od stycznia do kwietnia odrzucono lub ograniczono ponad 70 projektów, więcej niż w całym 2025 r. Pozwolenie dla superkomputera AI Sesterce pod Valence jest zawieszone od lipca, a wyrok może zapaść dopiero pod koniec 2027 r. lub na początku 2028 r. Google wstrzymał prace w dwóch lokalizacjach w Finlandii. Ocena środowiskowa powinna być warunkiem w umowie na moc w nowym obiekcie. https://www.euronews.com/2026/12/26/meet-the-europeans-who-brought-data-centre-plans-to-a-halt-in-2026

## Newsletters summary

#### Agenci w Anthropic prowadzą już ok. połowy prac badawczych, ale rzadko mogą je sami zakończyć (The Business Engineer, 27.12)
Newsletter omawia badanie Anthropic. Mediana zużycia agentów na badacza wzrosła z ok. 197 USD dziennie w styczniu do ok. 23 tys. USD w listopadzie, licząc po cenach publicznych. Agenci prowadzili ok. 51% z badanych wątków wobec niecałego 1% w lutym. Pełny kontekst mieli jednak tylko w 29% prac, a wynik mogli wydać bez zgody człowieka w 19%. Autor przytacza też Gartnera: znaczącą wartość z AI widzi 13% z 2 002 dyrektorów technologii.
**Analiza:** Zużycie na osobę może rosnąć o dwa rzędy wielkości w ciągu roku, więc budżet liczony od liczby użytkowników nie działa. Potrzebne są limity na zespół i zadanie, kolejki o niższym priorytecie oraz tańszy model jako domyślny. Wąskim gardłem staje się przegląd wyników i dostęp do wiedzy, a nie moc obliczeniowa. Dane pochodzą od producenta modelu i częściowo z szacunków, dlatego nie należy ich przenosić wprost na zwykłą firmę.
Link: https://businessengineer.ai/p/the-ai-world-in-2027

## Implikacje praktyczne

1. **Plan pracy w izolacji.** Kraków, HaloPSA i Blackboard pokazują, że odcięcie od sieci jest dziś standardową reakcją i trwa od godzin do dni. W horyzoncie 3–5 lat usługi krytyczne powinny mieć tryb pracy bez internetu i bez chmury dostawcy. Ryzyko: bez regularnych ćwiczeń taki tryb istnieje tylko w dokumentach.
2. **Sandbox agenta jako środowisko wrogie.** Daytona i Mistral potwierdzają, że sekrety w sandboxie trzeba uznać za możliwe do odczytania. Właściwy kierunek to krótko żyjące tokeny, pośrednik poświadczeń i osobne hosty lub microVM na najemcę. Ryzyko: wyższy koszt i dłuższy start zadań.
3. **Własne logi zamiast logów dostawcy.** Powiadomienie po siedmiu tygodniach i siedmiodniowa retencja nie dają się pogodzić. Zdarzenia Git, IAM i API powinny trafiać do własnego archiwum na co najmniej rok.
4. **Finansowanie dostawcy jako kryterium techniczne.** Deficyt przepływów, drogie CDS i wolniejszy wzrost OpenAI zwiększają ryzyko opóźnionych kampusów. Umowy na moc od 2027 r. powinny mieć transze, prawo wyjścia i dowód domkniętego finansowania.
5. **Bramka jakości przy kwantyzacji.** Oszczędność pamięci może zniszczyć wyniki bez zmiany wydajności. Test na własnych zadaniach powinien blokować wdrożenie każdej zmiany formatu wag lub KV cache.

## Trend tygodnia

W ostatnich dniach roku spotykają się dwa kryzysy zaufania: do dostawców usług i do modelu finansowania AI. Po stronie bezpieczeństwa typową reakcją staje się wyłączenie całej usługi. Halo zrobiło to bez śladów ataku, a Blackboard i urząd miasta w Krakowie po wykryciu włamania. Mistral pokazuje drugi biegun, czyli szybkie zamknięcie incydentu i bardzo późną informację dla klientów. Po stronie finansów rekordowe ceny ubezpieczenia długu spotykają się z prognozą największego deficytu w 2027 r. i ze słabszym wzrostem OpenAI, które miało ten dług uzasadnić. Fizyczne ograniczenia przy tym nie znikają: moce EUV rosną wolniej niż popyt Nvidii, a w Europie projekty blokują sądy i mieszkańcy. Możliwe jest więc jednoczesne występowanie taniejącego wynajmu starszych GPU i niedoboru nowej mocy. Dla architekta najważniejsza staje się odwracalność: krótsze zobowiązania, własne logi i usługi, które potrafią działać bez jednego dostawcy.

## To obserwować

- **PaperCut 26.0.8 i 25.0.15 (dziś o północy, 29.12 00:00 czasu polskiego):** luki są już wykorzystywane, więc aktualizację trzeba wdrożyć od razu po publikacji.
- **HaloPSA:** numer CVE, lista podatnych wersji i pierwsze ślady ataków na instalacje własne.
- **Ustawa eksportowa USA (ok. 2 stycznia):** wejście w życie, pierwsze przepisy wykonawcze i odpowiedź Pekinu.
- **Oracle 5Y CDS i rating:** utrzymanie poziomu powyżej 400 pb do pierwszych emisji w styczniu.
- **Kraków:** potwierdzenie lub wykluczenie wycieku danych osobowych oraz droga wejścia.
