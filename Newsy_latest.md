# Raport Zbiorczy IT – 2026-12-27

Zakres: od edycji z 2026-12-26 07:30 do 2026-12-27 07:30 (Europe/Warsaw). Starsze wpisy trafiły tu tylko wtedy, gdy nie było ich w poprzednich edycjach. Trwa okno świąteczne, więc raport jest krótszy.

Stan źródeł obowiązkowych:

- SemiAnalysis i NVIDIA Developer Blog: brak nowych wpisów w oknie.
- HPCwire i AIwire blokują pobieranie (403), a wyszukiwarka nie pokazuje artykułów z 26.12.
- Gartner: nie znaleźliśmy nowych publikacji w oknie.

## Raport technologiczny

### Technologia

#### Proxmox VE: użytkownik konsoli jednego kontenera może wykonać kod jako root na hoście (CVE-2026-157312, 9,9; opis 24.12)
Proxmox wydał 22.12 spiceterm 3.4.3 i vncterm 1.9.3, które naprawiają pięć luk w konsolach SPICE i noVNC. Klient podaje rozmiar okna, a spiceterm mnoży go bez kontroli i przydziela za mały bufor. Do ataku wystarczy uprawnienie `VM.Console` (jest w roli `PVEVMUser`), powłoka w kontenerze oraz dostęp do portów 8006 i 3128. Druga luka, CVE-2026-157866 (9,8) w vncterm, wymaga tylko portu 8006 i nie potrzebuje logowania w kontenerze. StepSecurity odtworzyło uszkodzenie pamięci, ale nie wykonanie kodu. Badacz, który znalazł błąd, podaje, że uzyskał roota na dwóch hostach 9.3. Exploita nie opublikowano, ataków nie zgłoszono.
**Znaczenie:** Najbardziej narażeni są dostawcy hostingu i klastry współdzielone, bo tam klient ma dokładnie te uprawnienia. Domyślny xterm.js nie chroni, ponieważ konsolę SPICE można wywołać przez API. Proxmox VE 8 nie ma wsparcia od sierpnia, a poprawionych pakietów w repozytorium bez subskrypcji nie znaleziono. Dla wersji 8 pozostaje więc migracja do 9, a do tego czasu odebranie `VM.Console` niezaufanym kontom. Samo zamknięcie portu 3128 nie zatrzymuje drugiej luki.
Link: https://www.stepsecurity.io/blog/proxmox-cve-2026-157312-spiceterm-console-root

#### Naver Cloud: włamanie do zarządzanego Kubernetes dla sektora publicznego, ok. 200 klientów (27.12)
Atak wykryto 22.12, a zakres podano dziś: konta administratorów ok. 200 organizacji korzystających z usługi NKS w chmurze publicznej administracji Korei. Wyciekła część adresów e-mail i numerów telefonów. Dostawca usunął lub wyłączył klucze API tych klientów i unieważnił wszystkie wydane klucze tymczasowe. We wszystkich swoich chmurach, także prywatnej i finansowej, czasowo zablokował tworzenie kluczy i subkont oraz reset haseł. Droga wejścia nie jest znana.
**Znaczenie:** Reakcja dotknęła też klientów, których nie zaatakowano. Automatyzacja oparta na kluczach tymczasowych (CI/CD, Terraform, autoskalery) mogła stanąć bez ostrzeżenia. W planach ciągłości działania warto dopisać scenariusz „dostawca unieważnia wszystkie poświadczenia naraz” i sprawdzić, czy klaster działa bez dostępu do API chmury. Klientom NKS radzimy przejrzeć konta serwisowe i RBAC, a nie tylko wymienić klucze chmurowe.
Link: https://en.sedaily.com/business/2026/12/27/naver-cloud-breach-affects-200-clients-attacker-to-face · https://news.sbs.co.kr/english/article.do?news_id=N1008911272

#### Linux: publiczny exploit daje roota przez zwykły port TCP, ale na jądrach sprzed lat (24–26.12)
Hyunwoo Kim połączył wyścig w obsłudze opcji IPv4 (poprawiony w październiku 2017 r.) z wyciekiem adresów jądra CVE-2019-10639 (poprawka w 5.0.8). Wystarcza dowolny nasłuchujący port, na przykład nginx z domyślną konfiguracją. Demonstracja działa na Debianie z jądrem 4.12.13, dwoma vCPU i dwiema kolejkami karty sieciowej, przy wyłączonym `irqbalance`. Atakujący potrzebuje własnej sieci /24 i ponad siedmiu minut na sam pomiar. To inny błąd niż CVE-2026-98432 z edycji 20.12. Ataków nie zgłoszono.
**Znaczenie:** Aktualne dystrybucje nie są zagrożone. Problemem są routery, appliance'y i systemy przemysłowe ze starym jądrem 4.x, których nikt nie aktualizuje. Poprawka z 2017 r. nie miała w materiałach autora numeru CVE, więc skaner może jej braku nie zgłosić. Trzeba spisać wersje jąder urządzeń, a te bez wsparcia odciąć od sieci użytkowników i internetu.
Link: https://securityaffairs.com/206516/security/linux-tcp-exploit-chains-two-old-kernel-bugs-to-gain-remote-root-access.html · https://forethreat.com/news/linux-kernel-tcp-rce-n-day-chain-hyunwoo-kim-dec-2026/

#### Ponad 50 chińskich firm płatniczych zaatakowanych z użyciem AI, przelewy zlecano przez połączenie ERP–bank (Caixin, 26.12)
Napastnicy wchodzili przez luki w systemach ERP i obiegu dokumentów, według doniesień m.in. firm Kingdee i Yonyou. Potem zmieniali kilka linii kodu i przez bezpośrednie połączenie z bankiem zlecali fałszywe przelewy. Ostatnia fala przypadła na wieczór 24.12. Jedna z firm straciła kilka milionów juanów. Pełnej listy ofiar ani łącznej kwoty nie ustalono, a informacje pochodzą od anonimowych źródeł branżowych.
**Znaczenie:** Bank widzi poprawnie uwierzytelnione zlecenie, więc kontrola po jego stronie nie pomoże. Zatwierdzanie przelewu musi być poza systemem ERP, w osobnym kanale i na innym koncie. Kingdee zaleca drugą akceptację, listę odbiorców i limity kwot. Ten sam wzorzec dotyczy integracji host-to-host w Polsce, dlatego warto dodać kontrolę integralności kodu ERP i przegląd dyżurów na święta.
Link: https://securityaffairs.com/206545/hacking/ai-powered-cyberattacks-hit-more-than-50-chinese-payment-firms.html

#### Apache MINA SSHD: reset licznika prób logowania i obejście kontroli w GSSAPI (8,1; 26.12)
Wersja 2.21.0 (oraz 3.0.0-M8) naprawia sześć luk w bibliotece SSH dla Javy. CVE-2026-145781 pozwala klientowi zerować licznik nieudanych logowań. Jeśli serwer używa `CachingPublicKeyAuthenticator`, można też zalogować się własnym kluczem pod cudzą nazwą. CVE-2026-113878 omija sprawdzenie integralności w `gssapi-with-mic`. CVE-2026-133125 (7,5) wyczerpuje pamięć serwera przed logowaniem.
**Znaczenie:** Biblioteka jest wbudowana w produkty, więc na liście pakietów systemu jej nie widać. Trzeba szukać pliku `sshd-core` w SBOM i w archiwach aplikacji Java wystawiających SSH lub SFTP. Do czasu aktualizacji pomaga wyłączenie GSSAPI i limit połączeń na poziomie sieci, bo licznik w aplikacji nie jest wiarygodny.
Link: https://www.openwall.com/lists/oss-security/2026/12/26/

#### Krótko
- **Nexi (25.12):** włoski operator płatności podał skalę włamania wykrytego 10.12: dane kart z ok. 42 tys. transakcji, w nielicznych przypadkach z kodami CVV. Drogi wejścia nie ujawniono. To drugi taki przypadek w miesiącu po hiszpańskim Redsys (rejestr 16.12), więc operator płatności powinien być w analizie ryzyka dostawców. https://thenextweb.com/news/nexi-data-breach-card-details-cvv-42000-transactions
- **Lazarus, nowy BLINDINGCAN (26.12):** backdoor napisano od nowa, bez wspólnego kodu ze starą wersją, więc dawne sygnatury nie zadziałają. Warto szukać usługi Windows `WmdmPmSp`, plików `C_27098.NLS`–`C_27102.NLS` oraz domen coolinfo[.]online i directormanage[.]site. https://securityaffairs.com/206492/cyber-warfare-2/lazarus-rewrites-blindingcan-backdoor-after-intrusion-in-japan.html
- **Linux 7.5, kryptografia (26.12):** szybszy AES-GCM na AES-NI, AVX2 i AVX-512 oraz trzy usługi naraz na Intel QAT Gen5 zamiast dwóch. Skorzystają bramy VPN i terminatory TLS, ale wielkości zysku nie podano. https://www.phoronix.com/news/Linux-7.5-Crypto

## Raport AI-ML

### Biznes

#### SK hynix zaczyna masową produkcję HBM4E, najpierw w wersji 8-warstwowej 32 GB (27.12)
Układ osiąga ponad 16 Gb/s na pin i ma o ponad 20% lepszą efektywność energetyczną niż HBM4 (dane producenta). Składa się z ośmiu kości 32 Gb w procesie 1c i podstawy w procesie 12 nm. Wersja 12-warstwowa 48 GB jest na razie w próbkach. Według firmy klienci wolą dziś więcej stosów niż większą pojemność każdego z nich. Pierwsze sztuki trafią do kwalifikacji u klientów. Nazw odbiorców nie podano, a koreańska prasa wskazuje Rubin Ultra.
**Analiza:** Przy szynie 2 048 bitów wychodzi ok. 4,1 TB/s na stos (nasze przeliczenie). Osiem takich stosów daje 256 GB, czyli mniej niż 288 GB w układach z 12-warstwowym HBM4. To ten sam kompromis, który wybrał AWS dla Trainium4 (rejestr 4.12). Rośnie pasmo, więc przyspiesza decode, ale maleje miejsce na KV cache. Przy planowaniu serwowania długich kontekstów trzeba więc liczyć GB na GPU, a nie tylko generację pamięci, i zakładać offload do CPU lub SSD. „Masowa produkcja” na etapie kwalifikacji nie oznacza jeszcze dostępności w serwerach.
Link: https://news.skhynix.com/en/mass-production-hbm4e/ · https://en.sedaily.com/business/2026/12/27/sk-hynix-starts-worlds-first-hbm4e-output-targeting-big

#### Aktualizacja – Chiny: jednolite kary i zamykanie zakładów za przekroczenie kwot metali ziem rzadkich (od 23.12)
Nowe względem rejestru: ministerstwo przemysłu ujednoliciło w całym kraju kary, które dotąd ustalały władze lokalne. Przekroczenie kwoty do 10% kosztuje 6–7-krotność nielegalnego zysku. Powyżej 30% to 8–10-krotność i wstrzymanie pracy zakładu. Osobne kary grożą za błędy w systemie śledzenia dostaw. Kwot i zasad eksportu nie zmieniono. Informacji o podpisaniu amerykańskiej ustawy eksportowej do zamknięcia wydania nie znaleźliśmy.
**Analiza:** Pekin może teraz ograniczyć podaż bez ogłaszania zakazu eksportu, bo znika nadwyżka spoza kwot. Dla DC oznacza to wyższe ceny i dłuższe terminy na magnesy do wentylatorów, pomp i dysków, nawet jeśli rozejm handlowy przetrwa. Pytanie do dostawców chłodzenia jest konkretne: czy magnesy mają udokumentowane pochodzenie i ile miesięcy zapasu trzyma producent.
Link: https://www.tomshardware.com/tech-industry/semiconductors/china-threatens-shutdowns-and-10x-fines-for-rare-earth-quota-violators-as-it-girds-for-retaliation-against-us-chip-curbs-miit-standardizes-penalties-nationwide-to-curb-off-channel-supply

### Technologia

#### Nvidia UFM Enterprise: użytkownik węzła obliczeniowego może przejąć zarządzanie siecią InfiniBand (CVE-2026-47607, 9,0; 22.12)
Błąd jest w module SHARP_AM, który steruje agregacją w przełącznikach. Spreparowany komunikat z węzła przepełnia stos i może wykonać kod na serwerze UFM. Druga luka, CVE-2026-47608 (8,0), działa podobnie, ale trudniej ją wykorzystać. Poprawki to 6.25.1 (GA) i 6.23.30 (LTS 2025) oraz odpowiednie wersje appliance'ów. LTS 2023 i 2024 są podatne tylko z włączonym SHARP, ale poprawki nie dostaną. Nvidia znalazła błędy sama i nie wspomina o atakach.
**Analiza:** W klastrze współdzielonym najemca z zadaniem na węźle dostaje drogę do płaszczyzny zarządzania całej sieci, czyli także do partycji oddzielających innych najemców. Biuletyn podaje, że przed LTS z listopada 2025 r. SHARP_AM był domyślnie wyłączony. W nowszych wersjach trzeba więc zakładać, że działa. Doraźnie można wyłączyć SHARP, ale zapłacą za to operacje all-reduce w dużych treningach. Aktualizację UFM warto przećwiczyć w układzie HA, bo dotyka zarządzania siecią w trakcie zadań.
Link: https://raw.githubusercontent.com/NVIDIA/product-security/main/2026/5864/5864.md

#### JUPITER: najszybszy superkomputer Europy zamknięty od 23.12, bo czeka na poprawkę dostawcy (25.12)
Ośrodek w Jülich zablokował kolejki i logowanie „zapobiegawczo”. Powodem jest aktualizacja od jednego z dostawców oprogramowania, spodziewana na początku tygodnia od 28.12. Daty powrotu nie ma. Nazwy dostawcy ani informacji o luce nie podano i nic nie wskazuje na awarię sprzętu. Dane pozostają dostępne przez węzły JUDAC. Według omówień łączny przestój JUPITER-a w 2026 r. to ok. sześciu tygodni; tej liczby nie potwierdziliśmy w Jülich.
**Analiza:** Stoi 5 884 węzłów z czterema GH200, czyli ok. 23,5 tys. superchipów. Sześć tygodni przestoju to ok. 88% dostępności rocznej (nasze wyliczenie). System działa formalnie przed odbiorem, więc nie jest to miara dojrzałej usługi. Wniosek dla projektów suwerennych jest jednak praktyczny: moc publiczna nie zastąpi umowy z SLA. Zespoły zależne od takiego przydziału powinny mieć przenośne checkpointy i wycenioną rezerwę u dostawcy komercyjnego.
Link: https://cloudnews.tech/jupiter-supercomputer-blocked-waiting-supplier-software-update/

#### Krótko
- **SluiceKV (arXiv 2612.39579, 23.12):** po przekroczeniu limitu czasu SGLang liczy KV od nowa, ale rozpoczęty odczyt z SSD trwa dalej. W jednym teście zmarnowało się tak 26% odczytanych danych. Koordynacja odczytów zmniejsza ich wolumen o 37,4%, ale TTFT w normie rośnie tylko z 91,5 do 94,4%. Testy na dysku SATA, więc na NVMe zysk może być inny. https://arxiv.org/abs/2612.39579
- **DiLoCo na nierównych klastrach (arXiv 2612.39911, 23.12):** trening łączący AMD MI250 i Nvidia V100 dał wynik jak na jednolitym sprzęcie. Sprawdzono jednak tylko modele do 150 mln parametrów, a wariant asynchroniczny wypadł wyraźnie gorzej. To ciekawy kierunek dla starszych GPU, a nie gotowe rozwiązanie. https://arxiv.org/abs/2612.39911

## euro neocloud

### Nscale (Londyn)

#### Aktualizacja – kampus Monarch: kolejne naruszenia środowiskowe i spór o pozwolenie na gazociąg (22–26.12)
**Fakty:** Nowe względem rejestru: 10.12 władze Wirginii Zachodniej wydały zawiadomienie o naruszeniu po kontroli z 16.11 (wylany beton i erozja). Firma odpowiada, że usterki usunęła, a ścieki nie opuściły terenu. 22.12 odbyło się wysłuchanie w sprawie pozwolenia wodnego dla gazociągu o długości ok. 32 km, który ma zasilać elektrownię kampusu. Pozwolenie na emisje do powietrza wydano 4.12. Stan wypłacił wcześniejszemu inwestorowi 25 mln USD z przyznanych 62,5 mln i kwotę tę umorzył. Reszta pieniędzy przepadła wraz ze zmianą projektu. Rzecznik stanowego urzędu ochrony środowiska przyznał, że inspektor wiedział o zawaleniu części konstrukcji, więc zdarzenie ma już drugie źródło poza FT. Zdjęcia z 22.12 wskazują, że uszkodzenia naprawiono. Budowa pozostaje wstrzymana do zamknięcia finansowania.
**Ocena analityczna:**
- **Sygnały ostrzegawcze:** kampus nie ma działać z sieci, więc bez gazociągu nie będzie zasilania, nawet jeśli znajdą się pieniądze. Finansowanie i pozwolenia stały się dwiema niezależnymi przeszkodami.
- **Ocena ryzyka: Krytyczne** (bez zmian). Same naruszenia są drobne, ale każde wydłuża procedurę i daje argument przeciwnikom oraz kredytodawcom. O ocenie decyduje brak finansowania, które ma się zamknąć w I kw. 2027 r.
- **Dla klientów:** ocena dotyczy projektu w USA, a nie działających lokalizacji europejskich. Przy nowych umowach warto zapytać, czy zobowiązania spółki za Monarch obciążają podmiot, z którym podpisuje się kontrakt.
Link: https://www.herald-dispatch.com/news/nscale-environmental-economic-red-flags-piling-up-from-wvs-big-data-center-bet/article_004e0007-6c2e-4ab5-a148-a811f72e47d5.html

## AI for networking

#### Google Agent Mesh: jeden nagłówek HTTP omijał listę dozwolonych narzędzi MCP w Envoy (CVE-2026-158226, 23.12)
Punkt kontroli w Envoy sprawdzał nazwę narzędzia w nagłówku `X-Mesh-Mcp-Tool`, a nie w treści żądania. Agent z ograniczonym tokenem mógł więc wpisać narzędzie dozwolone, a wywołać zakazane. Druga luka, CVE-2026-158227, wynika z różnic w odczycie JSON: Go ignoruje wielkość liter i bierze ostatni powtórzony klucz, a serwery w Pythonie i TypeScript robią to inaczej. Podatne są wersje od 0.1.0-rc.9 do 0.2.0, poprawka jest w 0.3.0.
**Analiza:** To klasyczny request smuggling przeniesiony do warstwy agentów. Każda brama, która sprawdza jedną postać żądania, a przekazuje drugą, ma ten sam problem. Poprawnie działa tylko brama, która zapisuje żądanie od nowa po analizie i odrzuca zdublowane klucze. Kosztem jest buforowanie całej treści, co dodaje opóźnienie i pamięć przy dużych wywołaniach. Test do CI: zdublowany klucz, inna wielkość liter i nagłówek sprzeczny z treścią. Uprawnienia powinien sprawdzać także sam serwer MCP.
Link: https://cveawg.mitre.org/api/cve/CVE-2026-158226 · https://cveawg.mitre.org/api/cve/CVE-2026-158227

#### Detektor włamań, który uczy się progu na własnym „czystym” ruchu, sam zalewa się alarmami (arXiv 2612.33675, 20.12)
Częsta praktyka to wyliczanie progu alarmu tylko z ruchu, który wcześniej nie wywołał alarmu. Autorzy dowodzą, że taki próg może wyłącznie spadać. W teście na ruchu operatora (UGR'16) udział alarmów poza badanymi atakami wyniósł 47,2%. Po dopuszczeniu wszystkich pomiarów do okna było to 1,96%, przy tym samym modelu i rozmiarze okna.
**Analiza:** Wzrost liczby alarmów po kilku tygodniach może być skutkiem samej kalibracji, a nie ataku lub zmiany ruchu. W systemach NDR i detekcji DDoS warto zapytać dostawcę, z czego liczony jest próg. Zmiana nic nie kosztuje obliczeniowo. Druga strona medalu: gdy do okna trafia wszystko, długi atak może podnieść próg i się ukryć. Potrzebny jest więc także stały próg awaryjny i monitoring wieku danych odniesienia. Autorzy zaznaczają, że danych nie potwierdzono jako czyste, a wyniku nie sprawdzono na niezależnym wdrożeniu.
Link: https://arxiv.org/abs/2612.33675

## Ryzyka rynku AI/GPU

#### SpaceX miałby odpowiadać za ok. jedną trzecią sprzedaży Nvidii w 2027 r., ale w dokumentach tego nie widać (NYT, 23.12)
Według „New York Timesa” SpaceX zmierza do zakupu chipów Nvidii za ok. 250 mld USD w 2027 r. Żadna z firm tego nie potwierdziła. W raportach widać znacznie mniej: 25,6 mld USD niewypowiadalnych zobowiązań na 2027 r. i leasing do 51,3 mld USD od podmiotu Apollo, oprocentowany na 8,28%. Przychód SpaceX za 12 miesięcy to 32 mld USD, a wolne przepływy wyniosły −39,3 mld USD. Gotówka i inwestycje krótkoterminowe to ok. 90 mld USD. Artykułu NYT nie czytaliśmy, opieramy się na omówieniach.
**Analiza:** W ostatnim kwartale trzej najwięksi bezpośredni klienci Nvidii dawali łącznie 36% sprzedaży. Tu podobny udział miałby jeden odbiorca, który dziś nie finansuje się z własnych przepływów. Jeśli rynek długu zamknie się przed SpaceX, luka trafi wprost do prognoz Nvidii i jej dostawców. Dla pozostałych kupujących skutek jest dwojaki: teraz dłuższa kolejka po Vera Rubin, a przy cięciach nagła nadwyżka. W umowach na 2027 r. warto mieć i gwarancję terminu, i prawo do renegocjacji ceny.
Link: https://finance.yahoo.com/markets/stocks/articles/spacex-could-spend-250-billion-164230610.html · https://cellcog.ai/blog/spacex-nvidia-250-billion-chips/

#### Serwery Nvidii „zniszczone w pożarze” trafiają sprawne do Chin (The Information, via Tom's Hardware, 24.12)
Przemytnicy opisali schemat: legalny zakup, kilka miesięcy pracy w lokalnym DC, a potem zgłoszenie szkody i złomowanie na papierze. W opisanym przypadku serwery z Korei Południowej sprzedano w Chinach o 50% drożej. Pożaru nie udało się potwierdzić. Według rozmówców może to być dziś główny kanał przemytu.
**Analiza:** Ryzyko ponoszą też ubezpieczyciele i kredytodawcy, bo zabezpieczenie znika razem z dokumentem zniszczenia. Należy się spodziewać ostrzejszych wymogów: numerów seryjnych, świadectw utylizacji i zdalnej weryfikacji lokalizacji. Operator DC powinien już dziś prowadzić ewidencję GPU od instalacji do złomowania, także dla sprzętu klientów w kolokacji.
Link: https://www.tomshardware.com/tech-industry/data-centers/nvidia-servers-that-were-destroyed-in-a-fire-reportedly-turn-up-in-china-in-great-condition-smugglers-may-have-found-a-way-to-bypass-export-controls

#### Krótko
- **Aktualizacja – indeks Ornn (rozliczenie 26.12):** H100 2,66 USD/h (+0,4% w dzień, −16,6% w miesiąc), H200 4,60 USD (+0,7%, −32,3%), B200 7,76 USD (−0,3%, −20,7%), B300 9,76 USD (−1,3%, −10,4%). H200 przestał spadać, a różnica do H100 lekko wzrosła, do 1,94 USD. Jeden świąteczny dzień to za mało, by mówić o odbiciu. https://data.ornn.com/markets
- **Chińskie firmy mogą wynajmować GPU w samych USA (24.12):** były urzędnik Białego Domu Chris McGuire wskazuje, że niedawne przepisy objęły tylko DC poza USA. Jeśli luka zostanie zamknięta, część popytu zniknie z amerykańskich chmur. To kolejny powód, by w due diligence dostawcy pytać o udział klientów z Chin. https://www.tomshardware.com/tech-industry/policy/export-control-loophole-lets-chinese-firms-rent-ai-gpus-inside-the-us-ex-white-house-official-warns-northern-virginia-could-become-a-chinese-ai-hub
- **Entergy pozywa 14 właścicieli ziemi (24.12):** chodzi o linię wysokiego napięcia dla kampusu Meta Hyperion w Luizjanie. Sąd ma ocenić, czy zasilanie DC jest celem publicznym. Przegrana wydłużyłaby budowę przyłączy także innym inwestorom w tym stanie. https://www.tomshardware.com/tech-industry/data-centers/utility-sues-14-landowners-to-power-metas-usd50-billion-hyperion-ai-data-center-entergy-initially-offered-farmers-less-than-usd2-000-for-power-lines

## Newsletters summary

#### The AI Capital Map: 24 z 60 finansowań infrastruktury AI to dług, a kredytodawcy się powtarzają (The Business Engineer, 26.12)
Autor zebrał 356 transakcji z lat 2012–2026. Wśród firm modelowych dług to cztery przypadki na 101, a w infrastrukturze 24 na 60. Banki i fundusze dłużne wzięły udział w trzech transakcjach w 2023 r., 11 w 2024, 14 w 2025 i 23 w 2026. Nvidia pojawia się w 58 transakcjach u 39 odbiorców, najwięcej ze wszystkich inwestorów. Autor zaznacza, że to wybór, a nie pełny spis rynku.
**Analiza:** Dwaj dostawcy GPU mogą wyglądać na niezależnych, a mieć tych samych wierzycieli i tego samego inwestora. Strategia „drugi neocloud jako rezerwa” nie chroni wtedy przed kryzysem kredytowym. Przy wyborze dostawcy zapasowego trzeba porównać listę kredytodawców, terminy spłaty i udział Nvidii. Lepszą rezerwą jest hyperscaler albo własny sprzęt, czyli inny typ finansowania. Liczby zależą od doboru próby, więc pokazują kierunek, a nie skalę.
Link: https://businessengineer.ai/p/the-ai-capital-map

## Implikacje praktyczne

1. **Płaszczyzna zarządzania w osobnej strefie.** Proxmox, UFM i Naver NKS pokazują to samo: użytkownik jednego zasobu dociera do sterowania całością. W horyzoncie 3–5 lat konsole, menedżery sieci i API klastrów powinny działać w wydzielonej sieci, bez dostępu z maszyn najemców. Ryzyko: część funkcji, jak SHARP, wymaga takiej komunikacji i trzeba ją filtrować, a nie blokować.
2. **Pojemność pamięci jako osobny parametr zakupu.** Przejście na 8-warstwowy HBM4E daje więcej pasma, ale mniej GB na stos. Architektura serwowania powinna od początku zakładać kilka poziomów KV cache. Ryzyko: sprzęt dobrany pod pasmo okaże się za mały dla długich kontekstów.
3. **Rezerwa u dostawcy o innym finansowaniu.** Wspólni wierzyciele i jeden dominujący inwestor sprawiają, że neocloudy mogą mieć kłopoty jednocześnie. Plan wyjścia powinien obejmować co najmniej jedno źródło mocy spoza tej grupy.
4. **Cykl życia firmware'u i jąder w umowach.** Exploit na jądro sprzed lat i brak poprawek dla UFM LTS 2023/2024 oraz Proxmox VE 8 oznaczają koszt wymuszonej migracji. Termin końca wsparcia trzeba wpisać do planu inwestycji już przy zakupie.
5. **Bramy dla agentów z pełną analizą żądania.** Kontrola oparta na nagłówkach nie wystarczy. Reguły należy sprawdzać na treści, zapisywać ją na nowo i powtarzać autoryzację na serwerze docelowym.

## Trend tygodnia

Wspólnym motywem tygodnia jest warstwa zarządzania, która ufa temu, co przychodzi z warstwy użytkownika. Dotyczy to konsoli Proxmoksa, menedżera sieci InfiniBand, bramy dla agentów i połączenia ERP z bankiem. Obrońcy odpowiadają blokowaniem całych usług, jak w Naver Cloud, a w Jülich dostęp zamknięto zapobiegawczo jeszcze przed poprawką. Koszt bezpieczeństwa zaczyna więc być widoczny w dostępności, a nie tylko w budżecie. Po stronie sprzętu SK hynix przyspiesza HBM4E, ale w wersji o mniejszej pojemności, co potwierdza przesunięcie nacisku z gigabajtów na pasmo. Po stronie finansów rośnie koncentracja: jeden kupujący miałby dać trzecią część sprzedaży Nvidii, a ci sami kredytodawcy stoją za wieloma neocloudami. Ceny najmu GPU są po świętach dużo niższe niż miesiąc temu, choć tempo spadku na razie słabnie. Razem daje to rynek, w którym awaria jednego podmiotu przenosi się szybciej, niż wynika z listy dostawców.

## To obserwować

- **PaperCut 26.0.8 i 25.0.15 (29.12, 00:00 czasu polskiego):** jutro ostatni dzień na przygotowanie okna wdrożenia.
- **JUPITER (tydzień od 28.12):** nazwa dostawcy i treść poprawki. Jeśli chodzi o powszechnie używane oprogramowanie HPC, ten sam problem mogą mieć inne klastry.
- **Megaspeed (Singapur, 28.12):** zapowiadane zarzuty pokażą, czy odpowiedzialność obejmie też dostawców i kolokację.
- **Ustawa eksportowa USA:** podpis i odpowiedź Pekinu, zwłaszcza egzekwowanie nowych kar za metale ziem rzadkich.
- **Exploit na Proxmox VE:** publikacja kodu dla CVE-2026-157312 lub CVE-2026-157866 zmieni pilność aktualizacji na natychmiastową.
