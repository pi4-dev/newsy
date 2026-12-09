# Raport Zbiorczy IT – 2026-12-09

Zakres: od edycji 2026-12-08 do 2026-12-09 07:30 (Europe/Warsaw), z kilkoma faktami z 02–06.12, których nie ma w rejestrze. Źródła obowiązkowe: NVIDIA Technical Blog (3 nowe wpisy z 08.12) i SemiAnalysis (brak wpisów po 04.12) były osiągalne. HPCwire (feed i aiwire) oraz newsroom Gartnera zwróciły 403, a wyszukiwarka nie dała nowego komunikatu Gartnera.

## Raport technologiczny

### Biznes

#### KE wyznacza AWS i Microsoft Azure jako gatekeeperów DMA – pierwsze usługi chmurowe pod DMA (08.12)
Decyzja zamyka dwa dochodzenia otwarte w listopadzie 2025 r. Żaden z dostawców nie spełnia progów ilościowych, więc Komisja oparła się na kryteriach jakościowych: kosztach przełączenia, efektach sieciowych, technologiach zastrzeżonych i wzmocnieniu pozycji przez wydatki na AI. AWS i Azure mają 6 miesięcy na dostosowanie (do czerwca 2027 r.), a konkretne obowiązki nie są jeszcze znane. Google Cloud nie został wyznaczony, a osobne dochodzenie o adekwatności DMA dla chmury potrwa do 2027 r. AWS zapowiada odwołanie. Microsoft krytykuje pominięcie Google (udziały wg Synergy za III kw. 2026: AWS 26%, Microsoft 19%, Google 16%).
**Znaczenie:** Jeśli obowiązki obejmą egress, interoperacyjność i BYOL, zmieni to ekonomię exit planów i multi-cloud w UE. Odwołanie do TSUE może jednak przesunąć efekty o lata, więc w kontraktach 2027 nie należy na nich opierać kalkulacji.
Link: https://www.theregister.com/paas-and-iaas/2026/12/08/brussels-slaps-aws-and-azure-with-cloud-gatekeeper-status/5315268

#### OpenText sprzedaje Webroot, Carbonite i Zix spółce Securonix (Vista) – szczegóły finansowania (07.12)
Nowy element wobec wpisu z 07.12: 800 mln USD to 400 mln USD gotówką i 400 mln USD w niezabezpieczonym wekslu na 11,5% z kwartalną kapitalizacją, z oprocentowaniem rosnącym o 0,5 pp rocznie od 3. roku. OpenText kupił te aktywa łącznie za ok. 2,9 mld USD. Umowa przewiduje TSA do 18 miesięcy, a zamknięcie transakcji ma nastąpić przed czerwcem 2027 r.
**Znaczenie:** Backup Carbonite i szyfrowanie poczty Zix przechodzą do lewarowanego właściciela, który jest sam stroną kosztownego długu wobec sprzedającego. To typowy profil podwyżek i konsolidacji platform. Warto przejrzeć zapisy o lokalizacji danych i exit w umowach.
Link: https://www.theregister.com/security/2026/12/07/opentext-offloads-webroot-carbonite-and-zix-to-private-equity-backed-securonix/5315073

#### Method Security: Series B 140 mln USD przy wycenie 1,4 mld USD (07.12)
Firmę założyli w 2023 r. byli liderzy cyber z Palantira. Rozwija ciągłe, agentowe testy ofensywne środowisk produkcyjnych. Rundę prowadzą Elad Gil i Thrive. Wśród klientów są US Cyber Command i Space Force (STRATFI 30 mln USD), a firma zatrudnia tylko 37 osób w modelu forward-deployed.
**Znaczenie:** Kapitał przesuwa się od okresowych pentestów do ciągłego autonomicznego red teamingu. Wymaga to zasad testów na produkcji: blast radius, okien zmian i rules of engagement egzekwowanych poza modelem.
Link: https://www.securityweek.com/method-security-hits-1-4-billion-valuation-with-140-million-series-b/

### Technologia

#### HashiCorp: kompromitacja CI przez konta botów, kradzież kluczy podpisu wydań; wydania wstrzymane (05–08.12)
Od 05.12 dwa konta botów HashiCorp wypychały do 12 repozytoriów (Vault, Packer, dev-portal, providery Terraform AWS/GCP/Azure/HCP) workflowy GitHub Actions i testy Go, które wysyłały sekrety CI/CD i tokeny OIDC na infrastrukturę atakującego. Część sekretów trafiła zakodowana do publicznych logów jobów. Wyciekły produkcyjne i stagingowe klucze podpisu wydań, poświadczenia Signore, tokeny Artifactory i Terraform Registry, uprzywilejowany token GitHub, klucz GitHub App, token Vercel portalu (umożliwia podmianę linków pobierania) oraz poświadczenia Azure/AWS/HCP. HashiCorp nie znalazł złośliwych wydań, wstrzymał nowe releasy i rotuje poświadczenia.
**Znaczenie:** Do czasu potwierdzenia rotacji poprawny podpis nie dowodzi autentyczności artefaktu. Trzeba przypiąć wersje i hashe providerów w `.terraform.lock.hcl`, wyłączyć auto-upgrade (Renovate/Dependabot, `init -upgrade`, tagi `latest`), korzystać z mirrora providerów z wydaniami sprzed 05.12 i nie kopiować instrukcji instalacji z developer.hashicorp.com bez drugiego źródła. Rotacja kluczy GPG wymusi też aktualizację kluczy zaufania w pipeline’ach i obrazach bazowych.
Link: https://www.securityweek.com/hashicorp-restricts-software-releases-following-cyberattack/ · https://www.aikido.dev/blog/stolen-hashicorp-release-keys-users-at-risk

#### Microsoft Patch Tuesday 12/2026: 1 329 CVE, Entra Connect „Syncjacking” publicznie ujawniony, Exchange OWA nadal bez łatki (08.12)
Microsoft wydał 1 329 CVE (811 Windows, 220 Office, ponad 100 SQL Server), w całym 2026 r. ponad 6 600. Najważniejsze pozycje:
- CVE-2026-135353, OLE: nieuwierzytelnione RCE opisywane jako wormable, „Exploitation More Likely”.
- CVE-2026-130196 i CVE-2026-136562: nieuwierzytelnione RCE w SharePoint Server.
- CVE-2026-142748, .NET Framework: RCE przez pipeline kompilacji ASP.NET, dotyczy też hostów Exchange i SharePoint.
- CVE-2026-132569, Exchange: RCE przez załącznik.
- Ujawnione przed łatką: CVE-2026-20961, Entra Connect – zapis do synchronizowanego konta on-prem daje eskalację do administratora tenanta.

Nowy element dla CVE-2026-145693 (Exchange OWA): w tym cyklu nie ma poprawki, jest tylko mitygacja, a CISA dała agencjom termin do 10.12.
**Znaczenie:** Priorytet to Entra Connect, bo to ścieżka on-prem → chmura. Konta synchronizowane z uprawnieniami uprzywilejowanymi w Entra trzeba ograniczyć niezależnie od łatki. Następne w kolejce są .NET na hostach Exchange/SharePoint i OLE. Przy ponad 1 000 CVE miesięcznie pełne testy regresji przestają być realne, więc triage musi opierać się na KEV, EPSS i ekspozycji.
Link: https://www.theregister.com/patches/2026/12/08/final-patch-tuesday-of-2026-puts-microsoft-on-the-naughty-list-with-1329-cves-2-zero-days/5315419

#### Linux CVE-2026-143532: nieuprzywilejowany bind przejmuje połączenia TCP usługi słuchającej na 0.0.0.0 (od 4.11) (07–08.12)
Błąd w logice wiązania portów TCP (CVSS 7,8) dotyczy wersji od 4.11 do 7.4-rc3. Gdy usługa słucha na 0.0.0.0 bez listenera IPv6 na tym samym porcie, lokalny użytkownik może zbindować port i odbierać lub przejmować przychodzące połączenia, nie zakłócając prawowitego procesu. Poprawki: 7.4-rc4 oraz stable 6.1.194, 6.6.164, 6.12.121, 6.18.67 i 7.3.8. PoC jest publiczny.
**Znaczenie:** Najbardziej narażone są hosty współdzielone: węzły Kubernetes z podami `hostNetwork`, serwery z kontami nieuprzywilejowanymi i bastiony. Do czasu rolling upgrade kernela warto bindować usługi na konkretne adresy lub uruchamiać listener dual-stack i ograniczyć `CAP_NET_BIND_SERVICE` oraz zakres `ip_unprivileged_port_start`.
Link: https://www.theregister.com/security/2026/12/08/nine-year-old-linux-kernel-bug-could-let-attackers-snoop-hijack-network-traffic/5315371

#### Ivanti: ITSM z CVSS 10.0 i Virtual Traffic Manager z CVSS 9,8 (08.12)
- CVE-2026-126124 (ITSM on-prem 2025.3–2026.2): nieuwierzytelnione RCE przez deserializację. Chmura załatana 08.11.
- CVE-2026-141275 (vTM ≤22.9R6): brak uwierzytelnienia, pełny dostęp administracyjny.
- CVE-2026-142393 (vTM): command injection.
- Poprawka vTM w 22.9R7. Według Ivanti luki nie są wykorzystywane.

**Znaczenie:** vTM działa jako ADC na brzegu sieci. Przejęcie płaszczyzny zarządzania pozwala przekierować i podsłuchiwać ruch, a historycznie luki Ivanti trafiają do KEV w ciągu tygodni. Należy natychmiast odciąć interfejs administracyjny od sieci produkcyjnej.
Link: https://www.ivanti.com/blog/december-2026-patch-tuesday

#### SAP Patch Day 12/2026: dwie luki CVSS 10 (Commerce Cloud yForms, BTP Kyma API Gateway) i niepełna poprawka Web Dispatchera (08.12)
SAP wydał 38 not bezpieczeństwa (61 podatności). Najważniejsze:
- CVE-2026-120171 (Commerce yForms, CVSS 10): brak autoryzacji.
- CVE-2026-120164 (Kyma API Gateway, CVSS 10): obejście autoryzacji.
- CVE-2026-120172 (HANA, handler protokołu sieciowego, CVSS 9,1): korupcja pamięci.
- CVE-2026-120161 (Web Dispatcher, CVSS 9,0): poprawia wrześniową CVE-2026-44756 o CVSS 10.

**Znaczenie:** Web Dispatcher w DMZ i handler sieciowy HANA są osiągalne z sieci, a druga poprawka tej samej klasy błędu wskazuje na niestabilny kod. Okno serwisowe trzeba zaplanować przed freeze świątecznym.
Link: https://www.securityweek.com/sap-patches-critical-flaws-on-december-2026-patch-day/

#### Fortra unieważnia wszystkie licencje Cobalt Strike po incydencie „AI-driven”; wyłączone usługi pocztowe (08.12)
Serwer pobierania jest offline od 30.11. Wersja 4.13.1 odrzuca wszystkie dotychczasowe klucze. Wyłączono też Brand Protection, Suspicious Email Analysis i Cloud Email Protection. Fortra nie ujawnia wektora ataku i nie odpowiada, czy wyciekł kod lub mechanizm licencjonowania.
**Znaczenie:** Jeśli wyciekł kod lub klucze, należy oczekiwać nowej fali „czystych” beaconów u grup ransomware i aktualizacji sygnatur EDR/NDR. Klienci Fortra Cloud Email Protection muszą zapewnić zapasową filtrację poczty.
Link: https://www.theregister.com/security/2026/12/08/fortra-pulls-cobalt-strike-licenses-after-suspected-ai-powered-intrusion/5315353

#### Transnet (RPA): malware zatrzymał 5 terminali kontenerowych w Durbanie, ogłoszono force majeure (04–08.12)
Serwery odizolowano, a system TOS Navis był offline. Terminale wracają po dwa naraz, a sąsiedni Durban Gateway Terminal ma zaległość ok. 17,2 dnia w obsłudze statków. To powtórka po ataku ransomware z 2021 r.
**Znaczenie:** Pojedynczy TOS bez trybu degraded i offline’owych procedur awaryjnych zatrzymuje infrastrukturę krytyczną na tygodnie. To ten sam wzorzec co w LG Energy Solution (sekcja Newsletters).
Link: https://www.securityweek.com/south-africas-ports-operator-races-to-restore-container-terminal-operations-after-cyberattack/

#### Aktualizacja Woolworths: aktywność atakującego „w kolejnych systemach”, wyłączenie e-commerce w AU/NZ (08.12)
Nowy element: 08.12 grupa wyłączyła sklepy online w Australii i Nowej Zelandii, MilkRun i Big W, a BWS wstrzymało zamówienia. Wcześniej, 07.12, dane pojawiły się w ofercie sprzedaży.
**Znaczenie:** Lateral movement wykryty po ujawnieniu wycieku wymusił kontrolowany kill switch kanałów online. Progi takiej decyzji warto mieć zdefiniowane w runbooku przed incydentem.
Link: https://www.theregister.com/security/2026/12/08/supermarket-chain-takes-itself-offline-after-seeing-criminal-activity-across-additional-systems/5315202

#### Nestlé: dwie grupy twierdzą, że wyeksportowały katalog Entra ID (ok. 988 tys. rekordów) (05–08.12)
Grupa Emperador żąda 80 mln USD do 26.12 i twierdzi, że ma 51 GB danych: rekordy pracowników, ponad 138 tys. zdjęć dokumentów tożsamości i dane NestPay. The Cabal opublikował próbkę ok. 987 tys. rekordów. Obie grupy wskazują Entra jako źródło. Nestlé prowadzi dochodzenie i nie stwierdza wpływu na operacje.
**Znaczenie:** To kolejny masowy eksport katalogu przez uprawnienia Graph. Warto audytować aplikacje z `Directory.Read.All` i `User.Read.All`, alertować na masowe enumeracje Graph i powiązać to z ryzykiem Entra Connect (CVE-2026-20961).
Link: https://www.securityweek.com/nestle-investigating-potential-cyberattack-as-hackers-claim-data-theft/

#### OpenWrt skraca wsparcie bezpieczeństwa do bieżącego wydania major (08–09.12)
Każde wydanie major będzie wspierane tylko do premiery następnego. Wcześniej obowiązywał co najmniej rok lub 6 miesięcy po kolejnym wydaniu. Dziś wspierana jest tylko wersja 25.12, a następna ma wyjść w lutym 2027 r.
**Znaczenie:** Dotyczy flot CPE operatorów i integratorów (white-label, prplOS). Albo utrzymają własne LTS z backportami, albo skrócą cykl aktualizacji floty, co podnosi TCO urządzeń brzegowych.
Link: https://www.theregister.com/security/2026/12/09/openwrt-shrinks-security-support-window-citing-its-small-and-part-time-team/5315472

## Raport AI-ML

### Biznes

#### Samsung kupuje Modexus (chłodzenie powietrzem i cieczą dla AI DC) za ok. 14,5 mld USD – największa akwizycja w historii grupy (08–09.12)
Samsung przejmuje 100% Modexus Solutions po 267,35 USD za akcję, z premią ok. 33–38% (wycena LSEG przed ogłoszeniem: 10,88 mld USD). Modexus ma 29 zakładów w 10 krajach i obsługuje północnoamerykańskich hyperscalerów. Na Investor Day prognozował wzrost przychodów o 40–55% rocznie w latach 2027–2029, z czego 60–80% ma pochodzić z DC. Spółka będzie działać jako zależna, podobnie jak przejęta wcześniej FläktGroup. Zamknięcie transakcji planowane jest na połowę 2027 r.
**Analiza:** To konsolidacja łańcucha CDU/HVAC pod producentem pamięci i elektroniki. Daje Samsungowi możliwość sprzedaży pakietów HBM + serwer + chłodzenie i zmniejsza konkurencję dostawców CDU w okresie przejścia na szafy 200+ kW (Vera Rubin, Kyber). Dla capacity planningu 2027–2028 to ryzyko integracyjne (zmiana priorytetów dostaw, ceny) i argument za dwoma kwalifikowanymi dostawcami CDU w specyfikacji DC.
Link: https://www.cnbc.com/2026/12/09/samsung-modexus-data-center-ai-cooling-.html

#### TACC Sagebrush: inferencja naukowa na SambaNova SN40L zamiast GPU (08.12)
Za ok. 5 mln USD z NSF (ok. 3,5 mln USD na sprzęt) TACC dokupuje 2× SN40L-16, łącznie 96 RDU. Każde gniazdo ma 520 MB SRAM, 64 GB HBM3 i 1,5 TB DDR5. Podmiana modelu trwa kilkadziesiąt sekund, wobec ok. 40 minut przeładowania dużego modelu na GPU. Szacunek autora (nie TACC): ok. 105 USD za TFLOPS FP16 wobec 11–30 USD dla B200.
**Analiza:** Przy wielu rotowanych modelach na wspólnej puli (wielu użytkowników, długi ogon modeli) liczy się czas swapu i pojemność pamięci, a nie koszt FLOP. To argument za heterogenicznymi pulami inferencyjnymi zamiast jednorodnych farm GPU. Ryzyka: lock-in w kompilatorze SambaNova i ograniczona lista wspieranych architektur modeli.
Link: https://www.nextplatform.com/hpc/2026/12/08/taccs-sagebrush-cluster-is-all-about-flexible-ai-inference-for-science/5315381

#### Ceres: 65 mln USD Series A na fotoniczny procesor macierzowy do inferencji (08.12)
Rundę prowadzi Maverick Silicon, uczestniczą Sequoia i Micron. Układ to macierz fotoniczna 256×256 z detekcją koherentną. Firma deklaruje 250 TOPS/W, 50 TOPS/mm² i 84 POPS szczytowo (bez niezależnej weryfikacji). Demonstracja z działającym LLM planowana jest na OFC w marcu 2027 r.
**Analiza:** To fotonika obliczeniowa, a nie interconnect. Realnymi ograniczeniami są precyzja analogowa, koszt konwersji ADC/DAC i przepustowość pamięci. Dla planowania mocy przed 2028 r. nie ma znaczenia, a udział Microna sygnalizuje zainteresowanie architekturami near-memory.
Link: https://www.unite.ai/ceres-announces-65m-series-a-to-commercialize-photonic-ai-chips/

### Technologia

#### vLLM v0.35.0: CUDA 13.2.1 i ROCm 10.1 domyślnie, kolejna seria zmian łamiących zgodność (08.12)
Wydanie zawiera 1 709 commitów od 571 autorów. Obrazy Docker przechodzą na CUDA 13.2.1, ROCm 10.1 i Pythona 3.14. Deklarowane zyski: GLM-5.3-Flash na GB300 +27% przepustowości E2E, MiniMax-M3.1-Flash +32–33% decode przy concurrency 1, Qwen4Exp FP8 na Blackwell 2,63× w decode/verify. Wydanie ma 24 poprawki bezpieczeństwa (m.in. wskaźniki CUDA int64, auth middleware). Usunięto Mamba1, backend lm-format-enforcer oraz flagi `--mamba-cache-mode`, `--log-config-file` i `--disable-cascade-attn`. LoRA dla embedding/lm_head jest teraz opt-in. grpc_server, api_server, run_batch i TorchAO mają zniknąć w v0.37.
**Analiza:** To trzecie z rzędu wydanie łamiące zgodność (v0.33 porzuciło CUDA 12.9, v0.34 usunęło Model Runner V1). Pinowanie obrazu, testy regresji przepustowości i jakości (logprobs) oraz kanarki są obowiązkowe. Przejście na ROCm 10.1 zmienia matrycę sterownik/firmware dla floty MI3xx. Zapowiedziane usunięcie `api_server` wymaga zaplanowania migracji frontów OpenAI-compatible.
Link: https://github.com/vllm-project/vllm/releases

#### Amazon Ergo na Vera Rubin NVL72: do 89,5 tys. tok/s na GPU wobec 58,5 tys. na GB300 (NVIDIA, 08.12)
Nowy element wobec wcześniejszych wpisów o Ergo: liczby wydajności na sprzęcie NVIDII. Ergo ma 1,1T parametrów, 55B aktywnych i 256 ekspertów (8 + 1 współdzielony). 3 z 4 warstw używają sliding window 512 tokenów, więc pełny KV cache trzyma tylko 16 warstw. Na trace’ach agentowych SemiAnalysis AgentX VR NVL72 osiąga ok. 6,5 mln tok/s na system. Przy tej samej szybkości na użytkownika VR daje do 10× przepustowości na GPU i ok. 6× tokenów na dolara (szacunek NVIDII). Stos to SGLang + Dynamo (routing świadomy KV, dezagregacja) + MegaMoE.
**Analiza:** Przy maksymalnej przepustowości przewaga VR to tylko ok. 1,5×, a duża różnica pojawia się dopiero przy wysokiej interaktywności (agentowe SLO tok/s na użytkownika). Przy wyborze GB300 lub VR dla agentów kodujących trzeba więc modelować koszt przy docelowym SLO, a nie przy szczytowym throughput. Publikacja nie podaje liczb TTFT/TPOT w ms, co ogranicza ich wartość dla planowania.
Link: https://developer.nvidia.com/blog/scale-coding-agents-with-amazon-ergo-on-nvidia-vera-rubin-and-nvidia-blackwell/

#### NVIDIA Health Validation: wersjonowany katalog kontroli zdrowia węzła GPU z werdyktem NodeVerdict (08.12)
Narzędzie to pasywny CLI w Go (repo dsx-ai-factory/health-validation). Sprawdza GPU/CPU, NVLink, Xid z journala (np. Xid 149), przerwy łączy RDMA mlx5 oraz power, pstate i throttling (wymaga DCGM 4). Wynik ma postać NodeVerdict (schemat v0.4) z poziomami PASS/INFO/WARNING/CRITICAL/UNKNOWN i rekomendowaną sekwencją remediacji (reset_gpu → service_required → drain), której narzędzie samo nie wykonuje. Walidacja objęła GB200, a GB300 eksperymentalnie.
**Analiza:** Narzędzie ujednolica progi między provisioningiem, prologiem/epilogiem Slurm i powrotem węzła z naprawy, co przy tysiącach węzłów zmniejsza liczbę jobów zabitych przez zdegradowane GPU. Failure mode: kod wyjścia 0 przy WARNING i przy pominiętych kontrolach może wpuścić zły węzeł do dużego joba. Polityka admission musi więc sama wymagać listy wykonanych kontroli.
Link: https://developer.nvidia.com/blog/evaluating-gpu-node-health-in-ai-factories-with-nvidia-health-validation/

#### Google: Splash Attention na Ironwood (TPU v7x) w czystym JAX/XLA szybsze od ręcznego kernela (08.12)
Dla MHA causal 4k/4k i 128 głów seria optymalizacji skróciła czas z 8 196 do 2 691 µs, co daje 1,10× względem ręcznego kernela (2 954 µs). Zastosowano fuzję przez `dynamic_slice` w pętli, wymuszony layout ograniczający tasowanie na XLU, wielokrotne buforowanie i specjalizację przekątnej causal. Na 20 konfiguracjach geomean wynosi 0,98× bez strojenia, 1,15× ze strojeniem i do 2,43× dla krótkich i średnich sekwencji.
**Analiza:** Mniejsza zależność od ręcznych kerneli Pallas obniża koszt utrzymania kodu attention na TPU i ułatwia przenośność JAX między generacjami. Parametry (buffering_level, window bounds) wciąż wymagają strojenia per kształt, co trzeba uwzględnić w autotuningu pipeline’u.
Link: https://developers.googleblog.com/optimizing-splash-attention-with-jax-and-xla-on-ironwood-tpu-v7x/

#### Prefix KV cache „layer-first” na Huawei CloudMatrix384: −11,4% P50 TTFT (arXiv 2612.05370, 03.12)
Zmiana układu KV z token-first na layer-first pozwala pobierać KV warstwa po warstwie i nakładać transfer na obliczenia. Zbiorcze SDMA zastąpiono drobnymi load/store AIV przez UnifiedBus. Na 8 NPU (Qwen3-32B, prefiks 6 912 tokenów) P50 warm-start TTFT spada o 11,4%.
**Analiza:** W domenach scale-up z pamięciowo-semantycznym interconnectem (UB, NVLink, CXL) format KV cache staje się parametrem projektowym. Pogarsza to przenośność warstw KV-cache (LMCache, Mooncake) między stosami i zwiększa lock-in.
Link: https://arxiv.org/abs/2612.05370

## euro neocloud

### Nebius

#### BNP Paribas tnie cenę docelową o połowę; moc dla Microsoftu w New Jersey przesunięta na II kw. 2027; aukcje mocy i przedpłaty do 50% (07–08.12)
**Fakty:**
- BNP Paribas obniżył cenę docelową z 399 do 198 USD przy utrzymanej rekomendacji Outperform. Wskazuje lukę finansową 6–11 mld USD i opóźnienia budowy.
- Moc w New Jersey dla Microsoftu jest oczekiwana dopiero w II kw. 2027.
- Cel run-rate 7 mld USD przesunięto z grudnia 2026 na luty 2027.
- Według A. Wołoża Nebius prowadzi aukcje mocy z możliwością wywłaszczenia i żąda od części klientów do 50% przedpłaty.
- Szacunki Wells Fargo: ok. 45 mln USD za MW rocznie przy kontraktach 3–6 mies. wobec ok. 20 mln USD przy 1–3 latach.

**Ocena analityczna:**
- Wykryte sygnały ostrzegawcze: poślizg mocy dla kotwicznego klienta, przesunięcie celu przychodowego, luka finansowa, przeniesienie ryzyka kapitałowego na klientów (przedpłaty) i preemptible capacity jako narzędzie maksymalizacji stawki.
- Ocena ryzyka: **Wysokie**. Ekonomia opiera się na ponad 2× droższym krótkim terminie, a ten segment pierwszy reaguje na spadki cen B300/GB300 i nową podaż spot z USA (patrz sekcja Ryzyka). Dla klientów wywłaszczenie i przedpłata oznaczają ryzyko SLA i ekspozycję kredytową na dostawcę.

Linki: https://theinference.org/article/nebius-auctions-its-gpus-and-asks-for-up-to-half-the-cash-up-front · https://www.ad-hoc-news.de/boerse/news/unternehmensnachrichten/nebius-stock-bnp-paribas-halves-target-to-198-as-prepayments-and-secured-loans-carry-the-2027-build/70656675

### Nscale

#### Macquarie może wypowiedzieć do 256 mln GBP kredytu, jeśli przepisy USA zablokują najem GPU dla ByteDance (Telegraph 06.12)
**Fakty:**
- Linia kredytowa Macquarie do 256 mln GBP (ok. 332 mln USD) jest powiązana z najmem sprzętu Nvidii dla ByteDance w Islandii.
- Bank może zakończyć finansowanie i żądać spłaty, jeśli Nscale nie będzie mógł wynajmować sprzętu ByteDance i nie wprowadzi akceptowalnego klienta zastępczego.
- Pożyczka norweska jest spłacona, islandzka pozostaje aktywna.
- ByteDance dał ok. 73–75% przychodu Nscale w 2025 r.

**Ocena analityczna:**
- Wykryte sygnały ostrzegawcze: klauzula przyspieszenia spłaty zależna od regulacji USA (reguła BIS o zdalnym dostępie, termin 17.02.2027), skrajna koncentracja przychodu, równoległa potrzeba ≥30 mld USD na Monarch przy IPO przesuniętym na 2027 r.
- Ocena ryzyka: **Wysokie**. Kwota jest mała wobec skali planów, ale klauzula tworzy precedens dla finansowania pod zastaw GPU w UE: ryzyko regulacyjne USA przechodzi bezpośrednio na płynność europejskiego operatora w krótkim terminie. Dla klientów to sygnał do sprawdzenia, czy ich moc nie stoi na tym samym zabezpieczeniu.

Link: https://www.resultsense.com/news/2026-12-07-nscale-bytedance-loan-us-export-rules/

## AI for networking

#### „Why Are Service Meshes Slow?”: MeshTrek (eBPF) – czas oczekiwania w proxy to do 88% narzutu w ogonie (arXiv 2612.12038, 07.12)
Narzędzie eBPF mierzy czas oczekiwania (head-of-line blocking) w proxy service mesh. Wait time odpowiada za do 88% narzutu latencji w ogonie i 55% w medianie. Jednolinijkowa zmiana w Envoy obniża medianę o 20%.
**Analiza:** Przed decyzją o migracji na ambient/sidecarless albo akcelerację eBPF trzeba zmierzyć HOL w istniejącym proxy, bo poprawka konfiguracyjna może dać więcej niż zmiana architektury. Ma to znaczenie dla łańcuchów mikroserwisów wokół inferencji (gateway → router → model), gdzie P99 sumuje się przez kolejne hopy.
Link: https://arxiv.org/abs/2612.12038

#### Benchmark LLM dla O-RAN: 40% sukcesu sterowania intencjami u najlepszych modeli lokalnych; drzewo decyzyjne 98,8% w diagnostyce (arXiv 2612.12787, 08.12)
Benchmark ma trzy poziomy:
- L0, wiedza: 450 pytań ORANBench.
- L1, interpretacja stanu: 600 raportów z ns-3/5G-LENA.
- L2, sterowanie intencjami: 240 zadań weryfikowanych w symulatorze.

Najlepsze lokalne modele osiągają 76,4% na L0, 48,3% balanced accuracy na L1 i 40% na L2. Drzewo decyzyjne na KPI ma 98,8% na L1, a modele frontier 97,2% na L1 i 81,3% na L2.
**Analiza:** Małe lokalne LLM nie nadają się do zamkniętej pętli RAN bez walidatora, a klasyczne ML na KPI wygrywa w diagnostyce przy ułamku kosztu inferencji. Wzorzec architektury: ML lub reguły do detekcji, LLM do planu, symulator lub digital twin jako bramka przed wdrożeniem.
Link: https://arxiv.org/abs/2612.12787

#### Agentowe zarządzanie siecią 6G/NTN z checkpointami i rollbackami: 25–29% raportów PASS agenta fałszywych (arXiv 2612.11301, 07.12)
Hierarchiczny system intent-based: agenci działają przez typowane narzędzia, każda zmiana jest checkpointem, a plan przechodzi tylko po kontrolach domenowych i E2E. Odsetek niebezpiecznych przebiegów spada z 25–32% do 11–22%, a zużycie tokenów jest 2,5–3× mniejsze. 25–29% raportów PASS agenta nie potwierdza jednak niezależna wyrocznia. Dostęp przez GEO wydłuża P95 rekonektu z 18 do 65 s.
**Analiza:** Samoraportowanie agenta nie może być kryterium sukcesu zmiany. Potrzebna jest niezależna telemetria (gNMI streaming, stan z digital twin) i transakcyjne rollbacki na poziomie IaC (commit-confirmed, checkpointy). Przy łączach o dużej latencji (NTN) timeouty pętli kontroli trzeba projektować na P95, nie na medianę.
Link: https://arxiv.org/abs/2612.11301

#### flowlint: artefakty ekstraktora w zbiorach NIDS/DDoS – klasyfikatory uczą się sposobu przechwytywania ruchu, nie ataku (arXiv 2612.12931, 08.12)
Linter rozpoznaje z samej tabeli cech rodzinę ekstraktora (CICFlowMeter i pokrewne) i błędy przechwytywania. W 15 z 17 par zbiór–flaga wiersze z błędami korelują z etykietami. W poprawionym CIC-IDS2017 pakiety dłuższe niż ramka Ethernet występują w 99,98% wierszy DoS Hulk/DDoS i tylko w 12,5% wierszy benign, więc jedna kolumna prawie rozdziela klasy.
**Analiza:** Wyniki detektorów DDoS/NIDS opartych na ML raportowane na publicznych benchmarkach są systematycznie zawyżone. Przy zakupie rozwiązań AI-security trzeba wymagać walidacji na własnej telemetrii (sFlow/IPFIX, różne punkty przechwytu z GRO/TSO) i testować odporność na zmianę konfiguracji capture.
Link: https://arxiv.org/abs/2612.12931

#### Krótko: PolicyPolish (LLM edytuje politykę RL dla RMSA w sieciach optycznych) i In-Network PTP na SmartNIC (arXiv, 02.12)
PolicyPolish: LLM modyfikuje wagi wytrenowanej polityki RL do routingu, modulacji i przydziału widma bez ponownego treningu, co obniża prawdopodobieństwo blokady do 43% (NSFNET, JPN48). In-Network PTP: pętla IEEE 1588 przeniesiona do potoku P4 z modułami RTL na FPGA SmartNIC skraca czas przetwarzania PTP u klienta 12 650× i przyspiesza zbieżność do 20,2×.
**Analiza:** Precyzyjny czas w dataplane jest podstawą telemetrii o wysokiej rozdzielczości i harmonogramowania kolektywów w fabricach AI, ale wymaga programowalnych NIC, co oznacza vendor lock-in i dodatkowy łańcuch firmware do utrzymania.
Linki: https://arxiv.org/abs/2612.02938 · https://arxiv.org/abs/2612.04149

## Ryzyka rynku AI/GPU

#### Lambda: Blackstone i Coatue rezygnują z prowadzenia rundy pre-IPO do 4 mld USD (The Information, 08.12)
W październiku oba fundusze miały poprowadzić rundę do 4 mld USD przy wycenie pre-money 14,5 mld USD przed IPO w 2027 r. Teraz Lambda szuka nowych liderów. Backlog wynosi ok. 50 mld USD (wrzesień), z czego ok. 35 mld USD to jeden kontrakt z Anthropic. The Information opisuje szersze problemy neocloudów z kapitałem i odkładane IPO.
**Analiza (FINANSE/POPYT):** Odpływ funduszy crossover przy backlogu skoncentrowanym na jednym kliencie podnosi koszt kapitału i zmusza do finansowania długiem zabezpieczonym kontraktem, jak w CoreWeave. Razem z obniżką prognoz capex neocloudów przez BI o ok. 40% to spójny sygnał zamykania się rynku equity dla drugiego szeregu.
Link: https://www.theinformation.com/articles/blackstone-coatue-passed-lambda-investment-highlighting-wider-neocloud-woes · potwierdzenie: https://dealroom.co/news/180084-blackstone-and-coatue-walk-away-from-lambda-s-4b-pre-ipo-round/

#### Dostawcy Nvidii kierują B300 do DC w USA; GPU zwolnione po najemcach z Chin wracają na rynek (CNBC, 08.12)
OEM-y, dystrybutorzy i neocloudy priorytetyzują wysyłki do klientów w USA. Przykłady to dwa zamówienia serwerów B300 po ok. 75 mln USD z wymogiem dostawy do USA i 5–10 transakcji B300 „tylko USA”. Eksport może wymagać autoryzacji BIS, co trwa miesiącami. GPU przeznaczone dla klientów z Chin wróciły do sprzedaży. Wyjątek obejmuje spółki z amerykańską spółką-matką w Indonezji, Malezji, Singapurze, Tajlandii i Brazylii, pod warunkiem miesięcznego raportowania.
**Analiza (DOSTAWY/EKONOMIKA):** Rynek dzieli się na USA z nową podażą spot (presja na stawki B300/GB300) i resztę świata, w tym UE, z dłuższym lead time i premią za compliance. Dla europejskich zakupów 2027 trzeba założyć dłuższe terminy dostaw i klauzule na wypadek odmowy licencji.
Link: https://www.cnbc.com/2026/12/08/nvidia-chip-sellers-us-data-centers.html

#### Applied Digital: 1,49 mld USD zabezpieczonych obligacji (BB-) pod 150 MW dla Meta; 66% w escrow do czasu umowy na energię (07.12)
Emitent to spółka celowa APLD ComputeCo 4, obligacje senior secured z zapadalnością w 2031 r. i oczekiwanym ratingiem Fitch BB-. Finansują 150 MW w Delta Forge 1 (Luizjana), wynajętym na 15 lat spółce z gwarancją Meta. Ok. 989 mln USD (66,4%) zostaje w escrow do zatwierdzenia umowy na dostawy energii. Potrzebne są nowa podstacja i linia 230 kV.
**Analiza (INFRASTRUKTURA/FINANSE):** Nawet z gwarancją hyperscalera dług projektowy DC jest poniżej ratingu inwestycyjnego, a zgoda na zasilanie staje się warunkiem zawieszającym wypłatę większości środków. Rozbieżność między DC rozpoczętymi a oddanymi rośnie więc przez energię, a nie przez kapitał.
Link: https://coinpaper.com/40054/meta-s-data-center-developer-seeks-1-49-billion-in-debt-financing-as-ai-spending-surges

#### Project Star (Teksas): USA żądają od Korei 7,6 mld USD na elektrownię gazową 6,5 GW dla kampusu DC (08.12)
Elektrownia combined-cycle 6,5 GW w Encinal ma kosztować 22,3 mld USD. Deweloperzy to Related Companies i NextEra, a na kampusie powstanie 8 budynków DC z nieujawnionymi najemcami. To drugie wezwanie kapitałowe z koreańskiego pakietu inwestycyjnego 350 mld USD; pierwsza transza 2,4 mld USD trafiła 01.10. Termin płatności to 22.12.
**Analiza (INFRASTRUKTURA):** Zasilanie AI DC w USA zaczyna być finansowane z międzypaństwowych porozumień handlowych. Opóźnienie decyzji Seulu przenosi ryzyko na harmonogram kampusu, a 6,5 GW gazu wiąże jego koszt z cenami gazu i przyszłą regulacją emisji.
Link: https://thenextweb.com/news/us-korea-7-6bn-texas-ai-power-plant

#### Megaport wstrzymuje obrót akcjami po incydencie bezpieczeństwa w Latitude.sh (bare metal i GPU) (08.12)
Latitude.sh ma ponad 7 700 serwerów, w tym klastry Nvidia, i ponad 1 150 klientów. Dostęp do VM zawieszono, aktywne serwery bare metal działały, a klientów poproszono o zmianę haseł. Kurs Megaport spadł do −15,6% przed wstrzymaniem obrotu na ASX. Megaport jest jednym z 8 partnerów Nvidii w programie 2 GW w Australii.
**Analiza (POPYT/RETENCJA):** To drugi w ciągu tygodnia incydent u dostawcy GPU-cloud po NHN Cloud. Ryzyko operacyjne mniejszych chmur GPU zaczyna być wyceniane przez rynek i będzie wpływać na retencję klientów enterprise. W due diligence trzeba sprawdzać separację płaszczyzny zarządzania od hostów bare metal i procedury czyszczenia firmware między najemcami.
Link: https://thenextweb.com/news/megaport-trading-halt-latitude-security-incident

#### Aktualizacja Megaspeed: superseding indictment w SDNY i rozbieżność dat „no sell” w Nvidii (08.12)
Nowy element: oskarżenie rozszerzono o Shuwei „Sama” Shao (zbieg), szefa firmy produkującej komponenty do chińskich systemów rakietowych i radarowych, który miał finansować zakupy ponad 1 000 serwerów B200/H200. DOJ i Commerce datują wpisanie Megaspeed na wewnętrzną listę „no sell” Nvidii na czerwiec 2025 r., a radca Nvidii zeznał, że nastąpiło to w październiku 2025 r.
**Analiza:** Rozbieżność dotyczy wprost kontroli wewnętrznej, którą Nvidia wskazała jako istotną słabość przy spóźnionym 10-Q. Zwiększa to ryzyko korekt ujawnień i dalszych ograniczeń w kanale dystrybucji w Azji.
Link: https://www.cnbc.com/2026/12/08/nvidia-china-chips-ceo-doj.html

#### Giorgetti (MF Włoch) porównuje dług tech na AI do 2008 r.; rekordowe 1,88 bln USD emisji IG w USA (07–08.12)
Według LSEG emisje obligacji IG w USA w 2026 r. sięgnęły rekordowych 1,88 bln USD. Alphabet, Amazon, Meta, Microsoft i Oracle mniej więcej podwoili dług w 5 lat. Nikkei szacuje dodatkowo ok. 1,65 bln USD długu związanego z AI poza bilansem (SPV, leasingi).
**Analiza (FINANSE):** Dług pozabilansowy (struktury typu Hyperion, SPV jak APLD ComputeCo 4) to największa niewiadoma przy ocenie relacji capex do FCF hyperscalerów. Kolejne ostrzeżenia ministrów UE zwiększają szansę na wymogi ujawnień, które mogą podnieść koszt tej formy finansowania.
Link: https://thenextweb.com/news/giorgetti-tech-debt-2008-crisis

## Newsletters summary

#### LG Energy Solution: atak zatrzymał produkcję we wszystkich 15 fabrykach; odcięcie sieci w 2,5 h (TLDR IT / TLDR InfoSec)
Włamanie wykryto wcześnie rano 06.12. Firma odcięła sieci w ok. 2,5 godziny, co zatrzymało produkcję we wszystkich zakładach w Korei i za granicą, po raz pierwszy w historii spółki. Do popołudnia 07.12 (czasu koreańskiego) produkcję wznowiło 7 zakładów, pozostałe czekały na kontrole bezpieczeństwa. Przypadek pokazuje typowy kompromis: szybka izolacja ogranicza rozprzestrzenianie się ataku, ale przy płaskiej zależności OT od IT (MES, ERP, AD) zatrzymuje całą produkcję. Dla dostawców ogniw do magazynów energii BESS przy DC to również ryzyko dla łańcucha dostaw.
Link: https://www.theregister.com/cyber-crime/2026/12/07/lg-battery-biz-pulls-plug-on-factories-worldwide-after-cyberattack/5314932

#### Stacja dokująca Lenovo ThinkPad Hybrid USB-C: niepodpisany firmware i tryb produkcyjny mostka Infineon CY7C65210 dają trwały implant HID (TLDR InfoSec)
InfoGuard pokazał, że każdy, kto może wysłać do stacji transfery kontrolne USB, może zapisać i wykonać kod w SRAM mostka USB-serial przez nieuwierzytelniony tryb produkcyjny. Bez flashowania firmware’u stacja staje się fałszywą klawiaturą HID, która wpisuje polecenia na każdy laptop podłączony później. Do ujawnienia 05.12 Lenovo i Infineon nie wydali poprawki. Najbardziej narażone są stanowiska hot-desk ze wspólnymi stacjami. Detekcja: alert na zmianę VID/PID stacji na 04b4:00fa lub 04b4:5218 oraz device control blokujący nieoczekiwane urządzenia HID.
Link: https://labs.infoguard.ch/posts/lenovo_docking_station_persistence/

#### Google Formbox: SSTI w szablonach Django → RCE na www.google.com i konto serwisowe z 58 uprawnieniami (TLDR InfoSec)
Formbox kompilował odpowiedzi formularzy jako szablony Django. Badacz odczytał pliki, wyciągnął poświadczenie Datastore przez garbage collector, a zapis pozwolił mu wstawić definicję formularza przechodzącą przez `eval`. Efekt: RCE i dostęp do konta serwisowego GCP z 58 uprawnieniami. Google naprawił błąd (bounty 75 tys. USD, 15.10). Wniosek dla architektury: dane użytkownika renderowane przez silnik szablonów plus szerokie konto serwisowe procesu dają pełne przejęcie od jednej luki. Ten sam wzorzec występuje w wewnętrznych platformach low-code.
Link: https://simonkoeck.com/writeups/google-formbox-django-template-rce

#### Mixpanel: włamanie przez lukę w uploadzie mediów; wszystkie dotychczasowe sekrety API, konta serwisowe i OAuth unieważnione (TLDR InfoSec)
Włamanie trwało od 26.11, wykryto je 30.11, a poprawkę wdrożono 01.12. Mixpanel unieważnił wszystkie sekrety API sprzed incydentu, konta serwisowe export/query oraz dostęp OAuth aplikacji trzecich. Starych poświadczeń nie przywróci, więc integracje wymagają nowych kluczy. Skala wycieku danych nie jest ujawniona. Skutek operacyjny: joby ETL i reverse-ETL korzystające z API eksportu przestały działać i wymagają ręcznej rekonfiguracji. Warto przy tym przenieść sekrety ze zmiennych środowiskowych CI do vaulta.
Link: https://www.securityweek.com/mixpanel-resets-credentials-in-response-to-cyberattack/

#### vLLM sleep mode: pamięć zatrzymana w czasie uśpienia spada z 16 730 MiB do 3 MiB na GPU dzięki CUDA checkpoint (TLDR AI)
Przy colocated RL vLLM zasypia między rolloutami, żeby trener mógł użyć tych samych GPU. vLLM, NVIDIA i Alibaba Cloud zmniejszyli zatrzymaną pamięć w trzech krokach. (1) Procesy API server nie tworzą już kontekstów CUDA, a kopie wag trzymane są w przypiętej pamięci hosta (do 4 887 MiB). (2) `CUDACheckpointExecutor` kopiuje resztę pamięci GPU do RAM hosta i przywraca ją pod tymi samymi adresami, więc przechwycone CUDA graphs pozostają ważne (3 MiB stanu sterownika). (3) Na Grace usunięto rezydualne 128 MiB na proces (`uvm_disable_sam_migration=1`). Wake trwa 2–7 s zamiast 135–350 s restartu z ładowaniem wag i przechwytywaniem grafów. Trener 46B FSDP2 zyskuje 6–7% tokenów/s na GPU, bo mieści większy micro-batch. Ograniczenia: na main działa tylko single-node TP bez EP na sterowniku 610. Multi-node (IB/RoCE, MNNVL) wymaga gałęzi deweloperskiej NCCL z `NCCL_SUSPEND_GPU` i sterownika r620 (poprawka utraty subskrypcji IMEX). Pierwszy wake pod presją pamięci hosta może trwać ok. 17 s, więc RAM hosta trzeba planować na pełną kopię HBM.
Link: https://vllm.ai/blog/2026-12-07-sleep-whole-gpu

#### Interoperable Context: OpenAI, Microsoft, NVIDIA i Notion deklarują przenośność skills, pluginów i instrukcji agentów (TLDR IT / TLDR AI)
Deklaracja zobowiązuje do adopcji i rozszerzania istniejących formatów (MCP, AGENTS.md, Agent Skills, Agent Plugins) zamiast budowania zamkniętych odpowiedników. Dla architektury platform agentowych to sygnał, że kontekst i narzędzia warto trzymać w formatach otwartych, a nie w konfiguracji konkretnego vendora. Ryzyko: przenośne skills i pluginy to również przenośny wektor supply chain, który w ostatnich tygodniach wykorzystywały kampanie TrojanPony i MIOU.
Link: https://interoperable-context.org/letter

#### Hugging Face Container Repos: rejestr OCI na backendzie Xet z deduplikacją warstw (TLDR IT)
Nowy typ repozytorium na Hubie obsługuje obrazy Docker/OCI przez standardowych klientów OCI. Zalecany CLI `hf containers` przechowuje warstwy bez kompresji, co pozwala Xet deduplikować je na poziomie chunków. Dla obrazów inferencyjnych z dużymi, wspólnymi warstwami (CUDA, PyTorch, wagi) to potencjalnie znaczne oszczędności transferu i storage przy cold-startach. Trzeba jednak sprawdzić zgodność z politykami podpisu (cosign/Notation) i skanowania obrazów.
Link: https://huggingface.co/docs/hub/containers

#### Gemini w produkcji: wywołania bez streamingu mogą podwoić rozliczane tokeny wejścia (TLDR IT)
Analiza logów produkcyjnych z X–XII 2026: wywołania API bez streamingu przy długich odpowiedziach wykonują „continuation hops”, w których ponownie rozliczany jest cały kontekst wejściowy. Modele Gemini 4 zużywają też znacząco więcej tokenów na PDF-y. Implicit caching zależy od konkretnych ustawień i wzorców zapytań wyszukiwania. Po podwyżce cen Gemini 4 Carbon/Argon (opisanej 08.12) są to istotne pozycje w modelu kosztów i warto je zmierzyć przed migracją obciążeń.
Link: https://gonzoml.substack.com/p/gemini-in-production-what-actually

#### Netprasówka 34/26: BGPKit o RETN – zależność globalnego routingu od AS9002 jest mniejsza, niż sugerują kolektory
Analiza BGP dla RETN (AS9002): 12 własnych prefiksów, 3 079 sąsiednich ASN, w tym 16 upstreamów i ok. 1 152 klientów. 82% prefiksów widocznych przez AS9002 to artefakt pełnych tablic wysyłanych do siedmiu kolektorów. Tylko przez RETN osiągalnych jest 3 119 prefiksów (0,23%), z czego 651 to głównie /29 Lumena, prawie wszystkie pokryte mniej specyficznymi trasami z pominięciem RETN. 26,1% przenoszonych prefiksów pochodzi z USA (AWS, Cloudflare, GCP, Oracle), a 6 z 8 głównych upstreamów jest zarejestrowanych w USA. Nowy element wobec wcześniejszych wpisów: ilościowo wpływ na osiągalność jest marginalny. Realne ryzyko to zerwane sesje z sieciami z USA niezależnie od lokalizacji (np. AS32934) oraz decyzje operatorów IX i kolokacji z kapitałem USA w UE.
Link: https://bgpkit.com/blog/retn-us-exclusion-2026-12-01/

#### Netprasówka 34/26: serwery A-brandów – producenci podnoszą cenę po złożeniu zamówienia o 25–45% z powodu DRAM
Autor opisuje praktykę Dell, HPE i Lenovo: przy rosnących cenach DRAM zamówienia są przeceniane już po złożeniu, nawet o 25–45%. Przykładem jest spór sądowy XTX Markets z Dellem o dopłatę, mimo że XTX zapłacił wcześniej za gwarancję ceny. Wniosek dla zakupów: w kontraktach na 2027 r. potrzebne są twarde klauzule cenowe z karą umowną, a w capacity planningu bufor kosztowy na pamięć. Warto też rozważyć ponowne użycie DDR4 (np. przez CXL).
Link: https://www.linkedin.com/pulse/po-co-mi-a-brandy-skoro-cen%C4%99-serwera-poznam-dopiero-przy-nogalski-zqd4f/

#### Netprasówka 34/26: GÉANT – migracja z Juniper na Nokia z równoległą budową platformy automatyzacji (Workflow Orchestrator + Ansible)
Wystąpienie z Network Automation Forum: wymiana platformy sprzętowej w paneuropejskim backbone NREN połączona z wdrożeniem orkiestratora workflow jako źródła prawdy dla usług. To praktyczny wzorzec ograniczania vendor lock-inu: model usług i workflow niezależne od NOS, a sterowniki wymienne.
Link: https://www.youtube.com/watch?v=UlbrvLODuNg

## Implikacje praktyczne

1. **Łańcuch dostaw IaC jako ryzyko pierwszego rzędu.** Incydent HashiCorp pokazuje, że podpis wydania nie wystarcza, gdy wyciekną klucze podpisu. W horyzoncie 3–5 lat należy utrzymywać wewnętrzny mirror providerów i obrazów (Terraform, Vault, kontenery inferencyjne) z wymuszonym lockfile, atestacjami SLSA/provenance i niezależną weryfikacją, a auto-upgrade traktować jako kontrolowaną zmianę z kanarkiem.
2. **Kontrakty GPU z dostawcami drugiego szeregu wymagają zabezpieczeń kredytowych i regulacyjnych.** Przedpłaty do 50% i moc z wywłaszczeniem (Nebius), klauzule przyspieszenia spłaty zależne od regulacji USA (Nscale/Macquarie) oraz zamknięty rynek equity (Lambda) oznaczają, że klient finansuje ryzyko dostawcy. Potrzebne są escrow lub gwarancje bankowe zamiast przedpłat, prawo do przeniesienia obciążeń, SLA bez preempcji i plan wyjścia z danymi i checkpointami w neutralnym storage.
3. **Planowanie mocy inferencyjnej według SLO, nie szczytowego throughput.** Dane Ergo na VR i GB300 (1,5× w szczycie, do 10× przy wysokiej interaktywności) oraz TACC Sagebrush (szybki swap modeli na RDU) wskazują na heterogeniczne pule: GPU nowej generacji dla interaktywnych agentów, architektury z dużą pamięcią dla wielu rotowanych modeli i starsze GPU dla zadań batch. Model kosztów musi uwzględniać tok/s na użytkownika, czas swapu i pojemność RAM hosta (CUDA checkpoint w vLLM wymaga RAM na pełną kopię HBM).
4. **Regulacja chmury w UE zmienia ekonomię multi-cloud, ale z opóźnieniem.** Status gatekeepera DMA dla AWS i Azure może po 2027 r. obniżyć koszty wyjścia (egress, interoperacyjność, licencje). Odwołania sądowe przesuną to jednak o lata, więc architektura exit powinna już teraz opierać się na otwartych formatach (OCI, Iceberg, MCP/Agent Skills), a nie liczyć na egzekucję DMA.
5. **Zarządzanie podatnościami musi przejść na model ryzyka.** Ponad 1 300 CVE w jednym Patch Tuesday, dwie luki CVSS 10 u SAP, Ivanti vTM na brzegu sieci, skrócone wsparcie OpenWrt i stała ekspozycja Entra Connect wymagają triage’u opartego na KEV, EPSS i rzeczywistej ekspozycji. Potrzebne są też odcięte płaszczyzny zarządzania (ADC, hypervisory GPU) i budżet na własne LTS dla urządzeń brzegowych.

## Trend tygodnia

Rynek infrastruktury AI coraz wyraźniej dzieli się na warstwę z dostępem do taniego, długoterminowego kapitału (hyperscalerzy, projekty z gwarancją Meta lub Microsoft) i warstwę neocloudów finansujących się kosztem klientów i krótkoterminowych stawek. Rezygnacja Blackstone i Coatue z rundy Lambdy, przedpłaty w Nebius i klauzule regulacyjne w kredycie Nscale to trzy przejawy tego samego procesu w ciągu 48 godzin. Jednocześnie ograniczeniem przestaje być kapitał, a staje się energia i regulacja: escrow APLD zależy od umowy na energię, Project Star od wpłat z Korei, a eksport B300 poza USA od licencji BIS. W warstwie technologicznej wydajność coraz częściej wynika z oprogramowania i organizacji pamięci (sleep vLLM z CUDA checkpoint, layer-first KV cache, Splash Attention w XLA, stos SGLang + Dynamo) bardziej niż z samego sprzętu, co nagradza zespoły z dojrzałym MLOps. Bezpieczeństwo coraz częściej uderza w łańcuch dostaw i płaszczyzny kontrolne: konta botów w CI, Entra Connect, ADC, panele chmur GPU, a ataki prowadzone z pomocą AI (Fortra/Cobalt Strike) skracają czas od luki do incydentu. Po stronie sieci badania potwierdzają, że agenci LLM wymagają niezależnej weryfikacji, bo ich samoraporty są w ok. 25% fałszywe, a klasyczne ML wygrywa w diagnostyce.

## To obserwować

- **Rotacja kluczy HashiCorp:** oficjalny komunikat o wymianie kluczy podpisu, nowe fingerprinty GPG i wznowienie wydań providerów Terraform i Vault.
- **Spóźnione 10-Q Nvidii:** treść opisu słabości kontroli wewnętrznej i dat „no sell” dla Megaspeed; ewentualne korekty segmentów geograficznych (Singapur).
- **Nebius:** realizacja mocy w New Jersey (II kw. 2027), dalsze sygnały o przedpłatach i preempcji, spread obligacji i warunki nowych kredytów zabezpieczonych.
- **Stawki B300/GB300 w USA i UE:** indeksy (SemiAnalysis, Platts) po powrocie do sprzedaży GPU zwolnionych po klientach z Chin oraz różnica stawek między USA a UE jako miara premii compliance.
- **Obowiązki DMA dla AWS i Azure:** zakres (egress, interoperacyjność, licencje) i harmonogram odwołań, a także wynik trzeciego dochodzenia KE w sprawie chmury.
