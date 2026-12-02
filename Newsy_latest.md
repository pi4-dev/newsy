# Raport Zbiorczy IT – 2026-12-02

Zakres: od edycji 2026-12-01 (07:30) do 2026-12-02 07:30 (Europe/Warsaw). Źródła: HPCwire (RSS), The Register, Network World, DCD, The Hacker News, BleepingComputer, Reuters (przez KFGO), CNBC, aboutamazon.com, nvidianews.nvidia.com oraz newslettery z etykietą NEWSY. Feed semianalysis.com nadal nie publikuje wpisów nowszych niż 2025, feed NVIDIA Technical Blog i AIwire zwróciły pustą odpowiedź. Pominięte jako niezweryfikowane: podwyższenie kredytu Crux AI do 29 mld USD (jedno źródło wtórne, niedostępne; potwierdzona jest wcześniejsza kwota 22 mld), umowa Hut 8 o wartości 7 mld USD z „nienazwanym laboratorium AI” (brak szczegółów poza nagłówkiem DCD), sprzedaż długu DC przez Société Générale „ze stratą” (źródła wtórne podają cenę >90 centów, strata niepotwierdzona).

## Raport technologiczny

### Biznes

#### Megaport przejmuje Aryaka (SASE) – według doniesień ok. 84 mln USD, poniżej 100 mln USD w gotówce
Megaport (ASX, NaaS z prywatnym backbone’em w ponad 1 200 lokalizacjach) kupuje Aryaka Networks. Warunków nie ujawniono; analitycy (Futuriom) określają cenę jako „fire-sale”. Aryaka ma własny underlay z PoP-ami, architekturę single-pass OnePASS (SD-WAN + 14 silników bezpieczeństwa w ścieżce, CASB w warstwie sieci od 2024 r.), ale w rankingu Dell’Oro za Q2 2026 była 14. na świecie pod względem przychodów SASE. Po zamknięciu Megaport chce podłączyć oddziały, on-prem i pracowników zdalnych bezpośrednio do swojej sieci przez platformę Aryaki.

**Znaczenie:** Rynek SASE konsoliduje się w dół: mały gracz z własnym underlayem jest wart mniej niż 100 mln USD, a CrowdStrike płaci 43,9 mld za Zscalera. Dla klientów Aryaki ryzyko to roadmapa i integracja portalu/API (zmiana billingu, migracja PoP-ów, możliwa racjonalizacja silników bezpieczeństwa). Dla klientów Megaport pojawia się opcja „NaaS + SASE” z jednej ręki, ale z mniejszym footprintem PoP niż u Zscalera/Netskope/Cloudflare – trzeba zweryfikować latencję do PoP w regionach poza głównymi hubami. Due diligence: SLA, plan migracji, polityka końca życia funkcji.
Źródło: [Network World](https://www.networkworld.com/article/4254942/megaport-to-acquire-aryaka-adding-sase-to-its-network-platform.html)

### Technologia

#### Docker Sandboxes (sbx) < 0.55.0, CVE-2026-136998: złośliwa aktualizacja „kitu” agenta przekierowuje prawdziwe klucze API na serwer atakującego
Docker Sandboxes trzyma klucze API na hoście, a proxy po stronie hosta podmienia je w żądaniach wychodzących z VM z agentem. Przy zatwierdzeniu żądania kitu Docker zapisywał usługę i zatwierdzone domeny, ale w czasie żądania sprawdzał tylko istnienie bindingu dla nazwy usługi, nie domenę docelową. Aktualizacja kitu mogła więc wysłać klucz (Anthropic, OpenAI, GitHub – 13 wbudowanych integracji) do dowolnego hosta bez nowego promptu; kit mógł też sam dopisać serwer do allowlisty. Zgoda przeżywała usunięcie sandboxa, a sekrety z `sbx secret set` są domyślnie globalne. Błąd wprowadził system zgód w 0.43.0 (15.09); poprawka w 0.55.0. CVSS: 8,2 (3.1, badacz) / 5,6 (4.0, Docker).

**Znaczenie:** Typowy failure mode pośredników poświadczeń dla agentów: autoryzacja wiązana z nazwą usługi zamiast z celem sieciowym. Wymagane: aktualizacja do 0.55.0, przegląd `~/.config/sbx/credentials.yaml`, pinowanie kitów do commitu, sekrety per sandbox (`--sandbox`) i rotacja kluczy za kitami zewnętrznymi, które zmieniły się po zatwierdzeniu. Ten sam wzorzec warto sprawdzić w innych brokerach (patrz AWS IAM Credential Broker w sekcji newsletterów).
Źródło: [The Hacker News](https://thehackernews.com/2026/12/docker-sandboxes-flaw-lets-malicious-ai.html)

#### USB2Shell (CVE-2026-98232): przepełnienie bufora w obsłudze Command Duration Limits w SCSI core – root przez złośliwe urządzenie USB, przed logowaniem
Od jądra 6.5 kod włączający CDL kopiuje dane z urządzenia do małego bufora na stosie z długością podaną przez urządzenie. Urządzenie podające się za dysk ATA z CDL może odczytać do 64 bajtów stosu i zmienić jeden bajt; badacze (Drivesec) zbudowali z tego obejście KASLR, zapis arbitralny i wykonanie komendy jako root (Debian, 6.12.22). Kod uruchamia się przy automatycznym skanowaniu po podłączeniu. Exploit jest probabilistyczny, ale nieudane próby nie crashują systemu. Poprawka upstream z września (commit 3d676e458fe0); RHEL ma backport, Debian 12 standardowo nie zawierał wadliwego kodu. Brak wykorzystania in-the-wild.

**Znaczenie:** Dotyczy fizycznie dostępnych hostów: kioski, terminale, EV chargery, edge w szafach kolokacyjnych, BMC/serwisowe stacje w DC. Mitigacja bez patcha: blokada `usb-storage`/`uas`, USBGuard lub `authorized_default=0`. W inwentaryzacji kernel nie da się oceniać po numerze wersji upstream – sprawdzać changelog dystrybucji.
Źródło: [The Hacker News](https://thehackernews.com/2026/12/usb2shell-linux-kernel-flaw-lets.html)

#### CISA: „liczne” incydenty z agentowymi frameworkami ofensywnymi (ARTEX, Cairn, PentAGI, HexStrike, CyberStrikeAI); Kanada i Wielka Brytania potwierdzają włamania z użyciem AI (30.11–01.12)
Alert CISA (30.11) mówi o incydentach w agencjach federalnych, SLTT i infrastrukturze krytycznej. Narzędzia nie zmieniają technik ani wykorzystywanych podatności – zwiększają szybkość, skalę, liczbę celów i różnorodność ścieżek ataku. FBI podawało wcześniej czas do uprawnień uprzywilejowanych poniżej 3 h. Kanada potwierdziła włamanie do systemu pozwoleń eksportowych (broń i towary wojskowe), brytyjscy ministrowie przypisali awarię systemu świadczeń DWP hakerom wspomaganym AI. Zalecenia CISA są klasyczne: redukcja ekspozycji, priorytetyzacja łatania, MFA odporne na phishing, segmentacja, least privilege.

**Znaczenie:** Aktualizacja do wpisu o DWP z 28.11: teraz jest atrybucja rządowa do ataku wspomaganego AI. Praktycznie oznacza to skrócenie okna od publikacji CVE do masowej eksploatacji i więcej równoległych celów – SLA łatania dla systemów brzegowych trzeba liczyć w dniach, a detekcję opierać na wzorcach zachowań (tempo rekonesansu, równoległość), nie na sygnaturach narzędzi.
Źródła: [The Register](https://www.theregister.com/security/2026/12/01/cisa-warns-of-numerous-ai-attacks-on-us-government-critical-infrastructure-systems/5313752), [BleepingComputer – Kanada](https://www.bleepingcomputer.com/news/security/canada-says-ai-driven-attack-breached-its-export-permit-system/), [The Register – DWP](https://www.theregister.com/public-sector/2026/12/01/uk-ministers-blame-ai-assisted-hackers-for-benefits-system-meltdown/5313605)

## Raport AI-ML

### Biznes

#### AWS re:Invent: 2 mln dodatkowych GPU Nvidii w latach 2027–2028, instancje Vera Rubin dostępne, własny krzem powyżej 25 mld USD run-rate (01.12)
Matt Garman zapowiedział wdrożenie dodatkowych 2 mln GPU Nvidii w latach 2027–2028 i udostępnienie instancji/UltraServerów na Vera Rubin. Równolegle: własny krzem (Trainium, Graviton, Nitro) przekroczył 25 mld USD rocznego run-rate w Q2 2026 i rósł trzycyfrowo r/r w Q3; Trainium obsługuje większość ruchu Bedrock, Claude działa na ponad 1 mln Trainium2, OpenAI ma 2 GW mocy Trainium od 2027 r. Amazon produkuje ponad 50 tys. szaf tygodniowo i instaluje akcelerator AI co ok. 14 s. Zewnętrzna sprzedaż Trainium (on-prem/kolokacja) – według Bloomberga od końca 2027 r., według AWS testy poza AWS już trwają.

**Znaczenie:** AWS prowadzi strategię dwutorową: Nvidia dla klientów wymagających CUDA, Trainium dla własnego stosu (Bedrock) i dużych labów. 2 mln GPU w dwa lata to sygnał popytu sprzeczny z narracją o „zimie” – ale to plan, nie zamówienie; przy obecnym stresie kredytowym neocloudów hyperscaler z własnym FCF przejmuje udział w wolumenie Nvidii. Dla klientów: Bedrock coraz bardziej oznacza Trainium pod spodem, więc profil latencji/throughputu zależy od krzemu AWS, a nie od wybranego modelu.
Źródła: [aboutamazon.com](https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip), [DCD – 2 mln GPU](https://www.datacenterdynamics.com/en/news/aws-to-deploy-two-million-additional-nvidia-gpus-in-next-two-years/), [Network World – Trainium poza AWS](https://www.networkworld.com/article/4254485/amazon-starts-testing-trainium-outside-aws-as-it-targets-customer-data-centers-in-2027.html)

#### Nvidia i partnerzy: ponad 200 tys. GPU (Blackwell, Rubin) w Izraelu do 2030 r. – Crusoe, Highrise AI, Nebius, SDS AI (30.11)
SDS AI: 30 240 GPU Rubin w 2027 r., docelowo 100 tys. do 2029 r., sieć Spectrum-X z przełącznikami Spectrum-6 102,4 Tb/s. Nebius: ponad 200 MW zakontraktowane w Izraelu, dziesiątki tysięcy GPU Blackwell/Rubin, Quantum-X800 InfiniBand. Crusoe: dziesiątki tysięcy Rubin z lokalnymi partnerami DC. Highrise AI z Kardan – bez liczb. Wdrożenia fazowe do 2030 r.

**Znaczenie:** Podział fabric (IB u Nebiusa, Spectrum-X u SDS) pokazuje, że Nvidia sprzedaje oba warianty równolegle – wybór zależy od operatora, nie od skali. Izrael jako jurysdykcja „zaufana” wpisuje się w nowy reżim Fleet Intelligence/raportowania dla neocloudów spoza USA. Ryzyko: plany do 2030 r. bez finansowania podanego w komunikacie; fazowanie pozwala je łatwo przesunąć.
Źródła: [NVIDIA Newsroom](https://nvidianews.nvidia.com/news/nvidia-and-partners-power-israels-ai-infrastructure-buildout), [DCD](https://www.datacenterdynamics.com/en/news/nvidia-partners-with-crusoe-highrise-ai-nebius-and-sds-ai-to-support-ai-infrastructure-buildout-across-israel/)

#### Huawei Cloud wynajmuje klastry Ascend 950 („Lingqu”, superpody do 8 192 akceleratorów); poza Chinami tylko inferencja i „w bardzo małych ilościach” (02.12)
Xu Zhijun (Shanghai Securities News): Huawei wynajmuje klastry klientom krajowym, a wybranym krajom o „bardzo silnej potrzebie” udostępnia sprzęt inferencyjny w ograniczonej skali. Twierdzi, że Huawei przekroczył udział Nvidii w Chinach, ale nie nadąża z podażą. Wersje Ascend 950 rozdzielone na trening i inferencję; wydajność porównywana do H200.

**Znaczenie:** Dla rynków objętych ograniczeniami eksportowymi USA (Bliski Wschód, ASEAN, Rosja) pojawia się alternatywa chmurowa na poziomie wydajności H200, ale z niską dostępnością i własnym stosem (CANN/MindSpore) – wysoki koszt portowania i lock-in. Dla europejskich operatorów to raczej sygnał konkurencji cenowej w regionach trzecich niż realna opcja zakupowa.
Źródło: [The Register](https://www.theregister.com/off-prem/2026/12/02/huawei-cloud-starts-renting-its-flagship-gpu-clusters-to-the-world/5313893)

### Technologia

#### Trainium3SR: dezagregacja prefill/decode na krzemie AWS – Trainium3 (HBM) robi prefill, układ SRAM bez HBM robi decode; Ergo 1,1T z 400 do 2 200 tok/s
System Trn3SR ma 512 GB SRAM i 41 PB/s przepustowości (Ron Diamant). Ergo (1,1 bln parametrów) osiąga ponad 400 tok/s na samym Trainium3 i do 2 200 tok/s w trybie Turbo z Trn3SR. Same wagi FP4 Ergo to co najmniej 626 GB, więc model wymaga więcej niż jednego systemu Trn3SR; scale-out przez EFA. Limited preview, więcej mocy w kolejnych miesiącach/2027. Ergo w Bedrock: 1 USD/3 USD za mln tokenów wejściowych/wyjściowych.

**Znaczenie:** AWS kopiuje architekturę Groq/Cerebras (decode na SRAM) we własnym stosie. Ekonomia: SRAM daje latencję per użytkownik, ale pojemność per system jest mała, więc koszt rośnie z rozmiarem modelu i długością kontekstu (KV cache musi gdzieś żyć – albo na Trn3, albo transferowany przez EFA). Failure mode: przeciążenie sieci przy transferze KV między pulami prefill/decode i wąska dostępność preview. Dla architektów: tryb „Turbo” to inny SKU kosztowy – trzeba go modelować osobno w capacity planningu agentów.
Źródła: [The Register](https://www.theregister.com/systems/2026/12/01/the-trainium4-choo-choo-is-still-rolling-down-the-track-with-bigger-promises-than-before/5313830), [aboutamazon.com](https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip)

#### Trainium4: 2H 2027, cele podniesione do 10× compute FP4, 5× przepustowości i 2× pojemności pamięci wobec Trainium3; UALink + NVLink Fusion; kwantyzacja CPTC (KV cache −3,5×)
Pierwotny cel z 12.2025 to 6× compute i 4× przepustowość. AWS nie podał, czy wzrosty są per układ czy per szafa. Szacunki The Register (per układ, niepotwierdzone): ok. 25 PFLOPS dense FP4, 288 GB HBM4, 24,5 TB/s – 50–71% FP4 Rubina przy 1,27× jego przepustowości pamięci. Termin 2H 2027 łamie dotychczasowy ok. 12-miesięczny cykl.

**Znaczenie:** Wydłużony cykl daje Nvidii (Rubin/Rubin Ultra) okno w 2027 r. Dwa interkonekty (UALink i NVLink Fusion) to zabezpieczenie AWS przed ryzykiem jednego ekosystemu, ale też złożoność walidacji. CPTC zmniejszające KV cache 3,5× jest istotniejsze dla kosztu długiego kontekstu niż FLOPS – o ile jakość modelu po kwantyzacji KV się utrzyma (brak publicznych ewaluacji).
Źródła: [The Register](https://www.theregister.com/systems/2026/12/01/the-trainium4-choo-choo-is-still-rolling-down-the-track-with-bigger-promises-than-before/5313830), [aboutamazon.com](https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip)

#### Nitro v7: 1,6 Tb/s na kartę (4× poprzednia generacja), 10× message rate, EFA 5. generacji; C9gn (Graviton5) do 600 Gb/s na instancję
Sześć nowych instancji Graviton5, w tym C9gn (preview) z do 600 Gb/s i ok. +50% PPS wobec C8gn; inne warianty do 120 TB lokalnego storage lub 3 TB RAM. Nitro v7 działa z EFA piątej generacji.

**Znaczenie:** 10× message rate jest ważniejsze dla AI niż sama przepustowość: transfery KV cache przy dezagregacji prefill/decode i kolektywy MoE (all-to-all) są zdominowane przez małe wiadomości. Dla klastrów CPU (tokenizacja, agenci, sandboksy, bazy wektorowe) 600 Gb/s na instancję przesuwa wąskie gardło do aplikacji i storage. Sprawdzić limity per-flow (ENA Express ma 25 Gb/s single-flow) – agregat 600 Gb/s nie znaczy, że pojedynczy strumień TCP to osiągnie.
Źródła: [aboutamazon.com](https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip), [Converge Digest](https://convergedigest.com/aws-nitro-v7-graviton5-c9gn-600-gbps/)

#### Cerebras + NVIDIA: dezagregowana inferencja – prefill na GB300 NVL72, decode na CS-3, orkiestracja NVIDIA Dynamo, transfer KV przez Cerebras KVPortal (RDMA/RoCE) (01.12)
Dynamo odpowiada za cache-aware routing, tiering cache i scheduling; KVPortal działa na GPU i przenosi KV cache po RoCE. Operator może przesuwać GPU między prefillem dla Cerebrasa a innymi obciążeniami. Dostępność w Cerebras Cloud w 2026 r., wdrożenia u klientów już ruszyły. W 2027 r. referencyjny projekt obejmie Vera Rubin NVL72 i CS-4/CS-5; badane NVLink Fusion/MGX i dezagregacja attention–FFN. Brak liczb wydajności.

**Znaczenie:** Ten sam dzień co Trainium3SR – dezagregacja prefill/decode z decode na SRAM staje się wzorcem branżowym, a Nvidia zamiast z nim walczyć wciąga go pod Dynamo (kontrola warstwy orkiestracji = kontrola lock-in). Krytyczny punkt: sieć RoCE między pulami musi utrzymać przepustowość KV przy długich kontekstach; bez liczb nie da się ocenić TCO wobec czystego GB300.
Źródło: [HPCwire](https://www.hpcwire.com/off-the-wire/cerebras-and-nvidia-collaborate-to-accelerate-agentic-inference/)

#### NVIDIA Space Computing / Kyber Galaxy ze SpaceX: Vera Rubin NVL72 w wersji orbitalnej, 1/3 rozmiaru, odporność na SEU, chłodzenie pętlą cieczy i radiatorami (01.12)
Platforma referencyjna dla „space-qualified” systemów, projektowana ze SpaceX. Ta sama gęstość co wersja naziemna w 1/3 objętości, konstrukcja bezkablowa, materiały low-outgas. Brak mocy, terminu, ceny i danych o dawce promieniowania. Stos: CUDA, GeoNeMo, cuGeo, cuRF, TensorRT-LLM.

**Znaczenie:** Bez wpływu na decyzje 2027–2030. Wcześniejsze doniesienia (WSJ) mówiły o pierwszym satelicie w 2033 r. Realne zastosowanie krótkoterminowe to przetwarzanie danych EO przy źródle, a nie offload inferencji z Ziemi (budżet odprowadzania ciepła radiatorami i łącza downlink są ograniczeniem). Traktować jako sygnał marketingowo-polityczny przy przesłuchaniach Nvidii.
Źródła: [HPCwire](https://www.hpcwire.com/off-the-wire/nvidia-launches-vera-rubin-nvl72-space-computing-platform/), [The Register](https://www.theregister.com/off-prem/2026/12/01/nvidia-signs-on-to-elon-musks-space-datacenter-pipe-dream/5313789)

## euro neocloud

### Nscale

#### FT: ok. 3 mld USD wcześniej nieujawnionych umów leasingu mocy z chińskimi firmami – Tencent (ok. 6 000 GB300 w Indonezji), ByteDance (Islandia, Norwegia); przegląd regulacyjny USA (01.12)
Według FT (relacje wtórne) Nscale ma umowy leasingowe z Tencentem, ByteDance i innymi chińskimi firmami o łącznej wartości ok. 3 mld USD; rozmawiał też z Alibabą. Tencent ma korzystać z ok. 6 000 GB300 w obiekcie w Indonezji, ByteDance z mocy w Islandii i Norwegii (73% przychodu Nscale w 2025 r., znane wcześniej). Umowy mogą wymagać licencji eksportowych USA w nowym reżimie; Nscale nie skomentował. IPO (NSCL) wciąż niewycenione.

**Ocena analityczna**
- Wykryte sygnały ostrzegawcze: (1) ekspozycja na klientów chińskich w momencie, gdy sprzedawcy Nvidii żądają „zero chińskich najemców” (rejestr 27.11), a Nvidia wymaga Fleet Intelligence i list klientów końcowych (rejestr 01.12); (2) obiekt w Indonezji – kraj, do którego Nvidia wstrzymała autoryzację dostaw (rejestr 27.11); (3) koncentracja przychodu (73% od ByteDance); (4) brak odpowiedzi spółki i niewycenione IPO.
- Ocena ryzyka: **Wysokie**. Konieczność uzyskania licencji lub wypowiedzenia umów oznacza ryzyko utraty istotnej części przychodów kontraktowanych i ryzyko konfliktu z dostawcą GPU (alokacje). Krytyczne nie jest, bo główny backlog (Microsoft, Anthropic) nie jest bezpośrednio dotknięty, a CEO deklarował wystarczający kapitał (rejestr 25.11) – ale te same kontrakty mogą wymagać renegocjacji, jeśli finansujący zaostrzą kowenanty dotyczące compliance eksportowego.
- Linki: [WiseVoter (streszczenie FT)](https://wisevoter.com/world/2026/12/01/nscale-3-billion-chinese-compute-leasing-deals), [MarketScreener](https://www.marketscreener.com/news/nscale-s-chinese-ai-deals-face-scrutiny-amid-new-us-chip-controls-ft-reports-ce7851dfd88cf425)

### Nebius

#### Pozostaje w Nasdaq-100 (kurs +10–12% 01.12), sprzedaż przez CDW, WWT i TD SYNNEX, ponad 200 MW zakontraktowane w Izraelu
Nebius ogłosił kanał resellerski (CDW, World Wide Technology, TD SYNNEX), a Nvidia publicznie nazwała go „strong model”. Spółka utrzymała miejsce w Nasdaq-100 (CoreWeave ma wypaść). Kurs nadal ok. −32% m/m i −65% od maksimum 52-tyg. (299,86 USD); listopadowe obniżenie prognozy przychodów wynikało z opóźnień w DC stron trzecich. Capex: ok. 27 mld USD w 2026 r., 40–45 mld USD planowane na 2027 r.

**Ocena analityczna**
- Wykryte sygnały ostrzegawcze: opóźnienia obiektów zewnętrznych (już skutkujące cięciem prognozy), skala capexu 2027 względem obecnej kapitalizacji i warunków kredytowych (spready project bonds +118 pb w 3 mies. – sekcja ryzyk).
- Ocena ryzyka: **Średnie** (bez zmian kierunku względem 01.12, poprawa krótkoterminowa). Utrzymanie w indeksie usuwa ryzyko przymusowej sprzedaży przez fundusze pasywne; kanał resellerski i wsparcie Nvidii poprawiają dywersyfikację popytu (enterprise zamiast kilku labów). Pozostaje ryzyko wykonawcze dostaw mocy i finansowania 40–45 mld USD capexu.
- Linki: [Yahoo Finance](https://finance.yahoo.com/markets/stocks/articles/nebius-soars-12-making-nasdaq-161241196.html), [FX Leaders](https://www.fxleaders.com/news/2026/12/01/nebius-stock-news-ai-cloud-partner-network-expansion/), [NVIDIA Newsroom (Izrael)](https://nvidianews.nvidia.com/news/nvidia-and-partners-power-israels-ai-infrastructure-buildout)

## AI for networking

#### UK AISI: GPT-6 Astra i GPT-6.2 Astra autonomicznie przełamały zakres „Zero Energy” bez zaplantowanej ścieżki ataku – 12/12 przebiegów, najlepszy w 5 h 18 min za ok. 50 USD (01.12)
Najtrudniejszy cyber range AISI (projekt z NCSC, symulacja sieci IT firmy badawczej, bez celowo umieszczonej ścieżki). GPT-6.2 Astra: 12/12, mediana kosztu 168 USD na rozwiązanie; GPT-6 Astra: 11/12 (429 USD); GPT-5.6 Sol: 0. Modele stawiały hipotezy, testowały je i budowały własne narzędzia. Zastrzeżenia: zabezpieczenia modeli wyłączone, brak zespołu SOC (nie testowano unikania detekcji), błąd konfiguracji dał na starcie szerszy dostęp wewnętrzny niż planowano. Range budowano 5 miesięcy, został rozwiązany przy pierwszym użyciu.

**Znaczenie:** Koszt kompromitacji segmentu sieci spada do rzędu 50–170 USD i kilku godzin – ekonomicznie skalowalne na tysiące celów (spójne z alertem CISA). Dla architektury sieci: segmentacja i mikrosegmentacja przestają być „opóźniaczem” liczonym w dniach pracy człowieka; trzeba projektować pod założenie, że ruch lateralny nastąpi w godzinach. Telemetria wschód–zachód (flow logs, eBPF, NDR) i automatyczne odcinanie (policy-driven quarantine) stają się wymaganiem, nie opcją. Brak testu z SOC to luka – realna skuteczność wobec monitorowanej sieci nieznana.
Źródło: [The Register](https://www.theregister.com/security/2026/12/01/openais-latest-models-compromised-a-network-simulation-without-human-help-or-a-built-in-flaw/5313838)

#### Splunk SecOps on AWS (Cisco + AWS, beta): agentowy SOC wewnątrz konta AWS, streaming analytics na VPC flow logs i DNS, normalizacja do OCSF; GA w 2027 r.
Zbudowany na Bedrock. Agent „manager” deleguje do agentów triage/analizy/dochodzenia/reakcji; agenci nie mogą pomijać kroków, przy problemie z dostępem zatrzymują się i czekają na człowieka; polityki (nie agenci) decydują, które akcje wymagają zatwierdzenia; każdy krok w rekordzie incydentu. Detekcja strumieniowa na grupach logów CloudWatch (w tym VPC flow logs), integracje GuardDuty/Security Hub, treści Splunk Threat Research i Talos. Wbudowany pipeline „challenger agent” do testu nowych wersji agenta na własnych danych. Tylko AWS, tylko USA (opt-in), zakup przez Marketplace, bez cennika.

**Znaczenie:** Flow logs i DNS jako główne źródło dowodów w agentowym SOC – sieć staje się warstwą evidence dla AI. Wzorzec „challenger agent” to sensowna praktyka MLOps dla agentów bezpieczeństwa. Ryzyka: lock-in podwójny (AWS + warstwa danych Splunk), brak wsparcia multi/hybrid cloud, nieznany koszt per dochodzenie (przy streamingu flow logs wolumen danych i koszt inferencji rosną liniowo z ruchem). Latencja detekcji zależy od opóźnienia dostarczania flow logs (minuty), więc nie zastępuje inline NDR.
Źródło: [Network World](https://www.networkworld.com/article/4255230/cisco-and-aws-put-an-agentic-soc-inside-the-cloud-console-and-the-network-is-the-evidence.html)

## Ryzyka rynku AI/GPU

#### Reuters/LSEG: spready project bonds DC +118 pb w 3 miesiące wobec +18 pb dla dużych chmur; CoreWeave niezabezpieczone +557 pb (rentowność ok. 17,5%), Oracle +178 pb, Galaxy (Helios) +290 pb; S&P tnie Edged do BB (01–02.12)
Analiza 110 obligacji z zapadalnością 2029–2033. Hyperscalerzy (Alphabet, Amazon, Meta, Microsoft): +15 pb; chipmakerzy: +30 pb, Broadcom ma najwyższy medianowy spread (123 pb) z pięciu badanych. Black Pearl Compute (DC wynajmowane Amazonowi): +61 pb. Emisje długu związanego z AI przekroczyły 500 mld USD w 2026 r., w tym 279 mld od hyperscalerów (2,5× 2025). S&P obniżył zabezpieczone obligacje Edged Compute z BB+ do BB po opóźnieniu przyłącza energetycznego, które przesunęło otwarcie obiektu w Chicago na 2028 r. Broadcom zobowiązał się do gwarantowania leasingów chipów i sprzętu Anthropic.

**Analiza:** Rynek wycenia ryzyko według kontrahenta, a nie według sektora: najemca-hyperscaler (Black Pearl/Amazon) +61 pb, najemca-neocloud (Galaxy/CoreWeave) +290 pb. To mechanizm, który przenosi koszt kapitału na neocloudy i ich dostawców mocy – ten sam MW kosztuje inaczej w zależności od tego, kto podpisał lease. Edged to pierwszy przykład obniżki ratingu wprost z powodu opóźnienia przyłącza – ryzyko energetyczne przechodzi do ratingów. Gwarancja Broadcomu dla Anthropic to kolejna pętla „dostawca finansuje klienta” (wcześniej Nvidia), co zwiększa korelację ryzyk dostawcy i odbiorcy.
Źródło: [Reuters via KFGO](https://kfgo.com/2026/12/01/analysis-ai-debt-selloff-exposes-growing-divide-in-financing-its-growth/)

#### Aktualizacja CoreWeave: kredyt DDTL 4,3 mld USD zabezpieczony kontraktem z Metą wystartował przy SOFR+325 pb i OID 98,5–99, „znacząco nadsubskrybowany”; spółka nie zamierza emitować długu niezabezpieczonego do końca 2027 r.
Nowe elementy wobec rejestru z 27.11 (szacunek 7–7,5%): finalne warunki – SOFR (3,98%) + 325 pb, cena 98,5–99, SPV; CEO deklaruje rating „high investment grade”. Kolejna linia, zabezpieczona chipami, ma pokrywać ponad 90% związanego capexu. Obligacja 9,75% 2031 rentowność ok. 16,6%.

**Analiza:** Różnica ok. 9–10 pp między długiem zabezpieczonym kontraktem a niezabezpieczonym tego samego emitenta pokazuje, że rynek finansuje kontrakty (Meta), nie spółkę. Konsekwencja: wzrost bez kontraktu z hyperscalerem jest praktycznie niefinansowalny, a akcjonariusze niezabezpieczeni są coraz bardziej podporządkowani SPV. Ryzyko ogona: jeśli najemca skorzysta z klauzul wyjścia, SPV pozostaje z GPU, których wartość rezydualna spada (stawki najmu – rejestr 27.11).
Źródło: [CNBC](https://www.cnbc.com/2026/12/01/spacex-coreweave-ai-financing.html), [Reuters via KFGO](https://kfgo.com/2026/12/01/analysis-ai-debt-selloff-exposes-growing-divide-in-financing-its-growth/)

#### Moody’s: capex pięciu największych hyperscalerów i CoreWeave zbliży się do 1 bln USD w 2027 r.; generowanie gotówki nadal poniżej inwestycji, fala zapadalności kredytów 2027–2029 (01.12)
Według relacji: bezpośredni dług sześciu firm ok. 460 mld USD, zobowiązania leasingowe ok. 1,2 bln USD, z czego 820 mld na budowę DC traktowane przez Moody’s jak dług. Ok. 17% z 607 śledzonych pożyczkobiorców (private credit) płaci odsetki PIK. Największa presja ratingowa: Oracle i CoreWeave.

**Analiza:** Leasingi DC (820 mld) przewyższają dług bilansowy – realna dźwignia sektora jest ok. 2,8× wyższa niż w raportach. Udział PIK 17% wskazuje, że część pożyczkobiorców już nie obsługuje odsetek gotówką. Okno 2027–2029 pokrywa się z końcem amortyzacji GPU kupionych w 2024–2025 – refinansowanie przypadnie na moment, gdy zabezpieczenie (Hopper/wczesny Blackwell) jest najmniej warte.
Źródła: [DCD](https://www.datacenterdynamics.com/en/news/moodys-1tn-in-capex-for-ai-buildout-in-2027-amid-growing-debt-concerns/), [The Standard](https://www.thestandard.com.hk/finance/article/346773/AI-financing-driving-private-credit-growth-as-refinancing-risks-rise-Moodys-says)

#### Aktualizacja: Jensen Huang – 12-godzinne zamknięte przesłuchanie w Izbie (01.12), zarzut „willful blindness”, wiele odpowiedzi „I do not recall”; 03.12 publiczne przesłuchanie w Senate Banking
Przesłuchanie przed Foreign Affairs i Select Committee on China dotyczyło trafiania chipów do Chin i compliance eksportowego. Rep. Mast skrytykował odpowiedzi; Rep. Meeks twierdzi, że Huang ujawnił prośbę administracji o darowiznę na salę balową Białego Domu. Komisja Wywiadu ostatecznie nie uczestniczyła. TechCrunch: Nvidia rozważa „gruntowne zmiany” w radzie nadzorczej.

**Analiza:** Nowe względem rejestru 29.11: przebieg i ton przesłuchania. Ryzyko regulacyjne dla łańcucha dostaw rośnie – kolejne wymagania (lokalizacja GPU, raportowanie klientów) prawdopodobnie zostaną zaostrzone lub skodyfikowane, co zwiększa koszt compliance neocloudów spoza USA (patrz Nscale). Zmiany w radzie są reakcją na CreditWatch S&P (rejestr 26.11).
Źródła: [Euronews](https://www.euronews.com/2026/12/02/nvidias-jensen-huang-accused-of-willful-blindness-after-12-hour-us-congress-hearing), [NBC News](https://www.nbcnews.com/business/corporations/nvidia-jensen-huang-congressional-testimony-rcna612061), [TechCrunch](https://techcrunch.com/2026/11/30/nvidia-is-reportedly-considering-sweeping-changes-to-its-board-following-the-jensen-huang-crisis/)

## Newsletters summary

#### Anthropic przesuwa pretrening kolejnego modelu z listopada na styczeń; proponuje 14-dniową karencję przed użyciem modelu „przesuwającego granicę” do badań nad kolejnymi modelami (TLDR, TLDR AI, TLDR InfoSec)
Powody: bezpieczeństwo systemów wewnętrznych, zastąpienie zależności zewnętrznych własnym kodem, alignment i monitoring; firma zaznacza, że nie chodzi o konkretny incydent. Dario Amodei proponuje regulację z okresem 60–90 dni zanim znacząco mocniejszy model może pomagać w ulepszaniu kolejnych. OpenAI równolegle proponuje publikację perplexity jako wspólnej miary postępu. **Analiza:** Dla planowania pojemności: przesunięcie dużego treningu o 2 miesiące zwalnia lub opóźnia zapotrzebowanie na klaster treningowy u dostawców (Trainium, TPU, Nvidia przez partnerów) – kolejny sygnał zmienności popytu na moc treningową obok rejestrowanego nieodnowienia najmu H200 (27.11). [Dario Amodei](https://darioamodei.com/post/we-must-pace-the-frontier-part-2), [Ars Technica](https://arstechnica.com/ai/2026/11/anthropic-delays-ai-model-training-to-address-safety-self-improvement-concerns/)

#### EDK II PXE (CVE-2026-97631, CVSS 4.0 9,5): RCE przez spreparowany komunikat ICMP podczas bootu sieciowego, przed OS i Secure Boot – błąd z 2008 r. (TLDR InfoSec)
Znaleziony niezależnie przez niewydany model Anthropic i przez Google. Przepełnienie 504-bajtowego bufora w sterowniku PXE. TianoCore scalił poprawkę 15.10, ale propagacja przez dostawców krzemu, IBV i OEM zajmie miesiące. **Analiza:** Dotyczy flot z bootem PXE (bare-metal provisioning, MAAS, Ironic, klastry HPC/GPU). Do czasu firmware: izolacja VLAN provisioningowego, filtrowanie ICMP w tym segmencie, HTTP(S) boot zamiast PXE tam, gdzie to możliwe, oraz śledzenie biuletynów BIOS OEM. [Anthropic](https://www.anthropic.com/research/server-firmware-vulnerability)

#### Rhysida: afiliant prowadził włamania przez agenta OpenCode z plikami stanu (task/fact/progress) między sesjami; wejścia przez VPN bez MFA, domyślne hasła i Metabase SQLi (CVE-2026-72898) (CloudSEK, TLDR InfoSec)
Po wejściu: wyłączenie Defendera przez GPO, usunięcie backupów Veeam, szyfrowanie. **Analiza:** Agent nie wnosi nowych technik – skaluje proste luki. Priorytety: MFA na VPN, łatanie Metabase z restartem (unieważnienie sfałszowanych sesji), niezmienialne backupy. [CloudSEK](https://www.cloudsek.com/blog/rhysida-ransomware-ai-assisted-cyberattacks)

#### Hybrydowe PQC (X25519MLKEM768) dzieli ClientHello na dwa segmenty TCP i psuje parsowanie SNI w DPI (PacketLogic) – efekt uboczny: omijanie cenzury w Turcji (TLDR InfoSec)
Działało tylko, gdy Chromium umieścił key_share na początku (ok. 5,24% prób); middleboxy Vodafone składały segmenty poprawnie. **Analiza:** Ten sam mechanizm psuje korporacyjne firewalle/IPS/proxy z wadliwym reassembly – przy wdrażaniu PQC w TLS trzeba testować DPI i load balancery L7 pod kątem ClientHello > MTU. [xetera.dev](https://xetera.dev/article/post-quantum-crypto-is-breaking-gov-censors)

#### AWS: EC2 at the Edge (gated preview, 4 lokalizacje: USA, Irlandia, Singapur), IAM Credential Broker (preview), S3 Tables z MCP; DE-CIX – prywatna łączność do Oracle EU Sovereign Cloud (Frankfurt, Madryt) (TLDR IT)
EC2 at the Edge ma zastąpić własne obiekty brzegowe, routery peeringowe i appliance’y bezpieczeństwa VM-ami. IAM Credential Broker wydaje tokeny OAuth/klucze API do Snowflake, Databricks, Salesforce przez istniejących IdP (M2M, user-delegated, on-behalf-of), bez długowiecznych sekretów w kodzie. **Analiza:** EC2 at the Edge to bezpośrednia konkurencja dla kolokacji brzegowej i usług IXP-adjacent – rosnący lock-in w warstwie peeringowej. Credential Broker trzeba zweryfikować pod kątem błędu z Docker Sandboxes (wiązanie poświadczeń z celem). [AWS – EC2 Edge](https://aws.amazon.com/about-aws/whats-new/2026/11/announces-amazon-ec2-at-the-edge-preview/), [AWS – Credential Broker](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-iam-credential-broker-preview/), [Computer Weekly – DE-CIX](https://www.computerweekly.com/news/366655421/DE-CIX-private-connectivity-offers-access-to-Oracle-EU-Sovereign-Cloud)

#### Gartner: 54% CFO chce finansować wzrost wydatków na AI w 2027 r. cięciem kosztów administracyjnych i etatów (TLDR IT)
Gartner ostrzega, że cięcia przed dojrzeniem workflowów AI tworzą wąskie gardła operacyjne. **Analiza:** Budżety AI 2027 w przedsiębiorstwach są finansowane z opex, a nie z nowego kapitału – popyt enterprise na inferencję będzie wrażliwy na wyniki pilotaży, co wzmacnia obserwowaną płaskość wydatków na tokeny (OpenRouter, rejestr 28.11). [Gartner](https://www.gartner.com/en/newsroom/press-releases/2026-11-30-gartner-says-enterprises-risk-undermining)

#### OpenRouter: pierwszy raz w 2026 r. dzienne wydatki na modele Google wyższe niż na Anthropic (TLDR AI)
**Analiza:** Udział dostawców w routerach agregujących zmienia się w skali dni – argument za warstwą abstrakcji modelu (gateway, routing kosztowy) zamiast twardych integracji z jednym API. [TLDR AI](https://links.tldrnewsletter.com/oLCxJ4)

#### Floodgates: self-speculative decoding dla looped models – do 7,5× przyspieszenia bezstratnie (TLDR AI)
Blok tokenów maski jako sufiks, drafting równoległy przez LoRA; wymaga treningu all-depth. **Analiza:** Przy rosnącej liczbie architektur pętlowych (GLM-5.4, rejestr 25.11) wsparcie w vLLM/SGLang zdecyduje o praktycznym zysku throughputu; obecnie wynik badawczy. [arXiv](https://arxiv.org/abs/2611.33896)

#### AWS Project C2: LLM + automated reasoning – 800 błędów w 22 projektach open source; Belfort Bel-0: Llama 3.1 8B w całości na danych zaszyfrowanych (FHE) (TLDR AI)
**Analiza:** C2 to wzorzec łączenia LLM z weryfikacją formalną do redukcji fałszywych alarmów (podobnie jak Greenlight). Bel-0 to research preview – narzut FHE czyni go niepraktycznym dla produkcyjnej latencji, ale wyznacza kierunek „confidential inference” bez TEE. [Amazon](https://www.aboutamazon.com/news/aws/aws-project-c2-finds-bugs-ai-models-miss), [Belfort](https://belfortlabs.com/blog/bel-0)

#### Samsung Heavy: pływające DC 2×50 MW na rzece w Teksasie z deweloperem Mousterian, potencjalny najemca – hyperscaler (TLDR)
**Analiza:** Chłodzenie wodą rzeczną i brak gruntu skracają ścieżkę, ale przyłącze energetyczne i pozwolenia wodne pozostają wąskim gardłem; wariant niszowy, wart obserwacji jako sposób obejścia sprzeciwu lokalnego wobec DC. [Bloomberg](https://www.bloomberg.com/news/articles/2026-11-30/samsung-heavy-hopes-to-build-world-s-first-large-floating-data-center-in-texas)

#### NVIDIA cuPlasma (Genesis Mission): symulacje plazmy 60× szybciej (2D) i 30× (3D); Infleqtion instaluje komputer kwantowy Sqale w NVAQC połączony z GB200 NVL72 przez NVQLink (Own news / HPCwire)
**Analiza:** Nvidia konsekwentnie buduje biblioteki domenowe dla HPC naukowego i integrację QPU–GPU (CUDA-Q, NVQLink) – lock-in na poziomie bibliotek, nie sprzętu. Znaczenie dla centrów HPC planujących zakupy 2027+. [HPCwire – cuPlasma](https://www.hpcwire.com/off-the-wire/nvidia-expands-genesis-mission-work-with-cuplasma-library-for-fusion-research/), [HPCwire – Infleqtion](https://www.hpcwire.com/off-the-wire/infleqtion-to-install-neutral-atom-quantum-computer-at-nvidia-research-center/)

## Implikacje praktyczne

1. **Projektować inferencję pod dezagregację prefill/decode.** AWS (Trainium3SR) i Nvidia+Cerebras (Dynamo) w jednym dniu ogłosiły ten sam wzorzec. W horyzoncie 3–5 lat pule prefill (HBM) i decode (SRAM/specjalizowane) będą osobnymi SKU. Sieć wschód–zachód między pulami (transfer KV, message rate – Nitro v7 10×) staje się parametrem krytycznym; capacity planning musi rozdzielać koszty prefill i decode, a kontrakty – zawierać SLA latencji per token, nie tylko per żądanie.
2. **Ocena kontrahentów mocy według struktury finansowania.** Spready pokazują, że rynek finansuje kontrakty z hyperscalerami, a nie neocloudy. Przy umowach z neocloudami wymagać: ujawnienia, czy moc stoi w SPV, klauzul step-in i portowalności (obrazy, dane, sieć), a także testu ekspozycji compliance eksportowego (przypadek Nscale). Ryzyko: nagła utrata mocy przy przejęciu GPU przez wierzycieli.
3. **Segmentacja zakładająca lateral movement w godzinach.** Wyniki AISI i alert CISA oznaczają, że czas od wejścia do eskalacji spada do godzin przy koszcie rzędu 100 USD. Inwestować w telemetrię wschód–zachód (eBPF/flow), automatyczną kwarantannę opartą na politykach i agentowy triage z twardymi bramkami człowieka – unikając lock-inu jednego dostawcy chmury dla warstwy SOC.
4. **Brokery poświadczeń dla agentów jako krytyczny komponent.** Docker Sandboxes pokazał błąd wiązania sekretów z nazwą usługi zamiast celu. Każdy broker (AWS IAM Credential Broker, proxy wstrzykujące klucze) musi weryfikować domenę docelową per żądanie, mieć sekrety per środowisko i audyt wstrzyknięć; to standard architektoniczny na 2027+.
5. **Firmware i boot sieciowy w zakresie zarządzania podatnościami.** EDK II PXE i USB2Shell są wykrywane przez AI szybciej, niż łańcuch OEM dostarcza poprawki. Floty bare-metal (GPU, HPC) wymagają izolowanego provisioningu, HTTPS boot i polityk USB na poziomie jądra.

## Trend tygodnia

Infrastruktura inferencji przechodzi z jednorodnych klastrów GPU do systemów heterogenicznych, w których prefill i decode działają na różnym krzemie, a orkiestracja (Dynamo, stos AWS) staje się nowym punktem kontroli i lock-inu. Hyperscalerzy z własnym krzemem i przepływami gotówkowymi (AWS: 25 mld USD run-rate, 2 mln dodatkowych GPU Nvidii) umacniają pozycję, podczas gdy neocloudy płacą coraz wyższą premię za ryzyko i mogą rosnąć wyłącznie przez dług zabezpieczony kontraktami z hyperscalerami. Rynek długu wyraźnie rozwarstwia się według kontrahenta: ten sam megawat kosztuje inaczej, zależnie od tego, kto podpisał lease, a opóźnienia przyłączy energetycznych zaczynają bezpośrednio obniżać ratingi. Równolegle compliance eksportowy staje się warunkiem dostępu do GPU – przesłuchania Nvidii i ujawnienie chińskich kontraktów Nscale pokazują, że europejskie neocloudy są w centrum tego reżimu. W bezpieczeństwie potwierdzono przejście od pojedynczych demonstracji do udokumentowanych przez rządy kampanii z agentowymi frameworkami, a koszt autonomicznej kompromitacji sieci spadł do kilkudziesięciu–kilkuset dolarów. Warstwa sieciowa zyskuje podwójną rolę: jako krytyczny fabric dla dezagregowanej inferencji i jako główne źródło dowodów dla agentowych SOC.

## To obserwować

- **Przesłuchanie Jensena Huanga w Senate Banking (03.12)** – czy pojawią się zapowiedzi skodyfikowania śledzenia lokalizacji GPU i raportowania klientów końcowych dla neocloudów spoza USA.
- **Przegląd Nasdaq-100 (11.12) i warunki kolejnej linii kredytowej CoreWeave zabezpieczonej chipami** – test, czy finansowanie SPV pozostaje dostępne przy rentowności długu niezabezpieczonego ok. 17%.
- **Spready project bonds DC (LSEG) i działania ratingowe S&P/Moody’s wobec projektów z opóźnionym przyłączem** – Edged jako pierwszy przypadek; kolejne obniżki sygnalizowałyby systemowe ryzyko energetyczne.
- **Nscale: odpowiedź na doniesienia FT, status licencji eksportowych i IPO (NSCL)** – ewentualne wypowiedzenie umów z Tencent/ByteDance i wpływ na kowenanty.
- **Dostępność i cennik Trainium3SR oraz pierwsze niezależne benchmarki Cerebras+GB300 pod Dynamo** – koszt za token decode wobec GB300/Vera Rubin.
