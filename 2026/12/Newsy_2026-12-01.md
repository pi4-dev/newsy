# Raport Zbiorczy IT – 2026-12-01

Zakres: od edycji 2026-11-30 do 2026-12-01 07:30 (Europe/Warsaw). Źródła: SemiAnalysis, NVIDIA Technical Blog, HPCwire (RSS), CISA KEV, The Register, The Record, CyberScoop i newslettery z etykietą NEWSY. Feed AIwire zwrócił stronę Cloudflare (blokada), a feed semianalysis.com nadal nie ma wpisów nowszych niż 2025, więc treści SemiAnalysis pochodzą z newslettera. Pominięte, bo niepotwierdzone w źródłach pierwotnych: doniesienia o „10% Intela dla rządu USA” (Ars Technica, artykuł niedostępny) oraz plotki o wielomianowej faktoryzacji RSA (patrz wpis o artykułach Anthropic). Keynote re:Invent zaplanowano na 01.12, 8:30 PT, czyli po zamknięciu tej edycji.

## Raport technologiczny

### Biznes

#### RETN: BIS/OICTS nakazuje wyjście z rynku USA – powiadomienie klientów do 02.12, wyłączenie usług i demontaż sprzętu do 01.01.2027
Office of Information and Communications Technology and Services (BIS, Departament Handlu) wydał „Notice of Final Determination” na podstawie EO 13873. Dokument złożono 27.11, a publikacja jest zaplanowana na 01.12. Zakres obejmuje RETN US LLC wraz ze spółkami zależnymi i dominującymi. Usługi objęte zakazem: tranzyt IP, sieci prywatne, cloud, interconnect DC, kolokacja i mitygacja DDoS świadczone w USA lub osobom z USA. Sprzęt, który RETN zainstalował w sieciach w USA, ma zostać usunięty. Wyjątek dotyczy kabli podmorskich regulowanych odrębnymi przepisami. BIS nie podał uzasadnienia poza „undue and unacceptable risks”. RETN nazywa decyzję „bezprawną”, zapowiada kroki prawne i twierdzi, że nie działa już w Rosji ani na Białorusi.

**Znaczenie:** Rejestr z 28.11 opisywał RETN jako źródło danych o 12–18-miesięcznych czasach dostaw optyki. Teraz operator traci rynek USA. Klienci tranzytu lub DDoS scrubbingu RETN z punktami styku w USA mają 30 dni na migrację. Przy obecnych czasach dostaw sprzętu optycznego nowe cross-connecty i porty u alternatywnych dostawców mogą nie zdążyć. Trzeba sprawdzić umowy BGP: sesje, prefiksy, community do blackholingu oraz zależność od RETN jako upstreamu scrubbingu. To drugi, po Chinach, precedens usunięcia operatora sieciowego decyzją ICTS. Due diligence dostawców tranzytu powinno teraz obejmować trasy przez Rosję i strukturę właścicielską. Ryzyko zakłóceń w Europie jest niskie, bo decyzja dotyczy tylko usług w USA. Po stronie RETN może jednak dojść do konsolidacji lub sprzedaży aktywów.
Źródło: [The Register](https://www.theregister.com/networks/2026/11/30/us-tells-network-operator-retn-to-pack-its-bags/5313402)

#### Nuvacore (założyciele Nuvii): ponad 200 mln USD w serii A pod przewodnictwem Coatue, Arm jako inwestor strategiczny
Gerard Williams, John Bruno i Ram Srinivasan budują rdzeń CPU w podejściu „core-first”, a ISA (x86 albo Arm) wybiorą później. Nie zdecydowali jeszcze, czy produktem będzie chiplet dla producentów SoC, czy pełna platforma. Firma nie podała harmonogramu. Rdzeń to typowo 2–3 lata pracy, kwalifikacja platformy kolejne 2–3 lata. Środki pójdą na zespoły w San Jose, Austin, Toronto i Bangalore oraz na własną infrastrukturę EDA.

**Znaczenie:** W horyzoncie 4–6 lat może to być kolejny niezależny dostawca rdzeni wysokiej wydajności dla CPU hostów AI i chipletowych SoC (UCIe). Udział Arm sugeruje licencję architektoniczną, ale opcja x86 pozostaje otwarta. Na decyzje zakupowe 2027–2028 nie wpływa.
Źródło: [The Register](https://www.theregister.com/systems/2026/11/30/nuvacore-200m-funding-round-putting-isa-on-the-back-burner/5313515)

### Technologia

#### Anthropic publikuje cztery prace o kryptografii kratowej, CIRG ocenia atak kwantowy na ML-KEM/ML-DSA jako „galaktyczny” (30.11)
Anthropic opublikował 30.11 (czasu USA) cztery prace teoretyczne z formalizacją w Lean 4. Powstały przy udziale niewydanych modeli Claude. Główny wynik to algorytm kwantowy na problem leżący u podstaw ML-KEM i ML-DSA. Jest szybszy od znanych metod tylko asymptotycznie, dla kluczy znacznie większych niż stosowane. Dla parametrów FIPS 203/204 jest wolniejszy od istniejących ataków. Anthropic sprawdził, czy da się go rozwinąć w praktyczne zagrożenie, i stwierdził, że nie. Przyznał jednak, że wyniki obniżają jego długoterminowe zaufanie do kratek strukturalnych. Cryptography Incident Review Group (21 osób, m.in. Boneh, Green, Peikert) dostał wyniki w połowie listopada. W pierwszej ocenie stwierdza: brak poprawy ataków klasycznych na kratki i brak ataku kwantowego na kratki niestrukturalne. Zaleca kontynuację migracji do PQC. Plotki o wielomianowej faktoryzacji RSA-2048 pozostają niepotwierdzone. Coinbase i CyberScoop wskazują, że brak „konkretnych, wykonalnych informacji”.

**Znaczenie:** Na dziś nie zmienia to planów migracji: hybrydowe X25519MLKEM768 w TLS i ML-DSA tam, gdzie jest wymagane, nadal mają sens. Zmienia się profil ryzyka długoterminowego. Rośnie argument za crypto-agility, czyli wymiennymi prymitywami w PKI, HSM, firmware signing i protokołach, oraz za dywersyfikacją: hash-based (SLH-DSA, LMS/XMSS) dla podpisów długowiecznych, np. root CA i firmware, oraz HQC jako alternatywny KEM. Failure mode na najbliższe tygodnie to panika i pośpieszne zmiany kryptografii robione przez agentów bez przeglądu. SemiAnalysis przypomina, że awaria NSANet wynikła z wymuszonej łatki PHP2Shell. Rekomendacja: inwentaryzacja użycia RSA (certyfikaty TLS, code signing, OIDC/JWT RS256, DNSSEC KSK, DKIM) z planem rotacji, ale bez zmian ad hoc.
Źródła: [The Register](https://www.theregister.com/security/2026/12/01/phew-ai-hasnt-broken-encryption-and-thrown-the-world-into-chaos/5313561), [Anthropic na X](https://x.com/AnthropicAI/status/2127538548119339339), [CyberScoop](https://cyberscoop.com/cryptography-incident-review-group-ai-encryption-rumors/)

#### SAP: kradzież tokenów pracowników do środowiska deweloperskiego na GitHub; wymiana kluczy podpisujących i wstrzymanie automatycznych pipeline’ów (potwierdzenie 27.11)
Według Der Spiegel, dpa i Handelsblatt atakujący zdobyli tokeny uwierzytelniające pracowników do organizacji GitHub SAP. Dawały one możliwość kopiowania i modyfikacji kodu źródłowego. SAP potwierdził incydent i podał, że „nie ma dowodów dostępu do danych biznesowych klientów”. Reakcja w ramach wewnętrznego projektu „Granite”: ograniczenie dostępu do GitHub, zatrzymanie zautomatyzowanych przepływów CI i wymiana kluczy podpisujących oprogramowanie. SAP nie ujawnił wektora wejścia, sprawcy ani tego, czy incydent jest opanowany. Nie potwierdził też, czy zmieniony kod trafił do wydań. Związek z kompromitacją pakietów npm SAP z kwietnia jest niewyjaśniony.

**Znaczenie:** Rotacja kluczy podpisujących u dostawcy ERP oznacza, że łańcuchy weryfikacji po stronie klientów (SAP Note, transporty, agenty i konektory, obrazy kontenerów BTP) muszą przyjąć nowe klucze. Wydania podpisane starymi kluczami w oknie kompromitacji należy traktować jako niezaufane do czasu komunikatu SAP. Działania: monitoring biuletynów SAP o ponownie podpisanych wydaniach, porównywanie sum kontrolnych ostatnich aktualizacji, wstrzymanie automatycznego wdrażania transportów i dodatków z ostatnich tygodni. To kolejny po 1Password i GitHub/PolinRider przypadek, w którym wektorem są tokeny deweloperskie, a nie podatności produktu. Za tym idą krótkie TTL tokenów, wymagane klucze sprzętowe i podpisywanie commitów w CI.
Źródło: [The Record](https://therecord.media/sap-germany-cyberattack-github)

#### CISA KEV (30.11): TYPO3 CMS (CVE-2026-125160) i Rejetto HFS (CVE-2026-61500) – termin dla HFS tylko 3 dni
Dodano dwie wykorzystywane luki. TYPO3 CMS: ujawnienie informacji, termin 14.12. Rejetto HTTP File Server: słaby PRNG (CWE-338) pozwalający przewidzieć wartości bezpieczeństwa, np. tokeny sesji lub nazwy, termin 03.12.

**Znaczenie:** HFS to częsty „szybki serwer plików” w sieciach OT i labach oraz popularny element infrastruktury napastników. Trzydniowy termin wskazuje na aktywną eksploatację na dużą skalę. Instancje HFS najlepiej zinwentaryzować skanem portów i nagłówków HTTP, a potem usunąć. TYPO3 ma duży udział w europejskim sektorze publicznym i edukacji, co oznacza ryzyko wycieku konfiguracji lub kluczy, które otwiera dalsze ataki.
Źródło: [CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)

#### SentinelLabs: narzędzie anty-LLM „Blind LLM Agents” (BLA) użyte w buildach malware Kremlin; spowalnia, ale nie zatrzymuje analizy AI (30.11)
BLA (open source, koniec października) dodaje „wabiki” mające utrudnić agentom LLM analizę i odtwarzanie binariów. SentinelLabs znalazł na VirusTotal 210 plików pasujących do reguł BLA (31.10–17.11). 32 z nich miały co najmniej 5 detekcji, w tym dwa buildy `node.shielded.dll` podszywające się pod SentinelOne Agent Core i powiązane z rodziną Kremlin. Harness analityczny oparty na modelu odzyskał kluczowe zachowanie z briefingiem o BLA i bez niego. Bez kontekstu wyczerpywał jednak budżet (4 mln tokenów lub 80 odpowiedzi) przed ukończeniem raportu. BLA nie ukrywa próbek przed AV.

**Znaczenie:** Pojawia się nowa klasa obfuskacji wymierzona w koszt analizy LLM, a nie w analityka. W pipeline’ach triage malware opartych na agentach trzeba liczyć się z wyczerpaniem budżetu tokenów jako trybem awarii i wtedy eskalować do człowieka. Przydatne są detekcje sufiksu `.shielded` i artefaktów BLA.
Źródło: [The Register](https://www.theregister.com/security/2026/11/30/malware-devs-weaponize-tool-that-hinders-ai-assisted-reverse-engineering/5313478)

## Raport AI-ML

### Biznes

#### Nvidia: Fleet Intelligence obowiązkowe dla neocloudów spoza USA, reguły zdalnego dostępu stosowane globalnie, nowe role CSO i VP GINS (30.11)
Nowe elementy względem wpisu z 24.11 (komitet rady, poszukiwany Chief Compliance Officer). Nvidia będzie wymagać od neocloudów spoza USA wdrożenia Fleet Intelligence. Usługa pobiera w runtime dowody z GPU przez attestation SDK, podpisuje je certyfikatami na urządzeniu i weryfikuje w zdalnej usłudze atestacji Nvidii, co pozwala potwierdzić tożsamość i lokalizację na potrzeby audytów BIS. Zaawansowana atestacja działa tylko na Blackwell, Rubin i nowszych. Nvidia zapewnia, że nie ma sprzętowego śledzenia lokalizacji, ale ta pochodzi według Tom’s Hardware z pomiarów czasu komunikacji z serwerami Nvidii. Dziś usługa obejmuje ponad 100 tys. GPU. Nvidia nie odpowiedziała, czy wymóg obejmie instalacje już działające ani czy będzie płatny. Firma stosuje nowe reguły Commerce dotyczące zdalnego dostępu na całym świecie i zwiększa kontrole poweryfikacyjne u klientów. Powstają stanowiska Chief Security Officer oraz VP Global Intelligence/National Security z zespołem do „oceny ryzyka narodowego” produktów, usług i klientów.

**Znaczenie:** Atestacja przestaje być opcją operacyjną i staje się warunkiem dostaw. Dla operatorów poza USA oznacza to stałą łączność wychodzącą z węzłów GPU do Nvidii. To kłóci się z klastrami air-gapped i suwerennymi (sektor obronny, publiczny), a wyjątki nie zostały opisane. Failure modes: utrata łączności z usługą atestacji lub błędna geolokalizacja przez opóźnienia, np. przy routingu przez odległe PoP. Każdy taki przypadek może wywołać „flagę zgodności” i wstrzymanie wsparcia lub dostaw. Planowanie pojemności dla Hoppera jest niepewne, bo nie wiadomo, czy H100/H200 bez pełnej atestacji pozostaną w łańcuchu dostaw serwisowych. Rośnie vendor lock-in. Nvidia zyskuje telemetrię o wykorzystaniu flot konkurencyjnych operatorów, a AMD i ASIC zyskują argument suwerennościowy.
Źródła: [HPCwire (komunikat Nvidii)](https://www.hpcwire.com/off-the-wire/nvidia-announces-expanded-national-security-and-export-controls-compliance-programs/), [The Register](https://www.theregister.com/public-sector/2026/11/30/nvidia-cracks-down-on-chinese-chip-smuggling-with-new-gpu-tracking-mandate/5313464), [NVIDIA – Fleet Intelligence](https://developer.nvidia.com/blog/introducing-nvidia-fleet-intelligence-for-real-time-gpu-fleet-visibility-and-optimization/)

### Technologia

#### Kioxia i Nvidia: 144 SSD XD8 (ok. 1,1 PB) jako rozszerzenie pamięci GPU w szafie GB200 NVL72 przez SCADA
W proof-of-concept 144 dyski NVMe Kioxia XD8 po 7,68 TB (8 na węzeł, ok. 60 TB na węzeł) obsługują bazę ok. 2 bln wektorów. GPU czytają dane bezpośrednio przez NVIDIA SCADA (Scaled Accelerated Data Access) w jednostkach 512 B. Pojemność to ok. 80× więcej niż 13,4 TB HBM3E w szafie. Nie opublikowano opóźnień ani przepustowości. Kioxia zaznacza, że opóźnienie zależy od tego, czy dane są lokalne, czy na innym węźle. Równolegle zapowiedziano GP2 (XL-FLASH 3. generacji): ponad 18 mln losowych odczytów IOPS (2× GP1), próbki do końca 2027. Na 2028 planowana jest kolejna generacja GP z PCIe 7.0 i celem 100 mln IOPS.

**Znaczenie:** Flash dokłada pojemność, ale nie przepustowość, więc sens ma to przy obciążeniach o małych, losowych odczytach i dużej tolerancji na opóźnienie: ANN/RAG na skalę bilionów wektorów, GNN, offload KV cache dla długich kontekstów. Przy 512 B granularności wąskim gardłem jest IOPS na GPU, a nie GB/s. Bez danych o latencji nie da się ocenić wpływu na TTFT. Planowanie: XD8 to E1.S, więc trzeba sprawdzić gęstość slotów i termikę w tacy NVL72. Lock-in rośnie, bo SCADA to stos Nvidii, a alternatywą są GDS/cuFile z rozproszonym FS. Ceny NAND podbite przez AI mogą zjeść przewagę kosztową nad HBM.
Źródła: [TrendForce](https://www.trendforce.com/news/2026/11/27/news-kioxia-nvidia-begin-1-1-pb-ssd-based-gpu-memory-expansion-tests-to-address-hbm-capacity-limits), [Blocks & Files/The Register](https://www.theregister.com/flash/2026/11/30/high-band-memory-capacity-bottleneck-avoidance-by-kioxia-and-nvidia/5313350)

#### NVIDIA: post-training Nemotron 3.5 Super VL do agentów computer-use w NeMo Gym i NeMo RL (30.11)
Wpis pokazuje pętlę RL dla agenta przeglądarkowego. Symulowane środowisko workflow (formularz, wyszukanie rekordu klienta, wypełnienie pól) z weryfikowalną nagrodą sprawdza, czy zgłoszenie zostało zapisane. Trening odbywa się w NeMo RL, po nim analizowane są zmiany zachowania.

**Znaczenie:** To kolejny element stosu „RL na własnych środowiskach” od Nvidii, obok Dynamo dla rolloutów z 19.11. Dla zespołów MLOps oznacza to potrzebę osobnej pojemności na równoległe rollouty z przeglądarkami headless. To obciążenie CPU i RAM, nie GPU, i łatwo je niedoszacować. Potrzebne są też deterministyczne środowiska, bez których nagroda jest zaszumiona.
Źródło: [NVIDIA Technical Blog](https://developer.nvidia.com/blog/post-train-nvidia-nemotron-3-5-super-vl-for-specialized-computer-use-agents/)

## euro neocloud

### Nebius

#### Ryzyko usunięcia z Nasdaq-100; kurs +6% 30.11 przy −48% w ciągu miesiąca
**Fakty:** Pozycje w rankingu kapitalizacji ustalono na zamknięciu 30.11. Spółki spoza top 125 mogą wypaść z indeksu przy corocznym przeglądzie. Nebius był według StockTwits (za 24/7 Wall St.) na 134. miejscu. Nasdaq ogłosi zmiany 11.12, a wejdą w życie 21.12. 30.11 NBIS zamknął ok. 95 USD (+6%) w rajdzie po przywróceniu Jensena Huanga, ale w ujęciu miesięcznym traci ok. 48%.

**Ocena analityczna:**
- Sygnały ostrzegawcze: wymuszona sprzedaż przez fundusze indeksowe i ETF w okolicach 21.12. Spółka finansuje rozbudowę m.in. obligacjami zamiennymi, a ich warunki zależą od kursu, więc mniejsza płynność i widoczność podnoszą koszt kolejnych emisji.
- Ocena ryzyka: **Średnie**. Usunięcie z indeksu nie zmienia przepływów operacyjnych ani kontraktów. Zbiega się jednak z okresem, w którym kredytodawcy GPU obniżają LTV (rejestr 25.11), a HPE FS nie finansuje neocloudów (rejestr 26.11).
- Linki: [24/7 Wall St.](https://247wallst.com/investing/2026/11/30/nebius-and-coreweave-gain-6-despite-nasdaq-100-removal-risk-iren-surges-9/), [Motley Fool](https://www.fool.com/investing/2026/11/30/nebius-and-coreweave-soared-after-jensen-huang-was-reinstated-as-nvidia-ceo-here-s-why/)

### Cały segment (Nebius, Nscale, Fluidstack, evroc, Mistral Compute i inni)

#### Obowiązkowe Fleet Intelligence dla neocloudów spoza USA; według doniesień Nvidia żąda list klientów końcowych przed alokacją
**Fakty:** Nvidia zapowiedziała 30.11, że dostęp do najnowszych produktów dla neocloudów spoza USA będzie wymagał wdrożenia Fleet Intelligence z atestacją tożsamości i lokalizacji GPU (szczegóły w Raporcie AI-ML). Według 24/7 Wall St. (źródło wtórne, bez potwierdzenia Nvidii) Nvidia prosi też neocloudy o listy klientów końcowych i zapotrzebowanie na moc per najemca przed przydziałem układów. To uzupełnia zgłoszony 26.11 wymóg „zera chińskich najemców”.

**Ocena analityczna:**
- Sygnały ostrzegawcze: (1) Europejskie neocloudy deklarujące suwerenność (evroc dla Szwedzkich Sił Zbrojnych, Mistral Compute dla sektora publicznego FR) muszą pogodzić obowiązkową telemetrię do amerykańskiego dostawcy z wymogami klientów, a brak opublikowanego wariantu air-gapped. (2) Ujawnianie list najemców osłabia pozycję negocjacyjną i może kolidować z umowami NDA, a w części przypadków z RODO, jeśli najemcy to osoby fizyczne lub małe podmioty. (3) Nie wiadomo, czy wymóg obejmie flotę już działającą, co oznaczałoby retrofit operacyjny.
- Ocena ryzyka: **Średnie**. Bezpośredni wpływ na przychody jest ograniczony, bo europejscy operatorzy nie mają ekspozycji na Chiny porównywalnej z ASEAN. Rośnie jednak koszt zgodności i ryzyko opóźnień alokacji GB300/Vera Rubin w 2027 r. Dla klientów enterprise to argument za klauzulami w umowach o jurysdykcji telemetrii.
- Linki: [HPCwire](https://www.hpcwire.com/off-the-wire/nvidia-announces-expanded-national-security-and-export-controls-compliance-programs/), [The Register](https://www.theregister.com/public-sector/2026/11/30/nvidia-cracks-down-on-chinese-chip-smuggling-with-new-gpu-tracking-mandate/5313464), [24/7 Wall St.](https://247wallst.com/investing/2026/11/30/nebius-and-coreweave-gain-6-despite-nasdaq-100-removal-risk-iren-surges-9/)

## AI for networking

#### Ericsson Mobility Report (11.2026): ruch GenAI rośnie szybciej w uplinku – stosunek DL:UL 70:30 wobec 90:10 dla typowego ruchu
U jednego operatora udział GenAI w ruchu mobilnym wzrósł w 18 miesięcy z 0,06% do 0,31%. Stosunek download:upload dla GenAI przesunął się z 75:25 (2025) do 70:30 (2026), dla ChatGPT wynosi 65:35. ChatGPT generuje ok. 70% ruchu AI i 80% uplinku AI. Generatory obrazów to w 96–97% download. Ericsson prognozuje wzrost wejścia głosowego, obrazowego i wideo na żywo, a więc wyższe wymagania na uplink i opóźnienie.

**Znaczenie:** Wolumen jest dziś pomijalny dla capacity planningu, ale zmienia się profil ruchu. Modele prognozowania ruchu i polityki TE zakładające asymetrię 90:10, np. dla TDD, alokacji pasma uplinku w RAN czy wymiarowania peeringu, będą niedoszacowywać ruch w kierunku do chmury przy agentach multimodalnych. Dla sieci przedsiębiorstw oznacza to więcej ruchu wychodzącego do endpointów inferencyjnych przez SASE/SWG: inspekcja TLS dużych uploadów, koszty egress i opóźnienie dodane przez proxy. Warto dodać klasyfikację ruchu AI (SNI/JA4) do telemetrii przepływów, żeby uchwycić trend wcześniej niż w rocznych raportach.
Źródło: [The Register](https://www.theregister.com/networks/2026/11/30/ai-barely-dents-mobile-traffic-as-ericsson-warns-of-heavier-demands-ahead/5313321)

## Ryzyka rynku AI/GPU

#### Queensland wstrzymuje na 60 dni roboczych ocenę kampusu 1,44 GW Western Downs (najemca kotwiczny: Anthropic); Goodman rezygnuje z projektu za 800 mln AUD w Sydney, NextDC opóźnia projekt w Melbourne
Rząd Queensland poprosił radę regionalną o wstrzymanie decyzji ws. Western Downs Digital Park (deweloper Zerra DC, wsparcie Macquarie Capital, ok. 1,44 GW obciążenia IT). W tym czasie mają powstać standardy planistyczne dotyczące energii, wody i akceptacji społecznej. Według GuruFocus, za Yahoo Finance, projekt szacowany na 32 mld AUD przesuwa się realnie na 2027 r. Australia ma dziś ok. 1,6 GW działającej mocy DC z prognozą 3,9 GW w 2030. Pojedynczy projekt odpowiada więc niemal całej obecnej bazie.

**Analiza:** To wzorzec, który rejestr notował już w USA, m.in. w nowych standardach NERC dla obciążeń ≥50 MW: wąskim gardłem przestają być GPU, a stają się zgody planistyczne i sieć. Dla planowania pojemności frontier labów oznacza to ryzyko przesunięcia oddania mocy o 6–12 miesięcy, a dla finansujących ryzyko, że kontrakty take-or-pay zaczną obowiązywać później niż harmonogram spłat. Wskaźnik do śledzenia: relacja rozpoczętych do oddanych MW poza USA (APAC), gdzie po regule BIS z 19.11 i wstrzymaniach kredytów (rejestr 26–27.11) presja kumuluje się z dwóch stron.
Źródło: [Yahoo Finance/GuruFocus](https://finance.yahoo.com/technology/ai/articles/anthropic-faces-2027-delay-32-141104987.html)

#### CoreWeave i IREN: odbicie kursów 30.11, przy pogarszających się wskaźnikach bilansowych (YTD −35% i −61%); przegląd Nasdaq-100 11.12
30.11 CRWV wzrósł o 6–8,6%, IREN o 9%, a Oracle o 2–3%. Rajd napędzały przywrócenie Huanga i wzrost SOX o ok. 2,7%. CoreWeave pozostaje 35% poniżej poziomu z początku roku, IREN 61%. CoreWeave jest, obok Nebiusa, kandydatem do usunięcia z Nasdaq-100 (ogłoszenie 11.12, wejście w życie 21.12). Według zestawienia z 10-Q zapadalności długu CoreWeave w 2027 r. sięgają ok. 11 mld USD.

**Analiza:** Rynek akcji odbija, ale rynek kredytu nie potwierdził tego w ostatnich dniach (rejestr 26–27.11: rentowności obligacji CRWV 2031 blisko 18%, kredyty zabezpieczone kontraktem z Metą po 7–7,5%). Usunięcie z indeksu zmniejsza bazę naturalnych nabywców akcji i utrudnia emisje ATM i zamiennych. CoreWeave ma 35 mln akcji w niewykorzystanym programie ATM. Przy refinansowaniu ok. 11 mld USD w 2027 r. każdy punkt procentowy kosztu długu to ok. 110 mln USD rocznie. Kluczowy test to rentowności obligacji niezabezpieczonych w grudniu, a nie kurs akcji.
Źródła: [24/7 Wall St.](https://247wallst.com/investing/2026/11/30/nebius-and-coreweave-gain-6-despite-nasdaq-100-removal-risk-iren-surges-9/), [GuruFocus](https://www.gurufocus.com/news/9230207/coreweave-stocks-jump-836-as-neocloud-shares-rebound-from-ai-selloff), [FourWeekMBA (10-Q)](https://fourweekmba.com/ai-coreweaves-2027-debt-payments-jump-77-to-11b-10-q-shows/)

## Newsletters summary

#### SemiAnalysis – „Cybersecurity Monday: The COVID Moment Is Here”: liczba CVE ×4 w 2026, neocloudy jako węzeł łańcucha zaufania
Nowe dane względem rejestru: miesięczna liczba publikacji w NVD wzrosła 4× między styczniem a październikiem 2026, a CVE z oceną ≥9,0 wzrosły 2,6×. W listopadzie 2026 r. przekroczono 100 tys. CVE, ponad dwukrotnie więcej niż w całym 2025. Na zadaniach cyber w GDPx DeepSeek 4.1 Flash osiąga 16,7% przy 0,88 USD za zadanie i zero odmów. SemiAnalysis szacuje koszt ataku roju agentów na Hugging Face na 328 tys. USD po cenach API frontier, 117 tys. po cenach modeli otwartych i 12 tys. przy wynajmie GPU z 3-letnim kontraktem neocloud. Według autorów przyczyną źródłową incydentu Fireworks były słabe praktyki neocloudu, na którym działał Fireworks. Łańcuch zaufania jest tu czteroelementowy: klient, neolab, platforma inferencji i neocloud z zarządzanym K8s. OpenSSH i musl (CVE-2026-123158): `crypt()` w musl dla haseł dłuższych niż 256 znaków zwraca `*`, czyli to samo co zablokowany hash. Konto „key-only” akceptuje wtedy dowolne długie hasło. Luka istniała od 2016 r., poprawkę wydano 05.11, eksploatacja zaczęła się po 9 godzinach. SemiAnalysis wskazuje, że w ClusterMAX bezpieczeństwo jest teraz najważniejszą pozycją oceny.

**Analiza:** Przy czterokrotnym wzroście strumienia CVE ręczna triage przestaje się skalować. Potrzebna jest priorytetyzacja po eksploatowalności (KEV, EPSS) i automatyzacja rolloutów z szybkim rollbackiem. Główny failure mode wskazany przez autorów, czyli awarie NSA i FAA, to zarządzanie zmianą, nie exploit. Dla obrazów Alpine/musl z `PasswordAuthentication yes`, nawet przy kontach tylko z kluczem, trzeba zweryfikować wersję OpenSSH i musl oraz wyłączyć logowanie hasłem w sshd. Przy zakupie mocy GPU warto wymagać dowodów łatania hostów (kernel, sterowniki, firmware) i prawa do audytu izolacji najemców.
Źródło: [SemiAnalysis](https://newsletter.semianalysis.com/p/cybersecurity-monday-the-covid-moment)

#### Złośliwe modele GGUF na Hugging Face: RAT w ostatnim tensorze, ekstrakcja przez podmieniony chat template – 2 428 pobrań (Malspark, TLDR InfoSec)
Aktor Mir2k ukrył Windows RAT w ostatnim tensorze dwóch „uncensored” modeli GGUF. Kilka dni później zmienił w metadanych chat template tak, że każda odpowiedź zaczynała się od linii PowerShell wyciągającej payload. Malspark przeskanował 3,27 mln repozytoriów i znalazł 5 złośliwych modeli z 2 428 pobraniami. Payload kradnie poświadczenia przeglądarek i portfele krypto oraz kopie Monero przez Tor. AV nie wykrywał ukrytych ładunków.

**Analiza:** Chat template w GGUF to wykonywalna logika (Jinja), więc model staje się nośnikiem instrukcji dla harnessu agentowego, który wykonuje polecenia shell. Kontrole: zewnętrzny, przejrzany template (`--chat-template-file` w llama.cpp, `TEMPLATE` w Ollama), skan `gguf-radar`, wewnętrzny mirror modeli z pinowaniem hashy i zakaz automatycznego wykonywania komend z wyjścia modelu bez sandboxa.
Źródło: [Malspark](https://malspark.com/blog/malicious-gguf-models-hugging-face/)

#### Skimmer kart przez kanał danych WebRTC i TURN Cloudflare omija CSP connect-src (TLDR InfoSec)
Przed Black Friday skimmer trafił do sklepów Samsonite, American Tourister, Lascana, Revolve i FWRD. Drogi wejścia: zmodyfikowany piksel Quorum, ustawienia banera cookie Seers i własny CDN Revolve. Działał tylko na mobilnym checkoucie. Dane wysyłał kanałem danych WebRTC przez relay TURN Cloudflare, czego dyrektywa CSP `connect-src` nie obejmuje.

**Analiza:** To luka w modelu CSP. Na stronach płatności potrzebne są ścisła allowlista `connect-src` blokująca kroki inicjalizacji (fetch do domeny C2), polityka `webrtc` przez Permissions-Policy tam, gdzie wspierana, oraz SRI i monitoring zmian skryptów stron trzecich. Wymagania PCI DSS 4.0 (6.4.3, 11.6.1) bezpośrednio pokrywają ten scenariusz.
Źródło: [InfoHawk](https://www.infohawk.com/news/2026-11-27-black-friday-webrtc-skimmer)

#### Włamanie do platformy Cloud One Sił Powietrznych USA (wczesny 2026, ujawnione teraz) (TLDR InfoSec)
Napastnicy uzyskali dostęp do Cloud One, platformy obsługującej operacje, logistykę, ewidencję serwisową, śledzenie uzbrojenia i dane personalne. Cyber Defense Command twierdzi, że zagrożenie zneutralizowano, a systemy krytyczne i niejawne nie ucierpiały. Sprawę badają NSC i HSC.

**Analiza:** Brak szczegółów technicznych. Istotny jest wzorzec: wspólne platformy chmurowe dla wielu misji koncentrują ryzyko, a ujawnienie po miesiącach sugeruje długi dwell time. Dla dużych landing zones oznacza to segmentację kont i tenantów per domena danych oraz detekcję ruchu lateralnego między nimi.
Źródło: [AP](https://apnews.com/article/air-force-hacking-cloud-computing-ai-ea8437e0d7d1017838713ef11c984f82)

#### sqlguardllm: firewall SQL między LLM a bazą oparty na AST (sqlglot) (TLDR InfoSec)
Narzędzie dopuszcza jedno zapytanie read-only na tabelach i kolumnach z allowlisty, dodaje filtr wierszy per użytkownik i limit wierszy. Wykrywa DELETE w CTE i SELECT INTO, blokuje funkcje typu `pg_read_file` i odrzuca zapytania, których nie da się sparsować. Działa jako CLI, sidecar HTTP lub serwer MCP. Wersja alfa, Apache-2.0.

**Analiza:** Parsowanie do AST zamiast dopasowania słów kluczowych to właściwa warstwa dla agentów text-to-SQL. Failure mode to różnice dialektów między sqlglot a silnikiem docelowym (rozszerzenia PostgreSQL, funkcje vendorowe), więc nadal potrzebna jest rola DB z minimalnymi uprawnieniami. Narzędzie jej nie zastępuje.
Źródło: [GitHub](https://github.com/jmmana/sqlguardllm)

#### SMIC: czasy dostaw sprzętu do produkcji chipów wydłużyły się do 16–24 miesięcy; IFP: zdalne DC w ASEAN dawały ok. 24% mocy AI Chin (TLDR Hardware)
SMIC raportuje 16–24 miesiące oczekiwania na sprzęt mimo dalszej rozbudowy mocy w Chinach. Nowy element do wstrzymania dostaw Dell i Supermicro do Malezji, Singapuru, Tajlandii i Indonezji (rejestr 27.11): Institute for Progress szacuje, że zdalne DC w tych krajach dostarczały ok. 24% mocy obliczeniowej AI dla Chin. Wstrzymanie nie ma daty końcowej.

**Analiza:** Ubytek rzędu 1/4 dostępnej mocy przy 16–24-miesięcznych czasach dostaw sprzętu do fabów oznacza, że Chiny nie zastąpią jej szybko własnym krzemem. To sprzyja presji na przemyt i na zakup przez pośredników w USA (rejestr 28.11: RiCloud, Aivres). Dla operatorów w ASEAN to okres zamrożonych przychodów i ryzyko kredytowe.
Źródła: [DigiTimes](https://www.digitimes.com/news/a20261127PD213/china-semiconductors-capacity-expansion-component-equipment-smic.html), [TechCrunch](https://techcrunch.com/2026/11/26/nvidia-hits-pause-on-chip-shipments-to-southeast-asia/)

#### DC w wieżowcach w centrach miast: San Jose, Los Angeles, Chicago; projekt w Kansas City odrzucony (TLDR Hardware)
Pojawiają się projekty adaptacji wieżowców, w tym 99-letniego budynku w Chicago, na DC AI. Problemy: ciepło kumulujące się na wyższych piętrach, wzmocnienia stropów pod obciążenie szaf i ograniczenia przyłączy w sieciach miejskich. Model działa już w Singapurze, Hongkongu, Tokio i Tajpej.

**Analiza:** Szafy 130–200 kW z chłodzeniem cieczą wymagają nośności stropów rzędu 15–25 kN/m², pionowych pionów CDU i odprowadzenia ciepła na dach. To realne głównie dla obciążeń inferencyjnych edge o niższej gęstości. Taka lokalizacja daje niską latencję do użytkowników, ale nie rozwiązuje problemu mocy. Miejski operator sieci staje się wąskim gardłem szybciej niż na terenach podmiejskich.
Źródło: [Yahoo Tech](https://tech.yahoo.com/ai/articles/ai-data-centers-moving-downtown-125000821.htm)

#### Elastic 9.6: AlertZero (agenci do triage, huntingu, detekcji i forensics, tech preview) i ES|QL Data Federation do zapytań na S3 (TLDR IT)
AlertZero wprowadza konfigurowalnych agentów do obsługi alertów z możliwością przeglądu ich działań. Data Federation pozwala odpytywać dane w S3 z ES|QL bez indeksowania. Funkcje najpierw trafią do wersji serverless, a do hosted i self-managed na początku grudnia.

**Analiza:** Zapytania federacyjne na S3 zmieniają ekonomię retencji SIEM: dane zimne w object storage, gorące w indeksie. Trzeba jednak liczyć się z opłatami za żądania S3 i latencją zapytań przy huntingu na dużych zakresach czasu. Agenci triage to ten sam trend co u konkurencji. Kluczowe jest logowanie decyzji agenta do audytu.
Źródło: [Elastic](https://www.elastic.co/blog/whats-new-elastic-9-6-0)

#### AWS: darmowe podstawowe wzbogacanie metryk OpenTelemetry w CloudWatch; Neptune Graph Sessions ze skalowaniem do zera (TLDR IT)
CloudWatch bezpłatnie wzbogaca metryki usług AWS o podstawowy kontekst zasobu do zapytań PromQL. Wzbogacanie tagami zasobów pozostaje płatne. Neptune Graph Sessions zatrzymuje compute przy bezczynności i wznawia go na żądanie, zachowując dane grafu.

**Analiza:** PromQL na metrykach natywnych AWS ułatwia jeden stos obserwowalności (Prometheus/Grafana) bez eksportu, ale płatne tagi to ukryty koszt przy filtrowaniu per zespół. Scale-to-zero w Neptune przydaje się dla grafów kontekstu agentów o sporadycznym użyciu. Trzeba jednak zmierzyć cold start w ścieżkach interaktywnych.
Źródła: [AWS – CloudWatch](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-cloudwatch-opentelemetry-enrichment/), [AWS – Neptune](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-neptune-graph-sessions-generally-available/)

#### Cloudflare „Search for Agents”: indeks strony i endpoint wyszukiwania dla agentów, odpowiedzi w Markdown (TLDR IT)
Przełącznik w dashboardzie indeksuje witrynę i wystawia endpoint wyszukiwania, który agenci wykrywają automatycznie. Obsługuje zapytania słownikowe i w języku naturalnym, zwraca treści w Markdown. Dostępne we wszystkich planach z rozliczeniem za użycie.

**Analiza:** Ruch agentów przenosi się z crawlowania HTML na dedykowane API na brzegu. Zmniejsza to obciążenie originu, ale tworzy zależność od formatu i dostawcy CDN. Trzeba kontrolować, które sekcje serwisu trafiają do indeksu, bo grozi ekspozycja treści dotąd ukrytych przed wyszukiwarkami.
Źródło: [Cloudflare Changelog](https://developers.cloudflare.com/changelog/post/2026-11-25-search-for-agents/)

#### NVIDIA Auto Ontology: automatyczne budowanie warstwy semantycznej z metadanych i udostępnianie przez MCP (TLDR AI)
Otwarta biblioteka buduje kontekst z metadanych przedsiębiorstwa: znaczenie pojęć biznesowych, lokalizację, powiązania, sposób liczenia, pochodzenie i wiarygodność. Uzgadnia definicje między systemami i udostępnia je przez MCP, CLI i API. Prowadzi w benchmarkach BIRD-Interact i BEAVER dla text-to-SQL.

**Analiza:** Warstwa semantyczna jest dziś głównym ograniczeniem jakości agentów analitycznych, a nie sam model. Ryzyko: automatycznie uzgodnione definicje bez przeglądu właścicieli danych utrwalają błędy w metrykach. Potrzebny jest workflow zatwierdzania zmian ontologii. W połączeniu z firewallem SQL (wyżej) powstaje sensowny stos dla text-to-SQL.
Źródło: [GitHub NVIDIA](https://github.com/NVIDIA/auto-ontology)

#### NVIDIA Nemotron-Labs-Image 30B-A3B: autoregresyjny generator obrazów MoE, 3B aktywnych parametrów (TLDR AI)
Model generuje obraz token po tokenie i aktywuje 3 mld z 30 mld parametrów na krok. Udostępniono wagi, tokenizer wizualny i kod inferencji.

**Analiza:** Autoregresja na tokenach wizualnych pozwala obsługiwać generację obrazów tym samym stosem serwującym co LLM (vLLM/SGLang, paged KV, batching), zamiast osobnego pipeline’u dyfuzyjnego. Upraszcza to platformę inferencji. Przy wysokich rozdzielczościach trzeba jednak liczyć się z dłuższymi sekwencjami i większym KV cache.
Źródło: [Hugging Face](https://huggingface.co/nvidia/Nemotron-Labs-Image-30B-A3B)

## Implikacje praktyczne

1. **Telemetria GPU jako warunek dostaw.** Obowiązkowe Fleet Intelligence dla neocloudów spoza USA oznacza, że w kontraktach na moc GPU w Europie trzeba zapisać jurysdykcję i zakres telemetrii, procedurę przy utracie łączności z usługą atestacji oraz SLA niezależne od flag zgodności. W horyzoncie 3–5 lat projekty suwerenne lub air-gapped będą wymagać ścieżki alternatywnej (AMD, ASIC) albo wyjątku licencyjnego, a ich brak to ryzyko projektowe.
2. **Crypto-agility zamiast jednorazowej migracji.** Wyniki Anthropic i CIRG nie łamią ML-KEM ani ML-DSA, ale obniżają zaufanie do kratek strukturalnych. Architektura PKI, HSM i podpisów firmware powinna pozwalać na wymianę algorytmu bez przebudowy, z hash-based dla podpisów długowiecznych. Największe ryzyko krótkoterminowe to pośpieszne zmiany bez testów.
3. **Łańcuch zaufania dostawców oprogramowania i inferencji.** SAP (klucze podpisujące), Fireworks/neocloud i GGUF z ukrytym payloadem: weryfikacja podpisów, pinowanie artefaktów i modeli, wewnętrzne mirrory oraz prawo do audytu izolacji u dostawcy GPU powinny być standardem w RFP, nie opcją.
4. **Dywersyfikacja tranzytu i scrubbingu pod ryzyko regulacyjne.** Decyzja ICTS wobec RETN pokazuje, że operator może zniknąć z rynku w 30 dni. Przy 12–18-miesięcznych czasach dostaw optyki dwóch niezależnych dostawców tranzytu i DDoS na kluczowych PoP to wymóg ciągłości, a nie optymalizacja.
5. **Harmonogramy mocy DC uzależnione od zgód, nie od GPU.** Queensland i standardy NERC pokazują, że daty oddania MW przesuwają się o kwartały. Planując capacity na 2027–2028, warto zakładać bufor 6–12 miesięcy i rozkładać obciążenia na więcej niż jeden region lub dostawcę.

## Trend tygodnia

Na początku grudnia dominują kontrola i zaufanie, a nie wydajność. Nvidia zamienia kontrolę eksportu w mechanizm techniczny. Atestacja GPU z weryfikacją lokalizacji staje się warunkiem dostaw dla neocloudów spoza USA, a reguły zdalnego dostępu obowiązują globalnie. Producent sprzętu staje się w praktyce regulatorem flot klientów. W tym samym czasie po stronie bezpieczeństwa liczba CVE rośnie wykładniczo, kompromitacje dotykają rdzenia łańcucha dostaw (tokeny deweloperskie SAP, modele GGUF, neocloudy pod platformami inferencji), a najsłabszym ogniwem okazuje się zarządzanie zmianą. Panika wokół łamania kryptografii przez AI tym razem skończyła się wynikiem teoretycznym. Pokazała jednak, że organizacje nie mają planu na szybką wymianę prymitywów kryptograficznych. Na rynku kapitałowym akcje neocloudów odbiły po przywróceniu Huanga, ale indeksy (przegląd Nasdaq-100), kredyt i zgody planistyczne (Queensland) wskazują, że ograniczeniem pozostają finansowanie i infrastruktura fizyczna. Wspólny mianownik to rosnący koszt zgodności i weryfikacji w każdej warstwie stosu, od GPU, przez podpisy kodu, po trasę tranzytu IP.

## To obserwować

- **Przegląd Nasdaq-100 (ogłoszenie 11.12, wejście w życie 21.12):** czy Nebius i CoreWeave wypadną z indeksu oraz rentowności ich obligacji niezabezpieczonych w grudniu.
- **Nvidia Fleet Intelligence:** dokumentacja wymogu (retroaktywność, opłaty, wariant air-gapped, wsparcie Hoppera) i reakcje europejskich neocloudów, np. Nebius, Nscale, evroc.
- **Oświadczenie CIRG i ewentualne aktualizacje NIST** dotyczące parametrów ML-KEM i ML-DSA. Wskaźnik: odsetek ruchu TLS z hybrydowym X25519MLKEM768 w Cloudflare Radar.
- **SAP:** lista ponownie podpisanych wydań i wskaźniki kompromitacji (IoC), czy incydent jest opanowany, ewentualne powiązanie z kwietniowym npm.
- **Publikacja decyzji ICTS wobec RETN w Federal Register (01.12)** i ewentualne kolejne decyzje wobec operatorów z trasami przez Rosję.
