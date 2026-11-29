// Wygenerowano przez timeline/build.py – nie edytować ręcznie
window.NVIDIA_EVENTS = [
 {
  "date": "2026-08-20",
  "title": "nvidia interconnects",
  "report": "AI for networking",
  "text": "Ponowna kontrola bieżących stron NVIDIA 2026-08-20 nie wykazała potwierdzonej zmiany merytorycznej względem data/nvidia-interconnects.json. LinkX nadal publikuje te same aktywne rodziny, a strony Ethernet, InfiniBand, Silicon Photonics, DPU i SuperNIC nie wykazały nowej zmiany modeli lub parametrów wymagającej aktualizacji snapshotu. Zgodnie z regułą raportu nie utworzono raportu NVIDIA, nie wysłano maila i nie zmodyfikowano snapshotu ani network_equipment.md.",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 4,
  "tags": [
   "Sieć / NVLink"
  ],
  "file": "2026/08/Newsy_2026-08-20.md",
  "id": "2026-08-20-0",
  "key": false
 },
 {
  "date": "2026-08-24",
  "title": "NVIDIA inwestuje w Cloverleaf Infrastructure i rozwój lokalizacji dla centrów AI",
  "report": "",
  "text": "21 sierpnia Cloverleaf Infrastructure ogłosił strategiczne partnerstwo i mniejszościową inwestycję NVIDIA; warunków finansowych nie ujawniono. Cloverleaf ma rozwijać amerykańskie lokalizacje, zabezpieczać moc i współpracę z operatorami energetycznymi, a NVIDIA wesprze budowę infrastruktury obliczeniowej oraz zastosowanie platformy DSX do decyzji dotyczących lokalizacji, zasilania, chłodzenia i compute.",
  "analysis": "Wąskim gardłem skali AI coraz częściej jest dostępna moc i termin przyłączenia, nie sam zakup GPU. Integracja planowania lokalizacji z modelem pełnego stosu NVIDIA może skrócić czas wdrożenia, ale zwiększa ryzyko lock-in na poziomie projektu obiektu, sieci, chłodzenia i operacyjnego control plane; SLO powinny obejmować nie tylko dostępność klastra, lecz także headroom energetyczny, termiczny i czas odzyskania po ograniczeniu mocy.",
  "links": [
   {
    "label": "Cloverleaf Infrastructure",
    "url": "https://www.cloverleafinfra.com/newsroom/cloverleaf-infrastructure-forms-strategic-partnership-with-nvidia-to-accelerate-data-center-infrastructure-development"
   },
   {
    "label": "Reuters",
    "url": "https://www.reuters.com/technology/nvidia-invests-data-center-developer-cloverleaf-infrastructure-2026-08-21/"
   }
  ],
  "category": "finanse",
  "mentions": 6,
  "tags": [],
  "file": "2026/08/Newsy_2026-08-24.md",
  "id": "2026-08-24-1",
  "key": false
 },
 {
  "date": "2026-08-26",
  "title": "Finansowanie ekosystemu NVIDIA zwiększa ryzyko koncentracji",
  "report": "AI-ML",
  "text": "Analiza Reuters z 25 sierpnia wskazuje, że NVIDIA pomogła zorganizować około 500 mld USD finansowania infrastruktury AI i zagwarantowała do 105 mld USD dla 20-letniego najmu centrum danych OpenAI w Ohio. Taki model może przyspieszyć oddawanie mocy, ale wiąże popyt na akceleratory z bilansem dostawcy i wypłacalnością operatorów chmury; ryzyko kontrahenta, finansowania i technologicznego lock-in staje się wspólnym problemem.",
  "analysis": "Wieloletnie rezerwacje nie powinny być traktowane jako równoważne dostępnej mocy obliczeniowej. Capacity planning musi osobno śledzić datę energization, dostępność racków, realny throughput, koszt finansowania i zobowiązania take-or-pay, a scenariusze awaryjne powinny obejmować migrację do AMD lub własnych ASIC mimo kosztu portowania CUDA i warstwy servingowej.",
  "links": [
   {
    "label": "Reuters — finansowanie infrastruktury i ryzyka koncentracji, 2026-08-25",
    "url": "https://www.reuters.com/business/retail-consumer/nvidia-faces-growth-test-rubin-debut-meets-ai-financing-scrutiny-2026-08-25/"
   }
  ],
  "category": "finanse",
  "mentions": 3,
  "tags": [],
  "file": "2026/08/Newsy_2026-08-26.md",
  "id": "2026-08-26-2",
  "key": false
 },
 {
  "date": "2026-08-26",
  "title": "NVIDIA Groq 3 LPX przechodzi do pełnej produkcji",
  "report": "AI-ML",
  "text": "24 sierpnia NVIDIA ogłosiła pełną produkcję Groq 3 LPX, wyspecjalizowanego akceleratora dekodowania dla Vera Rubin NVL72; Nebius ma być pierwszym dostawcą chmurowym wdrażającym go w Token Factory. Rack zawiera 256 LPU, łączy SRAM-owy tor generacji z GPU Rubin dla obsługi dużego kontekstu i — według benchmarku producenta — osiągnął 3400 tokenów/s dla Gemma 4 31B przy kontekście 100 tys. tokenów.",
  "analysis": "Rozdzielenie prefill/context processing od niskolatencyjnego decode może poprawić interactivity i throughput na wat, ale tworzy heterogeniczny pipeline z nowym schedulerem, routingiem żądań i domeną awarii. SLO trzeba mierzyć per faza (TTFT, inter-token latency, p99 end-to-end, błędy routingu), a opłacalność potwierdzić na własnych rozkładach długości kontekstu i odpowiedzi.",
  "links": [
   {
    "label": "NVIDIA Newsroom — Groq 3 LPX w pełnej produkcji, 2026-08-24",
    "url": "https://nvidianews.nvidia.com/news/nvidia-groq-3-lpx-now-in-full-production-with-world-class-speed-for-agentic-ai"
   },
   {
    "label": "NVIDIA — specyfikacja Groq 3 LPX",
    "url": "https://www.nvidia.com/en-us/data-center/lpx/"
   }
  ],
  "category": "produkty",
  "mentions": 8,
  "tags": [],
  "file": "2026/08/Newsy_2026-08-26.md",
  "id": "2026-08-26-3",
  "key": false
 },
 {
  "date": "2026-08-26",
  "title": "OpenAI Jalapeño: własny ASIC inference jako alternatywa dla NVIDIA",
  "report": "Newsletters summary",
  "text": "Technologia / Zdarzenie: OpenAI — Jalapeño’s first results show industry-leading speed and efficiency in AI inference\n\nMechanizm działania: OpenAI i Broadcom zaprojektowały Jalapeño jako wyspecjalizowany akcelerator inference dla LLM. OpenAI opublikowało 25 sierpnia pierwsze wyniki pomiarów, w których układ osiąga wyższy throughput na kW i niższą token latency niż porównywane komercyjne platformy; wcześniej zapowiedziano wdrożenia na skalę gigawatową i wielogeneracyjny rozwój platformy.\n\nWpływ na architekturę: Własny ASIC zmniejsza zależność OpenAI od jednej architektury GPU i pozwala zoptymalizować cały tor servingowy pod własne modele, kernelle, topologię rackową i charakterystykę ruchu. Dla dużych organizacji oznacza to dalszą fragmentację rynku inference: warstwa API, scheduler, obserwowalność i artefakty modeli powinny być projektowane tak, aby backend można było zmienić bez przebudowy całej platformy.\n\nFailure modes i edge cases: Wyniki producenta nie są równoważne niezależnemu benchmarkowi produkcyjnemu; wynik może zależeć od batchingu, długości kontekstu i modelu. Deterministyczny fallback to utrzymywanie równoległej ścieżki GPU, testowanie p95/p99 TTFT i inter-token latency oraz walidacja kosztu tokena na rzeczywistym rozkładzie workloadu.",
  "analysis": "",
  "links": [
   {
    "label": "OpenAI — Jalapeño’s first results show industry-leading speed and efficiency in ",
    "url": "https://openai.com/index/jalapeno-first-results/"
   }
  ],
  "category": "produkty",
  "mentions": 1,
  "tags": [],
  "file": "2026/08/Newsy_2026-08-26.md",
  "id": "2026-08-26-4",
  "key": false
 },
 {
  "date": "2026-08-27",
  "title": "Wyniki NVIDIA potwierdzają dalszy wzrost popytu, ale zwiększają wagę ryzyka koncentracji",
  "report": "AI-ML",
  "text": "NVIDIA podała za Q2 FY27 przychód 96,2 mld USD (+106% r/r), z czego 89,0 mld USD przypadło na Data Center (+117% r/r); marża brutto wyniosła 75,0%. Prognoza na Q3 to 108 mld USD ±2%, bez założonego przychodu z chińskiego rynku compute, a Vera Rubin weszła w pełną produkcję u partnerów obejmujących CoreWeave, Google Cloud, Azure, OCI i Nebius.",
  "analysis": "Tempo wzrostu i równoległy ramp Rubin potwierdzają, że terminy dostaw GPU, pamięci i infrastruktury rackowej nadal będą elementem capacity risk. Planowanie powinno oddzielać deklarowane zamówienia od mocy rzeczywiście uruchomionej i osiągającej wymagane SLO; obserwować należy również spadek prognozowanej marży do 74%, ponieważ presja kosztowa komponentów może przełożyć się na ceny instancji i warunki rezerwacji.",
  "links": [
   {
    "label": "NVIDIA — wyniki Q2 FY27, 2026-08-26",
    "url": "https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-second-quarter-fiscal-2027"
   }
  ],
  "category": "finanse",
  "mentions": 6,
  "tags": [
   "Wyniki kwartalne"
  ],
  "file": "2026/08/Newsy_2026-08-27.md",
  "id": "2026-08-27-5",
  "key": true
 },
 {
  "date": "2026-08-27",
  "title": "Zgłoszone przejęcie Hugging Face przez NVIDIA za 12,9 mld USD",
  "report": "AI-ML",
  "text": "Reuters, powołując się na The Information i osobę znającą transakcję, podał 27 sierpnia, że NVIDIA uzgodniła zakup Hugging Face za 12,9 mld USD. NVIDIA i Hugging Face nie potwierdziły informacji Reutersowi, dlatego na tym etapie jest to materialne, ale nieoficjalne zdarzenie.",
  "analysis": "Kontrola nad głównym repozytorium modeli, datasetów i bibliotek rozszerzałaby lock-in NVIDIA z warstwy sprzętu i CUDA na dystrybucję artefaktów oraz developer workflow. Organizacje powinny utrzymywać niezależny registry, kopie modeli i datasetów z pinowanymi hashami, SBOM/provenance oraz możliwość uruchomienia pipeline’u bez usług Hugging Face; istotne będą warunki dostępu, neutralność wobec AMD/TPU i zmiany licencji po ewentualnym zamknięciu transakcji.",
  "links": [
   {
    "label": "Reuters — zgłoszone przejęcie Hugging Face, 2026-08-27",
    "url": "https://www.reuters.com/technology/nvidia-talks-acquire-hugging-face-13-billion-deal-business-insider-reports-2026-08-27/"
   }
  ],
  "category": "finanse",
  "mentions": 5,
  "tags": [
   "Hugging Face"
  ],
  "file": "2026/08/Newsy_2026-08-27.md",
  "id": "2026-08-27-6",
  "key": true
 },
 {
  "date": "2026-08-27",
  "title": "Cisco włącza systemy Supermicro do Secure AI Factory z NVIDIA",
  "report": "AI-ML",
  "text": "Od października 2026 Cisco ma oferować chłodzone cieczą i powietrzem systemy Supermicro oparte na NVIDIA NVL72, HGX i MGX. Referencyjna architektura NCP łączy Cisco Silicon One w front-endzie, przełączniki Cisco oparte na NVIDIA Spectrum-X w back-endzie oraz wspólny model Nexus One z wyborem NX-OS lub SONiC; observability ma korelować stan jobów z compute, NIC, optyką i fabric.",
  "analysis": "To upraszcza odpowiedzialność za walidację rack-to-fabric i może skrócić integrację chłodzenia, sieci oraz serwerów, ale zwiększa sprzężenie BOM-u, firmware i supportu między trzema dostawcami. Przed zakupem należy wymagać testów p99 collective latency, PFC/ECN, incast, telemetry gap, awarii pojedynczego racka i degradacji chłodzenia oraz jasno przypisać ownership incydentów przekraczających granice server–NIC–switch.",
  "links": [
   {
    "label": "Cisco Newsroom — rozszerzenie Secure AI Factory, 2026-08-25",
    "url": "https://newsroom.cisco.com/c/r/newsroom/en/us/a/y2026/m08/cisco-secure-ai-factory-nvidia-rack-scale.html"
   },
   {
    "label": "Cisco — FAQ architektury rack-scale",
    "url": "https://www.cisco.com/c/en/us/solutions/collateral/artificial-intelligence/cisco-secure-ai-factory-nvidia-rackscale-faq.html"
   }
  ],
  "category": "produkty",
  "mentions": 5,
  "tags": [],
  "file": "2026/08/Newsy_2026-08-27.md",
  "id": "2026-08-27-7",
  "key": false
 },
 {
  "date": "2026-08-28",
  "title": "NVIDIA wstrzymuje część umów revenue-sharing z małymi chmurami AI",
  "report": "",
  "text": "27 sierpnia Reuters, za „Wall Street Journal”, podał, że NVIDIA w poprzednim tygodniu wycofała się z części programu kredytowego dla małych dostawców chmury AI. Model miał gwarantować odkup niewykorzystanej mocy, ułatwiać finansowanie GPU i przekazywać NVIDIA 50% przychodu ponad ustalony próg; producent zastrzega, że szerszy mechanizm udostępniania mocy nadal ewoluuje.",
  "analysis": "zawieszenie osłabia bankowalność projektów opartych na gwarantowanym wykorzystaniu i zwiększa koszt kapitału oraz ryzyko niedoszacowania popytu. Dla klientów oznacza to większe ryzyko zmian cen, opóźnień capacity i niewypłacalności mniejszych operatorów; w umowach należy oddzielić SLO usługi od finansowania sprzętu oraz wymagać przenośności obrazów, checkpointów i danych.",
  "links": [
   {
    "label": "Reuters, 2026-08-27",
    "url": "https://www.reuters.com/business/nvidia-pauses-revenue-sharing-deals-with-ai-cloud-companies-wsj-reports-2026-08-27/"
   }
  ],
  "category": "produkty",
  "mentions": 4,
  "tags": [],
  "file": "2026/08/Newsy_2026-08-28.md",
  "id": "2026-08-28-8",
  "key": false
 },
 {
  "date": "2026-08-28",
  "title": "LinkX / 800G Transceivers — MMS4C10-XM800",
  "report": "",
  "text": "- Produkt / numer części: MMS4C10-XM800; NVIDIA OPN 980-9IAY0-00XM00\n- Poprzednia wartość: brak produktu w aktywnym snapshotcie\n- Nowa wartość: aktywny transceiver Gen2 800 Gb/s DR4, single-port OSFP, 1 × MPO-12/APC, SMF 1310 nm, zasięg do 500 m\n- Kompatybilność: Ethernet 800GbE oraz InfiniBand XDR; serwery z ConnectX-9\n- Parametry dodatkowe: 4 × 200G-PAM4 elektrycznie i optycznie, maks. 15 W, CMIS 4.0+, secure firmware boot/update\n- Status dokumentacji: rewizja 1.0, sierpień 2026; ostatnia aktualizacja 2026-08-27\n-\n\nUwaga: nagłówek strony katalogowej błędnie opisuje produkt jako twin-port 2×DR4/2×MPO; treść karty, specyfikacja oraz OPN konsekwentnie podają single-port DR4/1×MPO. Snapshot zachowuje zweryfikowaną wartość single-port i odnotowuje niespójność źródła.",
  "analysis": "",
  "links": [
   {
    "label": "karta produktu",
    "url": "https://networking-docs.nvidia.com/mms4c1x800"
   },
   {
    "label": "specyfikacja",
    "url": "https://networking-docs.nvidia.com/mms4c1x800/specifications"
   },
   {
    "label": "ordering information",
    "url": "https://networking-docs.nvidia.com/mms4c1x800/ordering-information"
   }
  ],
  "category": "produkty",
  "mentions": 4,
  "tags": [
   "Sieć / NVLink"
  ],
  "file": "2026/08/Newsy_2026-08-28.md",
  "id": "2026-08-28-9",
  "key": false
 },
 {
  "date": "2026-08-28",
  "title": "NVIDIA NemoClaw/OpenShell — podatności w lokalnym runtime agenta",
  "report": "",
  "text": "- Technologia / Zdarzenie: Drive-By Agent Hijacking: persistent model poisoning\n- Mechanizm działania: konfiguracja inference servera wystawiała usługę bez uwierzytelnienia; DNS rebinding pozwalał stronie internetowej dotrzeć do lokalnego API Ollama. Atakujący mógł odczytać lub nadpisać szablon czatu modelu, wstrzykując trwałe instrukcje do kolejnych promptów.\n- Wpływ na architekturę: lokalny model server musi być traktowany jak uprzywilejowana usługa sieciowa: bind do loopback/Unix socket, walidacja Host/origin, uwierzytelnienie mTLS lub token oraz osobna polityka egress. Telemetria powinna obejmować operacje CRUD na modelach, zmiany templates i zużycie GPU.\n- Failure modes i edge cases: sama izolacja procesu agenta nie chroni backendu inference; DNS rebinding omija założenie, że ruch z przeglądarki do adresu lokalnego jest zaufany. Fallback powinien blokować modyfikację artefaktów modelu, odtwarzać je z podpisanego magazynu i unieważniać sesję po zmianie digestu.",
  "analysis": "",
  "links": [
   {
    "label": "Drive-By Agent Hijacking: persistent model poisoning",
    "url": "https://www.cyera.com/research/nemoclaw-one-website-visit-to-hijack-your-ai-agent"
   }
  ],
  "category": "produkty",
  "mentions": 1,
  "tags": [
   "Kubernetes / software"
  ],
  "file": "2026/08/Newsy_2026-08-28.md",
  "id": "2026-08-28-10",
  "key": false
 },
 {
  "date": "2026-09-01",
  "title": "Anthropic–Lambda: nowy kontrakt chmurowy o wartości 35 mld USD i mocy około 350 MW",
  "report": "AI-ML",
  "text": "Według Reutersa Anthropic podpisał z neocloudem Lambda umowę na infrastrukturę NVIDIA w centrum danych Hut 8 w hrabstwie Nueces w Teksasie. Projekt obejmuje około 350 MW; informacja nie została jeszcze publicznie skomentowana przez strony. Jest to materialna aktualizacja wcześniejszego tematu Anthropic–Nscale: nowa umowa tworzy drugi bardzo duży strumień capacity i dodatkowy łańcuch zależności Anthropic–Lambda–NVIDIA–Hut 8.",
  "analysis": "350 MW oznacza skalę wymagającą planowania nie tylko liczby GPU, lecz także przyłączy energetycznych, chłodzenia, zapasu części, sieci międzyhalowej i fazowania odbiorów. Wielostronna struktura kontraktowa zwiększa ryzyko skorelowanych opóźnień i utrudnia przypisanie odpowiedzialności za SLO, capacity shortfall oraz odzyskanie danych. Portability powinna obejmować obrazy, scheduler, warstwę serving i obserwowalność, ponieważ sama dywersyfikacja nazw dostawców nie usuwa koncentracji na sprzęcie NVIDIA.",
  "links": [
   {
    "label": "Reuters — Anthropic signs $35 billion cloud deal with Nvidia-backed Lambda",
    "url": "https://www.reuters.com/technology/anthropic-signs-35-billion-cloud-deal-with-nvidia-backed-lambda-source-says-2026-08-31/"
   }
  ],
  "category": "partnerstwa",
  "mentions": 5,
  "tags": [
   "Neocloudy"
  ],
  "file": "2026/09/Newsy_2026-09-01.md",
  "id": "2026-09-01-11",
  "key": false
 },
 {
  "date": "2026-09-01",
  "title": "NVIDIA inwestuje 3,5 mld USD w obligacje zamienne MediaTek; MediaTek wdraża NVLink Fusion",
  "report": "AI-ML",
  "text": "NVIDIA i MediaTek ogłosiły 31 sierpnia rozszerzenie współpracy od custom XPU po systemy rack-scale; NVIDIA zainwestowała 3,5 mld USD w obligacje zamienne MediaTek. MediaTek ma oferować klientom projektowanie akceleratorów korzystających z NVLink Fusion, NVLink-C2C i NVHBM oraz z kwalifikowanego przez NVIDIA otoczenia packagingu, pamięci i systemów rack-scale.",
  "analysis": "skraca to drogę hyperscalera od własnego bloku compute do produkcyjnego systemu, lecz przenosi lock-in z pojedynczego GPU na interconnect, chiplet, pamięć, packaging i kwalifikację racka. Przy ocenie custom XPU trzeba osobno mierzyć przepustowość i energię scale-up, koszt HBM, yield zaawansowanego packagingu oraz możliwość pracy poza domeną NVLink; deklarowana zgodność nie zastępuje testów failure isolation i degradacji fabric.",
  "links": [
   {
    "label": "MediaTek — NVIDIA and MediaTek Deepen Long-Standing Partnership",
    "url": "https://www.mediatek.com/press-room/nvidia-and-mediatek-deepen-long-standing-partnership-to-build-ai-edge-to-cloud-computing-platforms"
   }
  ],
  "category": "finanse",
  "mentions": 6,
  "tags": [
   "Sieć / NVLink"
  ],
  "file": "2026/09/Newsy_2026-09-01.md",
  "id": "2026-09-01-12",
  "key": false
 },
 {
  "date": "2026-09-02",
  "title": "NVIDIA publikuje metodykę doboru GPU pod rzeczywisty profil inference",
  "report": "",
  "text": "NVIDIA proponuje wymiarowanie inference od profilu użycia: długości wejścia i wyjścia, concurrency, TTFT, inter-token latency, cache hit rate oraz rozkładu obciążenia. Wysoki hit rate KV cache pomija część prefill, obniżając TTFT i zapotrzebowanie na GPU; zalecany jest model core-and-flex łączący bazową pojemność z elastycznym burstem.",
  "analysis": "Metodyka jest użyteczna, ale kalkulacje dostawcy należy odtworzyć na własnych trace’ach, z P99 i scenariuszami awarii. Quantization, pruning i distillation poprawiają TCO tylko po walidacji jakości, a chmurowy burst wymaga kontroli transferu danych, warm-upu modeli i zgodności runtime między lokalną a zewnętrzną pulą.",
  "links": [
   {
    "label": "NVIDIA Developer Blog, 2026-09-01",
    "url": "https://developer.nvidia.com/blog/how-to-size-gpus-for-ai-inference-and-tco-without-overspending/"
   }
  ],
  "category": "produkty",
  "mentions": 4,
  "tags": [],
  "file": "2026/09/Newsy_2026-09-02.md",
  "id": "2026-09-02-13",
  "key": false
 },
 {
  "date": "2026-09-03",
  "title": "Speculative decoding: dobór draftu według acceptance length i kosztu weryfikacji",
  "report": "",
  "text": "NVIDIA opisała dobór speculative decoding, w którym mały model lub mechanizm draftujący proponuje kilka tokenów, a model docelowy weryfikuje je równolegle. Porównano m.in. external draft models, EAGLE-3, MTP, DFlash, DSpark i n-gram; korzyść zależy od acceptance length, kosztu draftu, rozmiaru batcha, granic tile 128 oraz presji na KV cache.",
  "analysis": "Technika zachowuje sekwencję modelu docelowego, o ile nie poluzowano kryterium akceptacji, lecz nie daje stałego mnożnika przyspieszenia. Trzeba ją benchmarkować na własnym rozkładzie promptów i P95/P99 TTFT/ITL, mierząc acceptance length per domena, dodatkową pamięć oraz regresję po aktualizacji modelu; draft należy wersjonować i skalować niezależnie od targetu.",
  "links": [
   {
    "label": "NVIDIA Developer Blog, 2026-09-02",
    "url": "https://developer.nvidia.com/blog/co-designing-ai-models-using-speculative-decoding-for-faster-llm-inference/"
   }
  ],
  "category": "finanse",
  "mentions": 3,
  "tags": [],
  "file": "2026/09/Newsy_2026-09-03.md",
  "id": "2026-09-03-14",
  "key": false
 },
 {
  "date": "2026-09-04",
  "title": "NVIDIA ogłasza umowę przejęcia Hugging Face za 12,93 mld USD — materialna aktualizacja",
  "report": "AI-ML — 2026-09-04",
  "text": "NVIDIA ogłosiła 3 września przejęcie Hugging Face za 12,93 mld USD: 11,9 mld USD trafi do inwestorów, a do 1 mld USD przewidziano w akcjach retencyjnych. Jest to materialna zmiana względem wcześniejszych informacji o rozmowach: neutralna dotąd warstwa dystrybucji modeli, datasetów i bibliotek trafia pod kontrolę dominującego dostawcy akceleratorów.\n\nDeklarowane utrzymanie obsługi wielu chmur i układów ogranicza natychmiastowe ryzyko migracyjne, ale nie usuwa ryzyka preferencyjnej optymalizacji ścieżek CUDA/TensorRT, telemetrii platformowej ani wpływu właściciela na roadmapę. Dla architektów kluczowe są przenośność artefaktów, lokalne mirrory, SBOM/proweniencja modeli oraz zdolność uruchomienia pipeline'ów bez usług Hugging Face.",
  "analysis": "przejęcie łączy discovery, dystrybucję i lifecycle modeli z ekosystemem sprzętowym NVIDIA; może obniżyć tarcie operacyjne, ale zwiększa koncentrację dostawcy w całym łańcuchu AI.",
  "links": [
   {
    "label": "Reuters — NVIDIA kupuje Hugging Face",
    "url": "https://www.reuters.com/business/nvidia-buy-hugging-face-nearly-13-billion-big-bet-open-ai-models-2026-09-03/"
   }
  ],
  "category": "partnerstwa",
  "mentions": 5,
  "tags": [
   "Hugging Face"
  ],
  "file": "2026/09/Newsy_2026-09-04.md",
  "id": "2026-09-04-15",
  "key": true
 },
 {
  "date": "2026-09-07",
  "title": "Reasoning na Jetson: NVFP4 i speculative decoding w vLLM",
  "report": "",
  "text": "NVIDIA opublikowała 4 września receptury dla Nemotron 3.5 Lightning 30B-A3B i Qwen3.8-27B na Jetson AGX Thor/Orin z JetPack 7.2 i vLLM 0.28.0. NVFP4 wraz ze speculative decoding dały w testach do 6,28× wzrostu decode throughput względem BF16, ale optymalny mechanizm zależał od modelu: DSpark dla Nemotron i DFlash2 dla Qwen; wyniki aplikacyjne wynosiły odpowiednio 123,01–138,02 oraz 27,69–34,44 tokena/s zależnie od kategorii promptu.",
  "analysis": "wzrost throughput nie jest przenośnym parametrem SKU. Trzeba monitorować acceptance rate draft tokenów, TTFT, ITL, zużycie KV cache, jakość po kwantyzacji i profil energetyczny na reprezentatywnych promptach; przy niskiej akceptacji koszt draftowania może zniwelować zysk. Lokalne inference ogranicza zależność sieciową i ekspozycję danych, ale wzmacnia lock-in do NVFP4, JetPack i zoptymalizowanych checkpointów.",
  "links": [
   {
    "label": "NVIDIA Technical Blog — 4 września 2026",
    "url": "https://developer.nvidia.com/blog/frontier-reasoning-reaches-the-edge-how-to-deploy-and-optimize-models-on-nvidia-jetson/"
   }
  ],
  "category": "finanse",
  "mentions": 4,
  "tags": [],
  "file": "2026/09/Newsy_2026-09-07.md",
  "id": "2026-09-07-16",
  "key": false
 },
 {
  "date": "2026-09-07",
  "title": "Nscale — finansowanie pre-IPO wobec gwałtownego wzrostu zobowiązań",
  "report": "",
  "text": "Fakty: Reuters podał 4 września, powołując się na osobę zaznajomioną ze sprawą, że londyński Nscale prowadzi rozmowy o pozyskaniu około 3,5 mld USD przed IPO: do 1,5 mld USD w obligacjach zamiennych, z Third Point jako oczekiwanym liderem, oraz około 2 mld USD od NVIDIA. Goldman Sachs ma prowadzić proces; obligacje miałyby konwertować z dwucyfrowym dyskontem do ceny IPO, przy mechanizmie ograniczającym cenę konwersji powyżej wyceny 30 mld USD. Warunki nie są ostateczne, a Nscale, NVIDIA i Goldman nie potwierdziły transakcji.\n\nDla skali zobowiązań: 3 września Nscale i Figure ogłosiły wieloletnie partnerstwo obejmujące potencjalnie do 100 000 GPU NVIDIA Vera Rubin, start wdrożeń w drugiej połowie 2027 r. w Barstow w Teksasie, początkowe zobowiązanie obliczeniowe 3,5 mld USD i zamiar skalowania powyżej 6 mld USD. Nscale ma również zostać udziałowcem Figure. To kontekst kapitałochłonności, a nie potwierdzenie dostępności całej deklarowanej pojemności.\n\nSygnały ostrzegawcze:\n\n- duża zależność od niezakończonego finansowania i potencjalnej inwestycji strategicznego dostawcy GPU;\n- dwucyfrowe dyskonto obligacji zamiennych sugeruje znaczący koszt kapitału i ryzyko rozwodnienia;\n- rozjazd czasowy między kontraktami wielomiliardowymi a dostawami Vera Rubin od H2 2027;\n- koncentracja wykonawcza na energii, przyłączach, budowie kampusów i podaży kolejnej generacji GPU;\n- relacja jednocześnie kapitałowa, zakupowa i technologiczna z NVIDIA ogranicza niezależność dostawcy.\n\nOcena analityczna — ryzyko klienta: Wysokie. Portfel kontraktów może wspierać finansowanie, ale skala i tempo zobowiązań są większe niż udokumentowana dziś, pracująca pojemność. Klient powinien wymagać bankowalnego harmonogramu, wskazania konkretnej lokalizacji i fazy, potwierdzonego przyłącza, zabezpieczenia sprzętu, kar za opóźnienia oraz prawa do migracji danych i workloadów. Ryzyko nie jest jeszcze Krytyczne, ponieważ nie ma potwierdzonej niewypłacalności ani przerwania usług; kluczowy proces finansowania pozostaje jednak otwarty.",
  "analysis": "",
  "links": [
   {
    "label": "Reuters — rozmowy o finansowaniu z 4 września 2026",
    "url": "https://www.reuters.com/legal/transactional/nscale-seeks-about-35-billion-pre-ipo-funding-source-says-2026-09-04/"
   },
   {
    "label": "Nscale/Figure — komunikat z 3 września 2026",
    "url": "https://www.prnewswire.com/news-releases/nscale-and-figure-sign-strategic-partnership-to-power-the-next-generation-of-physical-ai-302868918.html"
   }
  ],
  "category": "finanse",
  "mentions": 4,
  "tags": [
   "Neocloudy"
  ],
  "file": "2026/09/Newsy_2026-09-07.md",
  "id": "2026-09-07-17",
  "key": false
 },
 {
  "date": "2026-09-10",
  "title": "NVIDIA i partnerzy: cel do 2 GW infrastruktury AI w Australii do 2027 r.",
  "report": "",
  "text": "NVIDIA, Firmus, CDC, NEXTDC i AirTrunk celują w do 2 GW nowej mocy związanej z AI do 2027 r. Deklaracja nie jest mocą oddaną do użytku; dla klientów ważne są kamienie milowe energizacji, SLO, telemetria zużycia i rozliczenie za realnie dostarczoną pojemność.",
  "analysis": "",
  "links": [
   {
    "label": "Reuters, 10 września 2026",
    "url": "https://www.reuters.com/world/asia-pacific/nvidia-teams-up-with-australian-partners-build-ai-factory-capacity-2026-09-10/"
   }
  ],
  "category": "partnerstwa",
  "mentions": 3,
  "tags": [],
  "file": "2026/09/Newsy_2026-09-10.md",
  "id": "2026-09-10-18",
  "key": false
 },
 {
  "date": "2026-09-11",
  "title": "d-Matrix dołącza Raptor do domeny NVLink Fusion",
  "report": "",
  "text": "d-Matrix ogłosił 10 września użycie NVLink Fusion do włączenia akceleratorów inference Raptor do systemów NVIDIA; finalizacja projektu układu jest planowana do końca 2026 r., a systemy na 2027 r. Firma równolegle współpracuje z Astera Labs nad szybkimi ścieżkami danych. To materialna aktualizacja wcześniej opisywanego Raptora: zmienia go z samodzielnego akceleratora w element rack-scale architektury z dostępem do domeny pamięci i połączeń NVIDIA.",
  "analysis": "integracja może obniżyć koszt i opóźnienie inference dla wybranych modeli, ale zwiększa zależność od topologii, firmware'u i cyklu kwalifikacji NVIDIA. Przed adopcją potrzebne będą pomiary p95/p99 token latency, przepustowości na wat, zachowania przy utracie linku oraz narzutów przenoszenia modeli między CUDA GPU a Raptor; sam interfejs NVLink nie gwarantuje przenośności stosu wykonawczego.",
  "links": [
   {
    "label": "Reuters — d-Matrix to use NVIDIA chip-linking technology in AI servers (10.09.20",
    "url": "https://www.reuters.com/business/media-telecom/chip-startup-d-matrix-use-nvidia-chip-linking-tech-ai-servers-2026-09-10/"
   }
  ],
  "category": "produkty",
  "mentions": 5,
  "tags": [
   "Sieć / NVLink"
  ],
  "file": "2026/09/Newsy_2026-09-11.md",
  "id": "2026-09-11-19",
  "key": false
 },
 {
  "date": "2026-09-15",
  "title": "JAX/MoE: nowe wyniki skalowania zoptymalizowanego stosu",
  "report": "",
  "text": "NVIDIA opublikowała 14 września analizę dropless MoE w MaxText/JAX: grouped GEMM obsługuje nierówne obciążenie ekspertów, NCCL EP optymalizuje dispatch/combine, a XLA multistreaming nakłada komunikację NVLink i InfiniBand. Producent raportuje 97% efektywności skalowania przy 1024 GPU GB300 względem bazowych 128 GPU; około dziesięciokrotny wzrost dotyczy własnego niezoptymalizowanego baseline, nie konkurencyjnego produktu. Konfiguracja benchmarku obejmuje tylko 15 kroków, dlatego nie dowodzi stabilności długiego treningu; kontener referencyjny pochodzi z 9 września, nowością są opublikowane wyniki i analiza.\nZnaczenie — ocena analityczna: potencjalne ograniczenie kosztu treningu kosztem silniejszej zależności od NVIDIA TE/NCCL i konieczności walidacji jakości numerycznej.",
  "analysis": "",
  "links": [
   {
    "label": "NVIDIA — metodologia, konfiguracja i pomiary",
    "url": "https://developer.nvidia.com/blog/accelerating-dropless-moe-training-in-jax-with-nvidia-transformer-engine/"
   }
  ],
  "category": "finanse",
  "mentions": 5,
  "tags": [],
  "file": "2026/09/Newsy_2026-09-15.md",
  "id": "2026-09-15-20",
  "key": false
 },
 {
  "date": "2026-09-16",
  "title": "NVLink 6 łączy odporność PHY, fabric, control plane i runtime",
  "report": "",
  "text": "NVIDIA opisała 15 września wielowarstwowy mechanizm odporności NVLink 6: lekki FEC, Physical Layer Retry i odzyskiwanie UPHY, credit-based flow control, izolację i rebalancing uszkodzonych łączy oraz redundantny kontroler NMX. Na poziomie runtime Dynamo Shadow Engine Recovery utrzymuje rozgrzaną replikę; producent podaje 7,3 s przywrócenia pojemności inference wobec 283 s zimnego restartu na B200, a wsparcie checkpointów wielowęzłowych NCCL/cuda-checkpoint pozostaje zapowiedziane na koniec roku.",
  "analysis": "SLO klastra trzeba mierzyć jako goodput i czas utraty całej domeny scale-up, nie tylko dostępność pojedynczego GPU. Mechanizmy ograniczają blast radius, ale zwiększają zależność od spójnego stosu NVLink/NMX/NCCL/Dynamo; wartości recovery wymagają powtórzenia na własnym modelu, topologii i obciążeniu.",
  "links": [
   {
    "label": "NVIDIA Technical Blog, 15.09.2026",
    "url": "https://developer.nvidia.com/blog/how-nvidia-nvlink-6-delivers-multi-layer-resiliency-for-ai-factories/"
   }
  ],
  "category": "produkty",
  "mentions": 4,
  "tags": [
   "Sieć / NVLink"
  ],
  "file": "2026/09/Newsy_2026-09-16.md",
  "id": "2026-09-16-21",
  "key": false
 },
 {
  "date": "2026-09-17",
  "title": "AEMA: elastyczność poboru mocy jako element capacity planningu AI",
  "report": "AI-ML",
  "text": "Emerald AI, Google i NVIDIA uruchomiły 16 września AI Energy Management Alliance, której celem jest dynamiczne ograniczanie poboru mocy data center zależnie od stanu sieci energetycznej. Mechanizm może skrócić drogę do przyłączenia, jeśli operator potrafi udowodnić kontrolowalny load shedding bez naruszania SLO workloadów.",
  "analysis": "Scheduler GPU i power-management muszą zostać powiązane z kontraktem energetycznym. Capacity nie może być już modelowane wyłącznie jako stałe MW: potrzebne są klasy workloadów interruptible/non-interruptible, budżety redukcji mocy, checkpointing oraz testy powrotu po power cap; failure mode to jednoczesny grid event i workload bez bezpiecznego punktu preemption.",
  "links": [
   {
    "label": "NVIDIA, 16.09.2026",
    "url": "https://blogs.nvidia.com/blog/ai-energy-management-alliance/"
   }
  ],
  "category": "produkty",
  "mentions": 3,
  "tags": [],
  "file": "2026/09/Newsy_2026-09-17.md",
  "id": "2026-09-17-22",
  "key": false
 },
 {
  "date": "2026-09-21",
  "title": "Saturn Cloud + NVIDIA Run:ai: GPU fleet jako wielousługowa fabryka inference",
  "report": "AI-ML",
  "text": "Saturn Cloud zintegrował warstwę multi-tenant inference z NVIDIA Run:ai/KAI Scheduler, Grove i Dynamo. Ten sam fleet może być sprzedawany jako GPU-hours, per-token inference i managed fine-tuning; serving wspiera vLLM, SGLang i TensorRT-LLM, a scheduler odpowiada za gang scheduling, quota i fractional GPU.",
  "analysis": "ekonomika neocloudu przesuwa się z occupancy GPU do revenue/tokens per MW. Zwiększa to utilization, ale jednocześnie komplikuje noisy-neighbor isolation, placement, chargeback i SLO — szczególnie przy mieszaniu latency-sensitive decode z treningiem/fine-tuningiem.",
  "links": [],
  "category": "produkty",
  "mentions": 4,
  "tags": [
   "Kubernetes / software"
  ],
  "file": "2026/09/Newsy_2026-09-21.md",
  "id": "2026-09-21-23",
  "key": false
 },
 {
  "date": "2026-09-23",
  "title": "NVIDIA DSX Ready formalizuje kwalifikację BESS i CDU",
  "report": "AI-ML",
  "text": "NVIDIA uruchomiła DSX Ready: program kwalifikacji komponentów infrastruktury AI factory względem wymagań DSX. Pierwsze kategorie to BESS oraz CDU; kwalifikowane są m.in. rozwiązania Hitachi Energy, LG Energy Solution, Tesla, LG Electronics, LiquidStack i Vertiv. NVIDIA wyraźnie zaznacza, że kwalifikacja komponentu nie zastępuje site-level engineering ani nie gwarantuje stabilności całego obiektu.",
  "analysis": "power i cooling stają się częścią referencyjnej architektury accelerator platform, co może skrócić integrację, ale zwiększa ecosystem coupling. W procurement należy rozdzielać „qualified component” od walidacji hydraulic loop, transient response, redundancy, controls integration i site fault domains.",
  "links": [],
  "category": "produkty",
  "mentions": 4,
  "tags": [],
  "file": "2026/09/Newsy_2026-09-23.md",
  "id": "2026-09-23-24",
  "key": false
 },
 {
  "date": "2026-09-25",
  "title": "NVIDIA NodeWright przenosi lifecycle host OS GPU nodes do modelu deklaratywnego",
  "report": "AI-ML",
  "text": "NodeWright to otwartoźródłowy, Kubernetes-native mechanizm zarządzania konfiguracją hosta pod GPU workloads. Operator wykonuje sekwencję cordon → wait → drain → apply/configure → interrupt/reboot → uncordon, respektuje PodDisruptionBudgets i non-interruptible workloads, a DeploymentPolicy umożliwia rollout fixed/linear/exponential z progami sukcesu i awarii.",
  "analysis": "host OS, kernel, RDMA tuning i security agents stają się elementem kontrolowanego lifecycle klastra zamiast zewnętrznego runbooka. Przy setkach/tysiącach GPU ogranicza to konfigurację drift i manual maintenance, ale błędna paczka lub zbyt agresywny rollout może skorelować awarie w dużym failure domain; potrzebne są canary compartments, twarde disruption budgets i rollback/validation poza samym workload schedulerem.",
  "links": [],
  "category": "produkty",
  "mentions": 2,
  "tags": [],
  "file": "2026/09/Newsy_2026-09-25.md",
  "id": "2026-09-25-25",
  "key": false
 },
 {
  "date": "2026-09-28",
  "title": "NVIDIA Confidential Computing na B200 z małym narzutem throughput",
  "report": "AI-ML",
  "text": "NVIDIA opublikowała test produkcyjnego inference w Confidential Computing na ośmiu B200 z DeepSeek-R1. W badanym zakresie concurrency 1–16 confidential mode zachował 96,1–98,2% bazowego output-token throughput, przy 1,2–4,3% narzutu per-token latency. Mechanizm obejmuje memory-encrypted CVM, confidential GPU i szyfrowany NVLink; TensorRT-LLM zmienia m.in. ścieżkę H2D przez encrypted bounce buffer oraz asynchroniczny token readback.",
  "analysis": "TEE dla multi-GPU inference zaczyna być praktyczną opcją dla regulowanych workloadów bez utraty kilkudziesięciu procent przepustowości. Nie należy jednak ekstrapolować średniego throughput na p99: przy niskim concurrency, małych batchach, częstych H2D i tool-calling latency może być bardziej widoczna; trzeba osobno mierzyć TTFT, ITL, p95/p99 i koszt attestation/key-management.",
  "links": [],
  "category": "produkty",
  "mentions": 4,
  "tags": [
   "Blackwell"
  ],
  "file": "2026/09/Newsy_2026-09-28.md",
  "id": "2026-09-28-26",
  "key": false
 },
 {
  "date": "2026-09-29",
  "title": "NVIDIA Open Agent Safety Platform: enforcement przeniesiony do DPU",
  "report": "AI for networking",
  "text": "- Technologia / Zdarzenie: NVIDIA Open Agent Safety Platform — https://developer.nvidia.com/blog/nvidia-open-agent-safety-platform-a-reference-for-continuous-in-silicon-agent-monitoring/\n- Mechanizm działania: OpenShell uruchamia agenta w sandboxie z kernel-level isolation i politykami dostępu do plików, sieci, narzędzi, procesów i credentiali. Opcjonalny Sentry działa na BlueField-4 przez DOCA jako niezależny watchdog; w Vera Rubin POD DPU znajduje się na jedynej ścieżce node→model i może prowadzić observability oraz enforcement out-of-band.\n- Wpływ na architekturę: agent security staje się częścią dataplane infrastruktury, analogicznie do DPU offload dla networking/security. Przy dużych multi-tenant agent fleets daje centralny enforcement i lineage poza hostem, ale tworzy nowy krytyczny control point w DPU/policy plane.\n- Failure modes i edge cases: błędna polityka lub awaria DPU może zablokować cały node/model path; trzeba projektować fail-open/fail-closed per workload, redundant control plane, wersjonowanie policy i możliwość emergency bypass bez oddania agentowi kontroli nad enforcementem.",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 4,
  "tags": [],
  "file": "2026/09/Newsy_2026-09-29.md",
  "id": "2026-09-29-27",
  "key": false
 },
 {
  "date": "2026-09-30",
  "title": "NVIDIA DSX MaxLPS: 192 zamiast 140 GB300 przy tym samym budżecie 264,4 kW",
  "report": "AI-ML",
  "text": "NVIDIA i Nscale porównały Kimi K2.5 na GB300 NVL72 w konfiguracji statycznej 140 GPU i DSX MaxLPS 192 GPU przy niezmienionym provisioned power 264,4 kW. Aggregate throughput wzrósł z 1,085 mln do 1,618 mln tok/s (+49,2%), a throughput per provisioned watt z 4,10 do 6,12 tok/s/W. Median/P75 latency pozostały w granicach 5%, lecz P99 TTFT wzrósł o 17%.",
  "analysis": "power oversubscription sterowany polityką może odzyskać istotną część stranded electrical capacity bez obniżenia per-instance throughput. Nie jest to jednak „darmowe +49%”: failure mode to skorelowany power spike i degradacja tail latency; potrzebne są workload-aware power caps, telemetryka rack/PDU oraz SLO obejmujące P99 TTFT, nie tylko tokens/W.",
  "links": [],
  "category": "produkty",
  "mentions": 4,
  "tags": [
   "Blackwell"
  ],
  "file": "2026/09/Newsy_2026-09-30.md",
  "id": "2026-09-30-28",
  "key": false
 },
 {
  "date": "2026-10-01",
  "title": "NVIDIA Topograph: scheduler dostaje zunifikowany obraz topologii fabric",
  "report": "AI for networking",
  "text": "- Technologia / Zdarzenie: NVIDIA Topograph — https://developer.nvidia.com/blog/topology-aware-workload-scheduling-with-nvidia-topograph/\n- Mechanizm działania: provider odkrywa topologię z cloud API, InfiniBand ibnetdiscover, NetQ/Spectrum-X lub accelerator domains i normalizuje ją do wspólnego grafu. Engine generuje z niego konfigurację Slurm, Kubernetes labels, NFD resources, Slinky ConfigMaps albo topology JSON.\n- Wpływ na architekturę: scheduler może lokować tightly-coupled jobs w najbliższym locality domain i ograniczać ruch przez współdzielone spine/core links. To szczególnie istotne przy wielodomenowych klastrach, MNNVL oraz środowiskach mieszających on-prem i neocloud.\n- Failure modes i edge cases: stale topology jest groźniejsze niż brak topology-awareness, bo systematycznie kieruje joby do niewłaściwego failure/locality domain. Automatyczne refresh na node up/down nie wykrywa każdego switch rewire ani części zmian inventory, więc wymagane są okresowe pełne rediscovery, validation i rollback.",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 4,
  "tags": [],
  "file": "2026/10/Newsy_2026-10-01.md",
  "id": "2026-10-01-29",
  "key": false
 },
 {
  "date": "2026-10-02",
  "title": "NVIDIA Open Agent Safety: BlueField-4 jako niezależny enforcement plane",
  "report": "AI for networking",
  "text": "NVIDIA Open Agent Safety Platform łączy OpenShell z Sentry działającym na BlueField-4 DPU. Sentry monitoruje zachowanie agenta poza hostem, a DOCA zapewnia identity verification, attested telemetry i zero-trust enforcement dla dostępu do danych, narzędzi i API.\n\nWpływ na architekturę: DPU staje się niezależnym policy plane na ścieżce I/O. W dużych klastrach wymaga to dystrybucji polityk i telemetryki DPU na skalę porównywalną z fabric management.\n\nFailure modes i edge cases: błędna policy może odciąć poprawny ruch, a utrata synchronizacji control plane tworzyć niespójne enforcement domains. Potrzebne są staged rollout, rollback i niezależny break-glass path.",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 4,
  "tags": [
   "Sieć / NVLink"
  ],
  "file": "2026/10/Newsy_2026-10-02.md",
  "id": "2026-10-02-30",
  "key": false
 },
 {
  "date": "2026-10-13",
  "title": "Rynek compute: Anthropic–SpaceX do 45 mld USD, Amazon–Decart ok. 7 mld USD, Nvidia–Reflection",
  "report": "Newsletters summary",
  "text": "Zdarzenie: wg doniesień wtórnych Anthropic dzierżawi moc obliczeniową od SpaceX (do 45 mld USD); Amazon w rozmowach o zakupie Decart (software do przenoszenia obciążeń między akceleratorami, ok. 7 mld USD); Nvidia rozmawia o zwiększeniu inwestycji w Reflection AI lub przejęciu (acqui-hire omijający długą kontrolę regulacyjną; dotychczas 800 mln USD). Wpływ: rywale stają się dostawcami capacity, a warstwa portowalności między chipami (Decart) zyskuje wartość strategiczną; ryzyko koncentracji u modeli open-weight finansowanych przez dostawcę GPU.",
  "analysis": "",
  "links": [],
  "category": "finanse",
  "mentions": 2,
  "tags": [],
  "file": "2026/10/Newsy_2026-10-13.md",
  "id": "2026-10-13-31",
  "key": false
 },
 {
  "date": "2026-10-15",
  "title": "Nvidia Run:ai na open source (KAI Scheduler, GPU Fractioning Operator)",
  "report": "Newsletters summary",
  "text": "Zdarzenie: pełna platforma Run:ai opublikowana jako OSS w ramach DSX AI Factory: KAI Scheduler, GPU Fractioning Operator, KAI Resource Management, Workload Map. Wpływ: darmowy scheduler GPU z fractioningiem i kolejkami dla K8s – mniejsza zależność od licencji, ale pogłębia ekosystem Nvidia (DSX). Dla neocloudów/on-prem: wyższa utylizacja GPU przy współdzieleniu. Failure modes: izolacja fractioningu (brak twardej izolacji pamięci/QoS), dojrzałość OSS i model wsparcia nieznane.\nŹródło: https://developer.nvidia.com/blog/nvidia-runai-is-now-open-source-as-part-of-nvidia-dsx-ai-factory-platform",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 5,
  "tags": [
   "Kubernetes / software"
  ],
  "file": "2026/10/Newsy_2026-10-15.md",
  "id": "2026-10-15-32",
  "key": false
 },
 {
  "date": "2026-10-16",
  "title": "Cisco + Nvidia: propozycja optycznego form factora do 12,8 Tbps",
  "report": "Newsletters summary",
  "text": "Zdarzenie: nowy pluggable o wyższej gęstości i lepszej efektywności energetycznej; wdrożenia komercyjne odległe. Wpływ: planowanie portów/zasilania pod 1,6T+ ; ryzyko rozdrobnienia standardów (vs OSFP/QSFP-DD). Failure modes: brak specyfikacji mocy i chłodzenia w źródle.\nŹródło: https://assets.theregister.com/2026/10/14/20269/",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 1,
  "tags": [],
  "file": "2026/10/Newsy_2026-10-16.md",
  "id": "2026-10-16-33",
  "key": false
 },
 {
  "date": "2026-10-17",
  "title": "Microsoft MAI-Base-2 (2,8T MoE, 80B aktywnych) i Nvidia Nemotron 3.5 Super VL",
  "report": "Newsletters summary",
  "text": "Fakty: Microsoft opisuje stack pretrainingu i plan udostępnienia modeli trenowanych wewnętrznie przez Foundry; Nvidia: Nemotron 3.5 Super VL (mniej tokenów wyjściowych niż poprzednik), Bolt 74B-A9B oraz wagi NVFP4 (near-lossless). Wpływ: NVFP4 obniża koszt pamięci/inference na Blackwell (lock-in sprzętowy); Microsoft ogranicza zależność od zewnętrznych labów.",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 4,
  "tags": [],
  "file": "2026/10/Newsy_2026-10-17.md",
  "id": "2026-10-17-34",
  "key": false
 },
 {
  "date": "2026-10-19",
  "title": "Ceny modeli i Nvidia Vera Rubin",
  "report": "Newsletters summary",
  "text": "Fakty (wg newslettera): Haiku 5.5 od 0,10 USD/mln tokenów wejściowych (krótkie prompty); duzi odbiorcy wprowadzają limity wydatków i śledzenie użycia; Nvidia szacuje ok. 40 mld USD przychodu na GW mocy DC dla Vera Rubin. Wpływ: capacity planning inferencji powinien zakładać metering i budżety per team; deklaracje Nvidia to szacunek vendora.\nŹródło: https://businessengineer.ai/p/this-week-in-the-ai-supercycle-physical",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 3,
  "tags": [
   "Vera Rubin"
  ],
  "file": "2026/10/Newsy_2026-10-19.md",
  "id": "2026-10-19-35",
  "key": false
 },
 {
  "date": "2026-10-23",
  "title": "CoreWeave – aktualizacja (Reuters, 16–17.10): CDS ~1200 pb, rentowność 2030 ~16%, Gartner: 80% neocloudów straci niezależność do 2030",
  "report": "Ryzyka rynku AI/GPU",
  "text": "Nowe elementy (ponad wpisem z 22.10 o CDS/yieldzie 2032): obligacje 2030 +500 pb do ok. 16% w tygodniu (spadek akcji >15%); dług ok. 50 mld USD, ocena spekulacyjna; CAPEX 2026 szacowany na 35–39 mld USD (≈4×) przy podwojeniu przychodów (2025: 5,1 mld USD przychodu, 1,2 mld USD straty netto); backlog 104,2 mld USD (koniec Q2) + >25 mld USD nowych zobowiązań na początku Q3; Nvidia zobowiązała się do odkupu niesprzedanej mocy CoreWeave do kwietnia 2032 (backstop popytu); insiderzy sprzedali ~1 mld USD akcji od IPO. Trigger: Q3 hyperscalerów – Microsoft i Oracle sygnalizują opóźnienia projektów DC, wąskie gardła mocy/komponentów, a Meta i Microsoft rozwijają własne chipy. Gartner: CoreWeave najbardziej eksponowany z ok. 100 neocloudów.\nAnaliza: Mechanizm samonapędzającej się spirali: wyższy koszt długu → mniejsza zdolność finansowania CAPEX → opóźnienia dostaw mocy → ryzyko kontraktowe wobec klientów z backlogu. Backstop Nvidii (kupno nadwyżek) przerzuca ryzyko popytu na dostawcę GPU – wzmacnia pętlę vendor financing (Nvidia ↔ neocloud ↔ lab). Dla odbiorców: ocena kontrahenta, klauzule step-in/data egress, unikanie koncentracji >1 neocloud na krytyczne treningi.",
  "analysis": "",
  "links": [],
  "category": "finanse",
  "mentions": 3,
  "tags": [
   "Neocloudy"
  ],
  "file": "2026/10/Newsy_2026-10-23.md",
  "id": "2026-10-23-36",
  "key": false
 },
 {
  "date": "2026-10-25",
  "title": "SpaceX: 40 mld USD długu na chipy NVIDIA – aktualizacja: kredytowe CDS i wyceny obligacji pogorszone, zamknięcie dopiero w 2027",
  "report": "Ryzyka rynku AI/GPU",
  "text": "Nowy element względem 24.10: wg FT (via media wtórne) struktura to ok. 10 mld USD kredytów bankowych i 30 mld USD obligacji, a zamknięcie oczekiwane jest w 2027. 5-letnie CDS SpaceX wzrosły o do 14,5 pb do ok. 195 pb, a obligacje 6,65% z terminem 2056 handlują wyraźnie szerzej niż spread emisyjny 175 pb z czerwca. Newsletter The Business Engineer przytacza Bloomberga, wg którego transakcja została „roiled” przez turbulencje rynkowe – tej informacji nie udało się potwierdzić w źródle pierwotnym.\nRyzyko: Okno finansowania sięga 2027, więc zamówienie GPU jest zabezpieczone dopiero warunkowo; rozszerzanie spreadów na istniejącym długu podnosi koszt refinansowania całej klasy emitentów finansujących sprzęt AI długiem. Wniosek analityczny: kolateral w GPU nie neutralizuje ryzyka rynku kredytowego.\nŹródło: https://investinglive.com/stocks/spacex-seeks-40-billion-in-debt-led-by-apollo-to-fund-nvidia-chip-order-ft-says/ , https://www.advisorperspectives.com/articles/2026/10/07/spacex-credit-risk-gauge-record-high-fundraising-reports",
  "analysis": "",
  "links": [],
  "category": "finanse",
  "mentions": 2,
  "tags": [],
  "file": "2026/10/Newsy_2026-10-25.md",
  "id": "2026-10-25-37",
  "key": false
 },
 {
  "date": "2026-10-27",
  "title": "NVIDIA Mission Control 2.5: autonomiczny recovery dla workloadów Kubernetes (Run:ai) (26.10)",
  "report": "AI-ML",
  "text": "Rozszerzenie silnika recovery na K8s zarządzany przez Run:ai: trójwarstwowa pętla – scheduler, usługa job recovery (wybór restart/retry/requeue na podstawie kontekstu joba, historii awarii i topologii) oraz usługa hardware recovery (izolacja węzła, zapis przyczyny, diagnostyka). Detekcja: ECC, zawieszone workery, timeouty komunikacji, powtarzające się ostrzeżenia zdrowia GPU. Artykuł nie podaje czasów recovery ani skali. Analiza: na klastrach z tysiącami GPU MTBI jest dominującym czynnikiem efektywnego utilization; automatyczny requeue z izolacją węzła skraca MTTR, ale wiąże operacyjnie z Run:ai/Mission Control (vendor lock-in w warstwie schedulera). Failure mode: fałszywie dodatnia izolacja węzłów zmniejsza pojemność – wymaga limitów kwarantanny i integracji z capacity planningiem.\nŹródło: https://developer.nvidia.com/blog/how-nvidia-mission-control-2-5-brings-autonomous-recovery-to-kubernetes/",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 3,
  "tags": [
   "Kubernetes / software"
  ],
  "file": "2026/10/Newsy_2026-10-27.md",
  "id": "2026-10-27-38",
  "key": false
 },
 {
  "date": "2026-10-27",
  "title": "NVIDIA Minerva: AIOps/telemetria dla AI factory (26.10)",
  "report": "AI-ML",
  "text": "Ingest z GPU, przełączników Spectrum-X i NVLink, SuperNIC, DPU, storage, NCCL, schedulerów i logów (miliardy punktów/h); graf wiedzy mapujący infrastrukturę na aktywne joby; modele nadzorowane dla znanych wzorców i nienadzorowane (porównanie z rówieśnikami) dla gray failures; korelacja topologiczna; agent Sherlock i serwer MCP. Liczby z artykułu: 1 degradujący interfejs NVLink wykryty wśród ~400 tys.; 81 alertów zgrupowanych w 1 incydent (~54 h uptime klastra); ~5 530 job-h oszczędzone w przypadku błędu NVMe. Brak procentowych danych o yield/utilization. Analiza: wartość leży w korelacji między warstwami (fabric ↔ job), nie w samej detekcji; gray failures NVLink/NIC są głównym źródłem cichej utraty throughput w treningu. Ryzyko: telemetria zamknięta w ekosystemie NVIDIA utrudnia środowiska mieszane (AMD/TPU); eksport przez MCP częściowo łagodzi.\nŹródło: https://developer.nvidia.com/blog/how-nvidia-minerva-turns-telemetry-chaos-into-peak-gpu-yield/",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 4,
  "tags": [
   "Sieć / NVLink"
  ],
  "file": "2026/10/Newsy_2026-10-27.md",
  "id": "2026-10-27-39",
  "key": false
 },
 {
  "date": "2026-10-28",
  "title": "NVIDIA: rozmowy o rocznej opłacie ~2 000 USD za GPU za oprogramowanie „uruchamiające agentów na AI factories” (Tom’s Hardware, 27.10)",
  "report": "AI-ML",
  "text": "Nvidia już pobiera 4 500 USD rocznie za GPU za AI Enterprise; niejasne, czy nowa opłata obejmuje te same produkty lub licencje (źródło przytacza tylko nagłówek i fragment – szczegóły niepotwierdzone). Analiza: licencjonowanie per GPU przesuwa część marży z sprzętu do subskrypcji i podnosi TCO klastrów on-prem oraz neocloudów, które będą musiały to przerzucić na cenę GPU-h; wzmacnia vendor lock-in obok Mission Control/Run:ai/OpenShell.\nŹródło: https://www.tomshardware.com/pc-components/gpus/nvidia-discusses-usd2-000-per-gpu-annual-software-fee-for-running-agents-on-ai-infrastructure-firm-already-charges-more-than-twice-that-amount-for-its-ai-enterprise-software-platform",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 3,
  "tags": [],
  "file": "2026/10/Newsy_2026-10-28.md",
  "id": "2026-10-28-40",
  "key": false
 },
 {
  "date": "2026-10-29",
  "title": "NVIDIA Mission Control 2.5: autonomiczne odtwarzanie w Kubernetes oraz Minerva (telemetria → GPU yield) (26.10)",
  "report": "AI-ML",
  "text": "Mission Control 2.5 automatyzuje monitoring i recovery w klastrach AI; Minerva koreluje telemetrię sieci i obliczeń AI Factory dla poprawy uzysku GPU. Treść blogowa bez liczb o MTTR i narzucie agentów telemetrycznych.\nAnaliza: Wpływa na goodput dużych jobów (krótszy czas niedostępności węzłów), ale pogłębia zależność od stosu NVIDIA (Mission Control/Run:ai/KAI); weryfikować na własnych failure modes (NVLink, XID, awarie NIC).\nŹródło: https://developer.nvidia.com/blog/how-nvidia-mission-control-2-5-brings-autonomous-recovery-to-kubernetes/",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 4,
  "tags": [
   "Kubernetes / software"
  ],
  "file": "2026/10/Newsy_2026-10-29.md",
  "id": "2026-10-29-41",
  "key": false
 },
 {
  "date": "2026-10-29",
  "title": "IBM: tożsamość i kontrola dla agentów AI (Vault ze short-lived credentials, integracja z NVIDIA OpenShell, watsonx Orchestrate)",
  "report": "Newsletters summary",
  "text": "Vault wydaje krótkożyciowe poświadczenia dla tożsamości nie-ludzkich; watsonx Orchestrate wykrywa, izoluje i ocenia agentów na platformach zewnętrznych.\nAnaliza: Rozwiązuje klasę problemu z poprzednich edycji (nadmierne zgody OAuth, Gheist); skuteczność zależy od pokrycia agentów spoza platformy IBM.\nŹródło: https://newsroom.ibm.com/2026-10-27-ibm-introduces-identity-and-control-for-ai-agents,-securing-frontier-intelligence-for-the-enterprise",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 1,
  "tags": [
   "Kubernetes / software"
  ],
  "file": "2026/10/Newsy_2026-10-29.md",
  "id": "2026-10-29-42",
  "key": false
 },
 {
  "date": "2026-10-30",
  "title": "NVIDIA i Oracle: Vera Rubin NVL72 w OCI Superclusters do skali multi-gigawatowej",
  "report": "AI-ML",
  "text": "Plan rozbudowy Superclusterów OCI o systemy Vera Rubin NVL72 i procesory Vera, do skali wielu GW.\nAnaliza: Zobowiązania mocy po stronie Oracle rosną równolegle do dywersyfikacji na TPU; kluczowe ryzyka to energia/PPAs, harmonogram oddawania DC i koszt finansowania (patrz Ryzyka). Brak podanych terminów i wolumenów w materiale newslettera.\nŹródło: https://nvidianews.nvidia.com/news/nvidia-and-oracle-expand-nvidia-vera-rubin-to-multi-gigawatt-scale-and-bring-nvidia-vera-cpu-to-oracle-cloud-infrastructure",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 6,
  "tags": [
   "Vera Rubin"
  ],
  "file": "2026/10/Newsy_2026-10-30.md",
  "id": "2026-10-30-43",
  "key": false
 },
 {
  "date": "2026-10-31",
  "title": "DOJ bada przejęcie Hugging Face przez NVIDIA (12,9 mld USD) – wg Reutera",
  "report": "AI-ML",
  "text": "Obawy o kontrolę nad główną dystrybucją modeli open i możliwość pogorszenia pozycji rywali (chipy, firmy AI).\nAnaliza: Ryzyko vendor lock-in na poziomie łańcucha narzędzi (hub modeli, formaty, optymalizacje pod CUDA/TensorRT). Planować mirrory artefaktów modeli i niezależność od jednego huba. Źródło wtórne.\nŹródło: https://www.tomshardware.com/tech-industry/artificial-intelligence/dept-of-justice-reportedly-probes-nvidia-over-usd13-billion-hugging-face-ai-platform-acquisition-concerns-raised-over-competition-in-ai-and-pressure-on-customers",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 2,
  "tags": [
   "Hugging Face"
  ],
  "file": "2026/10/Newsy_2026-10-31.md",
  "id": "2026-10-31-44",
  "key": true
 },
 {
  "date": "2026-10-31",
  "title": "Ryzyko regulacyjne i łańcuch eksportowy: kadra wyższego szczebla singapurskiej firmy DC jako agent chińskiego wywiadu (NYT)",
  "report": "Ryzyka rynku AI/GPU",
  "text": "(DOSTAWY) Amerykańscy urzędnicy uznali, że Alice Huang z singapurskiej spółki DC, podejrzewanej o kierowanie chipów Nvidii do Chin, była aktywem chińskiego wywiadu. Zaostrzenie kontroli eksportowych i weryfikacji odbiorców (KYC dla DC w Azji PD) może ograniczyć dostępność GPU u pośredników i neocloudów oraz wydłużyć terminy dostaw. Źródło wtórne (NYT, paywall).\nŹródło: https://www.nytimes.com/2026/10/29/us/politics/nvidia-china-jensen-huang-trump.html",
  "analysis": "",
  "links": [],
  "category": "regulacje",
  "mentions": 5,
  "tags": [
   "Jensen Huang",
   "Eksport / Chiny"
  ],
  "file": "2026/10/Newsy_2026-10-31.md",
  "id": "2026-10-31-45",
  "key": false
 },
 {
  "date": "2026-11-01",
  "title": "NVIDIA Dynamo na Kubernetes: zwalidowany runtime",
  "report": "Newsletters summary",
  "text": "Dynamo (rozproszona inferencja na wielu GPU) wymaga zintegrowanego stosu: sterowniki GPU, alokacja zasobów, scheduling, sieć i monitoring. Wpis opisuje zwalidowaną ścieżkę od konfiguracji modelu do endpointu.\nAnaliza: Kluczowe dla throughput/latency jest topologia sieci (RDMA/NVLink) i gang scheduling disaggregated prefill/decode; ryzyko lock-in w stos NVIDIA. Przed produkcją sprawdzić zgodność wersji operatora GPU, DRA i obserwowalność na poziomie GPU. Treść znana tylko z podsumowania n8n, nie z pełnego wpisu.\nŹródło: https://developer.nvidia.com/blog/build-a-validated-kubernetes-runtime-for-nvidia-dynamo/",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 4,
  "tags": [
   "Kubernetes / software"
  ],
  "file": "2026/11/Newsy_2026-11-01.md",
  "id": "2026-11-01-46",
  "key": false
 },
 {
  "date": "2026-11-05",
  "title": "fal: 1,3 mld USD, wycena 16 mld USD (seria F: Bessemer, Nvidia)",
  "report": "AI-ML",
  "text": "Ok. 800 mln USD ARR (z 400 mln w marcu, wg The Information); platforma z ponad 600 modelami obraz/wideo/audio, w lecie rate-limiting własnych klientów z powodu popytu.\nAnaliza: Sygnał realnego popytu inferencyjnego na multimodal (wideo ma wielokrotnie wyższy koszt obliczeń niż tekst); dowód, że warstwa agregująca GPU z własnym orchestratorem i cache może mieć marżę, ale zależy od dostępności GPU i licencji modeli. Dane o ARR niezależnie niezweryfikowane (artykuł częściowo płatny).\nŹródło: https://www.productmarketfit.tech/p/the-fal-playbook-from-a-year-of-zero",
  "analysis": "",
  "links": [],
  "category": "finanse",
  "mentions": 1,
  "tags": [],
  "file": "2026/11/Newsy_2026-11-05.md",
  "id": "2026-11-05-47",
  "key": false
 },
 {
  "date": "2026-11-05",
  "title": "CUDA 13.5: Vera Rubin GA",
  "report": "AI-ML",
  "text": "Wsparcie Vera Rubin w wersji produkcyjnej; równolegle NVIDIA AI Cluster Runtime konfiguruje Kubernetes pod Rubin „od pierwszego dnia”.\nAnaliza: Odblokowuje wdrożenia produkcyjne Rubin; sprawdzić zgodność sterowników/NCCL/operatora GPU i plan migracji z Blackwell, w tym kompatybilność kontenerów.\nŹródło: https://developer.nvidia.com/blog/nvidia-cuda-13-5-brings-nvidia-vera-rubin-ga-support/",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 4,
  "tags": [
   "Vera Rubin",
   "Kubernetes / software"
  ],
  "file": "2026/11/Newsy_2026-11-05.md",
  "id": "2026-11-05-48",
  "key": false
 },
 {
  "date": "2026-11-05",
  "title": "NVIDIA Attribution i automatyczny recovery treningu rozproszonego",
  "report": "AI-ML",
  "text": "Śledzenie przyczyny źródłowej w kaskadzie objawów (timeouty komunikacji, niereagujące węzły, stragglery) oraz automatyczne wznawianie.\nAnaliza: Skraca MTTR w dużych runach, gdzie awarie węzłów są normą; zależność od narzędzi NVIDIA to lock-in telemetryczny. Brak niezależnych liczb.\nŹródło: https://developer.nvidia.com/blog/diagnose-distributed-ai-workload-failures-with-nvidia-attribution/",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 4,
  "tags": [],
  "file": "2026/11/Newsy_2026-11-05.md",
  "id": "2026-11-05-49",
  "key": false
 },
 {
  "date": "2026-11-06",
  "title": "NVIDIA DSX OS: konfiguracja, certyfikacja i operacje klastrów GPU na Kubernetes",
  "report": "AI-ML",
  "text": "Pojedynczy wolny GPU spowalnia cały job rozproszony i może przechodzić podstawowe health checki; klaster zmienia się po wymianach węzłów i aktualizacjach sterowników, więc walidacja gotowości przy przekazaniu nie wystarcza – potrzebna ciągła weryfikacja.\nZnaczenie/Analiza: Przesuwa weryfikację z jednorazowego acceptance do continuous; warto ją odtworzyć w własnym procesie (testy NCCL/GEMM per węzeł po każdej zmianie). Zależność od narzędzi NVIDIA = lock-in operacyjny.\nŹródło: https://developer.nvidia.com/blog/configure-certify-and-operate-kubernetes-gpu-clusters-with-nvidia-dsx-os/",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 4,
  "tags": [
   "Kubernetes / software"
  ],
  "file": "2026/11/Newsy_2026-11-06.md",
  "id": "2026-11-06-50",
  "key": false
 },
 {
  "date": "2026-11-06",
  "title": "NVIDIA: pamięć HBM jako zasób – „użyteczna praca na bajt”",
  "report": "AI-ML",
  "text": "Bajty zajęte przez zduplikowane wagi, nieużywany KV cache i przeliczane prefiksy nie generują tokenów; kluczowa jest efektywność, nie pojemność.\nZnaczenie/Analiza: Zgodne z trendem tiered KV cache i prefix caching (por. offload do DRAM hosta w wynikach TPU). Przy drożejącej pamięci optymalizacja wykorzystania HBM obniża koszt tokena szybciej niż zakup kolejnych GPU.\nŹródło: https://developer.nvidia.com/blog/five-ways-nvidia-co-design-maximizes-the-value-of-every-byte-in-the-ai-factory/",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 3,
  "tags": [],
  "file": "2026/11/Newsy_2026-11-06.md",
  "id": "2026-11-06-51",
  "key": false
 },
 {
  "date": "2026-11-07",
  "title": "Supermicro + IBM + NVIDIA: KV Cache w trwałym, współdzielonym magazynie",
  "report": "AI-ML",
  "text": "Serwery Petascale (AMD EPYC 9005), IBM Storage Scale, NVIDIA Dynamo i Spectrum-X zachowują stany KV poza HBM/DRAM. Deklarowane do 56x krótszy TTFT dla dużych modeli przy długim kontekście i przepływach agentowych (testy producenta).\nZnaczenie/Analiza: Wynosi pamięć KV do tieru storage: poprawia wykorzystanie GPU przy długich kontekstach, ale przenosi wąskie gardło na sieć/IO (Spectrum-X, RDMA) i zwiększa lock-in do stosu Dynamo/Scale. Do capacity planningu: pojemność i latencja tieru KV, polityki eviction, izolacja tenantów.\nŹródło: https://www.hpcwire.com/off-the-wire/supermicro-launches-kv-cache-solution-with-ibm-and-nvidia/",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 3,
  "tags": [],
  "file": "2026/11/Newsy_2026-11-07.md",
  "id": "2026-11-07-52",
  "key": false
 },
 {
  "date": "2026-11-07",
  "title": "NVIDIA Cosmos 3 (4 otwarte modele, po 16B) i VFlash",
  "report": "AI-ML",
  "text": "Cosmos 3: modele do interaktywnej symulacji świata i scen jazdy z generacją wielosensorową; VFlash generuje predykcje geometryczne (trajektorie, ruch 3D) równolegle, a nie token po tokenie.\nZnaczenie/Analiza: Ścieżka robotyka/AV: równoległe dekodowanie zmniejsza latencję pętli sterowania; po stronie infrastruktury to obciążenia o innym profilu niż LLM (batch symulacji, wysokie wymagania pamięci wideo).\nŹródło: https://huggingface.co/blog/nvidia/cosmos-interactive-world-simulation",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 2,
  "tags": [],
  "file": "2026/11/Newsy_2026-11-07.md",
  "id": "2026-11-07-53",
  "key": false
 },
 {
  "date": "2026-11-08",
  "title": "NVIDIA: Reshard Collective – odświeżanie wag w RL przy rozdzielonych GPU treningu i inferencji",
  "report": "AI-ML",
  "text": "W RL z rozdzielonym wdrożeniem (inferencja i trening na osobnych GPU) wagi polityki muszą być okresowo synchronizowane z GPU inferencyjnymi; artykuł opisuje przyspieszenie tego refitu (resharding między różnymi układami równoległości).\nAnaliza: Refit jest narzutem na każdą iterację RL; krótszy czas zmniejsza idle GPU inferencyjnych i poprawia on-policy-ness. Dotyczy planowania sieci (NVLink/IB) między pulami trening/inferencja. Opis ze streszczenia – szczegółów wydajnościowych nie zweryfikowano.\nŹródło: https://developer.nvidia.com/blog/accelerating-reinforcement-learning-weight-refit-with-the-reshard-collective/",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 2,
  "tags": [],
  "file": "2026/11/Newsy_2026-11-08.md",
  "id": "2026-11-08-54",
  "key": false
 },
 {
  "date": "2026-11-08",
  "title": "FLUX 3 Image Klein (Black Forest Labs) na NVIDIA Blackwell",
  "report": "AI-ML",
  "text": "Optymalizacja inferencji modeli dyfuzji (sekwencyjne przejścia, koszt rośnie z rozdzielczością) na Blackwell.\nAnaliza: Latencja dyfuzji jest ograniczona liczbą kroków; optymalizacje sprzętowe (niska precyzja) to główna dźwignia kosztu na obrazek. Wpis o niskiej wadze dla capacity planningu. \nŹródło: https://developer.nvidia.com/blog/speed-up-image-generation-with-flux-3-image-klein-on-nvidia-blackwell-gpus/",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 3,
  "tags": [
   "Blackwell"
  ],
  "file": "2026/11/Newsy_2026-11-08.md",
  "id": "2026-11-08-55",
  "key": false
 },
 {
  "date": "2026-11-08",
  "title": "Wyprzedaż spółek AI/chipów 5–6.11: skala niepotwierdzona jednoznacznie",
  "report": "Ryzyka rynku AI/GPU",
  "text": "The Business Engineer podaje: 12 spółek AI -1,45 bln USD w czwartek, Nvidia -9,3%, KOSPI wstrzymany po -8,6% w piątek, TSMC limit-down, rekordowy CDS SpaceX (286,56 pb), najgorszy dzień obligacji dolarowej SoftBank od 10 tyg.; 9 z 10 raportujących spółek AI pobiło szacunki, 4 spadły. Niezależne źródło (tracker) potwierdza wyprzedaż 5.11 (ok. -930 mld USD do 10:04 ET), lecz z innymi procentami (Nvidia ok. -5,4% intraday) i bez potwierdzenia halt KOSPI w tej dacie.\nAnaliza: Sygnał przejścia ryzyka z podaży do kredytu/wycen; kanał transmisji do neocloudów: koszt długu i wyceny zabezpieczeń (GPU-backed loans). Liczby traktować ostrożnie do czasu potwierdzenia z notowań.\nŹródło: https://businessengineer.ai/p/this-week-in-the-ai-supercycle-the-9e5 ; https://fourweekmba.com/ai-nvidia-leads-930b-drop-in-12-ai-stocks-by-10-04-a-m-et/",
  "analysis": "",
  "links": [],
  "category": "finanse",
  "mentions": 3,
  "tags": [
   "Rynek akcji"
  ],
  "file": "2026/11/Newsy_2026-11-08.md",
  "id": "2026-11-08-56",
  "key": false
 },
 {
  "date": "2026-11-10",
  "title": "Nvidia: niezależne dochodzenie rady nadzorczej wobec CEO Jensena Huanga",
  "report": "technologiczny",
  "text": "Rada otworzyła dochodzenie po przyznaniu przez Huanga relacji z kobietą (Megaspeed, firma oskarżana o przemyt chipów za ok. 2 mld USD), którą wywiad USA według doniesień podejrzewa o szpiegostwo; zarzuty nieudowodnione, Chiny je odrzucają. Huang pozostaje CEO.\nZnaczenie: Ryzyko governance/kontroli eksportu u dominującego dostawcy GPU; potencjalny wpływ na politykę eksportową i harmonogram decyzji.\nŹródło: https://www.cnn.com/2026/11/08/business/nvidia-investigation-ceo-jensen-huang",
  "analysis": "",
  "links": [],
  "category": "zarząd",
  "mentions": 8,
  "tags": [
   "Jensen Huang",
   "Eksport / Chiny"
  ],
  "file": "2026/11/Newsy_2026-11-10.md",
  "id": "2026-11-10-57",
  "key": true
 },
 {
  "date": "2026-11-10",
  "title": "Zaginiona dostawa: 6 palet sprzętu Nvidia (11,4 mln USD) między Oakland a Fort Worth",
  "report": "ryzyka rynku AI/GPU",
  "text": "Ciężarówka wyjechała 29.08 i została utracona w rejonie San Bernardino County.\nAnaliza: Pojedynczy incydent, lecz pokazuje ryzyko logistyczne i ubezpieczeniowe cennych dostaw GPU (szara strefa/odsprzedaż).\nŹródło: https://arstechnica.com/gadgets/2026/11/nvidia-hardware-worth-11-4m-vanished-between-oakland-and-texas",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 2,
  "tags": [],
  "file": "2026/11/Newsy_2026-11-10.md",
  "id": "2026-11-10-58",
  "key": false
 },
 {
  "date": "2026-11-11",
  "title": "NVIDIA Snapshot (open source, K8s CRD): checkpoint/restore zainicjowanych workloadów inferencyjnych",
  "report": "AI-ML",
  "text": "CRIU przywraca stan CPU, a osobny etap przywraca pamięć GPU. CRD: PodSnapshot, SnapshotJob i adnotacja nvidia.com/restore-from. Na B200 z VAST NFS (vLLM, SGLang, TRT-LLM) restore trwał 3,6–42,7 s wobec cold startu od ok. 88 s do ok. 19 min (8–36x szybciej). Artefakt dla 8-GPU MoE ma do ok. 1 TB. Ograniczenia: wymagany ten sam model GPU i ta sama wersja sterownika, KV cache jest zwalniany przed checkpointem, w Dynamo funkcja jest eksperymentalna.\nAnaliza: Skraca czas reakcji autoscalingu i MTTR replik, więc pozwala utrzymywać mniejszy zapas ciepłych GPU, co bezpośrednio obniża koszt. Wąskim gardłem staje się storage: TB na replikę i przepustowość odczytu przy jednoczesnym skalowaniu wielu replik grozi efektem thundering herd. Pinning wersji sterownika utrudnia rolling upgrade floty, a snapshoty stają się wrażliwym artefaktem z wagami w pamięci (szyfrowanie, kontrola dostępu).\nŹródło: https://developer.nvidia.com/blog/start-and-restore-gpu-workloads-in-seconds-with-nvidia-snapshot/",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 4,
  "tags": [
   "Kubernetes / software"
  ],
  "file": "2026/11/Newsy_2026-11-11.md",
  "id": "2026-11-11-59",
  "key": false
 },
 {
  "date": "2026-11-11",
  "title": "Agent Substrate (CNCF Sandbox): multipleksowanie sesji agentów na puli ciepłych podów",
  "report": "AI-ML",
  "text": "Bezczynny agent jest snapshotowany (pamięć i FS, sandbox gVisor lub microVM) i przywracany na dowolny wolny worker. Restore omija ścieżkę API server, scheduler i kubelet. Router parkuje żądania, gdy pula jest pełna. Integracja z Dynamo (przewidywany TTFT, saturacja puli GPU) decyduje o suspend/resume w trakcie oczekiwania na model. Deklaracja to 10x gęstości względem kontenerów; to cel projektowy, nie pomiar.\nAnaliza: Odpowiada na realny problem: sesja agenta przez większość czasu czeka, a pod-per-sesję marnuje RAM. Ryzyka: opóźnienie restore przy dużym stanie, spójność stanu FS przy migracji między węzłami, izolacja tenantów w multipleksowanym workerze. W tym samym dniu NVIDIA ogłosiła NVKE i NVKR (zarządzanie K8s na infrastrukturze GPU, public preview). Stos K8s dla AI coraz silniej łączy się z narzędziami NVIDIA (Dynamo, DSX), co zwiększa lock-in na poziomie operacji.",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 5,
  "tags": [
   "Kubernetes / software"
  ],
  "file": "2026/11/Newsy_2026-11-11.md",
  "id": "2026-11-11-60",
  "key": false
 },
 {
  "date": "2026-11-11",
  "title": "NVIDIA AutoCompress: pruning świadomy sprzętu (Nemotron 3.5 Super 120B → 74B)",
  "report": "AI-ML",
  "text": "Optymalizacja pruningu odbywa się pod docelowe ograniczenia latency, throughput i pamięci, a nie pod liczbę parametrów.\nAnaliza: Ok. 38% mniej parametrów przy deklarowanej jakości zmniejsza liczbę GPU na replikę i zapotrzebowanie na HBM, co ma znaczenie przy obecnych cenach pamięci. Model jest jednak optymalizowany pod konkretny sprzęt (przenośność między akceleratorami), a jakość trzeba zweryfikować na własnych ewaluacjach.\nŹródło: https://arxiv.org/abs/2611.08290",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 1,
  "tags": [],
  "file": "2026/11/Newsy_2026-11-11.md",
  "id": "2026-11-11-61",
  "key": false
 },
 {
  "date": "2026-11-12",
  "title": "NVIDIA AICR + k8s-aibom: runtime AIBOM (CycloneDX 1.6) dla workloadów inferencyjnych na K8s",
  "report": "AI-ML",
  "text": "Kontroler k8s-aibom (projekt Google, open source) obserwuje API Kubernetes przez informery. Obsługuje grafy Dynamo, NIMService, LeaderWorkerSet, DisaggregatedSet i CronJob. Dla każdego workloadu generuje AIBOM w formacie CycloneDX 1.6: kategoria workloadu, runtime (np. vLLM), model, obraz kontenera. Każdy atrybut ma poziom pewności (declared/inferred/unresolved/verified) i lokalizator dowodu. Rekord jest zasobem CRD z hashem SHA-256. Weryfikacja Sigstore istnieje, ale w AICR jest domyślnie wyłączona. Narzut na GKE: ok. 4 żądania/min do API servera, 2,2 mCPU, 28–34 MiB.\nAnaliza: Rozwiązuje to realny rozjazd między „przepisem\" platformy a tym, co faktycznie działa na węzłach, co ma znaczenie dla audytów EU AI Act i inwentarza modeli. Ograniczenia: kontroler czyta specyfikacje w całym klastrze, łącznie z inline env, więc sekrety wpisane w env trafiają do cache kontrolera. Nie widzi wersji sterowników ani kernela, a Slurm i Kubeflow nie są natywnie wspierane. Bez włączonej weryfikacji Sigstore pole „model\" jest deklaratywne, nie kryptograficzne.\nŹródło: https://developer.nvidia.com/blog/validating-gpu-platforms-with-runtime-ai-inventory-via-the-nvidia-dsx-ai-factory/",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 3,
  "tags": [
   "Kubernetes / software"
  ],
  "file": "2026/11/Newsy_2026-11-12.md",
  "id": "2026-11-12-62",
  "key": false
 },
 {
  "date": "2026-11-12",
  "title": "Moonshot AI szukał klastrów Blackwell (8000+ GPU) u europejskich neocloudów",
  "report": "euro neocloud",
  "text": "Fakty: CNBC (5.11, cztery anonimowe źródła) podaje, że chińskie Moonshot AI prowadziło w tym roku rozmowy o wynajmie mocy Nvidia Blackwell u europejskich neocloudów. Chodziło o klastry 8000+ GPU, głównie do inferencji, możliwe że także do treningu. Pojedyncze źródło wspominało o premii 30–50% za płatność z góry. Nie zgłoszono podpisanej umowy, a firmy odmówiły komentarza. Wcześniej (lipiec) Biały Dom wskazywał, że Moonshot korzystał z Blackwell przez obiekt w Tajlandii. Zdalny dostęp przez chmurę poza USA nie jest dziś szeroko objęty kontrolą eksportu. Projekt Remote Access Security Act jest w toku.\n\nOcena analityczna\n- *Wykryte sygnały ostrzegawcze:* popyt z Chin płacący premię 30–50% to dla neocloudów z niską utylizacją atrakcyjny przychód, ale z ryzykiem regulacyjnym. Na pewno ryzyko KYC/compliance (EAR, przyszłe przepisy o remote access). Do tego warunki umów z Nvidią i hyperscalerami (klauzule end-use) oraz ryzyko reputacyjne przy kontraktach suwerennych (UE, sektor publiczny).\n- *Ocena ryzyka:* Średnie. Nie ma potwierdzonego kontraktu ani nazwanego dostawcy. Jeśli jednak USA rozszerzy kontrolę na zdalny dostęp, operator z takim klientem może stracić alokacje GPU od Nvidii albo kontrakty z Microsoft/Anthropic. Dla klientów korporacyjnych neocloudu oznacza to ryzyko nagłej zmiany warunków lub dostępności.\n- *Linki:* https://dealroom.co/news/170092-moonshot-sought-8-000-gpu-blackwell-clusters-in-europe-to-skirt-us-chip/ ; https://www.unite.ai/?p=504678",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 3,
  "tags": [
   "Blackwell",
   "Neocloudy"
  ],
  "file": "2026/11/Newsy_2026-11-12.md",
  "id": "2026-11-12-63",
  "key": false
 },
 {
  "date": "2026-11-13",
  "title": "Nvidia: Jensen Huang rezygnuje (8-K, 12.11), Colette Kress tymczasowym CEO",
  "report": "AI-ML",
  "text": "Według formularza 8-K Huang z natychmiastowym skutkiem odchodzi z funkcji prezesa, CEO i członka zarządu. Kress (CFO) zostaje tymczasowym CEO i nadal pełni funkcję CFO. Harvey C. Jones został pierwszym w historii przewodniczącym rady. Rada szuka następcy wśród kandydatów wewnętrznych i zewnętrznych, z pomocą zewnętrznej firmy (Bloomberg, 11.11). Spółka deklaruje ciągłość operacji i zobowiązań wobec klientów. Wyniki kwartalne 17.11 pozostają bez zmian. 8-K nie podaje przyczyny, a media łączą rezygnację z dochodzeniem rady w sprawie kontaktów z osobą wskazywaną przez wywiad USA jako agentka ChRL (aktualizacja wpisu z 10.11).\nAnaliza: Roadmapa (Vera Rubin w pełnej produkcji, zobowiązania podażowe ok. 279 mld USD, głównie pamięć) jest zakontraktowana, więc w horyzoncie 2–3 kwartałów ryzyko dostaw jest niskie. Większe ryzyko dotyczy pozycji negocjacyjnej wobec hyperscalerów (alokacje, ceny, pakiety NVLink/Spectrum-X), relacji z administracją USA w sprawie licencji eksportowych oraz retencji kadry inżynierskiej. Przy tymczasowym CEO-finansiście priorytetem jest zwykle obrona marży, a nie agresywne cenowe przyciąganie klientów. Kupujący zyskują argument do dywersyfikacji (AMD MI450/MI455X, TPU, Trainium), co wzmacnia negocjacje kontraktów na 2027–2028.",
  "analysis": "",
  "links": [],
  "category": "zarząd",
  "mentions": 8,
  "tags": [
   "Jensen Huang"
  ],
  "file": "2026/11/Newsy_2026-11-13.md",
  "id": "2026-11-13-64",
  "key": true
 },
 {
  "date": "2026-11-13",
  "title": "Rezygnacja Huanga: spadek NVDA do ok. 12% intraday, rozbieżne prognozy analityków",
  "report": "Ryzyka rynku AI/GPU",
  "text": "Kurs spadł do 12% w trakcie sesji 12.11, potem częściowo odbił. Wcześniej, 9.11, spadek do 8% oznaczał chwilową utratę ok. 350 mld USD kapitalizacji. Dan Ives przewiduje spadek wartości o 25–30%. BofA utrzymuje Buy (350 USD), a Janus Henderson mówi o „clearing event”. Prognozowana marża brutto Nvidii w Q4 to 71–72%.\nAnaliza: FINANSE/POPYT: Nvidia stanowi istotną część wartości zabezpieczeń i ocen kredytowych w łańcuchu AI (GPU jako zabezpieczenie długu neocloudów, wyceny IPO). Dłuższa niepewność przywództwa przy jednoczesnym stresie kredytowym (CoreWeave >16%, odłożone IPO Nscale) zwiększa koszt kapitału całego segmentu. Kluczowy sygnał: wyniki 17.11, czyli guidance, komentarz o backlogu i ewentualne zmiany w alokacjach.\nŹródło: https://www.cnbc.com/2026/11/12/nvidia-jensen-huang-ceo-live-updates.html",
  "analysis": "",
  "links": [],
  "category": "zarząd",
  "mentions": 6,
  "tags": [
   "Jensen Huang",
   "Neocloudy"
  ],
  "file": "2026/11/Newsy_2026-11-13.md",
  "id": "2026-11-13-65",
  "key": false
 },
 {
  "date": "2026-11-13",
  "title": "NVIDIA przekazuje OpenShell do CNCF, NVIDIA Kubernetes Engine w DSX AI Factory (KubeCon)",
  "report": "Newsletters summary",
  "text": "OpenShell, czyli runtime do budowy i zabezpieczania autonomicznych agentów na Kubernetes, trafia do CNCF. NVIDIA integruje Agent Substrate z Dynamo i KAI Scheduler, żeby skalować agentów bez stałego przydziału zasobów. W DSX AI Factory pojawiają się NVIDIA Kubernetes Engine (cykl życia klastrów GPU) i Recipes. Snapshot opisano 11.11.\nAnaliza: NVIDIA buduje kompletną dystrybucję K8s pod AI factory (OS, engine, scheduler, snapshot, AIBOM). Komponenty oddane do CNCF obniżają ryzyko lock-in na poziomie API, ale wartość operacyjna (certyfikacja, recipes) zostaje w stosie DSX. Przy platformie wielodostawczej (AMD/TPU) trzeba pilnować, żeby agent runtime i scheduler nie wymagały specyficznych dla NVIDIA CRD.\nŹródło: https://www.hpcwire.com/aiwire/2026/11/11/nvidia-expands-open-source-commitment-with-openshell-donation-and-new-ai-infrastructure/",
  "analysis": "",
  "links": [],
  "category": "produkty",
  "mentions": 7,
  "tags": [
   "Kubernetes / software"
  ],
  "file": "2026/11/Newsy_2026-11-13.md",
  "id": "2026-11-13-66",
  "key": false
 },
 {
  "date": "2026-11-14",
  "title": "cuBLAS (CUDA 13.4.2): emulacja FP64 Ozaki-II na Tensor Core INT – do 5,5× DGEMM na VR NVL72",
  "report": "AI-ML",
  "text": "DGEMM i ZGEMM są domyślnie liczone przez rozkład operandów na liczby całkowite i GEMM na Tensor Core INT. Ozaki-II (oparty o chińskie twierdzenie o resztach) wymaga liczby GEMM rosnącej liniowo z liczbą modułów, Ozaki-I – kwadratowo z liczbą plastrów. ZGEMM metodą 2M zamiast 4M daje do 5× na GB200. Wyniki: VR NVL72 do 5,5× (175 TFLOPS), GB200 do 3,9× (147 TFLOPS), RTX PRO 6000 BSE 10–23× (37 TFLOPS). Liczbę bitów mantysy dobiera framework ADP i w razie potrzeby wraca do natywnego FP64. Rubin dostaje format TI16 i tcgen05.mma (CC 10.7). Sterowanie przez cublasSetEmulationStrategy.\nAnaliza: NVIDIA formalnie przesuwa FP64 z jednostek natywnych do emulacji na krzemie AI. To zmienia capacity planning HPC: wydajność FP64 przestaje być stała dla danej karty i zależy od rozmiaru macierzy, rozpiętości wykładników (ADP może wrócić do natywnego FP64) oraz pamięci workspace, która rośnie z liczbą modułów. Dla ośrodków mieszanych HPC/AI zmniejsza to presję na kupowanie akceleratorów FP64-centric (np. AMD MI430X). Trzeba jednak dodać testy reprodukowalności i zweryfikować wyniki naukowe przy zmianie strategii emulacji.\nŹródło: NVIDIA Technical Blog",
  "analysis": "",
  "links": [
   {
    "label": "NVIDIA Technical Blog",
    "url": "https://developer.nvidia.com/blog/faster-scientific-simulations-with-new-fp64-algorithms-in-nvidia-cublas/"
   }
  ],
  "category": "produkty",
  "mentions": 4,
  "tags": [
   "Kubernetes / software"
  ],
  "file": "2026/11/Newsy_2026-11-14.md",
  "id": "2026-11-14-67",
  "key": false
 },
 {
  "date": "2026-11-14",
  "title": "GLM-5.3 (753B MoE, NVFP4) na dwóch DGX Station GB300 przez ConnectX-8 – vLLM TP=2",
  "report": "AI-ML",
  "text": "Checkpoint ma ok. 464 GB, czyli więcej niż jedna karta GB300 z 252 GB HBM3e. Konfiguracja: TP=2 przez dwa bezpośrednie linki RDMA 400 Gb/s (MTU 9000), vLLM 0.30.0 i NCCL 2.30.7 (pinowany ze względu na deadlock CUDA graph między węzłami), MTP z 4 tokenami draft, KV cache w FP8, prefix caching, max kontekst 98k. Wyniki na benchmarku kodowania: C1 – 107 tok/s i ITL 8,8 ms; C16 – maksimum przepustowości 608 tok/s przy ITL 23,8 ms; C32 – spadek do 385 tok/s, ITL 78 ms, TTFT 0,9 s. Endpoint domyślnie nie ma uwierzytelnienia i nasłuchuje na 0.0.0.0.\nAnaliza: To dobry punkt odniesienia dla on-prem modeli frontier w działach R&D bez klastra. Sufit to ok. 16 równoległych sesji agentowych, powyżej KV cache i komunikacja TP między węzłami powodują gwałtowny spadek przepustowości (knee przy C16–C32). Ryzyka: zależność od konkretnej wersji NCCL i obrazu vLLM, brak HA (dwa węzły = dwa SPOF) oraz otwarty endpoint, który wymaga mTLS i gateway'a.\nŹródło: NVIDIA Technical Blog",
  "analysis": "",
  "links": [
   {
    "label": "NVIDIA Technical Blog",
    "url": "https://developer.nvidia.com/blog/when-one-gpu-isnt-enough-serving-glm-5-3-across-two-nvidia-dgx-stations-with-vllm/"
   }
  ],
  "category": "produkty",
  "mentions": 3,
  "tags": [
   "Blackwell",
   "Sieć / NVLink"
  ],
  "file": "2026/11/Newsy_2026-11-14.md",
  "id": "2026-11-14-68",
  "key": false
 },
 {
  "date": "2026-11-14",
  "title": "F-1/A (12.11): dług 5,5 mld USD, strata 1,69 mld po 9 miesiącach, „will require additional capital” na zobowiązania 2027",
  "report": "euro neocloud",
  "text": "Fakty: Zaktualizowany prospekt pod notowanie na NYSE (ticker NSCL, prowadzący: Goldman Sachs, JPMorgan, Morgan Stanley) nie podaje przedziału cenowego ani wielkości emisji. Przychód: 307,5 mln USD. CNBC podaje to jako wynik III kw., TNW jako 9 miesięcy (I półrocze 140,6 mln USD), więc wartość kwartalna nie jest pewna. Strata netto: 1,69 mld USD (I półrocze 1,02 mld). Dług na 30.09: ok. 5,5 mld USD (koniec 2025: 78,9 mln; 30.06: 137,4 mln). Kontrakty aktywne: ok. 6,4 mld USD, aktywne i podpisane: 105,8 mld USD. Największy klient to Anthropic: 6-letni kontrakt do ok. 44,6 mld USD na 460 MW w Monarch (Wirginia Zachodnia), z pierwszą mocą od końca 2027. Nscale zainwestowało tam ok. 1 mld USD i potrzebuje co najmniej 30 mld więcej. Anthropic może rozwiązać umowę, jeśli finansowanie lub dostawa się nie powiodą, a niezakupienie sprzętu Nvidia grozi karami. Nvidia objęła 2 mld USD z ponad 3 mld USD konwertowalnych obligacji, ale nie ma obowiązku priorytetowej alokacji ani preferencyjnych cen. Spółka nie ma wiążących zobowiązań finansowych na rok 2027. Microsoft wycofał się z obiektu w Anglii (powód: dostęp do energii) i według FT nie odnowił kontraktu w Teksasie, choć prospekt nadal uznaje go za istotnego klienta w przyszłości.\n\nOcena analityczna\n- *Wykryte sygnały ostrzegawcze:* luka finansowa rzędu 30 mld USD przy braku wiążących źródeł; wzrost długu ok. 40× w kwartał; ok. 94% portfela kontraktów nieaktywne; klauzula wyjścia Anthropic powiązana z finansowaniem; utrata dwóch lokalizacji Microsoftu; Nvidia jednocześnie inwestorem i dostawcą bez gwarancji alokacji.\n- *Ocena ryzyka:* Wysokie (bez zmian kierunku, nowe są twarde liczby z prospektu). Model biznesowy zależy od otwartego rynku długu, który dla neocloudów jest dziś w praktyce zamknięty (obligacje CoreWeave >16%). Kontrakt Anthropic chroni przychód dopiero od końca 2027. Najbardziej prawdopodobny scenariusz to dalsze opóźnienie IPO i finansowanie gwarantowane przez Nvidię lub klienta, kosztem rozwodnienia udziałowców.\n- *Linki:* TNW, CNBC",
  "analysis": "",
  "links": [
   {
    "label": "TNW",
    "url": "https://thenextweb.com/news/nscale-ipo-filing-debt-nvidia-anthropic"
   },
   {
    "label": "CNBC",
    "url": "https://www.cnbc.com/2026/11/12/nscale-updates-ipo-prospectus-that-shows-widening-loss.html"
   }
  ],
  "category": "finanse",
  "mentions": 5,
  "tags": [
   "Neocloudy"
  ],
  "file": "2026/11/Newsy_2026-11-14.md",
  "id": "2026-11-14-69",
  "key": false
 },
 {
  "date": "2026-11-15",
  "title": "Commerce finalizuje regułę o zdalnym dostępie Chińczyków do GPU w 7 kolejnych krajach; chińskie firmy rezerwują moc za granicą",
  "report": "AI-ML",
  "text": "Według The Information (12.11) Departament Handlu finalizuje regułę BIS. Ma ona zakazać chińskim firmom AI zdalnego korzystania z zaawansowanych chipów w DC w siedmiu kolejnych krajach. Znane są trzy z nich: Malezja, Singapur i Tajlandia. Ogłoszenie jest możliwe jeszcze w listopadzie, trwają konsultacje międzyresortowe. Prawnik Baker McKenzie twierdzi, że obecna ustawa nie daje Commerce takiego umocowania. Dałby je RASA (H.R. 2683), przyjęty przez Izbę 369–22 w styczniu i nadal czekający w senackiej komisji bankowej. Według Reutersa chińskie firmy AI kontaktują operatorów DC za granicą, żeby zarezerwować moc na GPU Nvidii przed wejściem reguły w życie. Wcześniej (FT, 3.11) Nvidia zażądała od partnerów chmurowych, by w nowych kontraktach co najmniej 51% usług sprzedawali firmom spoza Chin.\nAnaliza: Ryzyko dotyczy przede wszystkim popytu w neocloudach z Azji Południowo-Wschodniej, ale SemiAnalysis wskazuje też operatorów z Europy, krajów nordyckich, Kanady i USA, którzy sprzedają moc chińskim klientom. Jeśli reguła obejmie istniejące kontrakty (to nie jest jeszcze wiadome), część zakontraktowanego przychodu zniknie z dnia na dzień. Zwolnione klastry trafią wtedy na rynek spot i obniżą ceny GPUh. Wyścig o rezerwacje przed regułą może chwilowo zawyżyć utylizację i ceny w SEA. Dla planowania pojemności: klauzule end-use, KYC dla końcowego beneficjenta i prawo wypowiedzenia z powodu sankcji muszą być w umowach, zanim reguła wejdzie.",
  "analysis": "",
  "links": [
   {
    "label": "MLQ.ai (The Information, Reuters)",
    "url": "https://mlq.ai/news/chinese-ai-firms-rush-to-lock-in-overseas-nvidia-capacity-as-commerce-readies-a-rule-on-remote-chip-access/"
   },
   {
    "label": "Congress.gov H.R.2683",
    "url": "https://www.congress.gov/bill/119th-congress/house-bill/2683/all-actions"
   },
   {
    "label": "Yahoo Finance (FT, limit 51%)",
    "url": "https://finance.yahoo.com/technology/articles/nvidia-tells-cloud-clients-cap-073914242.html"
   },
   {
    "label": "SemiAnalysis",
    "url": "https://newsletter.semianalysis.com/p/nvidia-and-the-world-without-jensen"
   }
  ],
  "category": "produkty",
  "mentions": 4,
  "tags": [],
  "file": "2026/11/Newsy_2026-11-15.md",
  "id": "2026-11-15-70",
  "key": false
 },
 {
  "date": "2026-11-15",
  "title": "SGLang Consortium (12.11): NVIDIA, AMD, Intel, Google, Meta, Cloudflare, Modal, RadixArk",
  "report": "AI-ML",
  "text": "LMSYS Org ogłosił na pierwszym SGLang Summit konsorcjum członków założycieli silnika inferencji SGLang. Decyzje techniczne i akceptacja kodu zostają u maintainerów. Członkowie współtworzą roadmapę i finansują wspólną pracę inżynierską: obsługę modeli frontier, reasoning i multimodal, inferencję rozproszoną oraz optymalizacje sprzętowe. W ogłoszeniu nie ma benchmarków ani podziału zadań.\nAnaliza: SGLang dostaje formalne wsparcie wszystkich trzech dostawców akceleratorów ogólnego przeznaczenia oraz Google (TPU, praca z RadixArk od 07.2026). To zmniejsza ryzyko lock-in w warstwie serwowania: ten sam stos (RadixAttention, prefix caching, disaggregated prefill/decode, wide EP) staje się przenośny między CUDA, ROCm, XPU i TPU. Dla architektów oznacza to wybór SGLang lub vLLM jako warstwy abstrakcji zamiast TensorRT-LLM, jeśli flota ma być heterogeniczna. Ryzyko: SemiAnalysis zauważa, że SGLang i vLLM korzystają z kerneli chińskich laboratoriów (DeepEP, DeepGEMM, MSA, FlashKDA). Zaostrzenie kursu wobec Chin może zatrzymać ten dopływ optymalizacji pod Blackwell.",
  "analysis": "",
  "links": [
   {
    "label": "LMSYS",
    "url": "https://www.lmsys.org/blog/2026-11-12-sglang-consortium"
   },
   {
    "label": "HPCwire/AIwire",
    "url": "https://www.hpcwire.com/aiwire/2026/11/13/lmsys-org-forms-sglang-consortium-with-nvidia-amd-google-and-meta/"
   }
  ],
  "category": "produkty",
  "mentions": 2,
  "tags": [],
  "file": "2026/11/Newsy_2026-11-15.md",
  "id": "2026-11-15-71",
  "key": false
 },
 {
  "date": "2026-11-15",
  "title": "Gwarancje Nvidii pod neocloudy a zmiana CEO",
  "report": "euro neocloud",
  "text": "Fakty: Według SemiAnalysis (na podstawie raportów Nvidii) bruttowe gwarancje pozabilansowe Nvidii wyniosły na koniec II kw. fiskalnego 530 mld USD, wobec 184 mld USD kwartał wcześniej. Obejmują 36 mld USD minimalnych progów take-or-pay pod mocą neocloudów. Portfel udziałów kapitałowych Nvidii to 99 mld USD. Nscale jest wspierany przez Nvidię i w F-1/A (rejestr 14.11) wskazuje potrzebę dodatkowego kapitału na zobowiązania 2027. Nebius dostał od Nvidii 2 mld USD inwestycji.\nOcena analityczna:\n- *Sygnały ostrzegawcze:* SemiAnalysis i The Business Engineer zwracają uwagę, że nowe gwarancje i alokacje zależały od osobistych decyzji Huanga. Istniejące zobowiązania pozostają, ale kolejne transze (np. oczekiwana dalsza transza Nvidii dla Nscale) wymagają decyzji nowego zarządu. Pierwszym testem będzie komentarz do wyników 17.11.\n- *Ocena ryzyka:* Wysokie dla Nscale: IPO bez widełek, luka finansowania ok. 30 mld USD, kurs rówieśników −17% 12.11. Średnie dla Nebius, który ma szerszy dostęp do rynku długu i akcji.\n- Linki: SemiAnalysis, The Business Engineer",
  "analysis": "",
  "links": [
   {
    "label": "SemiAnalysis",
    "url": "https://newsletter.semianalysis.com/p/nvidia-and-the-world-without-jensen"
   },
   {
    "label": "The Business Engineer",
    "url": "https://businessengineer.ai/p/this-week-in-the-ai-supercycle-ai"
   }
  ],
  "category": "finanse",
  "mentions": 10,
  "tags": [
   "Neocloudy"
  ],
  "file": "2026/11/Newsy_2026-11-15.md",
  "id": "2026-11-15-72",
  "key": false
 },
 {
  "date": "2026-11-15",
  "title": "NVIDIA Scale-In: BlueField-4 + DOCA + Spectrum-X jako warstwa bezpieczeństwa i telemetrii dla agentowych AI factories (12.11)",
  "report": "AI for networking",
  "text": "NVIDIA przedstawia Scale-In jako osobny filar sieciowy, obok scale-up i scale-out. Silniki bezpieczeństwa w krzemie BlueField-4 działają out-of-band i zbierają telemetrię z pamięci, storage, GPU i CPU. NVIDIA Sentry (na DOCA) monitoruje zachowanie agentów i poddaje kwarantannie te, które wychodzą poza zdefiniowane granice. OpenShell (od 10.11 w CNCF) zarządza wykonywaniem agentów, dostępem i routingiem inferencji. Brak danych wydajnościowych i dat dostępności.\nAnaliza: Egzekwowanie polityk przenosi się z hosta (eBPF, agent EDR) na DPU. Atakujący z uprawnieniami root na hoście nie wyłączy więc telemetrii, a izolacja tenantów nie obciąża CPU hosta. Koszt: każdy węzeł potrzebuje BlueField-4, a polityki i telemetria są pisane w DOCA, co oznacza silny vendor lock-in w warstwie, która w ekosystemie otwartym była przenośna (eBPF/Cilium). Failure mode: błędna polityka kwarantanny na DPU działa jak wyłącznik sieciowy dla całych pul agentów, więc potrzebne są tryby audit-only i stopniowy rollout. Planując pojemność, trzeba liczyć moc i koszt DPU per węzeł oraz to, czy telemetria out-of-band nie konkuruje o pasmo z ruchem storage na tym samym NIC.\nŹródło: SiliconANGLE",
  "analysis": "",
  "links": [
   {
    "label": "SiliconANGLE",
    "url": "https://siliconangle.com/2026/11/12/ai-networking-nvidia-scalein-security-agentic-aifactoriesdatacenters/"
   }
  ],
  "category": "bezpieczeństwo",
  "mentions": 4,
  "tags": [
   "Sieć / NVLink"
  ],
  "file": "2026/11/Newsy_2026-11-15.md",
  "id": "2026-11-15-73",
  "key": false
 },
 {
  "date": "2026-11-15",
  "title": "„Jensen put”: 530 mld USD gwarancji i 279 mld USD zobowiązań zakupowych Nvidii bez założyciela",
  "report": "Ryzyka rynku AI/GPU",
  "text": "SemiAnalysis zestawia dane z raportów Nvidii. Gwarancje pozabilansowe brutto wzrosły ze 184 do 530 mld USD w jednym kwartale (w tym 36 mld USD progów take-or-pay pod neocloudy). Zobowiązania zakupowe i pojemnościowe wzrosły ze 119 do 279 mld USD, głównie na pamięć. Do tego dochodzi 99 mld USD w portfelu udziałów. The Business Engineer dodaje, że Nvidia podpisała gwarancje części płatności za leasing i energię wdrożenia OpenAI w kampusie SB Energy (Ohio). W równoległej ofercie Anthropic dla dostawców (26 mld USD) Nvidia zobowiązała się kupić akcje za 10 mld USD.\nAnaliza: Nvidia pełni funkcję prywatnego „banku centralnego” ekosystemu: sprzedaje GPU z pełną marżą, a potem gwarantuje przychód lub czynsz kupującego. Operatorzy bez ratingu IG pożyczają dzięki temu na warunkach IG. Ryzyko polega na tym, że menedżerski zarząd ograniczy nowe gwarancje. Wtedy mniejsze neocloudy tracą dostęp do taniego długu dokładnie wtedy, gdy Fed sygnalizuje koncentrację ryzyka. Odwrotny scenariusz: 279 mld USD zobowiązań na pamięć przy spadku popytu staje się nadwyżką zapasów (write-down) i presją na ceny HBM i DRAM w 2027–2028.",
  "analysis": "",
  "links": [
   {
    "label": "SemiAnalysis",
    "url": "https://newsletter.semianalysis.com/p/nvidia-and-the-world-without-jensen"
   },
   {
    "label": "The Business Engineer",
    "url": "https://businessengineer.ai/p/this-week-in-the-ai-supercycle-ai"
   }
  ],
  "category": "finanse",
  "mentions": 8,
  "tags": [
   "Jensen Huang"
  ],
  "file": "2026/11/Newsy_2026-11-15.md",
  "id": "2026-11-15-74",
  "key": false
 },
 {
  "date": "2026-11-15",
  "title": "SemiAnalysis: „Nvidia and the World Without Jensen” (12.11)",
  "report": "Newsletters summary",
  "text": "Teza autorów: odejście Huanga wiąże się z przemytem GPU. Model akceleratorów SemiAnalysis i Departament Handlu szacują ponad 1,5 GW zastrzeżonych chipów Nvidii w Chinach. Odejście ma też usunąć głównego przeciwnika RASA przed głosowaniem w Senacie. Kluczowe dane:\n- HBM4 SK Hynix na 2027 r.: ok. 3,0–3,3 USD/Gb dla Nvidii wobec 3,7–4,1 USD/Gb dla AMD, Broadcom, Amazon i Google (szacunek SemiAnalysis).\n- Prognoza: w 2028 r. ponad 70% całej mocy obliczeniowej AI może być poza Nvidią, bo dostawcy przestaną ją priorytetyzować.\n- Brak następcy: ok. 60 bezpośrednich podwładnych Huanga. Wewnętrznie wymieniani są Ian Buck i Jonah Alben, a SemiAnalysis ocenia, że żaden z nich nie przejmie roli negocjatora łańcucha dostaw.\n- Sprawy przemytu: Supermicro (US v. Liaw, 2,5 mld USD serwerów, w tym 510 mln do Chin; proces 29.03.2027) oraz Keelung (130 serwerów B300, 74 dotarły do Chin; 9 oskarżonych, w tym menedżer Nvidia Taiwan).\n- Open source: kernele chińskich laboratoriów (DeepEP, DeepGEMM, MiniMax MSA, Moonshot FlashKDA) używane w SGLang i vLLM mogą przestać być publikowane.\nAnaliza: Dla capacity planning najważniejsza jest prognoza poluzowania alokacji. Jeśli SK Hynix i TSMC przestaną priorytetyzować Nvidię, czas dostaw TPU, Trainium i MI4xx się skróci, a różnica cen HBM się zmniejszy. To podnosi realność floty wielodostawczej w 2027–2028. Ryzyko odwrotne: utrata optymalizacji z chińskich kerneli spowolni poprawę kosztu tokena na Blackwell w otwartych silnikach inferencji.\nŹródło: SemiAnalysis",
  "analysis": "",
  "links": [
   {
    "label": "SemiAnalysis",
    "url": "https://newsletter.semianalysis.com/p/nvidia-and-the-world-without-jensen"
   }
  ],
  "category": "zarząd",
  "mentions": 11,
  "tags": [
   "Jensen Huang",
   "Eksport / Chiny"
  ],
  "file": "2026/11/Newsy_2026-11-15.md",
  "id": "2026-11-15-75",
  "key": false
 },
 {
  "date": "2026-11-15",
  "title": "Own news (n8n, 14.11): cuBLAS FP64, cuPhoton, cuDLA, SGLang Consortium",
  "report": "Newsletters summary",
  "text": "cuBLAS FP64 (Ozaki-II) opisano już 14.11. SGLang Consortium jest w sekcji AI-ML. Pozostałe dwie pozycje są niszowe: cuPhoton (interferometria radiowa czarnych dziur na GPU) oraz natywna inferencja DLA w Pythonie na Jetson AGX Orin przez cuDLA. Ta druga ma znaczenie dla edge: odciąża GPU i poprawia perf/W przy wielu równoległych sieciach, ale DLA obsługuje ograniczony zestaw warstw i reszta wraca na GPU.\nŹródło: NVIDIA Technical Blog – cuDLA",
  "analysis": "",
  "links": [
   {
    "label": "NVIDIA Technical Blog – cuDLA",
    "url": "https://developer.nvidia.com/blog/run-native-dla-inference-in-python-on-nvidia-jetson-agx-orin-using-cudla/"
   }
  ],
  "category": "produkty",
  "mentions": 3,
  "tags": [],
  "file": "2026/11/Newsy_2026-11-15.md",
  "id": "2026-11-15-76",
  "key": false
 },
 {
  "date": "2026-11-16",
  "title": "Nvidia zaostrza kryteria backstopów: wymagany wiążący LOI lub podpisany kontrakt offtake (13–15.11)",
  "report": "Ryzyka rynku AI/GPU",
  "text": "Nowe elementy względem poprzednich edycji (530 mld USD gwarancji brutto, 36 mld USD take-or-pay):\n- Według Origin Partners (cytat w FinanceFeeds) Nvidia od ok. 3 miesięcy wymaga przed udzieleniem gwarancji wiążącego LOI lub podpisanego kontraktu offtake. Wcześniej wystarczał niewiążący list.\n- Wsparcie wartości rezydualnej (residual value support) pokrywa do 25% wartości transakcji. Broadcom miał zaproponować wyższy udział.\n- Wstępne memoranda z Apollo, BlackRock i czterema innymi firmami (program „>500 mld USD”) nie przyniosły jeszcze żadnej transakcji, pierwsza możliwa w styczniu 2027.\n- Wersje OpenAI są sprzeczne. The Information: Kress sprzeciwiała się backstopowi 250 mld USD (ok. 8 GW), dotąd gwarantowano ok. 100 mld USD. Reuters: projekt w Ohio ścięty z 250 do 120 mld USD. CNBC: 105 mld USD (zgodnie z 8-K z sierpnia, z efektem od 2028). Żadne źródło nie potwierdza, że Kress jako p.o. CEO zmieniła istniejącą umowę.\n- Suma ekspozycji wg FinanceFeeds: 36 mld (neocloudy) + 20 mld (leasingi DC) + 105 mld (OpenAI Ohio) + do 125 mld (program kredytowy z Wall Street) = ok. 286 mld USD.",
  "analysis": "Wymóg wiążącego offtake przed gwarancją odcina projekty spekulacyjne, czyli DC budowane pod niewiążące LOI. W praktyce koszt kapitału drugiej linii neocloudów rośnie niezależnie od nastrojów na NVDA, a ryzyko przesuwa się na banki i prywatne fundusze kredytowe bez „parasola” dostawcy. Limit RVS na poziomie 25% oznacza, że przy spadku wartości rezydualnej GPU szybszym niż w modelu amortyzacji (np. po wejściu Rubin) 75% straty zostaje u kredytodawcy. Broadcom oferujący większe pokrycie to sygnał, że finansowanie staje się narzędziem konkurencji ASIC kontra GPU. Punkt kontrolny: wyniki Nvidii Q3 FY27 (17.11) i aktualizacja linii 36 mld/20 mld w 10-Q.",
  "links": [
   {
    "label": "FinanceFeeds",
    "url": "https://financefeeds.com/nvidia-backstop-286-billion-colette-kress-openai-neoclouds/"
   },
   {
    "label": "24/7 Wall St. (Yahoo Finance)",
    "url": "https://finance.yahoo.com/markets/stocks/articles/nvidia-ceo-colette-kress-seems-135655679.html"
   },
   {
    "label": "CNBC",
    "url": "https://www.cnbc.com/2026/11/13/nvidia-jensen-huang-resignation-ai-financing.html"
   }
  ],
  "category": "finanse",
  "mentions": 8,
  "tags": [
   "Neocloudy"
  ],
  "file": "2026/11/Newsy_2026-11-16.md",
  "id": "2026-11-16-77",
  "key": false
 },
 {
  "date": "2026-11-17",
  "title": "Nvidia Rubin HPC: osobny GPU pod FP64, ponad 50 tys. rdzeni CUDA, 3× więcej jednostek wektorowych niż Blackwell, dostępny w 2028 (SC26, 16.11)",
  "report": "AI-ML",
  "text": "Nvidia zapowiedziała GPU przeznaczony do HPC. Nie podała wydajności FP64. HPCwire szacuje przy liniowym skalowaniu ok. 100 TFLOPS FP64. Dla porównania: Rubin (AI) ma 33 TFLOPS natywnego FP64 (H100/H200: 34/67 TFLOPS z Tensor Core), a AMD MI430X (2027) ma 288 TFLOPS sprzętowego FP64. Nvidia przyznaje, że emulacja Ozaki nie zastępuje FP64 we wszystkich obciążeniach. AMD ostrzega, że w niektórych przypadkach daje błędne wyniki.\nAnaliza: Rozwidlenie linii produktowych (AI z FP4/FP8 i HPC z FP64) oznacza, że jeden zakup GPU nie obsłuży już obu typów centrów. Dla ośrodków HPC kupujących w latach 2026–27 jedyną opcją z dużym natywnym FP64 jest AMD MI430X (Alice Recoque, Discovery). Rubin HPC zmniejsza to lock-in dopiero od 2028. Do planowania: kodów CFD i klimatycznych nie migrować na emulację Ozaki bez walidacji numerycznej na referencyjnych przypadkach. Hopper H100/H200 zachowują wartość rezydualną jako akceleratory FP64.\nŹródło: HPCwire",
  "analysis": "",
  "links": [
   {
    "label": "HPCwire",
    "url": "https://www.hpcwire.com/2026/11/16/nvidia-recommits-to-fp64-with-a-new-gpu-the-rubin-hpc/"
   }
  ],
  "category": "produkty",
  "mentions": 4,
  "tags": [
   "Vera Rubin",
   "Blackwell",
   "Kubernetes / software"
  ],
  "file": "2026/11/Newsy_2026-11-17.md",
  "id": "2026-11-17-78",
  "key": false
 },
 {
  "date": "2026-11-17",
  "title": "MLPerf Training v6.1: debiut Rubin i TPUv7 Ironwood, nowy benchmark post-treningu GRPO, 37% systemów w chmurze (16.11)",
  "report": "AI-ML",
  "text": "Wyniki zgłosiło 24 organizacje (w tym Nebius, CoreWeave, Lambda, Crusoe – debiut, Firmus, Oracle, Azure, AMD, Google, tiny corp): 153 systemy, 250 wyników. Nowe benchmarki: DLRMv4-HSTU (rekomendacje z attention, dataset Yambda) oraz Qwen3.5-397B z GRPO (RL post-training z tool-callingiem w zadaniach SWE). Systemy chmurowe stanowiły 37% (w v6.0: 29%). 12 systemów miało co najmniej 1 000 akceleratorów, największy – 10 240. Nvidia deklaruje do 2× przewagi Vera Rubin NVL72 nad Blackwell Ultra.\nAnaliza: Benchmark GRPO po raz pierwszy mierzy obciążenie, które dziś dominuje w budżetach compute laboratoriów: pętlę RL z generowaniem rolloutów i refitem wag. Kluczowe są w niej throughput inferencji i synchronizacja wag, a nie sam GEMM. Neocloudy coraz częściej publikują wyniki MLPerf, bo kontrahenci (Microsoft, Meta) i kredytodawcy traktują je jako dowód zdolności operacyjnej. Przy wyborze dostawcy warto żądać wyników w podziale na skalę (np. 512 vs 4 096 GPU), bo w klastrach >1 000 GPU o efektywności decyduje fabric.\nŹródło: MLCommons via HPCwire, NVIDIA Blog",
  "analysis": "",
  "links": [
   {
    "label": "MLCommons via HPCwire",
    "url": "https://www.hpcwire.com/off-the-wire/mlcommons-releases-mlperf-training-v6-1-results-spotlighting-recent-advances-in-ai-training/"
   },
   {
    "label": "NVIDIA Blog",
    "url": "https://developer.nvidia.com/blog/nvidia-vera-rubin-nvl72-achieves-up-to-2x-blackwell-ultra-performance-in-mlperf-training-v6-1/"
   }
  ],
  "category": "produkty",
  "mentions": 4,
  "tags": [
   "Vera Rubin",
   "Neocloudy"
  ],
  "file": "2026/11/Newsy_2026-11-17.md",
  "id": "2026-11-17-79",
  "key": false
 },
 {
  "date": "2026-11-17",
  "title": "MLPerf Endpoints v1.0: inferencja agentowa mierzona jako throughput na kW przy minimalnej interaktywności; Vera Rubin ~10× GB300 na Kimi K3 (wyniki wstępne)",
  "report": "AI-ML",
  "text": "Nowy benchmark mierzy pojemność serwisu przy minimalnej interaktywności E2E na użytkownika (tokeny/s/użytkownika), TTFT P90, system TPS i moc roboczą (kW), przy równej współbieżności. Poprawność wywołań narzędzi i intencji jest weryfikowana podczas przebiegu. Kimi K3: Vera Rubin (32 GPU, 100,9 kW) – 41 414 TPS, 50,4 tok/s/użytkownika, TTFT P90 4,67 s; GB300 (48 GPU, 60 kW) – 2 210 TPS, 16,8 tok/s/użytkownika. Daje to ok. 10× throughput/kW. DeepSeek-V4.1-Flash: ok. 9×. Qwen3.6-35B-A3B: ok. 5×. Stos: Dynamo (routing świadomy prefiksów), disaggregated prefill/decode, MegaMoE, MTP. Wyniki Rubin czekają na weryfikację MLCommons. Nvidia nie porównuje się z innymi dostawcami.\nAnaliza: Metryka „tokeny na kW przy SLO interaktywności” to właściwa jednostka planowania pojemności, gdy limitem jest moc DC, a nie liczba GPU. Uwaga: konfiguracje porównania są niesymetryczne (inna liczba GPU i inne kW), a TTFT P90 rzędu 4,7 s przy 1 024 równoległych sesjach pokazuje, że prefill przy długim kontekście agentów pozostaje wąskim gardłem. Większość przewagi wynika z oprogramowania (prefix caching, disaggregation), więc można ją częściowo odtworzyć na starszym sprzęcie przez vLLM/SGLang z LMCache/NIXL. Przy dużym udziale cache hit to obniża realny wzrost dla starszych flot.\nŹródło: NVIDIA Technical Blog",
  "analysis": "",
  "links": [
   {
    "label": "NVIDIA Technical Blog",
    "url": "https://developer.nvidia.com/blog/nvidia-vera-rubin-nvl72-leads-agentic-inference-performance-on-mlperf-endpoints-v1-0/"
   }
  ],
  "category": "produkty",
  "mentions": 4,
  "tags": [
   "Vera Rubin",
   "Blackwell"
  ],
  "file": "2026/11/Newsy_2026-11-17.md",
  "id": "2026-11-17-80",
  "key": false
 },
 {
  "date": "2026-11-17",
  "title": "Nvidia raportuje Q3 FY2027 dziś (17.11, 22:20 CET) – pierwszy raport bez Huanga; wytyczne 108 mld USD ±2%, marża 74%",
  "report": "Ryzyka rynku AI/GPU",
  "text": "Guidance (Kress, 26.08): przychód 108,0 mld USD ±2% bez sprzedaży DC do Chin, marża brutto 74,0% ±50 pb (75,0% w Q2), Rubin ok. 20% przychodu DC. Konsensus (LSEG) ok. 109,2 mld. Kress łączy funkcje CEO i CFO, więc podpisuje oba certyfikaty SOX. 18.11 przewodniczący trzech komisji Izby Reprezentantów chcą zamkniętego briefingu z Huangiem. Kress wcześniej mówiła o ok. 70% wzrostu w FY2028, ograniczonym podażą. Rynek przed raportem był słabszy: CoreWeave i Nebius prowadziły spadki neocloudów 16.11. Petycja o przywrócenie Huanga ma ponad 160 tys. podpisów.\nAnaliza: Ważniejsze od przychodu będą trzy elementy: (1) wytyczne na Q4 i marża (koszt HBM/DRAM; część analityków zakłada ok. 71,5% wobec konsensusu 72,3%), (2) pozycje pozabilansowe: gwarancje, backstopy i zobowiązania zakupowe po zaostrzeniu kryteriów (zob. 16.11) oraz ich ujęcie w 10-Q, (3) komentarz o alokacji Rubin. Spadek marży przy rosnącym przychodzie oznaczałby, że koszt pamięci przenosi się na łańcuch. Ograniczenie gwarancji uderzy najpierw w neocloudy drugiej linii.\nŹródło: Tech Times, Seeking Alpha, CNBC",
  "analysis": "",
  "links": [
   {
    "label": "Tech Times",
    "url": "https://www.techtimes.com/articles/330779/20261116/nvidia-earnings-tuesday-kress-guided-numbers-cfo-now-reports-them-interim-ceo.htm"
   },
   {
    "label": "Seeking Alpha",
    "url": "https://seekingalpha.com/news/4673004-coreweave-nebius-lead-neocloud-decline-as-ai-stocks-prepare-for-nvidia-earnings"
   },
   {
    "label": "CNBC",
    "url": "https://www.cnbc.com/2026/11/16/nvidia-jensen-huang-return-tech.html"
   }
  ],
  "category": "finanse",
  "mentions": 9,
  "tags": [
   "Jensen Huang",
   "Neocloudy",
   "Wyniki kwartalne"
  ],
  "file": "2026/11/Newsy_2026-11-17.md",
  "id": "2026-11-17-81",
  "key": false
 },
 {
  "date": "2026-11-17",
  "title": "QPU jako zasób w Slurm: IQM (wtyczka HRES, Slurm 26.11) i IBM/Fermilab/NVIDIA (QRMI); kontrolery FPGA z NVQLink",
  "report": "Newsletters summary",
  "text": "IQM wspiera inicjatywę Nvidii, w której QPU są opisane jako zasoby planowane w Slurmie, a MQSC Orchestrator łączy HRES z QDMI. IBM, Fermilab i NVIDIA planują platformę co-design (DGX B200 + IBM Nighthawk) z otwartym interfejsem QRMI do Slurma. Altera (Agilex 9 Direct RF) z OQC i NVIDIA pokazuje kontroler kwantowy połączony z GPU przez NVQLink (styczeń 2027). Quantum Machines uruchomił dekodery CUDA-Q QEC na OPX1000 z mikrosekundowymi callbackami (na razie przez CPU, GPU dispatch będzie później).\nAnaliza: Integracja z harmonogramem zadań oznacza, że QPU w ośrodkach HPC staje się kolejnym zasobem w kolejce, jak GPU. To wymaga polityk fair-share dla zasobu o czasie kalibracji i niskiej przepustowości. Fakt, że NVQLink staje się standardem łącza kontroler-GPU, wiąże stos kwantowo-klasyczny z Nvidią na etapie, w którym wybór technologii QPU jest jeszcze otwarty.\nŹródło: HPCwire / IQM, HPCwire / IBM-Fermilab, HPCwire / Quantum Machines",
  "analysis": "",
  "links": [
   {
    "label": "HPCwire / IQM",
    "url": "https://www.hpcwire.com/off-the-wire/iqm-supports-nvidias-work-to-make-quantum-computers-schedulable-in-slurm/"
   },
   {
    "label": "HPCwire / IBM-Fermilab",
    "url": "https://www.hpcwire.com/off-the-wire/ibm-fermilab-and-nvidia-plan-quantum-computing-co-design-platform/"
   },
   {
    "label": "HPCwire / Quantum Machines",
    "url": "https://www.hpcwire.com/off-the-wire/quantum-machines-delivers-1st-results-from-cuda-q-qec-real-time-decoders/"
   }
  ],
  "category": "produkty",
  "mentions": 7,
  "tags": [],
  "file": "2026/11/Newsy_2026-11-17.md",
  "id": "2026-11-17-82",
  "key": false
 },
 {
  "date": "2026-11-18",
  "title": "Nvidia Q3 FY2027: 115,8 mld USD przychodu, wytyczne Q4 130 mld, ale marża brutto spada do 71–72% (17.11)",
  "report": "AI-ML",
  "text": "Kwartał zakończony 25.10: przychód 115,8 mld USD (+20% kw/kw, +103% r/r), Data Center 107,6 mld (+21% kw/kw), w tym networking ponad 21 mld. Marża brutto 74,8% GAAP / 74,9% non-GAAP, zysk netto 65,3 mld, FCF 43,8 mld. Vera Rubin w pierwszym kwartale produkcyjnym dał prawie 20 mld USD. NVL72 działa już w CoreWeave, Google Cloud, Azure, OCI i Nebius. Wytyczne na Q4 (14 tygodni): 130 mld ±3% bez chińskiego przychodu DC compute, marża 71,0–72,0%, opex ok. 11 mld GAAP. Kress wiąże spadek marży z kosztem pamięci i realizacją zamówień przyjętych po starych cenach. Nowe ceny wejdą w FY2028, z marżą 72–73%. Wzrost w FY2028 podniesiono do ok. 75%. Licencjonowana sprzedaż Hoppera do Chin (2,4 mld w Q3) została wstrzymana.\nAnaliza:\n- Marża: Spadek o ok. 3,4 pp przy rekordowym przychodzie oznacza, że koszt HBM/DRAM nie jest już w całości przenoszony na klientów w bieżących zamówieniach. Zapowiedź „nowych cen w nowym roku fiskalnym” to sygnał podwyżek ASP dla Rubin w 2027.\n- TCO: Dla capacity planningu przyjmować, że cena za GPU w kontraktach na 2027 będzie wyższa niż w obecnych ofertach, a koszt pamięci przesuwa się z dostawcy na kupującego.\n- Vendor lock-in: Wolumen Rubin skupiony u pięciu dużych operatorów sprawia, że mniejsze podmioty dostaną alokację później.\nŹródło: NVIDIA – wyniki Q3 FY2027, More Than Moore (I. Cutress)",
  "analysis": "",
  "links": [
   {
    "label": "NVIDIA – wyniki Q3 FY2027",
    "url": "https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-third-quarter-fiscal-2027"
   },
   {
    "label": "More Than Moore (I. Cutress)",
    "url": "https://morethanmoore.substack.com/p/nvidia-q3-fy27-a-record-quarter"
   }
  ],
  "category": "finanse",
  "mentions": 6,
  "tags": [
   "Vera Rubin",
   "Wyniki kwartalne"
  ],
  "file": "2026/11/Newsy_2026-11-18.md",
  "id": "2026-11-18-83",
  "key": true
 },
 {
  "date": "2026-11-18",
  "title": "Nvidia: komitet rady ds. bezpieczeństwa narodowego i kontroli eksportu (17.11)",
  "report": "AI-ML",
  "text": "Rada dyrektorów powołała stały komitet do nadzoru nad zgodnością eksportową i ryzykiem handlowym. Skład: S. Nora Johnson (przewodnicząca), S. Neal, J. Dabiri. Komitet zbiera się co najmniej raz na kwartał i ma zewnętrznych ekspertów. Zespoły National Security i Global Trade Compliance raportują bezpośrednio do komitetu, a operacyjnie do tymczasowej CEO. Według relacji z konferencji wynikowej rada nie zamierza przywracać Huanga, a poszukiwania CEO prowadzi Heidrick & Struggles. Śledztwo eksportowe dotyczące Singapuru i Malezji pozostaje otwarte.\nAnaliza: Rada przenosi decyzje eksportowe z poziomu osobistych relacji prezesa na formalną strukturę compliance. Dla klientów spoza USA oznacza to dłuższe i bardziej sformalizowane procesy KYC/end-use przy zakupach dużych wolumenów (zob. reguła BIS w sekcji Ryzyka). Należy się liczyć z dodatkowymi oświadczeniami o użytkowniku końcowym i prawem audytu w umowach na DGX/HGX.\nŹródło: HPCwire (komunikat NVIDIA), Filing Insights",
  "analysis": "",
  "links": [
   {
    "label": "HPCwire (komunikat NVIDIA)",
    "url": "https://www.hpcwire.com/off-the-wire/nvidia-board-of-directors-establishes-national-security-and-export-control-oversight-committee/"
   },
   {
    "label": "Filing Insights",
    "url": "https://filinginsights.substack.com/p/nvidias-q3-fy2026-call-record-results"
   }
  ],
  "category": "zarząd",
  "mentions": 5,
  "tags": [
   "Eksport / Chiny"
  ],
  "file": "2026/11/Newsy_2026-11-18.md",
  "id": "2026-11-18-84",
  "key": true
 },
 {
  "date": "2026-11-18",
  "title": "NVIDIA: współprojektowanie sparse attention dla inferencji z długim kontekstem (17.11)",
  "report": "AI-ML",
  "text": "Wpis analizuje sparse attention trenowane w modelu, z DeepSeek Sparse Attention (DSA) jako punktem odniesienia. Porównuje też projekty GLM 5.2/5.3 Flash, LongCat LSA-Flash, Qwen QSA, MiniMax MSA, NSA i MoBA. Przy 128K tokenów indexer i Top-k zajmują 47% czasu warstwy prefill DeepSeek V3.2 (dla porównania gęsta uwaga zajmuje 91% warstwy DeepSeek-R1). Guess-Verify-Refine Top-k w TensorRT-LLM używa wyniku z poprzedniego kroku dekodowania jako zgadywania i jest 2,1–2,4× szybszy od radix select. FlashInfer dostał selektywną ścieżkę Top-k bez materializacji pełnej macierzy logitów. Epilog FP16 daje 1,31× w dekodowaniu (1,45× z akumulacją FP16). Osobny cache indeksu FP8 skaluje się liniowo z 1/CR.\nAnaliza: Wąskim gardłem przestaje być sama uwaga, a staje się selekcja (indexer + Top-k). Optymalizacja kerneli selekcji daje więc więcej niż szybsze GEMM. Dla capacity planningu: modele z DSA/podobnymi mechanizmami mają dodatkowy cache indeksu obok KV cache, co trzeba uwzględnić w budżecie HBM i przy offloadzie KV (np. do pamięci CXL lub NVMe). Wydajność zależy od wsparcia kerneli w konkretnym runtime (TRT-LLM, FlashInfer). Na innym sprzęcie bez równoważnych kerneli te modele stracą przewagę, co tworzy miękki lock-in.\nŹródło: NVIDIA Technical Blog",
  "analysis": "",
  "links": [
   {
    "label": "NVIDIA Technical Blog",
    "url": "https://developer.nvidia.com/blog/co-designing-sparse-attention-for-efficient-long-context-inference/"
   }
  ],
  "category": "finanse",
  "mentions": 3,
  "tags": [],
  "file": "2026/11/Newsy_2026-11-18.md",
  "id": "2026-11-18-85",
  "key": false
 },
 {
  "date": "2026-11-18",
  "title": "Vera Rubin NVL72 już działa w Nebius; Nvidia deklaruje „selektywność” wobec neocloudów (17.11)",
  "report": "euro neocloud",
  "text": "Fakty: W komunikacie wynikowym Nvidia wymienia Nebius wśród pięciu operatorów z działającymi NVL72 Vera Rubin, obok CoreWeave, Google Cloud, Azure i OCI. Na konferencji Kress zapowiedziała, że przy alokacji będzie „selektywna” wobec neocloudów. Liczą się teren, zasilanie, gotowy budynek, kapitał i offtake, a pierwszeństwo mają klienci z ratingiem inwestycyjnym i przedpłatami. W komentarzu pisemnym zaznaczyła, że neocloudy i laboratoria frontier mogą rosnąć w niezrównoważonym tempie. 17.11, przed raportem, kurs Nebius odbił o ok. 3,4% po spadku o ok. 25% w dwóch sesjach po wynikach z 12.11.\nOcena analityczna:\n- *Wykryte sygnały ostrzegawcze:* Kryterium „land, power, shell” uderza w operatorów z opóźnieniami budowy. Nebius sam przyznał opóźnienia u zewnętrznego dewelopera w Vineland (NJ). Preferencja dla przedpłat i klientów IG oznacza, że alokacja Rubin dla Nebius zależy od kontraktów z hyperscalerami, a nie od bilansu Nebius.\n- *Ocena ryzyka:* Średnie (bez zmian). Wczesny dostęp do Rubin to przewaga produktowa na 2027, ale model nadal opiera się na terminowości zewnętrznych DC i dostępie do kapitału, który Nvidia sama nazwała warunkiem swojej prognozy.\n- *Linki:* NVIDIA – wyniki Q3 FY2027, Filing Insights, StreetInsider",
  "analysis": "",
  "links": [
   {
    "label": "NVIDIA – wyniki Q3 FY2027",
    "url": "https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-third-quarter-fiscal-2027"
   },
   {
    "label": "Filing Insights",
    "url": "https://filinginsights.substack.com/p/nvidias-q3-fy2026-call-record-results"
   },
   {
    "label": "StreetInsider",
    "url": "https://www.streetinsider.com/Investing/Nebius+stock+rises+as+neocloud+sector+recovers+ahead+of+Nvidia/27361343.html"
   }
  ],
  "category": "produkty",
  "mentions": 9,
  "tags": [
   "Vera Rubin",
   "Neocloudy"
  ],
  "file": "2026/11/Newsy_2026-11-18.md",
  "id": "2026-11-18-86",
  "key": false
 },
 {
  "date": "2026-11-18",
  "title": "Lambda: pierwszy produkcyjny klaster z przełącznikami CPO (Quantum-X Photonics) dla ponad 10 tys. GPU (SC26, 16–17.11)",
  "report": "AI for networking",
  "text": "Lambda i NVIDIA pokazały na SC26 klaster produkcyjny z ponad 10 000 GPU Blackwell Ultra, spięty przełącznikami InfiniBand Quantum-X Photonics (Q3450-LD) z co-packaged optics. Przełącznik ma 144 porty MPO po 800 Gb/s i zamiast 144 modułów pluggable korzysta z 18 wymiennych zewnętrznych źródeł laserowych na froncie obudowy. Według testów Lambdy przełącznik CPO pobiera 3,95 kW wobec 7,0 kW dla wersji z optyką pluggable. SDxCentral relacjonuje deklarację 15× wyższej niezawodności, ale publicznie nie ma danych o link flapach ani MTBF. Spectrum-X Photonics (Ethernet) ma być drugą generacją.\nAnaliza:\n- Energia: ok. 3 kW mniej na przełącznik przy setkach przełączników w fabricu 10k GPU daje setki kW przeniesione z sieci na compute w tym samym budżecie mocy DC.\n- Niezawodność: Lasery to główne źródło awarii optyki. Ograniczenie ich liczby z 144 do 18 na przełącznik i możliwość wymiany zmniejszają liczbę zdarzeń przerywających joby, co przekłada się na goodput treningu.\n- Ryzyka: Na razie tylko InfiniBand (lock-in na stos NVIDIA), serwis torów optycznych przy samym chipie jest ograniczony, a awaria w obrębie pakietu oznacza wymianę całego przełącznika. Ethernet CPO od NVIDIA i Broadcom (TH6-Davisson) dopiero wchodzi. Przy przetargach 2027 wymagać od dostawców danych o rzeczywistej awaryjności (MTBF, link flaps na 1000 łączy) zamiast deklaracji względnych.\nŹródło: ServeTheHome, HPCwire, SDxCentral",
  "analysis": "",
  "links": [
   {
    "label": "ServeTheHome",
    "url": "https://www.servethehome.com/?p=107267"
   },
   {
    "label": "HPCwire",
    "url": "https://www.hpcwire.com/2026/11/17/lambda-touts-first-cpo-deployment-of-blackwell-gpus/"
   },
   {
    "label": "SDxCentral",
    "url": "https://www.sdxcentral.com/news/lambda-touts-15x-higher-reliability-using-nvidias-cpo-switches-for-10000-blackwell-ultra-gpus"
   }
  ],
  "category": "produkty",
  "mentions": 4,
  "tags": [
   "Neocloudy",
   "Sieć / NVLink"
  ],
  "file": "2026/11/Newsy_2026-11-18.md",
  "id": "2026-11-18-87",
  "key": false
 },
 {
  "date": "2026-11-18",
  "title": "Nvidia: zobowiązania zakupowe +111 mld USD w kwartale, należności 81 mld, wzrost FY2028 uzależniony od „dostępu klientów do kapitału” (17.11)",
  "report": "Ryzyka rynku AI/GPU",
  "text": "Według relacji z konferencji zobowiązania dostawcze Nvidii wzrosły o ok. 111 mld USD w jednym kwartale, czyli mniej więcej o równowartość kwartalnego przychodu. Zapasy wzrosły do 39,7 mld (z 21,4 mld w styczniu), należności do 81,0 mld (z 38,5 mld), dług długoterminowy do 32,4 mld (z 7,5 mld). Linię gwarancji nadal dominuje backstop kredytowy 105 mld USD dla kampusu SB Energy pod 20-letni najem OpenAI (fazy od 2028). Kress: gwarancje uruchamiane są dopiero po sfinansowaniu projektu i mogą wygasnąć przy poślizgu. W komentarzu pisemnym zaznaczono, że neocloudy i laboratoria frontier mogą rosnąć w niezrównoważonym tempie. Prognozę ok. 75% wzrostu w FY2028 uzależniono od trzech warunków: gotowości DC, trwałości popytu końcowego i dostępu klientów do kapitału. Pełne dane o gwarancjach będą w 10-Q.\nAnaliza:\n- Kapitał obrotowy: Należności rosną szybciej niż przychód (2,1× od stycznia przy ok. 1,5× wyższym przychodzie kwartalnym), więc Nvidia coraz bardziej kredytuje klientów przez dłuższe terminy płatności.\n- Ryzyko popytu: +111 mld zobowiązań zakupowych przy marży spadającej z powodu kosztu pamięci oznacza, że Nvidia przejmuje ryzyko wolumenu i ceny HBM na 2027.\n- Mechanizm transmisji: Wymienienie „dostępu do kapitału” jako warunku prognozy to pierwsze oficjalne powiązanie wyników Nvidii z rynkiem kredytu dla neocloudów, gdzie obligacje CoreWeave dają ponad 16%. Pogorszenie warunków kredytowych przełoży się na przychód Nvidii, a nie tylko na kursy neocloudów.\n- Do sprawdzenia w 10-Q: saldo gwarancji wobec 530 mld USD z lipca.\nŹródło: Filing Insights, NVIDIA – wyniki Q3 FY2027, CNBC – rentowność obligacji CoreWeave",
  "analysis": "",
  "links": [
   {
    "label": "Filing Insights",
    "url": "https://filinginsights.substack.com/p/nvidias-q3-fy2026-call-record-results"
   },
   {
    "label": "NVIDIA – wyniki Q3 FY2027",
    "url": "https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-third-quarter-fiscal-2027"
   },
   {
    "label": "CNBC – rentowność obligacji CoreWeave",
    "url": "https://www.cnbc.com/2026/11/06/coreweave-bond-yield-tops-16percent-as-ai-credit-stress-rises.html"
   }
  ],
  "category": "finanse",
  "mentions": 11,
  "tags": [
   "Neocloudy",
   "Wyniki kwartalne"
  ],
  "file": "2026/11/Newsy_2026-11-18.md",
  "id": "2026-11-18-88",
  "key": false
 },
 {
  "date": "2026-11-18",
  "title": "Nemotron for Science i cuPotential: małe modele domenowe i prymitywy MD (Own news / NVIDIA)",
  "report": "Newsletters summary",
  "text": "NVIDIA udostępniła otwartą platformę post-treningu Nemotron dla nauki: dane, narzędzia i wariant na DGX Spark. Małe modele domenowe dorównują dużym modelom ogólnym w zadaniach chemicznych i biologicznych przy niższym koszcie. Wdrożenia: Argonne, RIKEN, KTH, Lila Sciences, Terray. cuPotential dostarcza prymitywy do potencjałów w dynamice molekularnej, oddzielając fizykę od optymalizacji kerneli pod kolejne generacje GPU.\nAnaliza: Model „mały model domenowy + post-training na danych laboratorium” przesuwa zapotrzebowanie z dużych klastrów inferencyjnych do lokalnych stacji (DGX Spark/Station). Upraszcza to też suwerenność danych. cuPotential to kolejna warstwa biblioteczna CUDA-X, która utrudnia przenoszenie kodu MD na ROCm.\nŹródło: HPCwire, NVIDIA Technical Blog – cuPotential",
  "analysis": "",
  "links": [
   {
    "label": "HPCwire",
    "url": "https://www.hpcwire.com/2026/11/17/nvidias-nemotron-for-science-challenges-larger-ai-models-on-cost-and-accuracy/"
   },
   {
    "label": "NVIDIA Technical Blog – cuPotential",
    "url": "https://developer.nvidia.com/blog/accelerate-molecular-dynamics-simulations-with-accurate-flexible-primitives-using-nvidia-cupotential/"
   }
  ],
  "category": "produkty",
  "mentions": 6,
  "tags": [],
  "file": "2026/11/Newsy_2026-11-18.md",
  "id": "2026-11-18-89",
  "key": false
 },
 {
  "date": "2026-11-19",
  "title": "Nvidia sprzedała 56% udziałów w Nokii w Q3 (ujawnienie 16.11)",
  "report": "technologiczny",
  "text": "Według ujawnionego stanu posiadania Nvidia sprzedała w III kwartale 93,53 mln akcji Nokii. Na 30.09 zostało jej 72,86 mln akcji (738,8 mln USD), wobec 166,39 mln na koniec czerwca. Pakiet kupiła w październiku 2025 za 1 mld USD (6,01 USD/akcję, 2,9%). W tym samym kwartale Nvidia zmniejszyła udziały w Intelu o 25% i w Synopsys o prawie 10%.\nZnaczenie: Inwestycja w Nokię była powiązana ze współpracą przy AI-RAN (Aerial na GPU w stacjach bazowych). Zmniejszenie pakietu nie oznacza zerwania partnerstwa, ale osłabia sygnał, że Nvidia wiąże się kapitałowo z RAN. Operatorzy planujący AI-RAN powinni oceniać roadmapę na podstawie kontraktów i wdrożeń, a nie udziałów kapitałowych. Nokia jest też dostawcą sieci dla AIGF Northern.\nŹródło: Yahoo Finance / Stocktwits",
  "analysis": "",
  "links": [
   {
    "label": "Yahoo Finance / Stocktwits",
    "url": "https://finance.yahoo.com/markets/stocks/articles/nok-slides-hours-nvidia-dumps-020414079.html"
   }
  ],
  "category": "finanse",
  "mentions": 5,
  "tags": [],
  "file": "2026/11/Newsy_2026-11-19.md",
  "id": "2026-11-19-90",
  "key": false
 },
 {
  "date": "2026-11-19",
  "title": "Banki USA wycofują się z kredytów pod GPU dla DC w Azji: Aolani Cloud odrzucony przez pięć banków (480 mln USD, GPU dla ByteDance w Malezji) (17–18.11)",
  "report": "Ryzyka rynku AI/GPU",
  "text": "Nowy element względem wstrzymanej 16.11 syndykacji 488 mln USD na DC w Malezji: Aolani Cloud (partner Nvidii z Singapuru) bezskutecznie zabiegał w pięciu bankach o 480 mln USD na zakup GPU Nvidii dla DC w Malezji, z których ByteDance miał korzystać zdalnie. Według źródeł prace nad kredytami na chipy dla azjatyckich DC praktycznie stanęły po regule Commerce o zdalnym dostępie. Bridge Data Centres (Bain Capital) wymienił najemcę Megaspeed na Zenlayer. Megaspeed jest podejrzewany o przekierowanie do chińskich firm chipów Nvidii za co najmniej 7,5 mld USD.\nAnaliza: Ryzyko eksportowe staje się ryzykiem kredytowym: banki nie finansują aktywów, których dopuszczalność użytkownika końcowego zależy od licencji case-by-case. Skutki to luka finansowa w Johor i Batam, zamrożone zamówienia GPU i przyspieszona wymiana najemców chińskich na amerykańskich. W krótkim terminie część wolumenu Nvidii przeznaczonego na ASEAN trafi na inne rynki, co może złagodzić dostępność GPU w Europie i USA w 1H 2027.\nŹródło: Seoul Economic Daily, Crypto Briefing (Bloomberg)",
  "analysis": "",
  "links": [
   {
    "label": "Seoul Economic Daily",
    "url": "https://en.sedaily.com/world/2026/11/18/us-banks-pull-back-from-asian-ai-data-center-lending"
   },
   {
    "label": "Crypto Briefing (Bloomberg)",
    "url": "https://cryptobriefing.com/banks-pause-nvidia-chip-loan-bytedance"
   }
  ],
  "category": "produkty",
  "mentions": 5,
  "tags": [],
  "file": "2026/11/Newsy_2026-11-19.md",
  "id": "2026-11-19-91",
  "key": false
 },
 {
  "date": "2026-11-19",
  "title": "Huang deklaruje gotowość powrotu, rada odmawia; zeznania przed Kongresem 1.12 (TLDR Hardware / TLDR)",
  "report": "Newsletters summary",
  "text": "Nowe elementy: Huang przyznał się do „poważnych błędów”, deklaruje współpracę z niezależnym dochodzeniem rady i gotowość powrotu, jeśli rada uzna to za korzystne. Prezydent Trump poparł ten pomysł. Przewodniczący rady Harvey Jones i źródło w radzie (Washington Post): brak planów przywrócenia. Według Semafor część dyrektorów naciska jednak na jego powrót. Huang zezna przed Kongresem 1.12.\nAnaliza: Podział w radzie przedłuża niepewność co do zarządzania Nvidią w czasie rampy Rubin i dochodzenia eksportowego. Zeznania 1.12 mogą wpłynąć na tempo licencji BIS dla ASEAN i Bliskiego Wschodu. Dla klientów: dopóki sprawa się nie wyjaśni, zakładać ostrożną politykę alokacji i finansowania (zob. backstopy).\nŹródło: TechCrunch, Semafor",
  "analysis": "",
  "links": [
   {
    "label": "TechCrunch",
    "url": "https://techcrunch.com/2026/11/17/jensen-huang-says-he-would-be-honored-if-allowed-to-return-as-nvidia-ceo"
   },
   {
    "label": "Semafor",
    "url": "https://www.semafor.com/article/11/17/2026/some-nvidia-directors-push-to-bring-huang-back-despite-board-opposition"
   }
  ],
  "category": "zarząd",
  "mentions": 9,
  "tags": [
   "Jensen Huang"
  ],
  "file": "2026/11/Newsy_2026-11-19.md",
  "id": "2026-11-19-92",
  "key": true
 },
 {
  "date": "2026-11-19",
  "title": "NVIDIA DGX Spark Developer Kit: 4 węzły GB10 w pierścieniu bez przełącznika, 512 GB pamięci (Own news / HPCwire)",
  "report": "Newsletters summary",
  "text": "Na SC26 NVIDIA pokazała zestaw czterech węzłów DGX Spark (Grace Blackwell) połączonych w pierścień bez przełącznika: łącznie 512 GB pamięci i 16 TB NVMe, do lokalnego uruchamiania wielowęzłowych obliczeń (LAMMPS, NAMD, GROMACS, OpenFold). Zapowiedziano playbook HPC SDK (C/C++/Fortran, MPI).\nAnaliza: Mini-klaster na biurku do developmentu i debugowania kodu MPI/NCCL bez kolejki na superkomputerze. Topologia pierścienia ogranicza przepustowość all-to-all, więc zestaw nadaje się do testów poprawności i skalowania na kilku węzłach, nie do benchmarków wydajności.\nŹródło: HPCwire",
  "analysis": "",
  "links": [
   {
    "label": "HPCwire",
    "url": "https://www.hpcwire.com/off-the-wire/nvidia-dgx-spark-developer-kit-turns-a-desk-into-a-supercomputing-lab/"
   }
  ],
  "category": "produkty",
  "mentions": 3,
  "tags": [],
  "file": "2026/11/Newsy_2026-11-19.md",
  "id": "2026-11-19-93",
  "key": false
 },
 {
  "date": "2026-11-19",
  "title": "NVIDIA: DFT fal płaskich na GPU – batching punktów k i mieszana precyzja (Own news / NVIDIA Technical Blog)",
  "report": "Newsletters summary",
  "text": "Wpis opisuje wąskie gardła GPU w obliczeniach DFT metodą fal płaskich (typu VASP), które generują dane treningowe dla potencjałów interatomowych (MLIP): od dziesiątek do setek milionów obliczeń energii, sił i naprężeń. Proponowane techniki to batching wielu punktów k w jednym wywołaniu oraz mieszana precyzja.\nAnaliza: Generacja danych DFT staje się workloadem przepustowościowym (wiele małych zadań), a nie klasycznym HPC. Batching podnosi wykorzystanie GPU przy małych komórkach, a mieszana precyzja wpisuje się w trend emulacji FP64 i ogranicza przewagę natywnego FP64 (zob. AMD MI430X). Przed zmianą precyzji walidować zbieżność SCF.\nŹródło: NVIDIA Technical Blog",
  "analysis": "",
  "links": [
   {
    "label": "NVIDIA Technical Blog",
    "url": "https://developer.nvidia.com/blog/tackling-gpu-bottlenecks-in-plane-wave-dft-with-k-point-batching-and-mixed-precision/"
   }
  ],
  "category": "regulacje",
  "mentions": 4,
  "tags": [
   "Eksport / Chiny"
  ],
  "file": "2026/11/Newsy_2026-11-19.md",
  "id": "2026-11-19-94",
  "key": false
 },
 {
  "date": "2026-11-20",
  "title": "NVIDIA Dynamo dla RL: routing świadomy KV cache i dystrybucja delt wag przez NIXL (ModelExpress) (19.11)",
  "report": "AI-ML",
  "text": "Dynamo działa jako warstwa serwująca między frameworkiem RL (verl, NeMo RL, Slime, prime-rl) a workerami inferencji (np. SGLang). Funkcje: routing z kompromisem między reużyciem prefiksu a obciążeniem workera, ModelExpress (wagi kopiowane GPU–GPU przez NIXL, przesyłanie skompresowanych delt zamiast pełnych checkpointów), wykrywanie utraty workera, migracja żądań w locie i graceful drain. CoreWeave przyspieszył aktualizację wag do 15×, H Company skrócił krok treningowy o do 20% i zużycie GPU-h o do 5%. Brak bezwzględnych liczb throughput i konfiguracji sprzętowej.",
  "analysis": "W RL on-policy wąskim gardłem jest faza rolloutu (długi ogon generacji) i synchronizacja wag po każdym kroku. Delty przez RDMA zamiast checkpointu z S3 skracają bezczynność GPU, ale 5% GPU-h u H Company pokazuje, że oszczędność w całym pipeline jest umiarkowana. Odporność na utratę workera ma znaczenie przy rolloutach na tysiącach GPU. Ryzyko lock-in: orkiestracja post-treningu coraz bardziej przechodzi do stosu NVIDIA (Dynamo, NIXL), choć silniki inferencji pozostają otwarte.",
  "links": [
   {
    "label": "NVIDIA Technical Blog",
    "url": "https://developer.nvidia.com/blog/reducing-rollout-bottlenecks-in-reinforcement-learning-with-nvidia-dynamo/"
   }
  ],
  "category": "produkty",
  "mentions": 5,
  "tags": [
   "Kubernetes / software"
  ],
  "file": "2026/11/Newsy_2026-11-20.md",
  "id": "2026-11-20-95",
  "key": false
 },
 {
  "date": "2026-11-20",
  "title": "NVIDIA DAQIRI (Holoscan): strumienie z instrumentów bezpośrednio do pamięci GPU przez ibverbs/DevX, >500 Gb/s (19.11)",
  "report": "AI for networking",
  "text": "Biblioteka przenosi strumienie z sensorów (FPGA → Ethernet) do pamięci GPU, gdzie odbywa się składanie ramek, korekcja i redukcja danych oraz inferencja (TensorRT). Przypadek referencyjny: kamera do mikroskopii elektronowej (EELS) w LBNL generująca ponad 500 Gb/s. Nowy silnik ibverbs/DevX daje ok. 2× przepustowości na rdzeń wobec DPDK dla pakietów ≤1024 B przy ponad 200 Gb/s; sprzętowe przestawianie pakietów działa na ConnectX-7+, opóźnienie send-to-receive w pętli kablowej ok. 2–4 µs.",
  "analysis": "Wzorzec „NIC z RDMA wprost do GPU zamiast farmy CPU z DPDK” zmniejsza o rzędy wielkości ilość danych wysyłanych do DC i umożliwia zamkniętą pętlę sterowania w mikrosekundach; przenosi się na radioastronomię, akceleratory cząstek i inspekcję przemysłową. Zysk dotyczy głównie małych pakietów (dla ramek 8 KB bez zmian). Lock-in jest wyraźny: ConnectX-7+, Holoscan, TensorRT.",
  "links": [
   {
    "label": "NVIDIA Technical Blog",
    "url": "https://developer.nvidia.com/blog/enabling-real-time-ai-for-scientific-instruments-with-gpu-native-data-acquisition/"
   }
  ],
  "category": "produkty",
  "mentions": 3,
  "tags": [],
  "file": "2026/11/Newsy_2026-11-20.md",
  "id": "2026-11-20-96",
  "key": false
 },
 {
  "date": "2026-11-20",
  "title": "Aktualizacja: Nvidia przyspiesza podwyżki i przeglądy roczne z marca na grudzień; przewodniczący rady wyklucza powrót Huanga (TLDR, 18.11)",
  "report": "Newsletters summary",
  "text": "Na pierwszym all-hands po odejściu Huanga tymczasowa CEO Colette Kress ogłosiła przeniesienie podwyżek i rocznego cyklu ocen z marca na grudzień. Nowy przewodniczący rady potwierdził, że rada nie zamierza przywracać Huanga.",
  "analysis": "Przyspieszenie podwyżek to działanie retencyjne – sygnał, że zarząd obawia się odpływu kluczowych inżynierów w okresie przejściowym. Dla klientów istotne jest to, czy zmiany kadrowe nie spowolnią roadmapy (Rubin Ultra, CUDA); pierwszym testem będą zeznania przed Kongresem 1.12.",
  "links": [
   {
    "label": "CNBC",
    "url": "https://www.cnbc.com/2026/11/18/nvidia-interim-ceo-kress-addresses-staff-after-jensen-huang-exit-.html"
   }
  ],
  "category": "zarząd",
  "mentions": 7,
  "tags": [
   "Jensen Huang"
  ],
  "file": "2026/11/Newsy_2026-11-20.md",
  "id": "2026-11-20-97",
  "key": false
 },
 {
  "date": "2026-11-21",
  "title": "Azure (Ignite, 20.11): szerszy preview VM na Vera Rubin NVL72, confidential computing na bare-metal, Foundry „Programmed Training”",
  "report": "AI-ML",
  "text": "Vera Rubin NVL72: szafy działają w DC Azure, a Microsoft poszerza dostęp do VM w preview. Nie podał regionów, cen ani parametrów VM.\n\nConfidential computing: atestacja NVIDIA obejmuje teraz także bare-metal i infrastrukturę rack-scale.\n\nMLPerf: Azure podaje skalowanie MLPerf Training v6.1 do 10 240 GPU GB200 NVL72, czyli ok. 142 szaf, na modelu DeepSeek-V3.\n\nFoundry „Programmed Training”: bezserwerowy post-training. EY na Nemotronie uzyskało +55% dokładności i 15× niższy koszt niż na modelach frontier. To deklaracja dostawcy.\n\nWłasny stos Microsoftu: Microsoft AI używa Dynamo do rolloutów RL, a Bing działa na RTX PRO 6000.",
  "analysis": "- Vera Rubin trafia do hyperscalera równolegle z neocloudami (Nscale, Dell), a nie po nich. To skraca okno przewagi czasowej neocloudów.\n- Pakiet Foundry + Nemotron + Dynamo + Azure Local (rozszerzony o GPU i Jetson) wiąże klienta ze stosem NVIDIA i Azure Arc od chmury po edge, mimo równoległego rozwoju Maia.\n- Bare-metal ogranicza narzut hipernadzorcy, ale wiąże projekt z topologią domeny NVLink 72 GPU.",
  "links": [
   {
    "label": "HPCwire",
    "url": "https://www.hpcwire.com/off-the-wire/nvidia-and-microsoft-expand-azures-vera-rubin-preview-and-foundrys-nemotron-lineup/"
   },
   {
    "label": "NVIDIA Blog",
    "url": "https://blogs.nvidia.com/blog/microsoft-ignite-accelerated-computing-azure-windows-pcs"
   }
  ],
  "category": "produkty",
  "mentions": 5,
  "tags": [
   "Vera Rubin"
  ],
  "file": "2026/11/Newsy_2026-11-21.md",
  "id": "2026-11-21-98",
  "key": false
 },
 {
  "date": "2026-11-21",
  "title": "Nvidia Vera: jeden SKU CPU do wszystkich ról (The Register, 20.11)",
  "report": "AI-ML",
  "text": "Parametry: 88 rdzeni Olympus, 3,3 GHz, SMT (ok. 176 wątków), do 1,5 TB pamięci, 1,8 TB/s NVLink-C2C.\n\nZastosowania: ten sam układ obsługuje:\n- superchipy Vera Rubin;\n- samodzielne szafy CPU, w tym szafę HPC ze 192 Vera;\n- węzły storage;\n- systemy pamięci kontekstu.\n\nJednostka wektorowa jest słabsza niż u konkurentów x86 i Arm. Nvidia akceptuje to, bo CPU pracuje w parze z GPU.",
  "analysis": "- Jeden SKU upraszcza łańcuch dostaw i zarządzanie zapasem części zamiennych.\n- Nvidia wchodzi jednak w warstwę hosta i storage, czyli kolejną warstwę lock-in poza GPU.\n- Dla klasycznego HPC z intensywnym FP64 na CPU Vera nie jest oczywistym zamiennikiem EPYC.",
  "links": [
   {
    "label": "The Register",
    "url": "https://www.theregister.com/systems/2026/11/20/nvidias-journey-to-forge-the-one-cpu-sku-to-rule-them-all/5311438"
   }
  ],
  "category": "produkty",
  "mentions": 4,
  "tags": [],
  "file": "2026/11/Newsy_2026-11-21.md",
  "id": "2026-11-21-99",
  "key": false
 },
 {
  "date": "2026-11-21",
  "title": "Kapitulacja 20.11: Nvidia −14%, siódmy z rzędu spadkowy tydzień, SOX najgorszy tydzień od 2001 r.",
  "report": "Ryzyka rynku AI/GPU",
  "text": "Nvidia:\n- −14% w piątek, siódma sesja spadkowa z rzędu i siódmy spadkowy tydzień, najdłuższa seria od 2008 r.;\n- −23% w tygodniu i ok. −46% w 7 tygodni, utrata ok. 2,6 bln USD kapitalizacji;\n- wycena ok. 8,4× przyszłorocznego zysku.\n\nPozostali (CNBC):\n- AMD ponad −13%;\n- S&P 500 i Dow w korekcie, Nasdaq −10% w tygodniu;\n- Nasdaq-100 śródsesyjnie w strefie bessy.\n\nDane wtórne (agregator rynkowy, CNN; nie zweryfikowano ich ze źródłem giełdowym):\n- CoreWeave −12%, Nebius −16,1%, Micron −13,9%;\n- SOX −10,7% w tygodniu;\n- VIX 35,89;\n- rentowność 10-letnich obligacji USA 4,92% (−12 pb).\n\nWśród przyczyn CNBC wymienia doniesienie WSJ (17.11) o dochodzeniu SEC w sprawie ujawnień Nvidii.",
  "analysis": "- Przy wycenie ok. 8× zysku rynek nie wycenia spowolnienia, lecz spadek zysków w 2027–2028 r. Wynika to z marży obniżonej do 71–72% (17.11) i z ryzyka, że klienci stracą dostęp do kapitału.\n- Dla neocloudów kluczowy jest koszt kapitału własnego: okno na emisje akcji zamyka się w momencie, gdy CoreWeave ma w 2027 r. ok. 11 mld USD zapadającego długu, a 130 tys. GPU schodzi z kontraktów.\n- Spadające rentowności obligacji skarbowych przy rosnącej zmienności oznaczają ucieczkę do bezpiecznych aktywów. Spready kredytowe DC (2,57 pp wobec 1,95 pp w Q1) prawdopodobnie poszerzą się dalej.",
  "links": [
   {
    "label": "CNBC – Nvidia 7-week losing streak",
    "url": "https://www.cnbc.com/2026/11/20/nvidias-7-week-losing-streak-is-longest-since-2008-financial-crisis.html"
   },
   {
    "label": "CNBC – S&P 500 correction",
    "url": "https://www.cnbc.com/2026/11/20/sp-500-correction-market-sell-off.html"
   },
   {
    "label": "CNN",
    "url": "https://www.cnn.com/2026/11/20/investing/us-stocks-anthropic-ai"
   }
  ],
  "category": "finanse",
  "mentions": 5,
  "tags": [
   "Rynek akcji"
  ],
  "file": "2026/11/Newsy_2026-11-21.md",
  "id": "2026-11-21-100",
  "key": true
 },
 {
  "date": "2026-11-22",
  "title": "BIS zatwierdził 879 868 akceleratorów H200/MI325X dla Chin z 3,44 mln wnioskowanych; Alibaba i Tencent na liście firm wojskowych (ujawnienie 19.11)",
  "report": "AI-ML",
  "text": "Przewodniczący House Foreign Affairs Committee Brian Mast ujawnił dane licencyjne Commerce, korzystając z uprawnień ECRA. Do 11.05.2026 r. w 21 wnioskach zatwierdzono 879 868 układów Nvidia H200 i AMD MI325X z ok. 3,44 mln wnioskowanych. Przydziały:\n- Tencent: 150 tys.,\n- Alibaba: 75 tys.,\n- Baidu: 43 tys.,\n- BYD: 4 tys.\n\nOdrzucono duże wnioski Nvidii dla Alibaby (610 tys.) i ByteDance (508 tys.) oraz 75 tys. MI325X dla UCloud. Wszystkie wnioski oceniały ryzyko dywersji jako „niskie”. Część zatwierdzonych zamówień nie została wysłana, bo Pekin blokował import. Nvidia deklaruje, że wstrzymała wysyłki H200 do Chin. Alibaba (Eddie Wu) zapowiada, że cel 20 GW mocy DC może zostać obniżony po nowej regule o zdalnym dostępie.",
  "analysis": "Licencje zatwierdzone, ale niezrealizowane to martwy backlog. Nie należy go wliczać do popytu 2027. Obniżenie celu 20 GW przez Alibabę to bezpośredni sygnał spadku capex jednego z największych nabywców poza USA. Uderzy to w łańcuch dostaw z Azji (serwery, HBM, optyka). Ujawnienie listy z oceną ryzyka „niskie” wzmacnia presję na zaostrzenie procesu licencyjnego (KYC, audyty on-site). Dla neocloudów spoza USA z chińskimi klientami rośnie ryzyko licencji wydanej i potem cofniętej, co oznacza stranded capacity bez możliwości szybkiej realokacji kontraktu.",
  "links": [
   {
    "label": "The Register",
    "url": "https://www.theregister.com/legal/2026/11/20/us-let-nvidia-and-amd-sell-bucketloads-of-chips-to-military-linked-chinese-companies/5311200"
   },
   {
    "label": "The Standard HK (za Reuters)",
    "url": "https://www.thestandard.com.hk/world/article/349075/US-signed-off-on-sales-of-nearly-900000-AI-chips-to-China-in-six-months-committee-says"
   }
  ],
  "category": "regulacje",
  "mentions": 4,
  "tags": [
   "Eksport / Chiny"
  ],
  "file": "2026/11/Newsy_2026-11-22.md",
  "id": "2026-11-22-101",
  "key": true
 },
 {
  "date": "2026-11-24",
  "title": "Nvidia przywraca Jensena Huanga na stanowisko CEO i do rady; nowy komitet ds. bezpieczeństwa narodowego, poszukiwany Chief Compliance Officer (23.11)",
  "report": "AI-ML",
  "text": "Rada Nvidii jednogłośnie przywróciła Huanga jako prezesa, CEO i dyrektora ze skutkiem natychmiastowym. W rejestrze z 18.11 przewodniczący rady wykluczał jego powrót. Szczegóły:\n- Rada „otrzymała informacje od wysokich przedstawicieli rządu USA” i uznała, że powrót nie stanowi ryzyka dla bezpieczeństwa narodowego.\n- Trump powiedział CNBC, że „przekonał” radę.\n- Colette Kress wraca do roli CFO, a Harvey Jones pozostaje przewodniczącym rady.\n- Dochodzenie komitetu niezależnych dyrektorów w sprawie próby werbunku wywiadowczego wobec Huanga ma być doprowadzone do końca.\n- Nowy komitet ds. bezpieczeństwa narodowego i kontroli eksportu składa się wyłącznie z niezależnych dyrektorów. Trwa rekrutacja Chief Compliance Officer raportującego do komitetu ds. nominacji i ładu korporacyjnego.\n\nRównolegle NYT (22.11) podał, że służby USA przez ponad rok śledziły kontakty Alice Huang (Megaspeed) z oficerem chińskiego MSS. Megaspeed pozostaje w centrum śledztw w sprawie przemytu chipów.",
  "analysis": "Ryzyko kluczowej osoby zostało usunięte, ale zamienione na ryzyko polityczne. Decyzja zapadła po interwencji prezydenta, przy trwających śledztwach (DoJ, Kongres, wezwanie od prokuratora generalnego Kalifornii z rejestru 21.11). Dla klientów nie zmienia to roadmapy Rubin/Vera. Zwiększa natomiast prawdopodobieństwo, że polityka eksportowa (licencje BIS na zdalny dostęp, H200 dla Chin) będzie zależna od relacji Nvidia–Biały Dom. To ryzyko regulacyjne dla operatorów obsługujących klientów z Chin (por. Nscale/ByteDance w rejestrze). Zeznania przed Kongresem 1.12 pozostają w kalendarzu.",
  "links": [
   {
    "label": "HPCwire (komunikat Nvidii)",
    "url": "https://www.hpcwire.com/off-the-wire/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director/"
   },
   {
    "label": "CNBC",
    "url": "https://www.cnbc.com/2026/11/23/anthropic-nvidia-shares.html"
   },
   {
    "label": "NYT",
    "url": "https://www.nytimes.com/2026/11/22/us/politics/alice-huang-china-spy-agency-nvidia.html"
   }
  ],
  "category": "zarząd",
  "mentions": 15,
  "tags": [
   "Jensen Huang"
  ],
  "file": "2026/11/Newsy_2026-11-24.md",
  "id": "2026-11-24-102",
  "key": true
 },
 {
  "date": "2026-11-24",
  "title": "Sirius jako rozszerzenie core DuckDB: wykonanie planu SQL na GPU, 3,25–5,5× vs CPU na TPC-H do SF10K (23.11)",
  "report": "AI-ML",
  "text": "NVIDIA i UW–Madison wydały Sirius jako core extension DuckDB (INSTALL sirius; LOAD sirius;, ok. 700 MB, automatyczny wybór backendu CUDA). DuckDB parsuje i optymalizuje zapytanie, Sirius wykonuje plan fizyczny na GPU, a nieobsługiwane operatory automatycznie wracają na CPU. Benchmark: zimne uruchomienia na danych w S3, 2 GPU na AWS, porównanie z najlepszą konfiguracją CPU:\n- SF1K: 347 → 63 s,\n- SF3K: 752 → 161 s (4,69×, ok. −71% kosztu),\n- SF10K: 2 369 → 730 s (3,25×, ok. −79% kosztu); domyślna konfiguracja 2-GPU nie ukończyła tego testu.\n\nCzasy Sirius nie obejmują eksportu wyników, a czasy DuckDB obejmują zapis CSV, więc porównanie jest optymistyczne dla GPU.\n\nMa to sens jako sposób na wykorzystanie GPU inferencyjnych poza szczytem (dzielenie się capacity) dla zespołów data.",
  "analysis": "To pierwszy realny wariant „GPU analytics bez Sparka” dla jednowęzłowego DuckDB. Przy danych w S3 wąskim gardłem staje się I/O i dekompresja Parquet, a nie obliczenia, więc zysk spada wraz z SF. Failure modes:\n- przekroczenie pamięci GPU przy dużych joinach (brak ukończenia SF10K w konfiguracji domyślnej wymaga tuningu),\n- ciche przejście na CPU dla części planu, co daje nieprzewidywalne czasy,\n- buildy deweloperskie, czyli niedojrzałość produkcyjna.",
  "links": [
   {
    "label": "NVIDIA Technical Blog",
    "url": "https://developer.nvidia.com/blog/get-started-with-gpu-accelerated-duckdb-analytics-using-the-sirius-core-extension/"
   }
  ],
  "category": "produkty",
  "mentions": 3,
  "tags": [],
  "file": "2026/11/Newsy_2026-11-24.md",
  "id": "2026-11-24-103",
  "key": false
 },
 {
  "date": "2026-11-24",
  "title": "Odbicie po kapitulacji: Nvidia +31% (najlepsza sesja od 05.2003, ok. +1 bln USD kapitalizacji), Nasdaq +6,51%, CoreWeave +22%, Micron +19% (23.11)",
  "report": "Ryzyka rynku AI/GPU",
  "text": "Zamknięcie 23.11:\n- Dow 49 595 (+3,01%), S&P 500 7 237 (+4,73%), Nasdaq 24 090 (+6,51%), najlepszy dzień od kwietnia 2025,\n- Nvidia ok. +31%, CoreWeave +22%, AMD ok. +7%, Micron +19%, ETF SMH ponad +16%,\n- Alphabet i Meta +6%, Anthropic (ANT) ok. −3%.\n\nNasdaq odrobił całą piątkową stratę (drugi najgorszy dzień 2026 r., S&P i Dow w korekcie). Melius, Bernstein i StoneX podnieśli rekomendacje dla Nvidii. BTIG oczekuje krótkiego rajdu do 7 250–7 350 na S&P, a potem ponownych spadków. Barclays uważa wyprzedaż za przesadzoną, ale pozostaje sceptyczny. Michael Burry nazwał Nvidię „słabszą i bardziej służalczą, niż sądził”.\n\nŻadna z tych zmiennych się nie zmieniła. Spadek ANT w dniu rajdu pokazuje, że rynek dalej dyskontuje ekonomikę laboratoriów, a nie popyt na sprzęt. Dla capacity planningu: zmienność ±20–30% dziennie na papierach neocloudów oznacza, że koszt i dostępność ich kapitału mogą się zmienić z tygodnia na tydzień. Kontrakty z neocloudami powinny mieć zabezpieczenia niezależne od kursu (escrow, prawa do sprzętu).",
  "analysis": "Odbicie dotyczy ryzyka zarządczego (powrót Huanga), a nie fundamentów, które ciążyły rynkowi w rejestrze:\n- marża brutto Nvidii spada do 71–72%,\n- zobowiązania zakupowe wzrosły o 111 mld USD,\n- 130 tys. GPU CoreWeave schodzi z kontraktów w 2027 r.,\n- ok. 186 mld USD wypowiadalnych zobowiązań w S-1 Anthropic,\n- oczekiwana podwyżka Fed 8–9.12.",
  "links": [
   {
    "label": "CNBC (live)",
    "url": "https://www.cnbc.com/2026/11/22/stock-market-today-live-updates.html"
   },
   {
    "label": "Yahoo Finance",
    "url": "https://finance.yahoo.com/technology/article/nvidia-reinstates-jensen-huang-as-ceo-stock-rockets-141145439.html"
   }
  ],
  "category": "finanse",
  "mentions": 9,
  "tags": [
   "Neocloudy",
   "Rynek akcji"
  ],
  "file": "2026/11/Newsy_2026-11-24.md",
  "id": "2026-11-24-104",
  "key": true
 },
 {
  "date": "2026-11-24",
  "title": "NVIDIA Nemotron-Labs-Sigma: dyfuzyjne modele językowe 3B/8B, 3,46× przepustowości vs autoregresja na GB200 (TLDR AI)",
  "report": "Newsletters summary",
  "text": "14 otwartych checkpointów 3B i 8B generuje tekst przez odszumianie zwartych embeddingów tokenów zamiast token po tokenie. Model 8B obsługuje generację w kilku krokach i samospekulatywne dekodowanie. Średnio daje 3,46× przepustowości względem dekodowania autoregresyjnego na GB200.",
  "analysis": "Dyfuzja przesuwa decode z ograniczenia pasmem pamięci w stronę obliczeń, bo przetwarza wiele tokenów na krok. Lepiej wykorzystuje to tensor cores przy małym batchu (edge, agenci o niskiej współbieżności). Ograniczenia: tylko małe modele, brak dojrzałego wsparcia w silnikach serwujących, jakość przy długich odpowiedziach niezweryfikowana. Na razie to kierunek badawczy, nie produkcyjny.",
  "links": [
   {
    "label": "NVIDIA Research – Sigma",
    "url": "https://research.nvidia.com/labs/genair/sigma/"
   }
  ],
  "category": "produkty",
  "mentions": 3,
  "tags": [
   "Blackwell"
  ],
  "file": "2026/11/Newsy_2026-11-24.md",
  "id": "2026-11-24-105",
  "key": false
 },
 {
  "date": "2026-11-25",
  "title": "Amazon przejmuje technologię Decart Optimization Stack i zespół za ok. 7,5 mld USD – przygotowanie do sprzedaży Trainium na zewnątrz (23.11)",
  "report": "AI-ML",
  "text": "Amazon przejmuje technologię Decart Optimization Stack (DOS), założycieli i zespół badawczy. Kwota 7,5 mld USD pochodzi od Bloomberga i nie została potwierdzona przez strony (wcześniej WSJ podawał ok. 7 mld). DOS to warstwa optymalizacji wykonania modeli działająca na GPU Nvidii, TPU i Trainium. Według TechCrunch Amazon przygotowuje sprzedaż Trainium klientom zewnętrznym jako alternatywę dla Nvidii.",
  "analysis": "Główną barierą dla Trainium nie jest krzem, tylko koszt portowania i strojenia kerneli (Neuron SDK, NKI) wobec dojrzałości CUDA. Kupno warstwy kompilacji i optymalizacji działającej na wielu backendach to próba obniżenia kosztu zmiany akceleratora, a więc osłabienia lock-in do CUDA. Jeśli Trainium trafi do on-prem lub kolokacji, pojawi się trzecia (po Nvidii i AMD) opcja zakupowa dla dużych klastrów inferencyjnych. Ryzyko: ekosystem narzędzi (profilery, NCCL-ekwiwalenty, obsługa sieci EFA poza AWS) jest dziś ściśle związany z AWS. Wycena 7,5 mld USD za zespół i stos (Anthropic odrzucił zakup przy ok. 6 mld) pokazuje, jak drogie są kompetencje kompilatorowe na rynku.",
  "links": [
   {
    "label": "TechCrunch",
    "url": "https://techcrunch.com/2026/11/23/amazon-snaps-up-decarts-ai-optimization-tech-for-7-5b-as-it-prepares-to-sell-trainium-chips/"
   },
   {
    "label": "The Register",
    "url": "https://www.theregister.com/ai-and-ml/2026/11/23/amazon-scoops-up-ai-accelerator-tech-to-keep-chips-busy-at-all-times/5311754"
   }
  ],
  "category": "finanse",
  "mentions": 3,
  "tags": [],
  "file": "2026/11/Newsy_2026-11-25.md",
  "id": "2026-11-25-106",
  "key": false
 },
 {
  "date": "2026-11-25",
  "title": "BIS dopisuje Megaspeed i sześć powiązanych firm z Singapuru, Malezji i Tajlandii do Entity List (reguła złożona 23.11, publikacja w Federal Register 25.11)",
  "report": "AI-ML",
  "text": "Megaspeed to singapurski dostawca chmury badany w sprawie przekierowania GPU do Chin (rejestr 21.11: wezwanie od prokuratora generalnego Kalifornii). Na liście są także właściciel Swiftdata i malezyjska spółka zależna Speedmatrix. Dostawy towarów objętych EAR wymagają licencji z domniemaniem odmowy. W tle wymieniono też Apex Enterprise Solutions (singapurska spółka zależna Alibaby). Nvidia wpisała Megaspeed na wewnętrzną listę zakazu sprzedaży już w 06.2025.",
  "analysis": "To pierwsze egzekucyjne zastosowanie nowego reżimu wobec „chmur pośredniczących” w ASEAN po regule z 15.11. Konsekwencje dla operatorów w regionie: obowiązek KYC klienta końcowego przy najmie GPU, ryzyko zamrożenia wsparcia (RMA, firmware, licencje NVAIE) dla sprzętu już zainstalowanego u podmiotów z listy, a także efekt mrożący dla bankowego finansowania DC w Malezji i Tajlandii (por. Aolani w rejestrze 17–18.11). Kto kupuje moc GPU w regionie, powinien sprawdzić łańcuch właścicielski dostawcy i wpisać do umowy klauzule o sankcjach z prawem do natychmiastowej migracji.",
  "links": [
   {
    "label": "The Register",
    "url": "https://www.theregister.com/systems/2026/11/24/us-blacklists-megaspeed-hours-after-jensen-huang-returns-to-nvidia/5311901"
   }
  ],
  "category": "regulacje",
  "mentions": 4,
  "tags": [
   "Eksport / Chiny"
  ],
  "file": "2026/11/Newsy_2026-11-25.md",
  "id": "2026-11-25-107",
  "key": false
 },
 {
  "date": "2026-11-25",
  "title": "Odwrót po rajdzie: Nvidia ok. −6% 24.11 po +31% dzień wcześniej; TSMC +9,9% (limit dzienny) i oświadczenie, że popyt na zaawansowane węzły „pozostaje niezwykle silny” (23–24.11)",
  "report": "Ryzyka rynku AI/GPU",
  "text": "- Nvidia oddała ok. 6%, a AMD, Broadcom, CoreWeave i Nebius też spadały w ramach ponownej presji na rynek AI. Dokładnych kursów zamknięcia źródło nie podało.\n- TSMC w Tajpej zyskało 9,9% (limit dzienny, ok. +158 mld USD kapitalizacji).\n- W oświadczeniu z 23.11 TSMC odrzuciło obawy o głębszą korektę AI: popyt na zaawansowane węzły jest „niezwykle silny”, a moce pozostaną napięte niezależnie od architektury. Jednocześnie przyznało słabość w segmentach konsumenckich i wrażliwych na cenę z powodu drożejących komponentów.",
  "analysis": "Zmienność ±6–30% dziennie na Nvidii przy niezmienionych fundamentach potwierdza, że wycena jest dziś napędzana zdarzeniami politycznymi i zarządczymi (zeznania Huanga 1.12), a nie danymi o wykorzystaniu GPU. TSMC wskazuje strukturalną asymetrię: zaawansowane węzły ograniczone podażą, a segment konsumencki tłumiony kosztem pamięci. Dla kupujących oznacza to, że ceny akceleratorów i serwerów nie spadną mimo korekty kursów. Ryzyko przesuwa się z dostępności krzemu na koszt kapitału po stronie kupujących (zob. LTV).",
  "links": [
   {
    "label": "Yahoo Finance",
    "url": "https://finance.yahoo.com/markets/article/nvidia-amd-broadcom-lead-chip-stocks-lower-as-ai-trade-comes-under-pressure-141635463.html"
   },
   {
    "label": "Fortune",
    "url": "https://fortune.com/2026/11/24/tsmc-gains-158-billion-in-value-in-one-day-as-jensen-huang-returns-as-nvidia-ceo"
   },
   {
    "label": "Taipei Times",
    "url": "https://taipeitimes.com/News/biz/archives/2026/11/24/2003868252"
   }
  ],
  "category": "finanse",
  "mentions": 8,
  "tags": [
   "Rynek akcji"
  ],
  "file": "2026/11/Newsy_2026-11-25.md",
  "id": "2026-11-25-108",
  "key": false
 },
 {
  "date": "2026-11-25",
  "title": "Porównanie sandboxów dla agentów kodujących: nono, Docker Sandboxes, Microsandbox, NVIDIA OpenShell (Kudelski, TLDR InfoSec)",
  "report": "Newsletters summary",
  "text": "Wszystkie cztery dostały 4–4,5/5. Docker Sandboxes i Microsandbox to microVM, nono to kontrole na poziomie OS (najszybszy start), OpenShell obsługuje kilka backendów izolacji. Tylko nono i OpenShell wiążą poświadczenia jednocześnie z domeną i endpointem. Żaden nie pozwala zablokować pojedynczego pliku w dozwolonym katalogu ani dostosować listy syscalli.",
  "analysis": "Przy agentach z dostępem do sekretów (zob. incydent Together AI w rejestrze 23.11) kluczowe jest wiązanie poświadczeń z endpointem, a nie sam typ izolacji. Brak deny na poziomie pliku oznacza, że sekrety nie mogą leżeć w drzewie repozytorium montowanym do sandboxa.",
  "links": [
   {
    "label": "Kudelski Security",
    "url": "https://kudelskisecurity.com/research/sandboxing-coding-agents"
   }
  ],
  "category": "produkty",
  "mentions": 1,
  "tags": [
   "Kubernetes / software"
  ],
  "file": "2026/11/Newsy_2026-11-25.md",
  "id": "2026-11-25-109",
  "key": false
 },
 {
  "date": "2026-11-25",
  "title": "NVIDIA cuDSS: bezpośrednie solwery rzadkie na GPU do symulacji inżynierskich (Own news / NVIDIA Technical Blog)",
  "report": "Newsletters summary",
  "text": "Biblioteka faktoryzacji i rozwiązywania rzadkich układów liniowych (mechanika strukturalna, CFD, obwody, sieci energetyczne) z równoległymi algorytmami na GPU, ukierunkowana na niezawodność produkcyjną. Uwaga: streszczenie z newslettera podaje niespójnie numer wersji (1.0 w tytule, 3.0 w treści).",
  "analysis": "Bezpośrednie solwery to dotąd domena CPU (PARDISO, MUMPS), a przenosi je na GPU głównie faktoryzacja wielofrontalna. Zysk zależy od wypełnienia (fill-in) i pamięci GPU. Duże macierze wymagają trybu hybrydowego lub multi-GPU, czyli przepustowości NVLink lub PCIe.",
  "links": [
   {
    "label": "NVIDIA Technical Blog",
    "url": "https://developer.nvidia.com/blog/accelerating-direct-sparse-solvers-for-computational-engineering-with-nvidia-cudss-1-0/"
   }
  ],
  "category": "produkty",
  "mentions": 5,
  "tags": [],
  "file": "2026/11/Newsy_2026-11-25.md",
  "id": "2026-11-25-110",
  "key": false
 },
 {
  "date": "2026-11-25",
  "title": "NVIDIA, IBM i Fermilab: dekodowanie QEC na GPU przez NVQLink i CUDA-Q (Own news / HPCwire)",
  "report": "Newsletters summary",
  "text": "Platforma współprojektowania sprzętu kwantowego z klasycznymi dekoderami korekcji błędów na GPU, połączonymi z QPU przez NVQLink. Czas iteracji projektowej spada z tygodni do minut.",
  "analysis": "QEC w czasie rzeczywistym wymaga latencji dekodera w mikrosekundach. To łącze QPU–GPU, a nie FLOPS, jest ograniczeniem. Dla ośrodków HPC oznacza to nową klasę węzłów z deterministyczną siecią do QPU. Na razie to etap badawczy.",
  "links": [
   {
    "label": "HPCwire",
    "url": "https://www.hpcwire.com/2026/11/23/inside-nvidias-plan-to-accelerate-quantum-error-correction/"
   }
  ],
  "category": "produkty",
  "mentions": 2,
  "tags": [
   "Kubernetes / software"
  ],
  "file": "2026/11/Newsy_2026-11-25.md",
  "id": "2026-11-25-111",
  "key": false
 },
 {
  "date": "2026-11-26",
  "title": "NVIDIA: NVFP4 attention na RTX Blackwell (SM120) z „register recycling” – kernel 1,17–1,64× szybszy, zmiana scalona do FlashInfer (25.11)",
  "report": "AI-ML",
  "text": "Zoptymalizowany kernel SageAttention3 (QK i PV w NVFP4) dzieli kafel wyników N128 na dwie połówki N64. Gdy jedna połówka przejdzie eksponentę i kwantyzację do NVFP4, jej rejestry są od razu używane do QK następnego kafla. Matmul kolejnego kafla nakłada się więc na softmax, kwantyzację i PV bieżącego, bez alokacji drugiego pełnego bufora wyników. Konfiguracja warp się nie zmienia (4 producentów, 8 konsumentów). Na RTX PRO 6000 Blackwell Server Edition kernel jest 1,17–1,64× szybszy (maksimum przy 8 192 tokenach z maską przyczynową), a latencja end-to-end modeli wideo (OmniDreams, LongLive, Cosmos 3 Nano) spada o 1,1–15,3%.",
  "analysis": "Według NVIDIA RTX Blackwell w attention BF16 jest ograniczony przepustowością matmul, a Blackwell DC (B200/B300) przepustowością softmaxu. Technika nie przenosi się więc wprost na GPU centrów danych, gdzie tę rolę pełnią FA3/FA4. Ma znaczenie dla flot inferencyjnych na RTX PRO 6000 (tańsze, chłodzone powietrzem serwery PCIe do modeli wideo i world models): kilkanaście procent latencji przy tym samym sprzęcie przekłada się bezpośrednio na koszt klatki lub zapytania. Ryzyko: NVFP4 w attention obniża dokładność, więc przed wdrożeniem produkcyjnym trzeba walidować jakość na własnym zbiorze. Kod jest w głównej gałęzi FlashInfer, więc pojawi się w vLLM i SGLang przy aktualizacji zależności.\nŹródło: NVIDIA Technical Blog",
  "links": [
   {
    "label": "NVIDIA Technical Blog",
    "url": "https://developer.nvidia.com/blog/how-to-optimize-nvfp4-attention-on-nvidia-rtx-blackwell-through-register-recycling/"
   }
  ],
  "category": "produkty",
  "mentions": 5,
  "tags": [
   "Blackwell"
  ],
  "file": "2026/11/Newsy_2026-11-26.md",
  "id": "2026-11-26-112",
  "key": false
 },
 {
  "date": "2026-11-26",
  "title": "S&P stawia rating AA Nvidii na CreditWatch negatywny z powodu ładu korporacyjnego; możliwe obniżenie o jeden stopień w ciągu 90 dni (25.11)",
  "report": "Ryzyka rynku AI/GPU",
  "text": "S&P Global Ratings wskazuje na rosnące ryzyko zarządcze: niezależność rady (długi staż części dyrektorów), planowanie sukcesji, ryzyko kluczowej osoby oraz kontrole wewnętrzne dotyczące ekspozycji na Chiny. Dodaje, że nie widzi żadnych działań naprawczych rady. Ewentualne obniżenie (do AA−) ma być ograniczone do jednego stopnia, chyba że dochodzenia wykażą szkodę dla perspektyw biznesowych. Ewentualne naruszenia kontroli eksportu lub zaniżone ujawnienia dotyczące Chin S&P potraktuje jako negatywne. Moody's (Aa1) 18.11 zmienił perspektywę na stabilną i utrzymał ją po powrocie Huanga. Nvidia ma ok. 32,5 mld USD obligacji w indeksie high-grade, w tym emisję 25 mld USD z czerwca 2026.",
  "analysis": "Bezpośredni wpływ na koszt długu Nvidii jest niewielki (AA− to nadal bardzo wysoki rating, a firma ma dodatni FCF). Istotny jest mechanizm transmisji. Nvidia jest w ekosystemie de facto kredytodawcą i gwarantem ostatniej instancji: udziały w neocloudach, gwarancje rezerwacji mocy, backstopy dla projektów DC. Agencja, która kwestionuje kontrole wewnętrzne Nvidii, osłabia wartość tych gwarancji w oczach banków finansujących leasing GPU. Do tego dochodzi ryzyko regulacyjne, gdy w Senacie zaczynają się przesłuchania w sprawie eksportu. Nvidia jest w tej chwili źródłem ryzyka dla rynku, a nie tylko jego wskaźnikiem.\nŹródło: CNBC, Bloomberg",
  "links": [
   {
    "label": "CNBC",
    "url": "https://www.cnbc.com/2026/11/26/nvidia-market-governance-risk.html"
   },
   {
    "label": "Bloomberg",
    "url": "https://www.bloomberg.com/news/articles/2026-11-25/s-p-says-it-may-downgrade-nvidia-s-ratings-on-governance-worries"
   }
  ],
  "category": "finanse",
  "mentions": 9,
  "tags": [
   "Eksport / Chiny"
  ],
  "file": "2026/11/Newsy_2026-11-26.md",
  "id": "2026-11-26-113",
  "key": true
 },
 {
  "date": "2026-11-26",
  "title": "Kolejna fala wyprzedaży 25.11: rentowność obligacji CoreWeave 2031 blisko 18%, S&P GMI szacuje 5-letnie prawdopodobieństwo niewypłacalności CoreWeave na 68%, ANT chwilowo poniżej ceny z IPO",
  "report": "Ryzyka rynku AI/GPU",
  "text": "- Nvidia traciła w trakcie sesji do 9,1%, zamknęła ok. −4%. Oracle −5%, Micron −4%, Amazon i Alphabet ok. −2%. Nasdaq zakończył dzień na −0,6% po znacznie głębszym spadku rano. Bezpośrednie wyzwalacze: gorące dane inflacyjne (ryzyko wyższych stóp) i wątpliwości co do zwrotu z capexu na AI.\n- Anthropic (ANT) spadł chwilowo poniżej ceny z IPO (83 USD), po czym zamknął się na plusie (ok. +4%). Jeszcze 19.11 akcje otwierały się po 111,50 USD.\n- Obligacje CoreWeave 2031: cena spadła o ponad 1,6 centa za dolara, do poziomu bliskiego rekordowego minimum (Reuters za Tradeweb), rentowność blisko 18%. Obligacje 9% 2032 notowane po ok. 75–76 centów. CDS CoreWeave, Oracle, Alphabet i SpaceX na rekordowych poziomach. S&P Global Market Intelligence wycenia 5-letnie prawdopodobieństwo niewypłacalności CoreWeave na 68%.",
  "analysis": "Rentowność ~18% dla senior unsecured to poziom distressed: nowa emisja niezabezpieczona jest praktycznie niemożliwa, a refinansowanie przechodzi na dług zabezpieczony GPU i kontraktami, gdzie LTV jest już obcięte do 50–60% (rejestr 25.11). Dla ekonomiki GPUh: przy koszcie długu 15–18% i 5-letniej amortyzacji B200/B300 próg rentowności wynajmu rośnie o kilkadziesiąt centów na GPUh względem założeń z 2025 r. Neocloudy bez take-or-pay od hyperscalerów nie wytrzymają tego przy obecnych spotowych stawkach H100/H200. Spadek ANT poniżej ceny z IPO pokazuje, że rynek nie odróżnia już twórców modeli od infrastruktury: obie grupy wyceniane są jako jedno ryzyko capexowe. To podnosi koszt kapitału także dla odbiorców mocy, którzy podpisują ~900 mld USD zobowiązań obliczeniowych (rejestr 21.11). Interakcja z inflacją: wyższe stopy uderzają w aktywa o długim okresie zwrotu, czyli w DC i GPU, podwójnie (wycena i koszt rolowania długu).\nŹródło: CNBC, Invezz/TradingView, Forbes",
  "links": [
   {
    "label": "CNBC",
    "url": "https://www.cnbc.com/amp/2026/11/25/nvidia-ai-stock-tech-selloff.html"
   },
   {
    "label": "Invezz/TradingView",
    "url": "https://www.tradingview.com/news/invezz:4e1975427094b:0-why-coreweave-nebius-and-iren-shares-are-tumbling-on-wednesday/"
   },
   {
    "label": "Forbes",
    "url": "https://www.forbes.com/sites/zacharyfolk/2026/11/25/nvidia-down-8-as-tech-stocks-extend-selloff/"
   }
  ],
  "category": "finanse",
  "mentions": 3,
  "tags": [
   "Neocloudy",
   "Rynek akcji"
  ],
  "file": "2026/11/Newsy_2026-11-26.md",
  "id": "2026-11-26-114",
  "key": false
 },
 {
  "date": "2026-11-27",
  "title": "Nvidia wstrzymuje autoryzację dostaw serwerów AI do Malezji, Singapuru, Tajlandii i Indonezji (FT, 26.11)",
  "report": "AI-ML",
  "text": "Według FT (trzy źródła) Nvidia poinformowała partnerów serwerowych, w tym Della i Supermicro, że do czasu oceny zgodności z regułą BIS z 19.11 nie autoryzuje dostaw do odbiorców w tych czterech krajach. Reguła wymaga licencji na zaawansowane akceleratory dla DC w SG/MY/TH/ID i Brazylii. DC, które dzierżawią znaczącą moc firmom chińskim, mają 90 dni na osobną licencję. Czas wstrzymania nie jest znany. Według źródeł wtórnych OSAT-y (ASE, KYEC) nie widzą anulacji zamówień. Kurs NVDA 25.11 spadł o 3,91% do 149,30 USD.",
  "analysis": "Nvidia zamroziła cały region, a nie tylko podmioty powiązane z Chinami. Zabezpiecza się w ten sposób przed odpowiedzialnością eksportową (w tle CreditWatch S&P z powodu ładu korporacyjnego). Dla capacity planningu w ASEAN harmonogramy GB300/B300 stają się niedeterministyczne, a zaplanowany w nich capex wisi bez sprzętu. Wolumen nie znika, tylko przesuwa się w czasie albo trafia do innych regionów (USA, Bliski Wschód, Europa). To może chwilowo poprawić dostępność B300 poza ASEAN. Ryzyko na ok. 2027 r.: przepisy eksportowe stają się zmienną lokalizacji DC na równi z ceną energii.\nŹródło: Benzinga (za FT)",
  "links": [
   {
    "label": "Benzinga (za FT)",
    "url": "https://www.benzinga.com/markets/tech/26/11/63661506/nvidia-pauses-server-shipments-to-4-southeast-asian-nations-as-us-tightens-china-ai-chip-controls-report"
   }
  ],
  "category": "regulacje",
  "mentions": 4,
  "tags": [],
  "file": "2026/11/Newsy_2026-11-27.md",
  "id": "2026-11-27-115",
  "key": true
 },
 {
  "date": "2026-11-27",
  "title": "Aktualizacja: sprzedawcy GPU Nvidii żądają od neocloudów zera chińskich najemców (CNBC, 26.11)",
  "report": "euro neocloud",
  "text": "Fakty:\n- Według dwóch źródeł CNBC sprzedawcy chipów Nvidii ostrzegli neocloudy, że nie dostarczą GPU, jeśli jakakolwiek część mocy trafi do najemców z Chin. Wcześniej próg odmowy wynosił ponad 50% GPU wynajmowanych Chińczykom.\n- Przyczyna: reguła BIS obowiązująca od 19.11 (licencja na zdalny dostęp do zaawansowanych mocy).\n- Według CNBC z 25.11 tysiące B300 przeznaczonych pierwotnie dla DC obsługujących Chiny szukają nowych nabywców.\n- Nvidia ostrzega też przed Remote Access Security Act (przyjęty przez Izbę Reprezentantów, czeka na Senat). Ustawa może narazić na pozwy obie strony umowy najmu.\n- Artykuł nie wymienia z nazwy żadnego neocloudu.\n\nOcena analityczna:\n- Wykryte sygnały ostrzegawcze:\n - Nscale ma w rejestrze nazwanego klienta ByteDance (Islandia, Norwegia). Bez licencji ryzykuje i utratę najemcy, i blokadę nowych dostaw GPU. To podważa przychód kontraktowy z prospektu S-1 w trakcie zamrożonego procesu IPO.\n - Wolne B300 i H200 trafią na rynek (zob. Ryzyka), co obniży stawki spot także u europejskich dostawców bez ekspozycji na Chiny.\n - Rośnie koszt compliance (KYC najemcy końcowego, audyt dalszego najmu) dla mniejszych operatorów w CEE i Skandynawii.\n- Ocena ryzyka: Średnie dla segmentu, Wysokie dla Nscale. Większość europejskich neocloudów nie ma istotnej ekspozycji na Chiny, więc odczuje skutki pośrednio, przez spadek cen. W przypadku Nscale jednocześnie występują: nazwany chiński najemca, dług 5,5 mld USD, zamrożenie rekrutacji i odłożone IPO.\n- Linki: CNBC, The Next Web",
  "analysis": "",
  "links": [
   {
    "label": "CNBC",
    "url": "https://www.cnbc.com/2026/11/26/neoclouds-nvidia-china-ai.html"
   },
   {
    "label": "The Next Web",
    "url": "https://thenextweb.com/news/nvidia-gpu-sellers-neoclouds-no-chinese-renters"
   }
  ],
  "category": "regulacje",
  "mentions": 5,
  "tags": [
   "Eksport / Chiny",
   "Neocloudy"
  ],
  "file": "2026/11/Newsy_2026-11-27.md",
  "id": "2026-11-27-116",
  "key": false
 },
 {
  "date": "2026-11-28",
  "title": "Bloomberg: szafa GB300 NVL72 i serwer GB200 jako zabezpieczenie kredytów w szanghajskim DC powiązanym z Megaspeed (27.11)",
  "report": "AI-ML",
  "text": "Według chińskich rejestrów zastawów Shanghai Shuoyao zastawiła szafę GB300 NVL72 pod kredyt 96 mln CNY (ok. 14 mln USD) w Shanghai Innovation Bank. Sprzęt stoi w DC „Yangtze River Delta Project”. Bloomberg zidentyfikował szafę przez publiczną bazę gwarancyjną Gigabyte. Druga spółka, Shanghai Kezhan (w 83,3% należy do NeXPower Japan, według Caixin kontrolowanej przez Alice Huang), zastawiła serwer GB200 pod kredyt 90 mln CNY. Bloomberg zaznacza, że nie ma dowodu na bezpośrednie przekierowanie sprzętu przez Megaspeed. Spółka zaprzecza naruszeniom.",
  "analysis": "To pierwszy dowód z dokumentów, a nie z relacji świadków, że kompletne szafy NVL72 (ok. 120–140 kW, chłodzenie cieczą, NVLink Switch) działają w Chinach. Takiej szafy nie da się przemycić w częściach jak pojedynczych kart, bo wymaga integracji u ODM i infrastruktury CDU. Kluczowy jest wektor identyfikacji: numery seryjne z bazy gwarancyjnej ODM. Można się spodziewać, że BIS i Nvidia zaczną wymagać telemetrii lokalizacji lub atestacji sprzętu (por. dyskusja o location verification) jako warunku wsparcia gwarancyjnego. To z kolei wpłynie na serwis RMA u wszystkich operatorów, także europejskich. W krótkim horyzoncie wydłuża to przegląd zgodności i pauzę dostaw do ASEAN (rejestr 27.11).",
  "links": [
   {
    "label": "Yahoo/Bloomberg",
    "url": "https://finance.yahoo.com/technology/articles/nvidia-blackwell-chips-turn-china-114546617.html"
   },
   {
    "label": "Engadget",
    "url": "https://www.engadget.com/2329748/restricted-nvidia-chips-were-installed-at-a-chinese-data-center-linked-to-alice-huang/"
   }
  ],
  "category": "finanse",
  "mentions": 5,
  "tags": [
   "Blackwell"
  ],
  "file": "2026/11/Newsy_2026-11-28.md",
  "id": "2026-11-28-117",
  "key": false
 },
 {
  "date": "2026-11-28",
  "title": "Nvidia według doniesień tnie dostawy GPU gamingowych o kolejne 20–30% w Q4 (TLDR Hardware, niepotwierdzone)",
  "report": "Newsletters summary",
  "text": "Według relacji wtórnych wafle są przesuwane z GeForce do produkcji DC. Możliwe niedobory do stycznia.",
  "analysis": "Jeśli się potwierdzi, będzie to kolejny sygnał, że Nvidia priorytetyzuje wafle i pamięć GDDR7/HBM dla DC mimo słabszego sentymentu wokół popytu. Dla on-prem stacji inferencyjnych na kartach RTX (SM120) oznacza to wyższe ceny i dłuższe dostawy.",
  "links": [
   {
    "label": "VideoCardz",
    "url": "https://videocardz.com/newz/nvidia-reportedly-cuts-gaming-gpu-supply-by-another-20-30-for-q4"
   }
  ],
  "category": "finanse",
  "mentions": 3,
  "tags": [],
  "file": "2026/11/Newsy_2026-11-28.md",
  "id": "2026-11-28-118",
  "key": false
 },
 {
  "date": "2026-11-29",
  "title": "Nvidia przed Kongresem: 1.12 przesłuchanie zamknięte w trzech komisjach Izby, 2.12 general counsel, 3.12 publiczne przesłuchanie w Senate Banking z udziałem sekretarza handlu; WaPo: 25 mln USD od Nvidii na salę balową Białego Domu (28.11)",
  "report": "Ryzyka rynku AI/GPU",
  "text": "Harmonogram jest następujący. 1.12 Jensen Huang składa zamknięte, protokołowane wyjaśnienia przed komisjami ds. wywiadu, spraw zagranicznych i ds. Chin Izby Reprezentantów. 2.12 przed tymi samymi komisjami staje general counsel Tim Teter. 3.12 odbywa się publiczne przesłuchanie w Senackiej Komisji Bankowej, które według przewodniczącego Tima Scotta skupi się na nadzorze nad kontrolą eksportu. Zeznawać ma też sekretarz handlu Howard Lutnick. Washington Post podał, że Nvidia przekazała 25 mln USD na projekt sali balowej Białego Domu i prosiła o anonimowość. Lider demokratów w Senacie, Chuck Schumer, łączy tę wpłatę ze sposobem, w jaki administracja potraktowała zarzuty wywiadowcze wobec Huanga. Kongres rozważa ponadpartyjne projekty, które zaostrzają sprzedaż układów do „przeciwników” i nakładają na producentów obowiązek śledzenia wrażliwych chipów po wysyłce. Według Reutera (25.11) FBI ocenia, że dane wywiadu nie wskazują, by Alice Huang była funkcjonariuszką lub agentką wywiadu ChRL.",
  "analysis": "Rynek akcji wycenił powrót CEO, ale ryzyko regulacyjne i ładu korporacyjnego się skumulowało. W jednym tygodniu wypadają: przesłuchania (1–3.12), raport 10-Q (4.12, według wcześniejszych relacji) i trwający CreditWatch negatywny S&P. Mechanizm ryzyka dla infrastruktury jest konkretny. Obowiązek śledzenia chipów po wysyłce (location verification, telemetria, attestation) oznacza zmiany w firmware lub sterownikach i nowe obowiązki raportowe dla operatorów DC i resellerów. To podnosi koszt compliance neocloudów i odsprzedawców GPU, a także zmniejsza płynność rynku wtórnego, który już przecenia sprzęt po regule BIS o zdalnym dostępie. Przy obniżonych LTV kredytów pod GPU każde ograniczenie zbywalności sprzętu bezpośrednio obniża wartość zabezpieczenia. Przypadek skrajny: jeśli wpłata zostanie powiązana z decyzjami eksportowymi, nie można wykluczyć dochodzeń, które opóźnią licencje dla klientów spoza USA.",
  "links": [
   {
    "label": "Fortune, 28.11",
    "url": "https://fortune.com/2026/11/28/jensen-huang-congress-nvidia-china-chip-exports/"
   },
   {
    "label": "NPR, 28.11",
    "url": "https://npr.org/2026/11/28/nx-s1-6055695/back-as-nvidia-ceo-jensen-huang-heads-to-washington-for-tough-questions"
   },
   {
    "label": "Korea Times / AFP, 29.11",
    "url": "https://koreatimes.co.kr/world/20261129/chips-china-espionage-nvidia-boss-to-face-scrutiny-from-us-congress"
   }
  ],
  "category": "regulacje",
  "mentions": 14,
  "tags": [
   "Jensen Huang"
  ],
  "file": "2026/11/Newsy_2026-11-29.md",
  "id": "2026-11-29-119",
  "key": true
 },
 {
  "date": "2026-11-29",
  "title": "The Business Engineer – „The Central Banker of AI Returns”: Nvidia mniej skłonna do finansowania klientów, kalendarz zdarzeń kredytowych do połowy grudnia (28.11)",
  "report": "Newsletters summary",
  "text": "Nowe elementy w stosunku do poprzednich edycji: (1) zobowiązania Nvidii wobec chmur AI (backstopy i inwestycje w klientów) spadły w ostatnim kwartale o 4 mld USD; (2) CreditWatch AA podnosi Nvidii koszt finansowania innych podmiotów, więc autor spodziewa się „bardziej jastrzębiego” banku centralnego AI; (3) kalendarz zdarzeń: 1 i 3.12 przesłuchania, 4.12 10-Q, 15.12 pierwsze z czterech zwolnień lock-upu po IPO Anthropic (kurs 27.11 wyniósł 91,88 USD przy cenie z IPO 83 USD, po spadku do 73,85 USD 25.11); (4) CDS CoreWeave ok. 13% rocznie, co Reuters nazwał poziomem dystresu.\nAnaliza: Vendor financing Nvidii działał jak niejawny backstop płynności dla neocloudów. Spadek o 4 mld USD przy jednoczesnej presji ratingowej oznacza, że luka finansowa mniejszych operatorów będzie zamykana droższym długiem prywatnym albo sprzedażą sprzętu. Lock-up 15.12 to źródło podaży akcji, które wpływa na zdolność Anthropic do finansowania własnych zobowiązań compute (w tym kontraktów z neocloudami).\nŹródło",
  "analysis": "",
  "links": [
   {
    "label": "Źródło",
    "url": "https://businessengineer.ai/p/this-week-in-the-ai-supercycle-the-4c2"
   }
  ],
  "category": "finanse",
  "mentions": 4,
  "tags": [
   "Neocloudy"
  ],
  "file": "2026/11/Newsy_2026-11-29.md",
  "id": "2026-11-29-120",
  "key": false
 },
 {
  "date": "2026-11-29",
  "title": "List Situational Awareness LP za Q3 (L. Aschenbrenner): „rynek wycenia 0,3–0,6 roku postępu AI na rok”, Nvidia „nie przetrwa w obecnej formie” dłużej niż kilka lat (relacja 28.11)",
  "report": "Newsletters summary",
  "text": "Według relacji z listu fundusz stracił 67% w lipcu (65% po opłatach w Q3), wyzerował dźwignię, a portfel akcji USA w 13F spadł z 20,24 mld USD (30.06) do 1,58 mld USD (30.09). Teza listu: rynki finansowe wyceniają spowolnienie budowy infrastruktury po 2027 r., podczas gdy laboratoria celują w automatyzację badań AI do końca 2027 r. („highly plausible”, s. 29). Zdaniem autora modele przejmą część pracy inżynierów i oprogramowania Nvidii, co uderza w fosę CUDA. Fundusz ma pozycje w Anthropic i SK hynix; w ostatnim 13F nie ma udziałów Nvidii (według innych źródeł ma opcje put).\nAnaliza: To prognoza inwestora z pozycjami, a nie dane. Wartość listu polega na tym, że wprost nazywa rozjazd horyzontów: kredyt wycenia ryzyko w perspektywie 2027, a laboratoria planują capex pod scenariusz przyspieszenia. Dla capacity planningu oznacza to, że wycena długu (18% rentowności CoreWeave) i plany popytu laboratoriów mogą się rozjeżdżać jeszcze przez kilka kwartałów. Bezpieczniejsze są umowy z krótszym zobowiązaniem i opcją rozszerzenia niż wieloletnie take-or-pay. Wątek CUDA jako fosy podważanej przez generowanie kerneli przez modele zbiega się z wcześniej opisywanymi wynikami Trainium3 i automatycznie optymalizowanymi kernelami.\nŹródło (The Business Engineer), 13F i kontekst",
  "analysis": "",
  "links": [
   {
    "label": "Źródło (The Business Engineer)",
    "url": "https://businessengineer.ai/p/this-week-in-the-ai-supercycle-the-4c2"
   },
   {
    "label": "13F i kontekst",
    "url": "https://hedgeco.net/news/?p=92608"
   }
  ],
  "category": "finanse",
  "mentions": 3,
  "tags": [],
  "file": "2026/11/Newsy_2026-11-29.md",
  "id": "2026-11-29-121",
  "key": false
 }
];
