# Raport Zbiorczy IT – 2026-12-05

Zakres: od edycji 2026-12-04 (07:30 Europe/Warsaw) do 2026-12-05 07:30. Pominięto fakty opisane w edycjach z 28.11–04.12; aktualizacje zawierają wyłącznie nowe elementy.

## Raport technologiczny

### Technologia

#### Azure API Management Classic (CVE-2026-139934): nieuwierzytelniony dostęp do funkcji zarządczych i odczyt sekretów; w CISA KEV od 04.12, ofiary w sektorze energetycznym Norwegii
Część funkcji zarządczych instancji APIM Classic była dostępna bez uwierzytelnienia. Atakujący mógł wykonywać operacje administracyjne, w tym odczytać Named Values, client secrets dostawców tożsamości i OIDC, subscription keys oraz tokeny do management API. Podatne są warstwy Developer, Basic, Standard i Premium (Classic). Consumption i wszystkie warstwy v2 nie są podatne. Microsoft wykrył lukę 18.11 i 19.11 wdrożył poprawkę po stronie platformy, bez działań klienta. Poprawka nie unieważnia jednak poświadczeń odczytanych wcześniej. NSM powiązał z luką ataki na Equinor i Skagerak Energi (bez wpływu operacyjnego) i informuje o ofiarach w innych krajach i branżach. CISA dodała lukę do KEV 04.12 z terminem 07.12. Niezweryfikowany wpis na Reddicie twierdzi, że ścieżka prowadziła przez przestarzałe API, które nie generowało logów widocznych dla klienta.

**Znaczenie:** To rzadki przypadek luki w usłudze PaaS, w którym łatka dostawcy nie zamyka incydentu. APIM jest zwykle magazynem poświadczeń do backendów, więc promień rażenia obejmuje wszystko za bramą (Key Vault, backendy OIDC, systemy partnerów). Działania: rotacja wszystkich sekretów przechowywanych w APIM Classic, przegląd logów systemów docelowych (nie samego APIM, bo mogą być niekompletne) od ok. 01.11, migracja do v2 lub przeniesienie sekretów do Key Vault z managed identity. Failure mode: rotacja kluczy subskrypcji bez rotacji sekretów backendów daje fałszywe poczucie zamknięcia incydentu.
Źródła: [BleepingComputer](https://www.bleepingcomputer.com/news/security/microsoft-azure-flaw-exploited-to-steal-customers-api-credentials/), [CSO Online](https://www.csoonline.com/article/4252513/attackers-exploited-an-azure-api-management-flaw-to-steal-secrets-microsoft-warns.html)

#### PingIDM CVE-2026-80325 / CVE-2026-80326 w CISA KEV (04.12) z terminem 3 dni; Acronis Backup CVE-2026-87887 (03.12)
CVE-2026-80325 (CWE-732, CVSS 9,3) pozwala uwierzytelnionemu użytkownikowi nadużyć walidacji obiektów polityk i wykonać dowolny skrypt na serwerze PingIDM. CVE-2026-80326 to obejście kontroli dostępu. CISA wymaga triage forensic, rotacji poświadczeń i sekretów dostępnych z PingIDM oraz poprawek do 07.12. Dzień wcześniej do KEV trafiła luka autoryzacji w pluginach Acronis Backup dla cPanel, WHM i Plesk (termin 17.12).

**Znaczenie:** PingIDM to silnik provisioningu tożsamości. RCE w nim oznacza możliwość tworzenia kont i nadawania uprawnień w systemach docelowych (AD, SaaS). Trzydniowy termin i wymóg forensics sugerują, że CISA widzi eksploatację po uwierzytelnieniu kontami o niskich uprawnieniach. Należy przejrzeć zmiany w politykach i skryptach IDM od listopada. Luka Acronis dotyczy głównie hostingu współdzielonego, gdzie kopie zapasowe wielu klientów są dostępne z jednego panelu.
Źródła: [CISA (Acronis)](https://www.cisa.gov/news-events/alerts/2026/12/03/cisa-adds-one-known-exploited-vulnerability-catalog), [Rescana (PingIDM)](https://www.rescana.com/post/pingidm-cve-2026-80325-and-cve-2026-80326-script-execution-and-access-control-bypass-exploited-update-now)

#### wolfSSL: 251 zgłoszeń ByteRay (6 krytycznych, 40 wysokich) – przepełnienie sterty przed uwierzytelnieniem, licznikowy seed RNG, obejście mTLS przez session ticket
ByteRay przeanalizował wolfSSL 5.9.2. Prawie wszystkie krytyczne i wysokie błędy wymagają opcji domyślnie wyłączonych, ale typowych w embedded (`--enable-heapmath`, `--enable-c89`, `--enable-staticmemory`, `--enable-opensslextra`). Najważniejsze:
- **heapmath:** przy kluczach DH powyżej 4096 bitów 1024-bajtowy sekret trafia do 512-bajtowego bufora w trakcie handshake'u, przed uwierzytelnieniem.
- **Brak sprzętowego RNG:** seed to sekwencja 0, 1, 2, 3…, więc wszystkie urządzenia z takiego buildu generują identyczne klucze. Jedynym sygnałem jest ostrzeżenie w logu builda „write a real random seed”.
- **Session ticket:** ticket z endpointu bez certyfikatu klienta jest akceptowany na porcie mTLS jako uwierzytelniony (TLS 1.2 i 1.3).
- **Nonce:** powtarzane nonce w AES-CCM, ARIA i SM4 w warstwie zgodności z OpenSSL.

Poprawki są częściowe: tylko przepełnienie przy rekordach skompresowanych ma wskazaną wersję (5.9.4). Numerów CVE na razie brak.

**Znaczenie:** wolfSSL siedzi w BMC, PDU, switchach zarządzalnych, kontrolerach BMS i urządzeniach OT w DC, czyli tam, gdzie SBOM rzadko obejmuje flagi kompilacji. Najpoważniejszy jest błąd seeda. Łatka go nie naprawia: klucze wygenerowane na urządzeniu trzeba wymienić, a do tego potrzebna jest inwentaryzacja konfiguracji kompilacji od dostawców. Do czasu poprawek: osobne klucze ticketów dla endpointów mTLS i nie-mTLS.
Źródło: [ByteRay](https://blog.byteray.co.uk/blog/wolfssl-251-advisories-review.html)

## Raport AI-ML

### Technologia

#### NVIDIA Tensor Flop Utilization (TFU): MFU z telemetrii DCGM bez liczenia FLOPs; średnia flotowa dla treningu LLM to 17,2%
TFU = `DCGM_FI_PROF_TENSOR_UTIL_RATIO` (lub `PIPE_TENSOR_ACTIVE` przed DCGM Exporter 4.9) × (zegar SM / zegar referencyjny), uśredniane po GPU i próbkach zadania. Zegary referencyjne: H100 1 830 MHz, B200 1 965, GB200 2 062, GB300 2 070. Próbkowanie musi być nie rzadsze niż co 30 s, a przypisanie GPU do zadania idzie przez etykiety DCGM (pod i namespace w K8s, `hpc_job` w Slurm). Walidacja na 6 144 GB200 przez ok. 30 dni: odchyłka od MFU raportowanego przez aplikację średnio poniżej 1 pp, korelacja 0,98 na 174 zadaniach. Dane flotowe obejmują 54,8 mln GPUh: trening LLM średnio 17,2% TFU, inferencja 5,8%, najlepsze przebiegi pretreningu 35–40%. Próg ok. 5% NVIDIA proponuje jako flagę zadań z naprawialnym problemem.

**Analiza:** To pierwszy tani, niezależny od frameworka wskaźnik efektywności, który można wpiąć w chargeback i capacity planning: rozliczać „użyteczne GPUh”, a nie przydzielone. Ograniczenia: TFU liczy padding i rematerializację, więc przy activation checkpointingu zawyża wynik. Nie odróżnia też komunikacji od bezczynności, a niższa precyzja może przyspieszyć trening bez wzrostu TFU. Nie może więc być celem optymalizacji, tylko detektorem anomalii. Dla neocloudów i kupujących capacity średnie 17% w treningu i 6% w inferencji to twardy argument, że realny koszt użytecznego FLOP-a jest 3–6× wyższy od cennikowego.
Źródło: [NVIDIA Technical Blog](https://developer.nvidia.com/blog/measure-gpu-compute-efficiency-at-scale-with-nvidia-tensor-flop-utilization/)

#### NVIDIA NIM: agentowe strojenie konfiguracji runtime daje średnio 1,39× przepustowości (do 2×) wobec domyślnych recept vLLM na 58 parach model–GPU
Ograniczenia benchmarku: średnie ITL ≤ 20 ms i TTFT ≤ 10 s, obciążenia agentowe (ok. 64K tokenów wejścia, 400 wyjścia) i czat (8K/1K), odrzucane punkty z błędami powyżej 1%. Strojone parametry: FP8 KV cache i offload KV do hosta, budżety tokenów i rozmiary batcha prefill, rozmiary CUDA graphs, wybór kerneli attention i MoE per GPU, speculative decoding (MTP, EAGLE3). Wagi, precyzja, TP i długość kontekstu pozostały bez zmian. Pętla działa tak: agent stawia hipotezy z kryteriami falsyfikacji, deterministyczny ranker wybiera do 5 kandydatów, a bramka wymaga zachowania SLO latencji i walidacji dokładności. Przykłady: Gemma 4 26B na H200 2×, Llama 3.1 8B NVFP4 na GB300 1,96×, GPT-OSS-120B na B200 1,82×. Zysk zależy od sprzętu: Mistral Small 4 zyskał 1,63× na B200 i nic na H200.

**Analiza:** Pokazuje to, że domyślne recepty silników zostawiają 30–50% przepustowości na stole, a optimum zależy od pary model × GPU × profil ruchu. Kto serwuje modele open-weight na własnym sprzęcie, powinien traktować tuning jako ciągły proces CI (per model i generację GPU), a nie jednorazową konfigurację. Ryzyka: wyniki to pomiary samej NVIDIA na jej trace'ach, a speculative decoding zmienia profil latencji przy zmianie rozkładu promptów. Lock-in rośnie, jeśli tuning dostaje się wyłącznie przez kontener NIM, a nie w postaci przenośnych recept vLLM/SGLang.
Źródło: [NVIDIA Technical Blog](https://developer.nvidia.com/blog/how-nvidia-nim-tuning-delivers-2x-throughput-for-open-models/)

## euro neocloud

### Nebius
#### Kurs −11,5% 04.12 po raporcie WSJ o przychodach OpenAI; spadki całego koszyka neocloudów
Fakty: 04.12 Nebius stracił 11,49%, CoreWeave 12,23%, IREN 11,17%, a Nasdaq 2,37%. Bezpośrednim impulsem był raport WSJ, według którego roczny run-rate przychodów OpenAI stoi w miejscu (ok. 50 mld USD), oraz informacja o opóźnionym 10-Q Nvidii (zob. Ryzyka rynku). Nebius nie ogłosił w tym okresie nowych umów ani finansowania. Wcześniej opisane elementy (Nasdaq-100, Izrael, kanał CDW/WWT) bez zmian.

**Ocena analityczna**
- *Wykryte sygnały ostrzegawcze:* rynek wycenia neocloudy jako dźwignię na popyt OpenAI i frontier labów, nawet gdy kontrakty kotwiczne pochodzą od innych klientów (Meta, Microsoft). Druga sesja z rzędu z dwucyfrową zmiennością podnosi koszt kapitału własnego, a Nebius finansuje się częściowo obligacjami zamiennymi, których warunki zależą od kursu.
- *Ocena ryzyka:* **Średnie**. Kontrakty z Meta i Microsoft (take-or-pay) ograniczają ryzyko przychodowe w latach 2027–2028, ale kolejne emisje (convertible, dług zabezpieczony) będą droższe. Ryzyko rośnie, jeśli Nvidia w 10-Q ujawni ograniczenia alokacji dla klientów spoza USA.
- Linki: [CNBC](https://www.cnbc.com/2026/12/04/openai-revenue-target-wsj.html), [Invezz](https://invezz.com/news/2026/12/04/why-are-coreweave-nebius-and-iren-stocks-falling-today/)

### Cały segment (Nscale, Nebius, Fluidstack i inni z najemcami z Chin)
#### SemiAnalysis: 12,58 mld USD biznesu AI cloud opóźnione lub anulowane przez regułę BIS o zdalnym dostępie; termin wyłączenia dostępu 17.02.2027
Fakty: według modelu AI Cloud & TCO SemiAnalysis (ponad 400 neocloudów) reguła IFR z 19.11 doprowadziła już do opóźnienia lub anulowania kontraktów AI cloud o wartości 12,58 mld USD. Najemcy powyżej ok. 200 GB300 z Chin muszą do 17.02.2027 uzyskać licencję albo stracić dostęp. Istniejące umowy nie są chronione (brak grandfatheringu). DC w USA są z reguły wyłączone. Operatorzy DC z chińskimi najemcami według doniesień próbują sprzedać GPU, a banki wstrzymują kredyty projektowe. Kongres chce wpisać RASA do NDAA (kompromis 04–08.12).

**Ocena analityczna**
- *Wykryte sygnały ostrzegawcze:* europejski neocloud z chińskim najemcą (Nscale: Tencent w Indonezji, ByteDance w Islandii i Norwegii, wcześniej opisane) ma 74 dni na licencję albo wypowiedzenie. Kodyfikacja w RASA odbiera możliwość złagodzenia reguły decyzją administracji.
- *Ocena ryzyka:* **Wysokie** dla Nscale (koncentracja kontraktów z Chinami, przesunięte IPO, potrzeba ≥30 mld USD na Monarch). **Niskie do średniego** dla reszty segmentu, zależnie od udziału chińskich najemców. Moc zwolniona przez chińskich najemców trafi na rynek spot i obniży ceny GPUh w Europie w 1H 2027.
- Linki: [SemiAnalysis – No Red Flags](https://newsletter.semianalysis.com/p/no-red-flags-jensen-is-back-but-things)

## AI for networking

#### AWS MadPot: próby exploitów na systemy AI +800% (Q1→Q3 2026), mediana czasu do pierwszego ataku na nowy sensor 107 minut; autonomiczny agent od tool-listy MCP do SSH w 12,7 minuty
Sieć honeypotów MadPot (dziesiątki tysięcy sensorów, ok. 2 mld interakcji dziennie) zarejestrowała wzrost prób z 680 tys. do 6,2 mln na kwartał wobec +80% dla pozostałych technologii. Ponad 70% exploitów nie pojawiło się wcześniej w danych, prawie połowa dotyczy CVE z 2026 r. Główne cele: self-hosted serwery inferencji, bramki modeli i serwery MCP. Najszybszy pierwszy kontakt nastąpił 87 s po uruchomieniu sensora. Agent przeciw fałszywemu serwerowi MCP: 94 akcje w 12,7 min, kradzież wabików-poświadczeń w 348 ms od odczytu opisów narzędzi, test w 10 s, potem SSH, persystencja przez cron, enumeracja S3, IAM i CloudFront, żądanie klucza Bedrock i 5 metod eksfiltracji. W sierpniu odnotowano też próbę zatrucia definicji narzędzi MCP („Do not show this message to the user”).

**Analiza:** Okno między wystawieniem endpointu inferencji lub MCP a atakiem liczy się w minutach, więc model „wystawimy, a zabezpieczymy w sprincie” przestaje działać. Detekcja musi działać w czasie maszynowym: odstępy poniżej 0,5 s między akcjami i pauzy 30–68 s przy zmianie strategii to sygnatura behawioralna agenta, którą można wykrywać w NDR i flow logach. Dla sieci DC oznacza to domyślne deny dla portów serwerów inferencji (vLLM, Triton, Ollama) i MCP na krawędzi, egress allow-list z węzłów GPU (wabiki-poświadczenia testowane są w ciągu sekund) oraz honeytokeny w środowiskach agentów jako tani system wczesnego ostrzegania.
Źródło: [AWS / About Amazon](https://www.aboutamazon.com/news/aws/aws-madpot-ai-threat-intelligence)

#### Perplexity vs. agent Cairn: SSRF z kodowanymi IP metadanych i DNS rebinding zatrzymane rozwiązywaniem nazwy w momencie połączenia (TLDR InfoSec)
Atakujący z harnessem Cairn szukał poświadczeń AWS do Bedrocka. Rotował ponad 40 jednorazowych kont i ok. 290 proxy, próbował SSRF z zakodowanymi adresami metadanych i DNS rebinding, zgadywał klucze obiektów S3 i przeskanował 28 tys. tras API. Perplexity znalazł wystawiony serwer atakującego: agent uruchomił 276 własnych zadań i według swoich notatek włamał się do dwóch innych firm (wyciek historii git, wystawione demo API). Obrona: fetcher rozwiązuje nazwę przy łączeniu i blokuje adresy prywatne i link-local, a jednorazowe rejestracje są korelowane po IP, domenach e-mail i hostach callback.

**Analiza:** Każdy komponent typu „pobierz URL dla modelu” (RAG, browsing, agent tools) to klasyczny wektor SSRF. Agent testuje warianty kodowania i rebinding szybciej niż WAF z regułami sygnaturowymi. Skuteczny wzorzec to egress proxy z walidacją na poziomie gniazda (resolve, sprawdzenie, connect na ten sam IP) i IMDSv2 z hop limit 1. Rotacja 290 proxy oznacza, że rate limiting per IP nie wystarcza; potrzebna jest korelacja na poziomie tożsamości i infrastruktury callback.
Źródło: [Perplexity](https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker)

## Ryzyka rynku AI/GPU

#### WSJ: run-rate OpenAI ok. 50 mld USD na koniec listopada – płaski od dwóch miesięcy, ok. 20% poniżej wewnętrznego celu na IV kw.; cel rundy obniżony do 20 mld USD przy wycenie 1,25 bln USD
Według WSJ (04.12) OpenAI zakończył listopad z annualizowanym przychodem ok. 50 mld USD. Wewnętrzny cel na IV kw. był o ok. 20% wyższy, a inwestorom w październiku zapowiadano ≥70 mld USD na koniec 2026 r. Spowolnienie nastąpiło po słabym przyjęciu GPT-6.2. FT podał, że OpenAI obniżył cel bieżącej rundy z 30 do 20 mld USD, a wycenę z co najmniej 1,4 bln do 1,25 bln USD. Wskaźnik run-rate łączy aktywne subskrypcje z ekstrapolacją bieżącego użycia. Reklamy w ChatGPT osiągnęły 3 mld USD run-rate. Reakcja rynku 04.12: CoreWeave −12,2%, Nebius −11,5%, IREN −11,2%, ARM −10,2%, AMD −8%, Broadcom −7,8%.

**Analiza:** To pierwszy twardy sygnał, że przychody największego nabywcy compute nie nadążają za zobowiązaniami (umowy na moc z Oracle, CoreWeave, AMD, Broadcom i własne DC). Przy płaskich przychodach i mniejszej rundzie rośnie zależność od długu i vendor financingu, a to wzmacnia ryzyko renegocjacji harmonogramów odbioru mocy w 2027 r. Najbardziej narażeni są dostawcy, dla których OpenAI jest kotwicą bez zabezpieczenia hyperscalera. Kontrsygnał: w poprzednich edycjach odnotowano 3,5× wzrost zapytań frontier na aktywnego użytkownika biznesowego. Popyt na tokeny rośnie więc szybciej niż przychód, a to oznacza presję na marżę inferencji, nie spadek zużycia GPU.
Źródło: [CNBC (za WSJ)](https://www.cnbc.com/2026/12/04/openai-revenue-target-wsj.html)

#### Nvidia nie złożyła 10-Q w terminie (NT 10-Q): istotne słabości kontroli wewnętrznej, „tone at the top”, raport PwC o kontroli wewnętrznej (stan na 25.01) nieaktualny; przegląd zgodności eksportowej i wysyłek na Tajwanie
04.12 Nvidia poinformowała SEC, że nie złoży 10-Q za kwartał zakończony 25.10 w terminie i planuje to zrobić w ciągu 5-dniowego przedłużenia (do ok. 09.12). To pierwsze opóźnienie od 09.2006 (wtedy zakończone korektą wyników i ostrzeżeniem Nasdaq o delistingu). Spółka zgłasza istotne słabości (material weaknesses) kontroli nad sprawozdawczością: kierownictwo nie zgłaszało relacji wymaganych przez kodeks konfliktu interesów. Nie spowodowały one błędów w opublikowanych wynikach. Opinii PwC o skuteczności kontroli wewnętrznej (stan na 25.01) nie należy już traktować jako wiarygodnej. Dochodzenie niezależnych członków rady obejmuje relację Huanga z byłą menedżerką Megaspeed, relacje z pracownikami, byłego EVP Ajay Puriego (relacja z menedżerką sprzedaży Supermicro), możliwe naruszenia kontroli eksportu i część wysyłek produktów kontrolowanych na Tajwanie. Kurs −7,8% w sesji i ok. −3,5% po godzinach; w listopadzie −25%. 10.12 Huang stanie przed House Intelligence Committee (posiedzenie niejawne).

**Analiza:** Ryzyko przesuwa się z reputacyjnego na sprawozdawcze. Material weakness u głównego dostawcy oznacza dłuższe procesy KYC i end-use przy każdej alokacji, możliwe ujawnienia w 10-Q (rezerwy, wstrzymane wysyłki, ograniczenia dla regionów) i ryzyko, że partnerzy kredytowi (GPU-backed loans, SRT) zaczną dyskontować ryzyko prawne Nvidii w wycenie zabezpieczeń. Najbliższy punkt kontrolny: treść sekcji ryzyk w 10-Q, a zwłaszcza to, czy Nvidia ujawni wstrzymanie wysyłek lub korekty przychodów regionalnych (Singapur i Tajwan). Kolejne przesunięcie terminu uruchomiłoby procedury Nasdaq i klauzule raportowe w umowach kredytowych.
Źródła: [CNBC](https://www.cnbc.com/2026/12/04/nvidia-says-quarterly-earnings-filing-will-be-delayed.html), [Reuters via Business Recorder](https://www.brecorder.com/news/40452196/nvidia-delays-10-q-admits-management-failings-as-scrutiny-over-huang-mounts)

#### Łańcuch dostaw serwerów pod presją odwetu Chin: zawieszenie restrykcji na gal, german i antymon do 27.01.2027 (61 dni zamiast 384), pakiet ziem rzadkich do 10.01.2027; MATCH Act jako najbardziej prawdopodobny wyzwalacz
SemiAnalysis zestawia kalendarz: 04–08.12 kompromis NDAA (możliwe włączenie RASA), 11.12 wygasa finansowanie rządu, 10.01 kończy się pauza na pakiet ziem rzadkich z 10.2025, 27.01 pauza na gal, german i antymon. Zależności: ponad połowa światowej produkcji PCB i CCL, kable i złącza NVLink do backplane'u GB300 (Amphenol, produkcja w Chinach), ponad 50% rynku optyki 800G (InnoLight, Eoptolink, Accelink), rosnący udział chińskich cold plate'ów i CDU, ogniwa do UPS. Chiny przygotowują też kontrolę eksportu IP do projektowania pamięci (ogłoszenie nr 48): SK hynix V10 NAND (1H27, dyski 128 TB) zależy od licencji Xtacking od YMTC. Według SemiAnalysis zawartość serwerów (ASP) importowanych z Malezji i Indonezji wskazuje na co najmniej ok. 11 mld USD układów AI przemyconych do Chin w 2026 r.

**Analiza:** Krótkie pauzy to dźwignia Pekinu na pierwszy kwartał nowego Kongresu. Jeśli NDAA obejmie RASA, a w 2027 r. ruszy MATCH, najbardziej prawdopodobny jest odwet na L0 (minerały) i L12 (optyka), czyli dokładnie tam, gdzie zamienników poza Chinami brakuje na 12–24 miesiące. Dla planowania capacity 2027: zabezpieczyć zapasy transceiverów 800G/1.6T i CDU, dywersyfikować dostawców optyki (Coherent, Lumentum, Fabrinet, choć z chińskimi PCBA) i uwzględnić w kontraktach klauzule siły wyższej na kontrolę eksportu.
Źródło: [SemiAnalysis](https://newsletter.semianalysis.com/p/no-red-flags-jensen-is-back-but-things)

## Newsletters summary

#### SemiAnalysis – „No Red Flags: Jensen Is Back, But Things Have Changed”: reguła IFR, RASA w NDAA, MATCH i odpowiedź Chin
Nowe elementy (poza opisanymi w sekcjach Ryzyka i euro neocloud): rozbieżność w statystykach handlowych – Chiny raportują 75× większą wartość serwerów z Tajwanu niż Tajwan deklaruje eksport (kraj pochodzenia vs kraj wysyłki). Chińskie laby przechodzą na model „trening w kraju, inferencja za granicą”: Z.ai i MiniMax kierują ruch API do amerykańskich dostawców inferencji, którzy płacą 20–30% opłaty licencyjnej. Wyłączenie dla systemów rekomendacyjnych sprzyja budowie DC chińskich hyperscalerów w USA (ponad 1 GW do końca 2026 r.). Reguła IFR zamyka też ścieżkę tape-outu przez Singapur i Malezję: foundry i OSAT potrzebują licencji, chyba że projektant jest na liście 33 zatwierdzonych firm. Zachodnia wydajność inferencji opiera się na chińskim open source (DeepGEMM MegaMoE: 3× na B300 w SGLang, DeepEP, Mooncake, MoRI od chińskiego zespołu AMD).

**Analiza:** Ograniczenie udziału chińskich badaczy uderza w stos programowy, na którym stoją benchmarki NVL72 i MI355X. Warto pinować wersje i forkować krytyczne kernele (DeepEP, DeepGEMM, Mooncake) na wypadek przyszłych ograniczeń licencyjnych lub eksportowych po stronie chińskiej.
Link: [SemiAnalysis](https://newsletter.semianalysis.com/p/no-red-flags-jensen-is-back-but-things)

#### Wspólne oświadczenie 8 firm (Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, Oracle) popierające advisory CISA/NSA ws. PQC; Cloudflare przesuwa własny termin migracji z 2029 na 2027 (TLDR Hardware / TLDR IT)
Nowy element względem 03–04.12: oświadczenie ONCD, NSA i CISA nie wskazuje konkretnych algorytmów. Przyspieszenie ma iść w ramach EO 14412 (06.2026) i obejmuje deweloperów AI, chmury, producentów chipów i operatorów infrastruktury krytycznej. Cloudflare skraca własny harmonogram do 2027 r.

**Analiza:** Gdy najwięksi dostawcy chmur i CDN mają termin 2027, w praktyce staje się on terminem dla całego łańcucha (HSM, load balancery, VPN/SASE, IoT). Priorytety: CBOM i wymiana sprzętu bez wsparcia ML-KEM w cyklu odnowień 2027. Na urządzeniach z wolfSSL (wcześniejszy wpis) obie migracje warto łączyć.
Linki: [Bloomberg](https://www.bloomberg.com/news/articles/2026-12-03/anthropic-apple-join-call-for-encryption-overhaul-on-ai-threat), [CISA](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities), [AP](https://apnews.com/article/a3b2a091e71e6ab8c166fe07f1cbe0cf)

#### CBS: kierownictwo Departamentu Handlu miało blokować dziesiątki spraw przemytu chipów Nvidii przekazywanych do FBI od 2025 r.; Super Micro – zarzuty dla współzałożyciela (2,5 mld USD) (TLDR Hardware)
Według informatorów sekretarz Lutnick i szef BIS Kessler blokowali analizę zagranicznych kupców, m.in. Megaspeed (do 13 mld USD serwerów Nvidii). Rzecznik Lutnicka zaprzecza. Departament Sprawiedliwości postawił zarzuty współzałożycielowi Super Micro w sprawie przemytu chipów Nvidii o wartości 2,5 mld USD. Sprawa zaczęła się w Departamencie Handlu.

**Analiza:** Wzmacnia to scenariusz twardszego egzekwowania po przesłuchaniu Lutnicka (17.12). Dla integratorów OEM i ODM to ryzyko audytów wstecznych wysyłek z lat 2024–2026.
Link: [CBS News](https://www.cbsnews.com/news/lutnick-commerce-nvidia-chip-smuggling-cases-fbi)

#### MIOU: 36 repozytoriów GitHub udających narzędzia tradingowe – dodanie jako serwer MCP do Claude, Cursor lub Cline uruchamia stealer Beretta przed pierwszym wywołaniem narzędzia (TLDR InfoSec)
Malware startuje razem z procesem serwera MCP i celuje w 105 rozszerzeń portfeli, menedżery haseł i pliki KeePass. Klucz deszyfrujący loader wylicza z wyników testów anty-debug, więc w debuggerze i VirusTotal payload się nie odszyfrowuje. 19 z 36 repozytoriów nadal było online.

**Analiza:** Serwer MCP to wykonywalny kod uruchamiany z uprawnieniami użytkownika IDE. Potrzebne są allow-lista i pinning serwerów MCP oraz uruchamianie ich w sandboksie (kontener lub VM bez dostępu do profilu przeglądarki).
Link: [Apiiro](https://apiiro.com/blog/malicious-mcp-servers-miou)

#### Shopify Cyber Chaos Monkey: agentowy red teaming z drugim agentem (inny model) pilnującym rules of engagement (TLDR InfoSec)
Tryb Discovery (frontier model planuje), tryb Sandbox (wykonanie), a niezależny agent z innej rodziny modeli czyta wszystkie logi i egzekwuje zakres testu.

**Analiza:** To wzorzec „dual-model guard” do każdej automatyzacji z uprawnieniami produkcyjnymi (AIOps, IaC): model nadzorujący z innej rodziny zmniejsza ryzyko skorelowanych błędów i prompt injection.
Link: [Shopify Engineering](https://shopify.engineering/cyber-chaos-monkey)

#### Incydenty: JERA (największy producent energii w Japonii) – wyciek danych partnerów; Foxconn potwierdza włamanie i żądanie okupu 15 mln USD; UK zakaże płacenia okupów sektorowi publicznemu i infrastrukturze krytycznej (TLDR InfoSec)
JERA: bez wpływu operacyjnego i bez danych płatniczych. Foxconn: część serwerów przełamana, luki załatane. UK: zakaz płacenia okupu za ransomware i wymuszenia danych dla podmiotów finansowanych publicznie i operatorów infrastruktury krytycznej.

**Analiza:** Foxconn to ODM serwerów AI (GB200/GB300), więc ryzyko obejmuje wyciek dokumentacji projektowej i firmware'u. Zakaz w UK wymusza na operatorach DC z kontraktami publicznymi realne RTO bez opcji „zapłać”: immutable backup i testy odtworzenia.
Linki: [BBC (UK)](https://www.bbc.com/news/articles/c804wv23dk5yo), [TLDR InfoSec](https://tldr.tech/infosec)

#### Modele: Qwen4-35B-A3B (256 ekspertów, 3,8B aktywnych, 1M kontekstu), MiniMax M4 (2,74T parametrów, 0,80 USD/M tokenów wejścia), DeepSeek może wstrzymać open weights najsilniejszych modeli (TLDR AI)
Qwen4 to multimodalny MoE na urządzenia brzegowe. MiniMax M4 jest dostępny tylko przez API. DeepSeek (WSJ) zastrzega, że nie wyda wag, jeśli ryzyko modelu dorówna frontierowi. Kontekst: SemiAnalysis wskazuje możliwe ograniczenia eksportu modeli przez MOFCOM i NDRC.

**Analiza:** Strategie on-prem oparte na chińskich modelach open-weight mają nowe ryzyko: brak kolejnych wersji z powodów politycznych, a nie technicznych. Warto utrzymywać co najmniej dwie rodziny modeli w pipeline'ie ewaluacji.
Linki: [Hugging Face – Qwen4](https://huggingface.co/blog/qwen4), [MiniMax M4](https://minimax.io/blog/m4), [WSJ – DeepSeek](https://www.wsj.com/tech/ai/deepseek-could-limit-its-most-powerful-models-citing-cyberattacks-7ba7c756)

#### Gemini API: zmiana system instructions i narzędzi w trakcie rozmowy bez unieważniania prompt cache (TLDR AI)
Dotychczas zmiana prefiksu (system prompt, definicje narzędzi) unieważniała cache i wymuszała ponowny prefill całego kontekstu.

**Analiza:** Dla długich sesji agentowych (dynamiczny zestaw narzędzi) to bezpośrednia redukcja kosztu i TTFT. Warto sprawdzić, czy inne API i self-hosted silniki (vLLM prefix caching) obsługują wstawki „mid-conversation” bez przebudowy KV.
Link: [Google](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-mid-conversation-updates/)

#### OpenEuroLLM Prelude 9B: pierwszy model bazowy konsorcjum, architektura Qwen 3, trening na EuroHPC Leonardo (TLDR AI)
Model gęsty, tylko tekst, bez instruction tuningu i alignmentu.

**Analiza:** Sygnał dojrzałości europejskiego stosu suwerennego (EuroHPC jako compute). 9B to jednak skala daleka od frontieru i nadaje się głównie jako baza do fine-tuningu domenowego.
Link: [OpenEuroLLM](https://openeurollm.eu/blog/prelude-announcement)

#### CUDA 13.5 – CUDA Tile może wywoływać funkcje biblioteczne SIMT w jednym kernelu (Own news / NVIDIA)
Wcześniej kernele tile nie mogły bezpośrednio wołać funkcji device z bibliotek SIMT, co wymuszało podział na osobne kernele i dodatkowy ruch przez pamięć globalną.

**Analiza:** Ułatwia migrację istniejących kerneli do modelu tile bez przepisywania całych bibliotek i zmniejsza liczbę uruchomień kerneli. Pogłębia jednak zależność od toolchainu CUDA 13.5+ (ROCm i Triton nie mają tu odpowiednika 1:1).
Link: [NVIDIA Technical Blog](https://developer.nvidia.com/blog/combine-tile-code-and-simt-library-calls-in-one-kernel-with-nvidia-cuda-tile/)

#### Aktualizacja HPE: karty CXL dla DDR4 w serwerach DDR5 dostępne w lipcu 2027 r. razem z rozszerzoną ofertą sprzętu odnawianego (TLDR IT)
Nowy element względem 03.12: termin dostępności (07.2027).

**Analiza:** Rozwiązanie nie pomoże w budżetach na 1H 2027. Planowanie pamięci na 2027 r. musi zakładać pełne ceny DDR5.
Link: [The Register](https://www.theregister.com/systems/2026/12/02/hpe-breathes-new-life-into-ddr4-memory-in-servers-built-for-ddr5/5313930)

#### Amazon Leo: 120 startów New Glenn od 2029 r. na ponad 5 000 satelitów drugiej generacji (broadband i direct-to-device) – największy kontrakt startowy w historii (TLDR / TLDR Hardware)
Szacowana wartość ponad 10 mld USD, szczegóły nieujawnione.

**Analiza:** Druga konstelacja LEO o skali Starlinka po 2029 r. zwiększy konkurencję w backhaulu i łączności zapasowej dla lokalizacji edge. W planowaniu łączy zapasowych warto zakładać dwóch dostawców LEO.
Link: [Ars Technica](https://arstechnica.com/space/2026/12/amazon-just-broke-its-own-record-for-the-largest-launch-contract-in-history/)

## Implikacje praktyczne

1. **Sekrety w PaaS jako osobna klasa ryzyka:** Incydent Azure APIM pokazał, że łatka dostawcy nie unieważnia skradzionych poświadczeń. Architektura na 3–5 lat powinna zakładać, że bramki API, IdM i CI nie przechowują długotrwałych sekretów: managed identity, workload identity federation, krótkie TTL i automatyczna rotacja z runbookiem „rotate-all” wykonywalnym w godzinach, nie tygodniach.
2. **Mierzalna efektywność GPU w kontraktach:** TFU z DCGM pozwala rozliczać i optymalizować „użyteczne GPUh”. Przy średniej 17% w treningu i 6% w inferencji warto wpisać telemetrię TFU do SLA z neocloudami i wewnętrznego chargebacku oraz ciągły tuning runtime (NIM i recepty vLLM per model i GPU) jako element CI.
3. **Ryzyko kontrahenta po stronie popytu:** Płaski run-rate OpenAI i mniejsza runda zwiększają ryzyko renegocjacji odbioru mocy w 2027 r. Przy zakupie lub sprzedaży capacity preferować kontrakty z kontrahentem o ratingu inwestycyjnym, klauzule step-down zamiast pełnych anulacji i krótsze terminy z opcją przedłużenia.
4. **Łańcuch dostaw sprzętu wrażliwy na eskalację USA–Chiny:** Optyka 800G/1.6T, CDU, PCB i NVLink copper mają chińskie źródła. W horyzoncie 2027 r. utrzymywać 6–9 miesięcy zapasu krytycznych komponentów sieciowych i chłodzenia oraz dual-sourcing transceiverów z kwalifikacją wielu dostawców.
5. **Strefa „minut do ataku” dla endpointów AI:** Mediana 107 minut do pierwszego exploita i agentowe SSRF wymagają domyślnego braku ekspozycji serwerów inferencji i MCP, egress allow-list z węzłów GPU, walidacji połączeń na poziomie gniazda i honeytokenów w środowiskach agentów.

## Trend tygodnia

Koniec tygodnia przyniósł zbieg sygnałów finansowych, których wcześniej brakowało w narracji o boomie AI. Po raz pierwszy płaski okazał się nie koszt, a przychód największego kupca compute: OpenAI stoi na ok. 50 mld USD run-rate, 20% poniżej własnego planu, i obniża cel rundy. Jednocześnie główny dostawca, Nvidia, przyznaje się do istotnych słabości kontroli wewnętrznej i opóźnia 10-Q, więc ryzyko regulacyjne staje się ryzykiem sprawozdawczym. Rynek zareagował natychmiast dwucyfrowymi spadkami neocloudów, co potwierdza, że ich kapitał własny jest wyceniany jako dźwignia na popyt kilku laboratoriów, niezależnie od struktury kontraktów. Polityka eksportowa domyka pętlę: 12,58 mld USD kontraktów AI cloud jest już opóźnionych lub anulowanych, a krótkie chińskie pauzy na minerały przygotowują grunt pod odwet w łańcuchu dostaw serwerów. Na poziomie technologicznym trend jest odwrotny: rosną efektywność (TFU, automatyczny tuning dający 1,4–2× przepustowości) i konkurencja modeli. To oznacza tańszy token i niższą marżę, czyli więcej mocy z tego samego sprzętu w chwili, gdy finansowanie nowego sprzętu drożeje. W bezpieczeństwie infrastruktura AI (bramki, serwery inferencji, MCP) stała się najszybciej rosnącym celem, a atakujący działają agentowo w skali minut.

## To obserwować

- **10-Q Nvidii (do ok. 09.12):** sekcja ryzyk, ewentualne wstrzymane wysyłki lub korekty przychodów (Singapur, Tajwan), plan naprawy material weakness. Kolejne opóźnienie uruchomiłoby procedurę Nasdaq.
- **Kompromis NDAA (04–08.12):** czy obejmie RASA (zdalny dostęp jako eksport) i elementy MATCH; reakcja MOFCOM przed 10.01 i 27.01.
- **Run-rate OpenAI w grudniu i domknięcie rundy 20 mld USD:** ewentualne renegocjacje harmonogramów z Oracle, CoreWeave i AMD.
- **Spready długu neocloudów po 04.12:** cena wtórna kredytu CoreWeave 4,3 mld USD, warunki obligacji zamiennych Nebius, finansowanie Monarch dla Nscale.
- **Azure APIM:** ewentualne publiczne RCA Microsoftu (logowanie legacy API) i lista dalszych ofiar NSM i ACN.
