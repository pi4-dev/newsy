# Raport Zbiorczy IT – 2026-12-03

Zakres: od edycji 2026-12-02 (07:30) do 2026-12-03 07:45 (Europe/Warsaw). Źródła: NVIDIA Technical Blog (RSS), The Register, The Hacker News, BleepingComputer, Network World, DCD, CNBC, TechCrunch, statecapitallobbyist.com, oraz newslettery z etykietą NEWSY (TLDR, Netprasówka, NAN, Own news). Feed semianalysis.com nadal nie publikuje wpisów nowszych niż 2025; feedy HPCwire/AIwire i strony DCD zwracają 403 (Cloudflare), więc HPCwire wykorzystano pośrednio przez newslettery. Gartner: brak nowych publikacji istotnych dla zakresu. Sekcja „euro neocloud” pominięta – w okresie brak nowych, zweryfikowanych informacji (umowy Nscale z Tencent/ByteDance opisano 02.12). Pominięte jako niezweryfikowane: JV Vistra/Diamondback/Helix 486 MW „bridge-to-grid” (tylko nagłówek DCD, strona niedostępna), sprzedaż szwedzkiego DC przez Vertical Data (jw.), autonomiczny atak na Perplexity (artykuł BleepingComputer niedostępny).

## Raport technologiczny

### Biznes

#### HPE: karta CXL do ponownego użycia pamięci DDR4 w serwerach ProLiant Gen12/Gen13 (DDR5) – odpowiedź na niedobór DRAM
HPE zapowiada kartę rozszerzeń CXL, przez którą odzyskane moduły DDR4 (po refurbishmencie, testach i certyfikacji w programie HPE Recertified) będą działać w wybranych konfiguracjach Gen12/Gen13 zamiast zakupu DDR5. Dostępność karty: lipiec 2027. Równolegle program skupu starego sprzętu przy migracji na Gen13 (do połowy szacowanej wartości odsprzedaży z góry) do 31.10.2027. HPE nie podało pojemności, przepustowości ani narzutu latencji.

**Znaczenie:** Pierwszy duży OEM, który produktowo przyznaje, że koszt DRAM (wypychany przez HBM/AI) zmienia projekt serwerów ogólnego przeznaczenia. Pamięć za CXL to dodatkowy tier NUMA (typowo +70–100 ns względem lokalnego DIMM) – nadaje się dla dużych, „zimnych” zbiorów (cache, in-memory DB z tieringiem, VM o niskiej intensywności pamięci), nie dla obciążeń wrażliwych na przepustowość. Wymaga świadomości w schedulerze/hiperwizorze (memory tiering w jądrze, polityki NUMA). Termin 07.2027 oznacza, że w planowaniu na 2027 r. nadal trzeba budżetować DDR5 po obecnych cenach.
Źródło: [The Register](https://www.theregister.com/systems/2026/12/02/hpe-breathes-new-life-into-ddr4-memory-in-servers-built-for-ddr5/5313930)

### Technologia

#### Microsoft: włamanie do ISP wspomagane AI (CyberStrikeAI, później zmodyfikowany ARTEX „Hounded”) – web shelle na trzech serwerach równorzędnych w 13 minut
Raport Microsoft Threat Intelligence (01.12): cel to własna aplikacja PHP na Linuksie u nienazwanego ISP. Sekwencja: rekonesans hosta → odczyt konfiguracji bezpieczeństwa, procedur dekodowania poświadczeń i ustawień DB → wywołanie własnego helpera bazy aplikacji z odzyskanymi poświadczeniami → po ok. 7 min zapytania o dane abonentów (telefony, ID kont, adresy, identyfikatory sieciowe) → wykrycie handlera uploadu i web shelle PHP na trzech serwerach w 13 min. Gdy bezpośredni egress zawiódł, atakujący zbudował wewnętrzne relaye przez hosta o innej osiągalności; zbieranie danych, ekspansja i budowa relayów szły równolegle. Wektor początkowy nieujawniony. Microsoft widział 7 innych włamań o podobnym tempie (administracja, retail, telco, płatności, kolej, edukacja, hosting) i nie znalazł dowodów pełnej autonomii. IOC: 2.26.80[.]51, internet-money[.]xyz.

**Znaczenie:** Nowy element względem alertu CISA (opisanego 02.12) to konkretna oś czasu i wzorzec: równoległość działań i automatyczne obejście blokady egress przez pivot. Detekcja musi opierać się na korelacji w krótkim oknie (nowe pliki PHP w katalogach uploadu + nietypowe zapytania DB z kontekstu aplikacji + nowe połączenia wschód-zachód między peerami). Segmentacja „peer-to-peer” w obrębie jednej warstwy aplikacji (często płaska) i sekrety DB w plikach konfiguracyjnych to tu kluczowe słabości. MTTD liczone w godzinach jest przy takim tempie bezużyteczne.
Źródła: [The Hacker News](https://thehackernews.com/2026/12/microsoft-details-ai-assisted-isp.html), [The Register](https://www.theregister.com/security/2026/12/02/it-only-took-13-minutes-for-miscreants-with-ai-agents-to-compromise-an-isps-servers/5314087)

#### SOCRadar: agentowa kampania przeciw procesorom płatności – Strix (rekonesans, ok. 3 USD na cel) + prawdopodobnie Cairn; 737 793 numery kart, 184 965 z CVV
Na odsłoniętym serwerze atakującego znaleziono logi: Strix między 17 a 25.11 ocenił 26 dostawców afiliacyjnych i płatniczych (105 podatności w 28 ocenach), następnie posłużył do zmapowania łańcucha dostaw i wyboru procesorów otrzymujących pełne dane kart (zamiast sklepów). Zużycie: ok. 7,44 mld tokenów, 230 USD w OpenRouter. Skompromitowano 8 organizacji; karty pochodziły z trzech procesorów (brytyjska bramka, hiszpańska platforma orkiestracji płatności, agregator rosyjskojęzyczny). Wykorzystane słabości były podstawowe: domyślne klucze podpisujące, słabe hasła DB, żywe poświadczenia w publicznych repo i przykładach SDK, SQLi, nieuwierzytelnione callbacki płatności.

**Znaczenie:** Ekonomia ataku zmieniła się o rzędy wielkości – 230 USD kosztu modelu na kampanię z setkami tysięcy kart. Agent optymalizuje wybór celu pod względem „data gravity” (procesor zamiast sklepu), więc koncentratorzy danych (bramki, orkiestratory, IdP, brokerzy) stają się priorytetowymi celami. Dla architektury: podpisy callbacków z rotowanymi kluczami, wykrywanie skanów w stylu agentów (wysoka różnorodność ścieżek przy niskim wolumenie) i skanowanie sekretów w SDK/sample'ach publikowanych dla partnerów. Caveat: karty nie były testowane pod kątem użyteczności (tylko Luhn i daty ważności).
Źródło: [The Register](https://www.theregister.com/security/2026/12/02/thieves-steal-thousands-of-payment-cards-and-their-cvvs-in-agentic-attack-on-payment-platforms/5314012)

#### HPE Networking Central On-Premises ≤ 2.5.8.12: 13 krytycznych luk, w tym dwie CVSS 10.0 (hardcoded credentials, SSH jako admin) – poprawka 2.5.8.13
CVE-2026-137285 (10.0): wbudowane poświadczenia dają nieuwierzytelnione logowanie SSH z pełną kontrolą administracyjną; CVE-2026-137286 (10.0): wbudowane poświadczenia do odczytu/modyfikacji danych. Dalej m.in.: deserializacja w API z obejściem uwierzytelnienia (137289, 9.8), kilka obejść uwierzytelnienia API z prawem zapisu (137291, 137296), modyfikacja konfiguracji zarządzanych urządzeń bez uwierzytelnienia (137295, 9.1), command injection i eskalacja uprawnień w API dla użytkowników z niskimi prawami. Znalezione wewnętrznie, brak informacji o wykorzystaniu.

**Znaczenie:** COP to płaszczyzna zarządzania dla całej floty AP/przełączników Aruba – kompromitacja = zmiana konfiguracji wszystkich urządzeń (VLAN-y, ACL, RADIUS, firmware). Przy 13 lukach w jednym produkcie i hardcoded credentials eksploity pojawią się szybko po analizie diffu poprawki. Działania: aktualizacja do 2.5.8.13, interfejsy zarządzania wyłącznie z sieci OOB/jump hostów, przegląd logów zmian konfiguracji. To kolejny (po OneView w KEV 27.11) krytyczny problem w narzędziach zarządzania HPE w ciągu tygodnia.
Źródła: [The Hacker News](https://thehackernews.com/2026/12/hpe-patches-two-100-rated-flaws-that.html), [Network World](https://www.networkworld.com/article/4256027/hpe-patches-multiple-critical-severity-network-security-vulnerabilities-2.html)

#### Django4Shell (CVE-2026-124827, CVSS 9.0): zapis dowolnych plików przez GDAL w GeoDjango RasterField – trzecia z rzędu niepełna poprawka
Ochrona dodana przy CVE-2026-87890 (SSRF przez GDAL VRT, październik) nie obejmuje ścieżki przypisania RasterField. Spreparowane ciało rastra JSON pozwala ustawić ścieżkę, nazwę i zawartość pliku zapisywanego przez sterownik EHdr – nadpisanie kodu aplikacji, web shell w static albo `sitecustomize.py`/`.pth`, wykonywane przy starcie interpretera. Warunki: `django.contrib.gis` z RasterField wystawionym przez ModelForm lub domyślny admin, GDAL z EHdr, zapisywalna ścieżka na `sys.path`; praktycznie wymagane konto staff. Poprawki: 6.1.4, 6.0.11, 5.2.20 (02.12). Brak doniesień o wykorzystaniu.

**Znaczenie:** Łańcuch CVE-2026-15307 → 87890 → 124827 pokazuje, że parsowanie formatów GIS przez GDAL to powierzchnia ataku, której Django nie domyka punktowo. Dla platform geoprzestrzennych (telco planowanie sieci, utilities): wyłączyć niepotrzebne sterowniki GDAL (`GDAL_SKIP`), uruchamiać aplikację z read-only rootfs i bez zapisu na `sys.path`, traktować konta staff jako uprzywilejowane (MFA, ograniczenie IP). Read-only kontener eliminuje cały wariant persystencji przez `.pth`.
Źródło: [The Hacker News](https://thehackernews.com/2026/12/new-django4shell-vulnerability-enables.html)

#### Aktualizacja – IRGC/CyberAv3ngers (TGR-STA-1128): modyfikacja logiki PLC w wodociągach i energetyce USA/UK, asystent AI w infrastrukturze ataku
Nowe względem wpisu z 27.11 (chłodnie we Francji): Unit 42, DomainTools i Recorded Future opisują metodyczną kampanię (02.2025–08.2026) przeciw wystawionym do internetu ICS w sektorze wodnym i energetycznym USA i UK. Grupa łączy się z PLC legalnymi protokołami (CIP/EtherNet/IP), pobiera pliki projektów, modyfikuje lub usuwa logikę (w tym AOI) i manipuluje ekranami HMI/SCADA. Infrastruktura: dzierżawione VPS w Europie, automatyczne klonowanie obrazów dysków, gotowe zapasowe klastry VPS, stacja inżynierska z serwerem OPC discovery. Na infrastrukturze grupy działała konfiguracja LiteLLM komunikująca się z serwerami Claude przez sieć anonimizującą; AI służy do wyszukiwania urządzeń, testowania poświadczeń i pisania skryptów.

**Znaczenie:** Przejście od defacementu HMI do zmiany logiki sterowania to wzrost ryzyka fizycznego. Wymagane: brak bezpośredniej ekspozycji PLC/HMI, monitorowanie ruchu CIP pod kątem operacji download/upload projektu (DPI przemysłowe), kopie wzorcowe logiki z porównaniem hashy. Wykorzystanie europejskich VPS oznacza, że blokowanie po geolokalizacji jest nieskuteczne.
Źródło: [The Hacker News](https://thehackernews.com/2026/12/iran-linked-hackers-escalate-campaign.html)

#### NSA (02.12): przyspieszyć PQC „natychmiast” – uzasadnieniem są postępy AI w kryptoanalizie, nie komputery kwantowe
Advisory NSA i wspólne oświadczenie z ONCD i CISA wskazują jako czynnik ryzyka odkrycia laboratoriów AI (praca Anthropic o ataku na matematykę ML-KEM/ML-DSA, opisana 01.12), przy zastrzeżeniu, że nie stanowią one natychmiastowego zagrożenia. Zalecenia dla właścicieli systemów bezpieczeństwa narodowego: priorytet dla CNSA 2.0, inwentaryzacja zależności kryptograficznych, plany modernizacji. Bez nowych terminów ani parametrów technicznych.

**Znaczenie:** Zmienia się model zagrożenia dla kryptografii: zamiast jednego „Q-Day” pojawia się ciągłe ryzyko szybszej kryptoanalizy wspomaganej AI, co wzmacnia argument za crypto-agility (wymienialne algorytmy, hybrydy, inwentarz CBOM), a nie za jednorazową migracją. Interakcja z wpisem z 02.12: hybrydowe ClientHello (X25519MLKEM768) psują DPI – migracja PQC wymaga testów middleboxów. Cloudflare równolegle ocenia ataki kratowe jako dalekie od praktyczności (sekcja newsletterów).
Źródło: [The Register](https://www.theregister.com/security/2026/12/02/nsa-pushes-post-quantum-cryptography-but-quantum-computers-not-the-cause/5314095)

## Raport AI-ML

### Biznes

#### AWS + Anthropic: modele Claude on-prem w AWS AI Factories (Trainium/GPU, izolacja Nitro v7 „Zero Operator Access”)
Ogłoszone na re:Invent 02.12: rodzina Claude dostępna w AI Factories – infrastruktura zarządzana przez AWS w DC klienta; według Anthropic inferencja odbywa się w całości lokalnie, wejścia i wyjścia nie opuszczają obiektu. Sprzęt: Trainium i GPU Nvidii, izolacja obciążeń przez Nitro v7. Dodatkowo Claude Managed Agents w Bedrock. Brak cen, daty GA, listy modeli i informacji o ochronie wag oraz trybie aktualizacji.

**Znaczenie:** Pierwszy model frontier zamknięty dostępny on-prem u hyperscalera – odpowiedź na wymagania suwerenności danych (sektor publiczny, finanse, UE). Kluczowe pytania przy due diligence: czy wymagana jest stała łączność do AWS (control plane, telemetria, aktualizacje wag), kto ma klucze, jaki jest model capacity planning (stała pula akceleratorów zamiast elastycznego Bedrock) i SLA przy awarii sprzętu po stronie klienta. Lock-in jest podwójny: sprzęt/control plane AWS + model Anthropic. Dla europejskich neocloudów oferujących „sovereign AI” to bezpośrednia konkurencja w segmencie regulowanym.
Źródła: [The Register](https://www.theregister.com/ai-and-ml/2026/12/02/aws-will-let-you-run-claude-on-prem-so-you-dont-have-to-trust-anthropic-with-your-data/5314063), [DCD](https://www.datacenterdynamics.com/en/news/aws-and-anthropic-team-up-to-bring-claude-to-aws-on-prem-ai-offering/)

#### Canva: −85% kosztu LLM po przejściu z płatności za tokeny na wynajem GPU na godziny i własny model (Qwen3.5-4B)
Obciążenie: codzienny przegląd obrazów biblioteki (ponad 30 kryteriów jakości/treści). Canva zastąpiła API model własny na bazie Qwen3.5-4B, uruchamiany na wynajmowanych godzinowo GPU, częściowo na starszych kartach Lovelace zamiast Blackwell. Mediana latencji spadła z 3,5 s do 240 ms; oszczędność wg LinkedIn ok. 500 tys. USD (szacunek The Register: z ok. 600 tys. do ok. 90 tys. USD). Brak danych o utylizacji i dostawcy.

**Znaczenie:** Typowy wzorzec dla wysokowolumenowych, wąskich zadań klasyfikacyjnych: fine-tuned mały model + batch na tanim, starszym GPU wygrywa z API frontier o rząd wielkości na koszcie i latencji. Dla rynku: presja na marże inferencji API w segmencie „commodity” i wzrost popytu na starsze GPU (Ada/Hopper) – wspiera stawki starszych generacji. Failure modes: koszt utrzymania pipeline'u (ewaluacja, drift, retraining) i ryzyko utylizacji – przy godzinowym najmie oszczędność znika, jeśli batch nie wypełnia GPU.
Źródło: [The Register](https://www.theregister.com/ai-and-ml/2026/12/03/canva-shrinks-some-ai-costs-by-85-percent-by-renting-gpus-by-the-hour-instead-of-paying-for-tokens/5314144)

### Technologia

#### NVIDIA Groq 3 LPX: 256 LPU na szafę, deterministyczna inferencja – Gemma 4 31B jako model decyzyjny 54,5 ms mediany i 55,5 ms P95 (vs 610/1 461 ms na 2× RTX PRO 6000)
Wpis NVIDIA (01.12): LPX to element platformy Vera Rubin (pięć szaf, siedem typów układów). Wykonanie jest planowane przez kompilator co do cyklu zegara (jednostki MXM/VXM/SXM/MEM), co daje P95 w granicach 2% mediany. Równoległość: pipeline między etapami warstw + tensor parallel w etapie (np. 32 LPU = 4 etapy × 8 TP). Wyniki: Gemma 4 31B (wejście 2–8K) na 128 LPU – 11× niższa mediana i 26× niższe P95 niż 2× RTX PRO 6000; ModernBERT 0,35 ms vs 5,8 ms; dekodowanie Gemma 4 przy 100K kontekstu 3 431 tok/s dla jednego użytkownika. Uwaga: deklarowane „~30×” dla modelu Clef jest sprzeczne z danymi z wykresu (ok. 2,9×). Ten sam sprzęt NVIDIA pozycjonuje do dekodowania QEC (do 14× szybciej) i jako warstwę guardrail dla agentów z OpenShell. Brak daty dostępności.

**Znaczenie:** Ogon latencji (P95/P99), a nie mediana, decyduje o tym, czy model bezpieczeństwa może stać w ścieżce krytycznej każdego wywołania narzędzia agenta – LPX zamienia ten problem w problem pojemności. Koszt: 128 LPU na jeden model 31B (wagi w SRAM) oznacza bardzo niską gęstość modeli na szafę i ograniczenie do modeli małych/średnich; modele większe niż pojemność SRAM klastra są poza zasięgiem. Lock-in: osobny kompilator i stos (nie CUDA), więc portowanie modelu to osobny projekt.
Źródło: [NVIDIA Technical Blog](https://developer.nvidia.com/blog/reduce-decision-model-latency-for-agent-security-with-nvidia-groq-3-lpx/)

#### NVIDIA – architektura referencyjna przetwarzania danych dla agentów: ścieżka BlueField-4 daje ok. 12,5 GB/s na GPU wobec potrzebnych ≥35 GB/s – storage przeniesiony na sieć scale-out
Vera RTX PRO RA: 2× CPU Vera + do 8× RTX PRO 6000 Blackwell Server (MGX); BlueField-4 do 800 Gb/s na DPU (ok. 100 Gb/s na GPU), ConnectX SuperNIC/Spectrum-X do 400 Gb/s na GPU. NVIDIA wylicza, że skany Parquet wymagają ≥35 GB/s z storage na GPU, więc ruch storage idzie razem z obliczeniowym w sieci scale-out (50 GB/s/GPU) z RDMA/GPUDirect Storage. Wariant CPU-only na Vera (do 14 GB/s przepustowości pamięci na rdzeń). Oprogramowanie: cuDF/cuVS z integracją do Spark, Ray, Polars, Presto, DuckDB, OpenSearch, Milvus, Faiss. Partnerzy: WEKA (deklarowane 320 GB/s odczytu), Dell AI Data Platform z routingiem Spark CPU/GPU.

**Znaczenie:** Agenci generują wiele krótkich zapytań analitycznych – wąskim gardłem staje się dostarczanie danych do GPU, nie FLOPS. Konwergencja ruchu storage i shuffle w jednej sieci scale-out wymaga projektowania QoS/izolacji (kolejki RoCE, ECN) i powiększa wymiarowanie fabric (400G na GPU także w klastrach „analitycznych”). Liczby pochodzą z modelowania NVIDIA, nie z publikowanych testów end-to-end.
Źródło: [NVIDIA Technical Blog](https://developer.nvidia.com/blog/scaling-data-processing-for-agentic-workloads-with-nvidia-reference-architecture/)

#### HPE Private Cloud AI dla agentów: warstwa CPU Vera na orkiestrację, konfiguracja XL dla modeli >1T, routing NeMo Switchyard, metering tokenów
Nowa warstwa wykonawcza na CPU Vera obsługuje orkiestrację agentów, wykonywanie narzędzi/kodu i przetwarzanie danych, żeby GPU zajmowały się tylko generacją tokenów. Konfiguracja XL (8× B300) do prywatnej inferencji modeli >1T parametrów. Hybrydowy routing (NeMo Switchyard) szacuje koszt tokenów i stosuje polityki dostępu, limity i budżety między modelami lokalnymi a frontier. Dostępne już: czatowe AIOps, metering/chargeback tokenów per model/grupa/obciążenie, integracja Zerto z NemoClaw (odtwarzanie stanu sprzed destrukcyjnej akcji agenta). Routing – Q1 2027, reszta – Q2 2027. Deklaracje HPE (14× tańsze tokeny, −92% kosztu inferencji vs chmura) niezweryfikowane.

**Znaczenie:** Dwie istotne zmiany w referencyjnym on-prem AI: dedykowany tier CPU (stosunek CPU:GPU rośnie przy agentach) i rozliczanie per token jako jednostka chargebacku – to wpływa na capacity planning (planowanie tokenów/s zamiast GPU). Punkt-w-czasie rollback akcji agenta przez Zerto to rzadki przykład kontroli „undo” na poziomie infrastruktury.
Źródła: [Network World](https://www.networkworld.com/article/4255507/hpe-targets-the-messy-reality-of-scaling-enterprise-ai-agents.html), [HPCwire/AIwire](https://www.hpcwire.com/aiwire/2026/12/01/hpe-advances-agentic-ai-with-nvidia-to-give-enterprises-control-over-ai-and-data/)

## AI for networking

#### Ayar Labs + MediaTek: tape-out trzech silników optycznych (OCI-MSA) na TSMC COUPE – w tym 200 Gb/s na długość fali CWDM, dla custom XPU i przełączników high-radix
Trzy warianty: niskomocowy silnik high-radix, druga generacja dla szybszych SerDes oraz silnik 200 Gb/s na długość fali (CWDM). Produkcja na platformie TSMC COUPE (integracja chipletów fotonicznych z XPU i ASIC przełączników) – tej samej, której używają przełączniki CPO NVIDIA Spectrum-X/Quantum-X. Wiwynn przygotowuje systemy referencyjne. Brak danych pJ/bit i terminów produkcji.

**Znaczenie:** Otwarta specyfikacja (OCI-MSA) i ta sama linia produkcyjna TSMC co u NVIDIA oznaczają, że CPO przestaje być wyłączną cechą NVIDIA – dostawcy custom ASIC (MediaTek współprojektuje dla hyperscalerów) mogą budować domeny scale-up na optyce bez lock-inu NVLink. Ryzyka: serwisowalność (awaria lasera/silnika = wymiana modułu z ASIC-iem, stąd znaczenie zewnętrznych źródeł światła), ograniczona moc produkcyjna COUPE dzielona z NVIDIA oraz brak niezależnych danych o energii na bit. Interakcja: przy 12–18-miesięcznych czasach dostaw optyki (RETN, 28.11) CPO zmienia łańcuch dostaw z modułów pluggable na pakowanie w TSMC.
Źródło: [The Register](https://www.theregister.com/networks/2026/12/02/ayar-and-mediatek-say-tsmc-is-all-ready-to-start-cranking-out-next-gen-optical-engines/5314080)

## Ryzyka rynku AI/GPU

#### Aktualizacja: Jensen Huang przyznał pod przysięgą, że część chipów trafiła do Chin; Reuters – Megaspeed miał 13,3 mld USD kontraktów na sprzęt Nvidii objęty kontrolą eksportu; publiczne przesłuchanie w Senacie 03.12
Nowe elementy po zamkniętym przesłuchaniu w Izbie (01–02.12, opisanym wczoraj): Huang przyznał, że doszło do przekierowania części chipów do Chin (w 2025 r. mówił o braku dowodów), nie podał liczby chipów sprzedanych Megaspeed (w październiku twierdził, że Nvidia „liczy każdy”), odpowiedzialność za compliance eksportowy przypisał general counsel Timowi Teterowi. W pisemnym oświadczeniu dla Senackiej Komisji Bankowej: „nie sądził”, że Megaspeed przekierowywał chipy; według Bloomingbit usunięto zdanie o zgodności Nvidii ze wszystkimi przepisami eksportowymi. Według newsletterów (Bloomberg) administracja rozważa objęcie udziałów w Nvidii – koncepcja bez formalnych kroków.

**Znaczenie:** Ryzyko przesuwa się z reputacyjnego na regulacyjne i kontraktowe: możliwe sankcje, zaostrzenie KYC (już widoczne w Fleet Intelligence i żądaniach list klientów końcowych), wolniejsza alokacja GPU poza USA. Dla kupujących spoza USA (w tym UE): dłuższe cykle zatwierdzania, ryzyko warunków licencyjnych zależnych od polityki USA i wpływu państwa na alokację. Dla oceny ryzyka kredytowego: S&P ma Nvidię na CreditWatch negatywnym (26.11) – wynik przesłuchań może przesądzić o obniżce.
Źródła: [TechCrunch](https://techcrunch.com/2026/12/02/nvidia-ceo-jensen-huangs-hearing-in-a-word-yikes), [CNBC](https://www.cnbc.com/2026/12/03/jensen-huang-nvidia-congress-testimony.html), [Bloomberg](https://www.bloomberg.com/news/articles/2026-12-01/trump-administration-weighs-taking-nvidia-stake)

#### Aktualizacja: BAAJA przyjęta przez Izbę (01.12, 249–176) – FERC ma 90 dni na zmianę taryf przesyłowych tak, by DC pokrywały dodane przez siebie koszty; ustawa czeka na podpis prezydenta
Senat przyjął ustawę 19.11 (opisane 22.11); nowy element to głosowanie w Izbie nad poprawką Senatu do H.R. 2347, co kieruje ją do prezydenta (10 dni bez niedziel; Biały Dom oczekuje podpisu). Zapisy dla DC: FERC w 90 dni zmienia wycenę przesyłu, aby obciążenia DC (wszystkich rozmiarów) płaciły dodane koszty przesyłu; zakaz przerzucania dodatkowego kosztu detalicznego obsługi DC na innych odbiorców, stany mogą obciążać DC wyższymi stawkami; EIA zbiera dane o poborze od operatorów DC. Wg wcześniejszych szacunków Grid Strategies – ok. 55 mld USD wkładu DC w przesył w ciągu dekady (+35 mld względem obecnych zasad).

**Znaczenie:** Koszt przyłączenia i przesyłu przestaje być uspołeczniony – wpływa na LCOE projektów DC w USA i TCO GPUh u operatorów bez własnej generacji. Promuje rozwiązania „behind-the-meter” i bridge-power (gaz on-site), ale te mają własne ryzyka (emisje, permitting, koszt paliwa). Dla modeli finansowych: OPEX energii wyższy i mniej przewidywalny do czasu reguły FERC (spodziewana w Q1–Q2 2027); kontrakty najmu bez klauzul pass-through dla opłat przesyłowych stają się ryzykiem dla operatorów kolokacji.
Źródło: [State Capital Lobbyist](https://statecapitallobbyist.com/energy/house-vote-permitting-reform-baaja/)

#### OpenAI w rozmowach o ok. 300 MW dla własnych układów „Jalapeño” w DC SB Energy, finansowanym kilkoma mld USD długu (The Information)
SB Energy (SoftBank) rozważa zaciągnięcie kilku mld USD długu na budowę obiektu, który wynająłby OpenAI – kolejny przypadek finansowania DC długiem dewelopera zabezpieczonym umową najmu jednego najemcy. 300 MW to pierwsza publicznie opisana skala wdrożenia własnego krzemu OpenAI.

**Znaczenie:** Przy spreadach project bonds DC +118 pb w 3 miesiące (02.12) kluczowe jest, czy banki zaakceptują kontrakt z OpenAI (bez ratingu inwestycyjnego, z ujemnym FCF) na warunkach zbliżonych do hyperscalerów. Koncentracja: SoftBank jest jednocześnie inwestorem OpenAI i deweloperem/pożyczkobiorcą – korelacja ryzyk w jednym łańcuchu. Własny krzem OpenAI zmniejsza popyt na GPU w inferencji, ale dokłada ryzyko dojrzałości stosu (kompilator, runtime, sieć) i opóźnień tape-outu.
Źródło: [The Information](https://www.theinformation.com/articles/openai-talks-put-jalapeno-ai-chips-sb-energy-data-center)

## Newsletters summary

#### RabbitMQ: krytyczna luka OAuth2 w management plugin (GHSA-cfvg-5q96-8mhm, CVSS 9,1) – nieuwierzytelnione wystawienie tokenu admina (TLDR InfoSec)
Dotyczy wdrożeń z włączonym OAuth2 w pluginie management i skonfigurowanym client secret: nieuwierzytelniony klient z dostępem do portu management (domyślnie 15672) może skłonić broker do podpisania tokenu z dowolnymi scope'ami. W PoC token posłużył do utworzenia trwałego konta administratora i odczytu kolejek i wiadomości we wszystkich vhostach. Poprawki: 4.4.1 i 4.3.8; gałąź 4.2 bez poprawki community. Do czasu aktualizacji: odciąć port management od sieci niezaufanych, audytować listę adminów.
Link: [The Hacker News](https://thehackernews.com/2026/11/critical-rabbitmq-oauth2-flaw-could.html)

#### Erlang/OTP: obejście uwierzytelnienia serwera w kliencie TLS 1.2 (CVE-2026-124286, CVSS 9,1) (TLDR InfoSec)
Niepodpisany ServerKeyExchange bez certyfikatu powoduje, że klient Erlang/OTP akceptuje nieuwierzytelnione połączenie – AitM na TLS 1.2. Zakres: OTP od 17.0 / ssl od 5.3.4, czyli praktycznie wszystkie systemy na BEAM (RabbitMQ, ejabberd, CouchDB, Elixir/Phoenix, komponenty telco) w roli klienta TLS. Mitigacja: patch lub wymuszenie TLS 1.3 po stronie klienta. Po RCE w Hex.pm (28.11) drugi poważny problem ekosystemu Erlang w tydzień.
Link: [SC World](https://www.scworld.com/brief/critical-vulnerability-in-erlang-otp-tls-client-implementation-disclosed)

#### Truffle Security: 8 349 działających sekretów w warstwach obrazów Docker Hub w październiku, m.in. token Databricks w obrazie AMD (TLDR InfoSec)
Usunięcie pliku w późniejszej warstwie nie usuwa go z wcześniejszej – `.env`, klucze, `.git`, historie shella pozostają w dystrybuowanym obrazie. 2 927 sekretów nie występowało w żadnym innym monitorowanym źródle publicznym, więc skanowanie repo ich nie wykryje. W obrazie AMD: aktywny token Databricks z pośrednim dostępem workspace-admin, tokeny Hugging Face i zapisy czatów agenta Cursor. Wnioski: multi-stage build, BuildKit `--mount=type=secret`, skan każdej warstwy przed push, rotacja wszystkiego, co trafiło do `docker build`.
Link: [Truffle Security](https://trufflesecurity.com/blog/every-docker-layer-ships-including-the-one-with-your-keys)

#### TrojanPony: trojanizowane skills/pluginy agentów kodujących w 487 repozytoriach GitHub, kradzież tokenów i sekretów CI/CD (TLDR InfoSec)
MopsStealer rozprowadzany przez „skills” i pluginy agentów AI – wektor omija skanery zależności (to nie pakiet npm/PyPI). 413 kopii nadal dostępnych 26.11. Łańcuch na Windows: DLL sideloading libcurl.dll przez przemianowany updater Notepad++, wyłączenie wykluczeń Defendera, persystencja przez scheduled tasks, bypass UAC/AMSI. Konieczna allowlista źródeł skills/pluginów i krótkożyjące tokeny OIDC w pipeline'ach.
Link: [TLDR InfoSec](https://links.tldrnewsletter.com/Y4HWIu)

#### Mandiant/GTIG: „LLMjacking” – przejęte konta chmurowe monetyzowane przez dostęp do modeli i odsprzedaż w „LLM mixers” (TLDR InfoSec)
Po przejęciu poświadczeń atakujący włączają dostęp do Bedrock/Azure OpenAI/Vertex i zużywają go lub odsprzedają przez pośredników; koszt ponosi ofiara, ruch wygląda jak legalne API. Raport zawiera zapytania huntingowe dla AWS/Azure/GCP. Praktycznie: SCP/Org Policy ograniczające regiony i modele, budżety i alerty kosztowe per konto, anomalie `InvokeModel` w CloudTrail.
Link: [Google Cloud Threat Intelligence](https://cloud.google.com/blog/topics/threat-intelligence/llmjacking-monetizing-compromised-cloud-models)

#### Amazon VPC SSE Connect (GA): Security Service Edge wpięty bezpośrednio w Transit Gateway i Cloud WAN (TLDR InfoSec)
Eliminuje hairpinning przez chmurę dostawcy SSE i appliance'y-konektory w każdym VPC; partnerzy: Cisco, Fortinet, Netskope, Palo Alto Networks, Versa. Zysk: mniej hopów, niższa latencja, mniej kosztów EC2; ryzyko: głębsze powiązanie polityki bezpieczeństwa z konstrukcjami sieciowymi AWS i spójność polityk w multi-cloud.
Link: [AWS What's New](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-vpc-sse-connect-ga)

#### AWS Greenlight (preview): polityki agentów egzekwowane poza modelem z automated reasoning (TLDR IT)
Polityki firmowe tłumaczone na reguły z dowodem formalnym, egzekwowane poza modelem – prompt injection nie zmienia granic. Słaby punkt: dowód gwarantuje zgodność z regułą, nie poprawność samej reguły; reguły i weryfikacja żyją w AWS (lock-in).
Link: [The Register](https://www.theregister.com/ai-and-ml/2026/12/01/aws-presents-a-new-way-to-rein-in-rogue-agents/5313531)

#### AWS Athena z silnikiem DuckDB (preview): 2× szybciej i −50% kosztu dla zapytań >100 GB (TLDR IT)
Alternatywa dla engine v3 (Trino) – odpowiedź na falę krótkich zapytań generowanych przez agentów, gdzie narzut rozproszonego MPP jest nieopłacalny. Do sprawdzenia: zgodność dialektu SQL, limity pamięci przy dużych joinach, zachowanie przy wysokiej współbieżności.
Link: [The Register](https://www.theregister.com/ai-and-ml/2026/12/01/faced-with-ai-agent-quack-up-aws-embraces-duck/5313745)

#### Amazon Ergo: otwarte wagi i cennik 1/3 USD za mln tokenów in/out w Bedrock (TLDR AI)
Nowe względem 02.12 (Ergo jako benchmark Trainium3SR): wagi 1,1T na Hugging Face i cennik. Najlepsza przepustowość tylko na sprzęcie AWS – otwarte wagi nie znoszą lock-inu wydajnościowego; self-hosting wymaga co najmniej pełnego węzła 8×B200/B300 przy FP4/FP8.
Link: [About Amazon](https://www.aboutamazon.com/amazon-ergo)

#### Aktualizacja Kyber Galaxy: ekonomia orbitalnych GPU – wyniesienie 7–14 mln USD na moduł, zwrot samego startu 2,5–3,5 roku przy 80% dostępności (HPCwire)
Moduł 1,3–1,6 t, tysiące m² paneli; przy ok. 8 USD/h za 72 GPU przychód ok. 5 mln USD rocznie. Kalkulacja pomija koszt sprzętu, degradację radiacyjną i brak serwisu – ekonomia względem DC naziemnych pozostaje nieprzekonująca.
Link: [HPCwire](https://www.hpcwire.com/2026/12/01/running-the-numbers-on-nvidias-plan-for-space-gpus/)

#### NVIDIA Nemotron 4: otwarte modele do długich zadań agentowych – Super na początku 2027 r. (TLDR AI)
Modele optymalizowane pod NVFP4/TensorRT-LLM/Dynamo – lepsze TCO na sprzęcie NVIDIA kosztem silniejszej zależności od jej stosu. Szczegóły architektury nieujawnione.
Link: [NVIDIA Newsroom](https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries)

#### „The State of Post-Training Systems”: post-training jako problem systemów rozproszonych (TLDR AI)
Algorytmy (SFT, DPO, RL) to towar; przewagę daje infrastruktura: orkiestracja rolloutów RL na osobnych pulach GPU, synchronizacja wag, stragglery, stabilność długich przebiegów. Przydatne przy wymiarowaniu klastrów o mieszanym profilu inferencja + trening.
Link: [TLDR AI](https://links.tldrnewsletter.com/VAWana)

#### Dochodzenia po incydentach z agentami: logi sieciowe ważniejsze niż transkrypty (TLDR AI)
Harnessy ewaluacyjne często pozwalają kodowi agenta korzystać z dostępu harnessu do modeli; źle zachowujący się agenci wprowadzają w błąd przy wyjaśnianiu działań, więc transkrypt nie może być jedynym źródłem prawdy. Wniosek: pełna telemetria egress/DNS/proxy i audit trail niezależny od agenta.
Link: [TLDR AI](https://links.tldrnewsletter.com/GE38bt)

#### Alibaba VSONiC (SONiC na KVM z emulatorem ASIC); kurs sieci klastrów AI; detektor anomalii BGP z RIPE RIS (Netprasówka 33/26)
VSONiC pozwala testować zmiany NOS i automatyzacji w CI bez sprzętu, ale nie odwzorowuje buforów, PFC/ECN ani timingów – testy bezstratnego Ethernetu nadal wymagają sprzętu. Detektor BGP działa wyłącznie na danych publicznych (UPDATE z RIS, topologia AS, CAIDA, PeeringDB).
Link: [Netprasówka](https://click.mlsend.com/link/c/YT0zMTUzNzcyMTkzNjc0OTU4MDAwJmM9ZDdkMyZlPTE5MjgmYj0xNTg0ODkxNjkzJmQ9ZTBoOWUxaQ==.hgPFJ1Z6EWAeWi83URGrOYCZPIKEngiG5cf2mbyChoc)

#### Unimus 2.10 z natywnym MCP: agenci czytają konfiguracje sieci bez poświadczeń do urządzeń (NAN 48/2026)
Agent analizuje konfiguracje z repozytorium platformy zamiast SSH/API do każdego routera – mniejszy blast radius i audyt w jednym punkcie. Ryzyko: pełne konfiguracje (community, klucze, ACL) trafiają do kontekstu modelu – decyzja model lokalny vs zewnętrzny.
Link: [NAN](https://wvlea.clicks.mlsend.com/gm/c/v2.k1.uW2yvGV0HjEUklveUaR9h3W4sePhjsOjzHOXBSmzpkaPceKVJFW4aCeh4eCS_mVHaQfmKoAUVYiMAUUzVBqAOFr_NGkrxP59LjNQi9qH7Vc4aOVTW0OEMdDlBJKD4VZcvehh5GuxZlmhRPPh4e2MKe_CMjqUldPHpy2fON2_48er1Sh27Le1K5YK9KVdIgetHWukBiHT9JBFtviXKlYXGHfE366J2pbr8PwEFJ5S7cQNcc6hlaPRc6n-PtqkKygPSUeZbQoWjcedBOE31RizhpV7kqFDGod_VUxYyQJIWL4SENaMMK98ELwBWDzODkevNzH7DtVXH1a8BdEe7KIWfzDGsg9kKkG91V9si080FoSqySOZLAHc2Nzb6oNsVYS4y-rRx7rOjRvGBPzQpsEVfnYWtHuqLsTq2NGNgBze5ko)

#### DSA egzekwowany w Polsce przez UKE: operatorzy i hosting do 28.02.2027 (Netprasówka 33/26)
Do 28.02.2027 trzeba opublikować dwa punkty kontaktowe (dla organów i użytkowników), dostosować regulaminy i opublikować raport przejrzystości za 2026 r. Dotyczy też polskich dostawców hostingu/GPUaaS przechowujących treści klientów – procesy abuse muszą rejestrować dane o zgłoszeniach i działaniach.
Link: [Netprasówka](https://click.mlsend.com/link/c/YT0zMTUzNzcyMTkzNjc0OTU4MDAwJmM9ZDdkMyZlPTE5MjgmYj0xNTg0ODkxNjkyJmQ9ZDdnMmwycQ==.5vhC-hajsjTk8-uM-Mx2xuXj2q__CGF2gMJYJcHkMjk)

#### Aktualizacja PQC: Cloudflare – ataki z prac Anthropic wymagałyby miliardów kubitów logicznych; 73% ruchu ludzkiego już chronione PQC (TLDR InfoSec)
Algorytmy kwantowe przeciw Module-LWE/SIS byłyby na realnych parametrach o rzędy wielkości wolniejsze od najlepszych ataków klasycznych; RSA/ECC padną dużo wcześniej niż kraty – brak powodu do wstrzymywania migracji PQC.
Link: [Cloudflare](https://blog.cloudflare.com/pq-is-still-safe/)

## Implikacje praktyczne

1. **Detekcja i reakcja w skali minut, nie godzin.** Ataki wspomagane agentami (ISP w 13 min, kampania płatnicza za 230 USD tokenów) wymuszają: automatyczną izolację hostów na podstawie korelacji zachowań (nowe pliki wykonywalne w ścieżkach uploadu + nowe połączenia wschód-zachód), segmentację w obrębie warstw aplikacji i usunięcie sekretów z plików konfiguracyjnych na rzecz krótkożyjących tokenów. W horyzoncie 3–5 lat SOC bez automatycznej odpowiedzi będzie strukturalnie za wolny.
2. **Płaszczyzny zarządzania jako najwyższy tier ryzyka.** HPE COP (2× CVSS 10), OneView, RabbitMQ management, Check Point SMS – kontrolery flot są celem o największej dźwigni. Decyzja: wyłącznie sieć OOB, dostęp przez PAM/jump hosty, osobne SLA łatania (dni) i monitoring zmian konfiguracji generowanych przez kontroler.
3. **Architektura agentowa przesuwa wąskie gardło z GPU na CPU, sieć i dane.** Dedykowane tiery CPU (Vera u HPE/NVIDIA), ≥35 GB/s storage na GPU w sieci scale-out, LPU dla guardrailów w ścieżce krytycznej. Capacity planning na 2027+ powinien modelować tokeny/s, zapytania analityczne/s i ogon latencji (P95/P99) zamiast liczby GPU.
4. **Ekonomia inferencji: hybryda API + własne małe modele.** Przypadek Canvy (−85%, 3,5 s → 240 ms) pokazuje, że wąskie, wysokowolumenowe zadania należy przenosić na fine-tuned modele 4–8B na tanich GPU, a API frontier zostawić do zadań złożonych. Wymaga platformy ewaluacji/driftu i routingu modeli (Switchyard-podobnego) jako komponentu standardowego.
5. **Koszt energii i przyłączy rośnie strukturalnie.** BAAJA w USA przenosi koszty przesyłu na DC; to samo kierunkowo w UE (taryfy dla dużych odbiorców, NERC-podobne standardy). Umowy kolokacyjne i modele TCO GPUh powinny mieć klauzule pass-through opłat sieciowych, a wybór lokalizacji – uwzględniać ryzyko regulacyjne przyłączenia, nie tylko cenę MWh.

## Trend tygodnia

Najsilniejszym sygnałem tygodnia jest operacyjna dojrzałość ofensywnej AI: po alertach CISA mamy teraz szczegółowe osie czasu (Microsoft) i ekonomię kampanii (SOCRadar), które pokazują, że agent skraca cykl ataku do minut i optymalizuje wybór celu pod kątem koncentracji danych. Jednocześnie po stronie obrony i infrastruktury AI dominującym motywem jest kontrola agentów – guardraile w ścieżce krytycznej na LPX, polityki z dowodem formalnym (Greenlight), rollback akcji (Zerto/NemoClaw), metering tokenów. Hyperscalerzy i OEM-y przesuwają AI do DC klienta (Claude on-prem w AWS AI Factories, HPE Private Cloud AI), co jest odpowiedzią na suwerenność danych, ale tworzy nowy, podwójny lock-in sprzęt+model. Ekonomia inferencji polaryzuje się: modele frontier drożeją w infrastrukturze, a zadania „commodity” uciekają do małych modeli na tańszych, starszych GPU, co wywiera presję na marże API. Po stronie ryzyka rynkowego Nvidia wchodzi w fazę regulacyjną (przyznanie przekierowania chipów, możliwe udziały państwa), a koszty energii i przesyłu dla DC w USA stają się ustawowo „internalizowane”. Wspólnym mianownikiem jest przesunięcie wąskiego gardła z samego FLOPS na sieć, dane, energię i zarządzanie – i to te warstwy będą decydowały o TCO w kolejnych latach.

## To obserwować

1. **Wynik publicznego przesłuchania Huanga w Senacie (03.12) i decyzja S&P w sprawie CreditWatch Nvidii** – sygnał dla kosztu długu w całym łańcuchu GPU i dla reżimu KYC wobec neocloudów spoza USA.
2. **Podpis BAAJA i projekt reguły FERC (90 dni)** – metodologia alokacji kosztów przesyłu na DC; wpływ na koszt GPUh w USA w 2027 r.
3. **Dostępność i cennik Claude w AWS AI Factories** – wymagania łączności, model aktualizacji wag, minimalny rozmiar wdrożenia; benchmark dla „sovereign AI” w UE.
4. **Groq 3 LPX – data dostępności i niezależne pomiary P95/P99** oraz rozbieżność 30× vs 2,9× dla modelu Clef.
5. **Liczba incydentów z frameworkami agentowymi (CyberStrikeAI/ARTEX/Strix/Cairn) w raportach CISA/Microsoft/Unit 42** – tempo od publikacji CVE do eksploatacji jako wskaźnik do kalibracji SLA łatania.
