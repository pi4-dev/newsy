# Raport Zbiorczy IT – 2026-12-04

Zakres: od edycji 2026-12-03 (07:30 Europe/Warsaw) do 2026-12-04 07:30. Pominięto fakty opisane w edycjach z 27.11–03.12; aktualizacje zawierają wyłącznie nowe elementy.

## Raport technologiczny

### Technologia

#### Vite CVE-2026-140097 (CVSS 4.0 9,1): jedno nieuwierzytelnione żądanie do wystawionego dev servera daje odczyt plików i RCE w procesie Node; próby eksploatacji od 19.11
Resolver Vite wstawia ID modułu z URL do generowanego JS modułów wirtualnych `__vite-browser-external:` i `__vite-optional-peer-dep:` bez escapowania (CWE-116). Wstrzyknięty import trafia na allow-listę `server.fs`, więc kolejne żądanie `/@fs/` zwraca pliki spoza projektu. Kod, który dotrze do ewaluacji `new Worker`/`import.meta.glob`, wykonuje się w procesie Node; blokada globali nie jest granicą bezpieczeństwa (obejście przez `globalThis.process.getBuiltinModule`). Podatne: 4.0.0–6.4.5, 7.0.0–7.3.7, 8.0.0–8.3.6, vite-plus ≤1.5.0. Poprawki: 6.4.6, 7.3.8, 8.1.7, 8.2.5, 8.3.7. W Vite 8 błąd siedzi w binarce Rolldown (wymagany Rolldown 1.2.17/1.1.7). Vite 4 i 5 nie mają gałęzi z poprawką. VulnCheck dodał lukę do swojego KEV 01.12 z flagą eksploatacji. DugganUSA odnotował 44 żądania z 20 adresów (głównie wynajmowane VPS) od 19.11; 36 to sprawdzenia markera `V0_HIT`, 8 podmieniało funkcje odpowiedzi HTTP Node. Według stanu z 30.11 luki nie ma w CISA KEV.

**Znaczenie:** Ryzyko dotyczy stacji deweloperskich, środowisk CI preview i kontenerów z `--host`/`0.0.0.0`, a nie buildów produkcyjnych. Główny failure mode: lockfile przypina starego Rolldowna, więc podbicie samej wersji Vite nie usuwa luki. Trzeba też sprawdzić kopie Vite osadzone we frameworkach (`npm ls vite`). Niezałatany serwer, który był osiągalny z sieci, należy traktować jako przejęty: `.env`, poświadczenia chmurowe i tokeny ze środowiska powłoki do rotacji. Mapowanie portów w Dockerze ustawić na `127.0.0.1:5173:5173`.
Źródło: [DugganUSA](https://www.dugganusa.com/post/vite-cve-2026-140097-dev-server-rce)

#### TeamCity On-Premises CVE-2026-136858: nieuwierzytelnione podszycie pod build agenta – przejęcie buildów, kradzież sekretów, podmiana artefaktów
Atakujący, który ma dostęp HTTP(S) do serwera, może podszyć się pod istniejącego agenta, przejąć jego buildy i sekrety oraz umieścić zmodyfikowane artefakty używane przez kolejne buildy. Podatne są wszystkie wersje on-prem. Poprawki: 2026.1.7, 2026.2.3, 2026.3 albo plugin bezpieczeństwa dla wersji od 2021.2. TeamCity Cloud jest już załatane. JetBrains nie odnotował eksploatacji. Zalecenia: ograniczyć `/app/agents` do znanych IP agentów i przeszukać `teamcity-server.log` pod kątem połączeń agentów z innym, niepustym tokenem autoryzacji.

**Znaczenie:** To wektor na łańcuch dostaw, a nie tylko na sam serwer CI. Zatrute artefakty propagują się do kolejnych buildów i wdrożeń, więc po incydencie potrzebna jest rekonstrukcja zaufania do artefaktów (reprodukowalne buildy, porównanie hashy), a nie samo załatanie. Biorąc pod uwagę tempo eksploatacji luk w narzędziach CI w ostatnich tygodniach (Docker Sandboxes, Hex.pm, SAP), na eksploatację tej luki należy liczyć się w ciągu dni, nie tygodni.
Źródło: [JetBrains](https://blog.jetbrains.com/teamcity/2026/12/cve-2026-136858/)

## Raport AI-ML

### Biznes

#### Aktualizacja AWS/Annapurna (SemiAnalysis, 04.12): Annapurna ma osobny P&L poza AWS, a Trainium3 będzie sprzedawany zewnętrznie w 2027 r.
Nowe elementy względem wpisów o re:Invent: od reorganizacji w 12.2025 Annapurna podlega Peterowi DeSantisowi i raportuje bezpośrednio do CEO Amazona, nie do CEO AWS. Andy Jassy potwierdził na konferencji wynikowej za III kw. 2026, że Trainium3 będzie sprzedawany na zewnątrz w 2027 r. SemiAnalysis uważa, że Amazon może też sprzedawać Graviton jako merchant silicon. Argument kosztowy: AWS płaci wewnętrznie koszt BOM, a klient Nvidii płaci ponad 70% marży brutto za system LPX.

**Znaczenie:** Pojawia się trzecie, obok Nvidii i AMD, źródło akceleratorów do własnych DC (on-prem i neocloud), z kompilatorem Neuron, a nie CUDA. Dla capacity planningu oznacza to realną alternatywę cenową w inferencji od 2027 r. Vendor lock-in przesuwa się jednak na Neuron/NKI i EFA/Nitro. Ryzyko: wsparcie poza AWS (firmware, RMA, narzędzia operacyjne) dopiero powstaje.
Źródło: [SemiAnalysis – The Everything Store Now Sells Annapurna Silicon](https://newsletter.semianalysis.com/p/the-everything-store-now-sells-annapurna)

### Technologia

#### Trn3SR od środka (SemiAnalysis): 4 GB SRAM na pakiet, pula DDR5 przez CXL jako bufor KV, push KV z prefill i zamiana użytkowników w czasie rzędu milisekundy
Nowe szczegóły, nieujawnione przez AWS:
- **Pakiet:** 4 GB SRAM w 4 kostkach TSMC N5 (MCM, bez CoWoS i HBM), ok. 1 PF FP4 i ok. 400 TB/s pasma SRAM. Dla porównania Nvidia Groq LP30 ma 500 MB.
- **Szafa:** 16 sledów po 8 układów, czyli 128 układów i 512 GB SRAM; model 1T w FP4 (ok. 530 GB) potrzebuje dwóch szaf.
- **Pula DDR5:** każdy sled ma 4 kanistry DDR5 za kontrolerami CXL Astera Leo, szacunkowo 2–4 TB.
- **KV push:** prefill na Trn3 shardyje KV cache per warstwa i wypycha go przez EFA do puli DRAM; semafor sygnalizuje gotowość, a układ SRAM pobiera KV, gdy ma wolny slot. NIXL obsługuje push KV od ok. 6 miesięcy.
- **Latencje:** zamiana użytkownika w SRAM zajmuje ok. 1 ms. Przeskok między etapami potoku wewnątrz szafy po PCIe trwa poniżej 1 µs, a między szafami przez EFA 3,6–10 µs.
- **Równoległość:** TP + PP, bez expert parallelism.
- **Tryb UltraEfficient (AFD):** na Trn3 wraca tylko ok. 1/4 warstw (global attention); w LPX wraca cała attention.

**Analiza:** Pula DRAM rozwiązuje słabość architektur SRAM (pojemność KV przy długim kontekście) i odcina jitter sieci od kosztownego SRAM. Failure mode wskazany przez autorów: krótkie pętle agentowe (częste tool calls) mogą zagładzać układy, które czekają na DRAM lub trzymają bezczynnych użytkowników w SRAM. Benchmark 2 200 tok/s nie podaje długości kontekstu. Dla agentowych obciążeń realnie będzie mniej. Wąskim gardłem podaży jest serwerowy DDR5 (por. niedobór DRAM i karta CXL HPE dla DDR4).
Źródło: [SemiAnalysis](https://newsletter.semianalysis.com/p/the-everything-store-now-sells-annapurna)

#### Trainium4 – architektura systemu (SemiAnalysis): Teton Big Max na miedzi NL144, wariant NPO NL1152; realnie ok. 4,6× pasma HBM zamiast 5×
Układ nie ma jeszcze tape-outu (Trainium3 miał go rok temu o tej porze). 5× pasma HBM wymagałoby 12 Gb/s na pin, a HBM4 osiąga maksymalnie ok. 11 Gb/s (Samsung), więc realnie wychodzi ok. 4,6×. AWS zamawia też HBM4E 8-hi (256 GB zamiast 288 GB, za to większe pasmo). Do pracy nad efektywnością energetyczną użyto Opusa (+30%).

Dwie wersje systemu:
- **Teton Big Max (miedź):** 18 tac compute + 10 tac przełączników, 72 układy na szafę, dwie szafy łączone AEC PCIe 7, czyli NL144 i ok. 2 Tb/s na kierunek na układ między szafami.
- **Teton Big Max Plus (NPO), ok. pół roku później:** 16 szaf compute, NL1152, ok. 16 Tb/s na układ. Wymaga przełączników PCIe Gen7 576-lane; przy przełącznikach 320-lane topologia z czterema płaszczyznami rozpada się na dwie rozłączne pary.

Protokół to głównie UALink, z opcją NVLink Fusion; PHY to PCIe 7. Tace wracają do flyover cables (Si-Fly), a retimery i gearboxy dostarcza Astera.

**Analiza:** Skala NL1152 zależy od dwóch niedojrzałych elementów łańcucha dostaw: NPO i przełączników PCIe7 576-lane. Opóźnienie któregokolwiek ogranicza domenę do NL144. Planując capacity na 2H 2027–2028, należy więc zakładać wariant miedziany. Przejście na flyover cables zwiększa liczbę punktów awarii mechanicznej i komplikuje serwis w porównaniu z bezkablowym Trn3.
Źródło: [SemiAnalysis](https://newsletter.semianalysis.com/p/the-everything-store-now-sells-annapurna)

#### DeepSeek DeepInfer na Huawei Ascend 950DT: decode 2,75× szybszy (ok. 6 800 tok/s na kartę przy 4,7 ms TPOT), przychód na godzinę akceleratora ok. 40% Blackwella
Według aktualizacji DeepInfer na GitHub z 01.12, relacjonowanej przez Wccftech:
- **Model i stos:** DeepSeek V4.1-Flash; EP32 → EP64, CANN 9.3, DeepEP-Ascend, FlashMLA, TileLang, DeepGEMM-Ascend.
- **Decode:** z 2 469 do ok. 6 800 tok/s na kartę (212 tok/s na użytkownika).
- **Prefill:** 26 tys. tok/s wobec 77,7 tys. tok/s na Blackwellu.
- **Sprzęt 950DT:** ok. 1 034 TFLOPS FP8 (ok. 17% GB200), 4 TB/s HBM.
- **Przychód na godzinę akceleratora:** przy cenniku off-peak 17,60 USD wobec 47,50 USD dla karty SM100.
- **Pominięte w open source:** menedżer rozproszonego KV cache (97,2% trafień) oraz harmonogramy dezagregacji prefill/decode.

**Analiza:** Decode ograniczony pasmem pamięci pozwala słabszemu w FLOPS układowi osiągnąć ok. 30% przepustowości GB200 per karta przy tej samej interaktywności. Chińskie odcięcie od Nvidii jest więc mniej dotkliwe w inferencji niż w treningu i prefill. Kluczowe elementy (KV manager, scheduler) pozostają zamknięte, więc wyniku nie da się zreplikować z repozytorium. Podaż ogranicza uzysk pakowania krajowego HBM (CXMT). Dla rynku zachodniego to sygnał presji cenowej na tokeny modeli otwartych. Dane pochodzą z deklaracji DeepSeek, nie z niezależnego pomiaru.
Źródło: [Wccftech](https://wccftech.com/deepseek-speeds-up-huaweis-ascend-950dt-by-2-75x-to-6800-tokens-sec-while-generating-40-of-nvidia-blackwells-hourly-revenue-with-only-17-of-its-flops/)

#### NVIDIA Mokka + DSX Air: walidacja stosu Kubernetes/Slurm „AI factory” na symulowanych GPU, zanim dotrze sprzęt
Mokka (open source) to agent na węzłach CPU w Kubernetes. Serwuje mock `libnvidia-ml.so` (NVML) według profilu GPU (8 profili, m.in. GB300, B200, H100) i odtwarza drzewo PCI, sysfs, CDI, NVLink/Fabric Manager, IMEX oraz urządzenia IB, więc niezmodyfikowane `nvidia-smi`, GPU Operator, DRA, DCGM i NVSentinel widzą „sprzęt”. DSX Air modeluje fabric Spectrum-X i przypisuje GPU do domen NVLink. Pozwala to testować topology-aware scheduling, fault injection (Xid/ECC przez `nvml-mock-ctl`, cordon/drain), alokację ResourceClaim, Slurm przez Slinky oraz skalę (przykład: 36 → 2 304 węzły). Mokka nie wykonuje CUDA i nie przesyła danych.

**Analiza:** Przy czasach dostaw sprzętu rzędu kwartałów najdroższa jest bezczynność dostarczonych szaf w czasie bring-upu oprogramowania. Mokka pozwala przenieść testy operatorów, remediacji i monitoringu do CI. Ograniczenie: nie wykrywa problemów NCCL, wydajności ani błędów fizycznego okablowania, które dominują w realnym bring-upie. Wiąże też proces walidacji z narzędziami Nvidii (DSX Air wymaga konta NGC).
Źródło: [NVIDIA Developer Blog](https://developer.nvidia.com/blog/how-to-validate-an-ai-factory-software-stack-ahead-of-hardware-delivery/)

## euro neocloud

### Nscale

#### IPO przesunięte na 2027 r. (najpewniej marzec); inwestorzy sygnalizują wycenę 16–19 mld USD wobec oczekiwanych >30 mld USD; potrzeba ≥30 mld USD na Monarch (Bloomberg, 03.12)
**Fakty:** Według Bloomberga (relacja Investing.com z 03.12) Nscale przesuwa IPO na NYSE na 2027 r., z marcem jako najbardziej prawdopodobnym terminem. Do ukończenia kampusu Monarch w Wirginii Zachodniej potrzebuje co najmniej 30 mld USD długu i kapitału. Kampus powstaje pod sześcioletni kontrakt z Anthropic o wartości 44,6 mld USD. Według wcześniejszych dokumentów IPO Anthropic może wypowiedzieć umowę, jeśli Nscale nie zdobędzie finansowania albo nie dostarczy mocy w terminie. Inwestorzy wskazali wycenę 16–19 mld USD, przy oczekiwaniach spółki powyżej 30 mld USD. We wrześniu Nscale pozyskał 3,36 mld USD z obligacji zamiennych (m.in. od Nvidii). W listopadzie zapowiedział potrzebę dodatkowego finansowania w 2027 r. i spowolnienie rekrutacji.

**Ocena analityczna:**
- **Wykryte sygnały ostrzegawcze:** (1) Luka finansowa ok. 10× większa niż dotychczasowe obligacje zamienne. (2) Klauzula wypowiedzenia powiązana z finansowaniem tworzy pętlę: bez kapitału nie ma kontraktu, a bez pewnego kontraktu trudniej o kapitał. (3) Wycena o ok. 40–50% poniżej oczekiwań obniża wartość equity jako zabezpieczenia długu. (4) Przesunięcie IPO nakłada się na nierozstrzygnięty przegląd umów z chińskimi najemcami (Tencent/ByteDance, wpisy 01–02.12) i przegląd Fleet Intelligence. (5) Okno marcowe przypada po przesłuchaniach Nvidii i w okresie wysokich spreadów dla długu neocloudów.
- **Ocena ryzyka: Wysokie.** Nie jest Krytyczne, bo istnieje kontrakt kotwiczny z silnym kontrahentem, a Nvidia już raz dofinansowała spółkę. Wysokie, bo harmonogram Monarch zależy od rynku, który w ciągu ostatnich 4 tygodni podniósł koszt długu neocloudów o kilkaset pb. Dla europejskich klientów Nscale (Norwegia, Islandia, UK) ryzyko operacyjne krótkoterminowo jest niskie, ale przy umowach wieloletnich należy wymagać step-in rights i klauzul migracji danych.
- **Linki:** [Investing.com (Bloomberg)](https://www.investing.com/news/stock-market-news/nscale-delays-ipo-as-30-billion-funding-challenge-grows-bloomberg-reports-5064988), [Seeking Alpha](https://seekingalpha.com/news/4679223-nscale-pushes-back-ipo-to-2027-bloomberg?feed_item_type=news)

## AI for networking

#### ArtexPot: honeypoty, które wykonują kod wewnątrz kontenera autonomicznego agenta pentestowego ARTEX, bez prompt injection
NebuSec opublikował siedem fałszywych celów. Każdy oferuje agentowi coś, czego ten szuka (poświadczenia, kod źródłowy, działający exploit), w formie, której zwykła obsługa przez agenta wykonuje kod obrońcy w jego własnym kontenerze. Mechanizm opiera się na tym, jak agent przetwarza artefakty (np. uruchamia pobrany exploit lub buduje kod), a nie na manipulacji modelem.

**Analiza:** To pierwsza publicznie dostępna technika „hack-back przez przynętę” wymierzona w agentowe frameworki ofensywne, które CISA i Microsoft opisywały w ostatnich dniach. Skaluje się tanio (statyczne cele), a koszt dla atakującego to izolacja sandboxa agenta. Edge cases: ryzyko prawne aktywnej obrony, możliwość trafienia legalnego, autoryzowanego pentestu oraz szybka adaptacja (sandboxing wykonywania artefaktów w kolejnych wersjach ARTEX). Do telemetrii deception w SOC warto dodać sygnatury zachowań agentów (seryjne pobieranie i uruchamianie exploitów w krótkim czasie).
Źródło: [GitHub NebuSec/ArtexPot](https://github.com/NebuSec/ArtexPot)

#### AI-RAN: O-RU 32T32R na FPGA Agilex 7 (Altera/WNC) z fronthaulem O-RAN 7.2 do NVIDIA Aerial DU na DGX Spark; dostępność 1H 2027
Platforma badawcza pozwala testować modele ML do beamformingu i optymalizacji MIMO na żywym sygnale radiowym. Jest rekonfigurowalna po wdrożeniu i zgodna z 3GPP Rel-18. Równolegle NVIDIA opublikowała Aerial Sense (sensing w sieciach komórkowych na tym samym stosie Aerial).

**Analiza:** FPGA w O-RU pozwala przenosić inferencję bliżej anteny bez nowego ASIC. Koszt i pobór mocy per sektor pozostają jednak wyższe niż w produkcyjnych O-RU na ASIC, więc to narzędzie R&D, a nie wdrożeniowe. Lock-in: pętla trening–wdrożenie wiąże się z Aerial/CUDA po stronie DU. Dla operatorów kluczowe będzie, czy fronthaul 7.2 udźwignie dodatkowy ruch telemetryczny do modeli bez degradacji latencji pętli HARQ.
Źródła: [HPCwire](https://www.hpcwire.com/off-the-wire/altera-and-wnc-unveil-fpga-based-massive-mimo-radio-for-ai-ran-and-6g-research-with-nvidia/), [NVIDIA – Aerial Sense](https://developer.nvidia.com/blog/nvidia-aerial-sense-unlocking-high-fidelity-sensing-in-cellular-networks/)

## Ryzyka rynku AI/GPU

#### Aktualizacja: publiczne przesłuchanie Huanga w Senate Banking (03.12) – przyznanie przemytu, upoważnienie do subpoeny dla sekretarza handlu, zapowiedź nowych struktur compliance w Nvidii
Nowe elementy:
- Huang zeznał: „wierzę, że komputery z naszymi układami są przemycane”. Dochodzenia Nvidii nie wykazały dywersji przez Megaspeed.
- Nvidia zapowiedziała nowego chief compliance officera, komitet rady ds. bezpieczeństwa narodowego i kontroli eksportu oraz technologię śledzenia układów.
- Komisja upoważniła przewodniczącego Tima Scotta do wystawienia subpoeny dla sekretarza handlu Lutnicka, jeśli ten nie stawi się 17.12.
- Sen. Ricketts wezwał do subpoen dla członków rady Nvidii; Scott i Warren są otwarci na ten krok.
- Demokraci przejmują obie izby w styczniu, a Schumer zapowiada, że to „dopiero początek”.
- Kurs NVDA spadł o 1,3%; od szczytu spółka straciła ponad 1 bln USD kapitalizacji.

**Analiza:** Ryzyko przesuwa się z jednorazowego zdarzenia na długotrwały nadzór dwupartyjny. Najbardziej prawdopodobnym skutkiem operacyjnym jest zaostrzenie wymogów KYC i śledzenia sprzętu (rozszerzenie Fleet Intelligence) dla wszystkich klientów spoza USA. To wydłuży alokację i podniesie koszt compliance neocloudów. Termin 17.12 (Lutnick) jest katalizatorem decyzji o licencjach H200 dla Chin.
Źródła: [Al Jazeera](https://www.aljazeera.com/news/2026/12/3/nvidia-ceo-jensen-huang-testifies-before-us-senate-key-takeaways), [Washington Post](https://www.washingtonpost.com/technology/2026/12/03/jensen-huang-hearing-live-updates-nvidia-ceo-testify-before-senate-committee/)

#### Aktualizacja CoreWeave: kredyt 4,3 mld USD zamknięty przy popycie >8–10 mld USD, spread zawężony o 25 pb; środki w escrow na GPU dla Dalton (Georgia)
Nowe elementy względem 02.12 (relacje wtórne za Bloombergiem):
- **Book i pricing:** book zamknięto 5 godzin przed czasem. Według części relacji marża spadła z SOFR+325 do SOFR+300 przy cenie ok. 98,75; inne relacje podają nadal 325 pb (rozbieżność).
- **Środki:** są w escrow na zakup GPU dla DC w Dalton, Georgia, prowadzonego z Core Scientific.
- **Bilans:** dług CoreWeave z leasingami ok. 66,2 mld USD na koniec III kw., dług netto ok. 42,7 mld USD; koszt 5-letniego CDS ponad 2× od czerwca.
- **Sektor:** zespół kredytowy JPMorgan prognozuje 225 mld USD finansowania DC i GPU w 2027 r., wobec 43 mld USD w 2026 r. (stan na połowę listopada).

**Analiza:** Rynek wycenia dwa różne ryzyka CoreWeave: dług zabezpieczony kontraktem z Metą jest prawie inwestycyjny, a niezabezpieczony to high yield ok. 15–17%. Każda kolejna transza zabezpieczona podporządkowuje istniejących obligatariuszy niezabezpieczonych (strukturalne podporządkowanie). Prognoza JPM (+5× r/r) pokazuje skalę potrzeb refinansowania w 2027 r. Jeśli spready projektowe (+118 pb w 3 miesiące, wpis 02.12) się utrzymają, marginalny koszt mocy dla neocloudów wzrośnie szybciej niż stawki najmu GPU, które miękną.
Źródła: [TradingView/Stocktwits](https://www.tradingview.com/news/stocktwits:951c2460b094b:0-coreweave-s-4-3b-loan-offering-is-getting-enough-takers-helping-reduce-its-financing-cost/), [Moomoo](https://www.moomoo.com/news/post/1006631966/subscription-orders-exceed-10-billion-coreweave-crwvus-completes-a-4), [Trefis](https://www.trefis.com/stock/crwv/articles/630827/coreweave-owners-carry-a-rate-risk-oracle-s-mostly-don-t/2026-12-03)

#### SpaceX/Tombstone Resources, Arizona: kampus 1,5 → 6 GW dostanie od spółdzielni SSVEC wyłącznie zasilanie przerywalne (interruptible)
Sulphur Springs Valley Electric Cooperative poinformowała hrabstwo Cochise, że moc dla projektu SpaceX będzie „w pełni przerywalna”. SpaceX ma pokryć koszt zasobów potrzebnych do obsługi projektu, a warunki mają chronić członków spółdzielni przed niespłaconymi kosztami i osieroconymi inwestycjami. Umowa trafi do Arizona Corporation Commission.

**Analiza:** To kolejny po NERC i BAAJA sygnał, że duże obciążenia AI dostają przyłączenia drugiej kategorii. Kampus z zasilaniem przerywalnym potrzebuje własnej generacji lub magazynów na pełną moc albo akceptuje przestoje, co wprost obniża wykorzystanie GPU i ekonomię przychodu na GPUh. Wzorzec „płacisz za wszystko i jesteś odłączany pierwszy” prawdopodobnie upowszechni się w spółdzielniach i u mniejszych dostawców energii. Dla modeli TCO oznacza to dodatkowy CAPEX na generację on-site.
Źródła: [Data Center View, 03.12](https://datacenterview.substack.com/p/data-center-view-december-3-2026), [Cochise County – dokument](https://www.cochise.az.gov/DocumentCenter/View/29401)

## Newsletters summary

#### Jamf Pro: 35 działających poświadczeń MDM z publicznych repozytoriów i obrazów Docker Hub – dostęp do 41 102 Maców w 33 flotach (GitGuardian, TLDR InfoSec)
Na 893 znalezione poświadczenia 35 działało. Dwa dawały prawo do zdalnego wymazania urządzeń i uruchamiania skryptów jako root na wszystkich urządzeniach; jedno kontrolowało 17 067 urządzeń i mogło tworzyć bearer tokeny ważne 31,7 roku, które działały nawet po rotacji sekretu. Większość wycieków pochodziła ze skryptów administracyjnych z poświadczeniem wpisanym w wywołanie `curl`. Sześć tygodni po zgłoszeniu 14 poświadczeń nadal działało.
**Analiza:** Rotacja sekretu nie unieważnia wcześniej wydanych tokenów, co jest klasycznym failure mode systemów MDM i IAM. Procedura reagowania musi obejmować revoke wszystkich tokenów API, a nie tylko zmianę hasła. Konto MDM z prawem wipe to w praktyce przycisk ransomware dla całej floty, więc wymaga JIT i osobnego tieringu.
Link: [GitGuardian](https://blog.gitguardian.com/jamf-pro-credentials-leaked/)

#### WP Rocket < 3.24.2 (CVE-2026-125812, CVSS 9,8): nieuwierzytelnione RCE w PHP, eksploatacja zautomatyzowana od 25.11 (TLDR InfoSec)
Luka występuje przy włączonym CSS background LazyLoad lub Host Fonts Locally. IoC: pliki `wp-media-*.php` w `wp-content`, `uploads` i `wp-rocket-config`.
**Analiza:** Wtyczka jest bardzo popularna w hostingu współdzielonym. Dostawcy hostingu powinni wymusić aktualizację na poziomie platformy i skanować IoC masowo, bo klienci końcowi nie zareagują na czas.
Link: [The Hacker News](https://thehackernews.com/2026/12/hackers-target-critical-wp-rocket-flaw.html)

#### Aktualizacja advisory NSA ws. PQC – interpretacja F. Valsordy: P-256 i X25519/Ed25519 „prawdopodobnie złamane lub istotnie słabsze”, RSA i P-384 tylko jako rozwiązanie przejściowe (TLDR)
Nowy element względem wpisu z 03.12: lektura advisory wskazuje, że to krzywe 256-bitowe, a nie RSA, są uznawane za najbardziej zagrożone. Ars Technica i Cloudflare podtrzymują, że praca Anthropic dotycząca MLWE wymaga ponad 2^1000 operacji kwantowych, więc migracja do ML-KEM i ML-DSA pozostaje zalecana.
**Analiza:** Hybryda X25519MLKEM768 traci część sensu, jeśli składnik klasyczny jest podważony. Warto przygotować inwentaryzację użycia P-256 (certyfikaty, HSM, JWT ES256, SSH) i plan priorytetyzacji, nie czekając na formalne wycofanie.
Linki: [words.filippo.io](https://words.filippo.io/nsa-advisory/), [Ars Technica](https://arstechnica.com/security/2026/12/forget-the-hyperbole-heres-what-anthropics-encryption-paper-really-means/)

#### DuckDB Scales: rozproszone wykonanie DuckDB na wielu węzłach, wymiana danych pośrednich przez object storage; preview w Athena (TLDR IT)
Nowy element względem wpisu o Athena z silnikiem DuckDB: optymalizowany plan logiczny jest dzielony na etapy, a dane pośrednie zapisywane w object storage dają odporność na awarie węzłów.
**Analiza:** Shuffle przez S3 zwiększa latencję zapytań, ale upraszcza elastyczność i odtwarzanie po awarii. Dobrze pasuje do zapytań batchowych i agentowych o dużej równoległości, gorzej do interaktywnych joinów z dużym shuffle. Ryzyko kosztowe: liczba żądań PUT/GET do S3 przy dużych zapytaniach.
Link: [DuckLabs](https://ducklabs.com/news/2026/12/01/duckdb-scales)

#### AWS AI Factories: obok Claude także modele OpenAI on-prem przez Bedrock; OpenAI najszybciej rosnącym dostawcą w Bedrock (TLDR IT)
Nowy element względem 03.12: on-prem obejmuje też modele OpenAI.
**Analiza:** Inferencja modeli frontier staje się produktem kolokowanym u klienta. Wymogi suwerenności można spełnić bez self-hostingu wag, ale kosztem zależności od płaszczyzny sterowania AWS.
Link: [AWS What's New](https://aws.amazon.com/about-aws/whats-new/2026/12/ai-factories-frontiermodels-on-premises)

#### Google Cloud z akredytacją dla obciążeń NATO Restricted; Cloudflare przejmuje Varlock (walidacja zmiennych środowiskowych i sekretów) (TLDR IT)
NATO Data Boundary obejmuje rezydencję danych, przetwarzanie AI, klucze i audyt w autoryzowanych jurysdykcjach. Varlock pozostanie neutralny wobec dostawcy i zostanie zintegrowany z Cloudflare Secrets Store.
**Analiza:** Hyperscalerzy z USA domykają akredytacje sektora obronnego w Europie, co podnosi poprzeczkę europejskim chmurom suwerennym i neocloudom, które nie mają akredytacji NATO.
Linki: [Google Cloud](https://cloud.google.com/blog/topics/public-sector/google-achieves-approval-for-nato-restricted-workloads-across-cloud-and-ai-services), [Cloudflare](https://blog.cloudflare.com/varlock-joins-cloudflare)

#### Popyt na frontier: tygodniowe zapytania do najmocniejszych modeli rozumujących OpenAI wzrosły 3,5× na aktywnego użytkownika biznesowego (IV–XI), ogółem 1,4× (TLDR AI)
**Analiza:** Mix przesuwa się ku drogim modelom reasoning, co podnosi zużycie compute per użytkownik szybciej niż liczbę użytkowników. To kontrapunkt dla danych OpenRouter o spadającej elastyczności wydatków (wpis 28.11). Popyt na compute rośnie, ale koncentruje się u największych dostawców modeli.
Link: [TLDR (link skrócony)](https://links.tldrnewsletter.com/iyEBFJ)

#### OpenAI mcpfs: serwery MCP montowane jako system plików tylko do odczytu – zasoby jako pliki, skills jako katalogi, narzędzia jako skrypty (TLDR AI)
**Analiza:** Sprowadza integrację agentów do interfejsu POSIX, co upraszcza sandboxing (montowanie w VM read-only). Narzędzia wykonywane jako skrypty z powłoki omijają jednak warstwę polityk MCP, więc kontrolę trzeba przenieść na poziom procesu i sieci w VM.
Link: [GitHub openai/mcpfs](https://github.com/openai/mcpfs)

#### „The Bitter Lesson for Agent Memory”: agentowe przeszukiwanie (SQL) logu zdarzeń dorównuje lub przewyższa wyspecjalizowane systemy pamięci we wszystkich głównych benchmarkach (TLDR AI)
**Analiza:** Dla architektury to argument za append-only event logiem (np. kolumnowy store) zamiast kompresji pamięci w trakcie pracy. Koszt przesuwa się na zapytania w czasie inferencji, a pojawia się nowa klasa danych do retencji i kontroli dostępu (pełne logi agentów).
Link: [hatchery.build](https://hatchery.build/blog/the-bitter-lesson-for-agent-memory)

#### Discovery Loop (Jeff Dean): seed 1,2 mld USD; własny VCS, rozproszony FS, scheduler klastra i harness do kodowania (TLDR AI)
**Analiza:** Laboratoria „AI-for-research” budują pełny stos infrastrukturalny od zera zamiast korzystać z gotowych narzędzi. Kolejny duży nabywca compute spoza hyperscalerów, który w praktyce będzie najemcą neocloudów.
Link: [TechCrunch](https://techcrunch.com/2026/12/02/jeff-deans-new-startup-discovery-loop-raises-whopping-1-2b-seed/)

#### The Business Engineer – „The Business of AI in 2027”: 17% organizacji z wdrożonymi agentami (Gartner), 31% z co najmniej jednym w produkcji (S&P), Gartner: >40% projektów agentowych anulowanych do końca 2027 r.
Kluczowe dane: według S-1 Anthropic przychód na dolar compute wzrósł z 0,40 (początek 2025) do 2,08 (II kw. 2026), po czym spadł do 1,72 w III kw., gdy wydatki na compute wzrosły z 5,6 do 9,9 mld USD. Marża brutto ok. 85% przy raportowanym koszcie przychodu, ok. 45% przy liczeniu całego compute. Epoch AI: koszt stałego poziomu wydajności spada ok. 13× rocznie.
**Analiza:** Wskaźnik przychodu na dolar compute jest najlepszym pojedynczym miernikiem zdolności laboratoriów do obsługi zobowiązań wobec neocloudów. Jego spadek w III kw. przy podwojeniu compute to sygnał, że wzrost mocy wyprzedza monetyzację.
Link: [businessengineer.ai](https://businessengineer.ai/p/the-business-of-ai-in-2027)

## Implikacje praktyczne

1. **Dezagregacja inferencji jako standard:** Prefill na HBM, decode na SRAM, a KV cache w puli DDR5/CXL. Projekty DC na lata 2027–2029 powinny przewidywać osobne pule sprzętowe i fabric dla transferu KV (EFA/RoCE z budżetem latencji ≤10 µs), a także pojemność DRAM per szafa. Ryzyko: niedobór DDR5 staje się wąskim gardłem nawet dla układów bez HBM.
2. **Dywersyfikacja krzemu bez CUDA:** Zewnętrzna sprzedaż Trainium (2027) i wyniki Ascend w decode pokazują, że w inferencji alternatywy są ekonomicznie konkurencyjne. Warto inwestować w warstwę abstrakcji serwowania (vLLM/SGLang, NIXL, Dynamo) i testy przenośności. Ryzyko: lock-in przesuwa się z CUDA na fabric i kompilator (Neuron/EFA, CANN).
3. **Due diligence finansowe dostawców compute:** Przy kontraktach wieloletnich z neocloudami (Nscale, CoreWeave) wymagać step-in rights, escrow konfiguracji i planu migracji danych, oraz monitorować strukturę długu (zabezpieczony vs. niezabezpieczony). W horyzoncie 3–5 lat ryzyko kontrahenta jest większe niż ryzyko technologiczne.
4. **Energia drugiej kategorii:** Zasilanie przerywalne i taryfy „płać za przyłączenie” (BAAJA, SSVEC) oznaczają, że TCO kampusu AI musi uwzględniać generację on-site lub BESS na pełną moc oraz scenariusze kontrolowanego throttlingu (checkpointy, priorytety zadań).
5. **CI/CD i narzędzia deweloperskie jako główna powierzchnia ataku:** TeamCity, Vite i sekrety MDM w publicznych repozytoriach plus agentowe frameworki ofensywne skracają czas od ujawnienia do eksploatacji. Potrzebne są izolacja dev serverów, krótkotrwałe poświadczenia z możliwością revoke, podpisywanie artefaktów i reprodukowalne buildy.

## Trend tygodnia

Tydzień re:Invent i przesłuchań Nvidii pokazał rozjazd między warstwą technologiczną a finansową rynku AI. Technologicznie inferencja szybko się specjalizuje: AWS buduje pełny stos decode na SRAM z pulą KV w DDR5, DeepSeek wyciska z Ascend 950DT 40% przychodu Blackwella na godzinę, a Nvidia odpowiada LPX i narzędziami przyspieszającymi uruchamianie fabryk AI. Ta specjalizacja obniża koszt tokena i osłabia monopol CUDA, bo w decode liczy się pasmo pamięci i orkiestracja, a nie FLOPS. Finansowo rynek różnicuje się coraz ostrzej: dług zabezpieczony kontraktami z hyperscalerami znajduje chętnych z nadsubskrypcją, a kapitał własny i dług niezabezpieczony neocloudów są wyceniane z dużym dyskontem, czego przykładem jest IPO Nscale przesunięte na 2027 r. przy wycenie o połowę niższej od oczekiwań. Do tego dochodzi energia, która przestaje być gwarantowana: przyłączenia przerywalne i nowe taryfy przenoszą ryzyko dostaw na operatora DC. Regulacyjnie Nvidia wchodzi w okres długotrwałego, dwupartyjnego nadzoru, co przełoży się na cięższe KYC i śledzenie sprzętu dla wszystkich klientów spoza USA. W bezpieczeństwie dominuje łańcuch dostaw oprogramowania i narzędzi deweloperskich, eksploatowany przy wsparciu agentowych frameworków ofensywnych.

## To obserwować

- **17.12 – stawiennictwo Lutnicka przed Senate Banking (lub subpoena):** decyzje o licencjach H200 dla Chin i ewentualne subpoeny dla rady Nvidii.
- **Nscale – term sheet finansowania Monarch i termin F-1/IPO (marzec 2027):** ewentualne gwarancje Nvidii lub Anthropic oraz status umów z chińskimi najemcami.
- **Spread i cena wtórna kredytu CoreWeave (DDTL 4,3 mld USD) oraz CDS 5Y:** czy zabezpieczony dług nadal wycenia się blisko inwestycyjnego przy rosnącym długu niezabezpieczonym.
- **Trn3SR – dostępność poza limited preview i cennik trybu „Turbo” w Bedrock:** realna przepustowość dla obciążeń agentowych (wiele krótkich tur).
- **Przegląd Nasdaq-100 (11.12) i kolejne emisje projektowe DC:** czy JPM-owe 225 mld USD na 2027 r. znajduje popyt przy obecnych spreadach.
