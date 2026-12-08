# Raport Zbiorczy IT – 2026-12-08

Zakres: od edycji 2026-12-07 do 2026-12-08 07:30 Europe/Warsaw, z uzupełnieniem kilku faktów z 04–07.12, których nie ma w rejestrze (edycje 01–07.12). Powtórzonych faktów nie podajemy, a aktualizacje opisują wyłącznie nowy element. Ze źródeł obowiązkowych: SemiAnalysis i NVIDIA Technical Blog nie mają nowych wpisów po 04.12. Kanały HPCwire i newsroom Gartnera zwróciły 403 (szczegóły na końcu).

## Raport technologiczny

### Technologia

#### NHN Cloud (Korea): włamanie na hypervisor przez luki w sterowniku GPU NVIDIA, region Gwangju (komunikat 06.12, pierwsza próba 29.11)
NHN Cloud potwierdził nieautoryzowany dostęp i instalację malware w kontenerach w regionie Gwangju. Przyczyną były podatności sterownika GPU NVIDIA. Ślady komunikacji wychodzącej pochodzą z części instancji klientów działających na przejętym hypervisorze. Dostawca zablokował IP atakujących (84.32.70[.]155, 66.165.226[.]43) i wyłączył API nadużytego narzędzia zarządczego. Odizolował też węzły i unieważnił uprawnienia, które mogły wyciec. API we wszystkich regionach przywrócono 07.12 o 09:00 KST. Nie wiadomo, które CVE wykorzystano. Kandydatami jest pięć luk wysokiej wagi z biuletynu NVIDIA z 30.09 (CVE-2026-47503, -47496, -47597, -47591, -47501). Wycieku danych osobowych na razie nie potwierdzono. NHN Cloud ma ponad 7 200 klientów, m.in. Bank of Korea, Coupang i instytucje rządowe. Osobno 04.12 atak DDoS zakłócił region KR2.

**Znaczenie:** To pierwszy publicznie opisany przypadek, w którym sterownik GPU okazał się słabym punktem izolacji tenantów w chmurze GPU. W modelach z passthrough, vGPU i kontenerami z dostępem do `/dev/nvidia*` kod sterownika działa w jądrze hosta, więc luka w nim daje ucieczkę do hosta. Tempo łatania sterowników GPU (często wstrzymywanego ze względu na zgodność CUDA i NCCL) staje się parametrem SLA bezpieczeństwa. Przy zakupie mocy GPU trzeba wymagać deklarowanego czasu wdrożenia biuletynów NVIDIA. W multi-tenant warto preferować pełne VM z IOMMU zamiast współdzielonego jądra. Należy też przejrzeć logi pod kątem podanych IOC.
Źródło: [BleepingComputer](https://www.bleepingcomputer.com/news/security/hackers-exploit-nvidia-driver-flaws-in-nhn-cloud-hypervisor-breach/)

#### TeamViewer: łańcuch RCE o maksymalnej wadze, CVE-2026-125690 (ostrzeżenie 07.12)
Łańcuch dotyczy TeamViewer Remote, Tensor i ONE. Wykonanie kodu jest zdalne, nie wymaga uwierzytelnienia ani interakcji użytkownika, a złożoność ataku jest niska. Szczegółów technicznych ani numerów poprawionych wersji nie opublikowano, zalecenie brzmi: „aktualizuj do najnowszej”. Mitygacja po stronie serwera TeamViewer sprawia, że podatne urządzenia przyjmują połączenia tylko od partnerów, którzy łączyli się z nimi wcześniej. Producent zaznacza, że to nie zastępuje poprawki, i radzi zatrzymać usługę tam, gdzie nie da się jej załatać. PoC ani eksploatacji na razie nie odnotowano.

**Znaczenie:** TeamViewer to typowy wektor wejścia ransomware przez MSP. Mitygacja oparta na historii połączeń nie chroni przed atakującym, który przejął już stację serwisanta lub konto partnera. Trzeba zinwentaryzować instalacje (także portable i niezarządzane) i wymusić aktualizację przez MDM lub RMM. Na brzegu warto ograniczyć ruch do infrastruktury TeamViewer tylko dla zarządzanych hostów.
Źródło: [BleepingComputer](https://www.bleepingcomputer.com/news/security/teamviewer-urges-customers-to-patch-max-severity-rce-chain/)

#### Aktualizacja – Exchange SE CVE-2026-145693 w CISA KEV (07.12)
Nowy element: CISA dodała zero-day XSS w OWA do katalogu KEV 07.12. Była to jedyna pozycja tego dnia. Według źródeł wtórnych termin dla agencji federalnych to 10.12. CISA każe wdrożyć i zweryfikować mitygację M2 Microsoftu oraz nie korzystać z trybu IE. Poprawka nadal nie istnieje. Pierwszą okazją jest dzisiejszy Patch Tuesday (08.12, ok. 19:00 czasu polskiego).
Źródło: [CISA](https://www.cisa.gov/news-events/alerts/2026/12/07/cisa-adds-one-known-exploited-vulnerability-catalog)

#### Zimbra 10.1.x: pięć z dziewięciu luk zgłoszonych przez Rapid7 nadal bez poprawki; delegacja `loginAs` przetrwa reset hasła (04.12)
Główna luka to CVE-2026-137843 (CVSS 8,1). Skrypt wykonany w webmailu ofiary nadaje kontu atakującego prawo `loginAs`. Prawo to przetrwa zmianę hasła i unieważnienie sesji, a w widoku Delegates w interfejsie Classic go nie widać. Wersja 10.1.20 zablokowała główną ścieżkę, ale starsza ścieżka żądania nadal działa. Bez poprawki pozostają też stored XSS w Classic Scheduler (CVE-2026-93648, CVSS 9,3) i zero-click fałszowanie iCalendar (CVE-2026-93627/-28/-29). Podatne są wersje 10.1.0–10.1.21, a 10.1.22 tych luk nie naprawia. PoC jest publiczny.

**Znaczenie:** Ten mechanizm utrwalenia dostępu działa poza warstwą uwierzytelniania, więc standardowa reakcja na incydent (reset hasła, wylogowanie sesji) go nie usuwa. Na każdej skrzynce trzeba zaudytować ACL `loginAs` (`zmmailbox getFolderGrant`/`zmprov`) i monitorować ich zmiany.
Źródło: [The Hacker News](https://thehackernews.com/2026/12/new-unpatched-zimbra-flaw-lets-hackers.html)

#### NSA rozważa ograniczenia badań kryptoanalitycznych z użyciem AI: poświadczenia bezpieczeństwa, limity dla użytkowników komercyjnych, „first look” (Reuters 06.12, NATO 07.12)
Propozycje NSA przedstawione laboratoriom AI obejmują trzy elementy:
- wymóg poświadczeń bezpieczeństwa dla wrażliwych prac kryptograficznych;
- ograniczenie, w jakim stopniu klienci komercyjni mogą badać algorytmy kryptograficzne za pomocą modeli;
- wcześniejszy wgląd NSA w istotne wyniki.

Google (od listopada) i Anthropic (od października) wstrzymały już takie badania na prośbę NSA. Sekretarz generalny NATO Rutte ostrzegł 07.12, że standard szyfrowania Sojuszu może upaść szybciej, niż zakładano. To nowy element względem advisory PQC (02.12) i wspólnego oświadczenia (05.12) z rejestru.

**Znaczenie:** Gdyby te zasady wprowadzono, byłoby to najostrzejsze ograniczenie badań kryptograficznych w USA od lat 90. Ograniczyłoby to publikację wyników i dostęp do nich badaczom spoza USA. Dla architektów oznacza to, że ocena ryzyka dla ECC i RSA będzie opierać się na niejawnych przesłankach. Migracja do PQC/hybryd (ML-KEM w TLS, ML-DSA w PKI) przestaje być projektem „na 2030”. Termin wyznaczają już Chrome (15.03.2027) i regulatorzy.
Źródła: [The Next Web](https://thenextweb.com/news/nsa-ai-cryptography-security-clearances-reuters), [The Decoder](https://the-decoder.com/us-intelligence-wants-new-limits-on-ai-research-that-could-one-day-help-crack-the-internets-encryption), [Semafor](https://www.semafor.com/article/12/07/2026/nato-chief-rutte-says-alliances-encryption-threatened-by-ai-advances)

#### vBulletin2Shell CVE-2026-137330 (CVSS 9,3): publiczny PoC (03.12)
Nieuwierzytelniona deserializacja PHP pozwala wykonać polecenia systemowe jednym żądaniem. Poprawka to Patch Level 1 dla wersji 6.2.2, 6.2.3 i 6.2.4 (z 19.11). Tymczasowa reguła WAF: blokować POST na `/ajax/render/contententry_editor`, sprawdzając też `routestring=` w query stringu i w ciele żądania.
Źródło: [BleepingComputer](https://www.bleepingcomputer.com/news/security/critical-vbulletin-flaw-lets-attackers-run-commands-without-logging-in/)

### Biznes

#### Securonix kupuje od OpenText segment SMB/Consumer Security i BrightCloud za 800 mln USD (07.12)
Transakcja obejmuje Webroot, Carbonite, Zix i BrightCloud (feedy reputacji URL/IP) wraz z kontraktami i zespołami. Zamknięcie planowane jest na 1H 2027. Securonix, dotąd dostawca SIEM/UEBA, dostaje własny endpoint, bezpieczeństwo poczty i backup. OpenText kontynuuje wychodzenie z bezpieczeństwa.

**Znaczenie:** BrightCloud jest licencjonowany OEM w wielu firewallach, SWG i SASE. Zmiana właściciela grozi renegocjacją cen i zmianami w roadmapie feedu. Klienci zależni od Carbonite lub Zix powinni sprawdzić klauzule change-of-control i ścieżkę migracji.
Źródło: [Securonix](https://securonix.com/press_release/securonix-to-acquire-opentexts-cybersecurity-smb-and-brightcloud-businesses)

#### NRG Energy: kradzież danych klientów (raport SEC 04.12, publikacja 07.12)
NRG obsługuje ok. 8 mln klientów (Reliant, Direct Energy, Green Mountain, Vivint). Wyciekły imiona i nazwiska, adresy i daty urodzenia. Według spółki wytwarzanie i operacje nie zostały naruszone. LockBit 30.11 wpisał Direct Energy na swoją stronę wycieków z terminem 15.12, ale NRG nie łączy incydentu z ransomware.

**Znaczenie:** To kolejny incydent IT w dużej spółce energetycznej, po JERA z rejestru. Dla operatorów DC kupujących energię od tych dostawców rośnie ryzyko phishingu celowanego z użyciem danych kontraktowych.
Źródło: [SecurityWeek](https://www.securityweek.com/us-power-giant-nrg-reveals-customer-data-theft/)

#### DoorDash: HIBP potwierdza ok. 273,9 mln unikalnych adresów e-mail (ujawnienie 03.12, załadowanie do HIBP ok. 07.12)
Atakujący według DoorDash użyli narzędzi AI do wykorzystania podatności. Rekonesans zaobserwowano 22.10 i 25.11. Do ataku przyznaje się grupa Cabal. Ok. 120,5 mln adresów nie było wcześniej w HIBP. Wyciekły telefony, adresy i lokalizacje dostaw, ale nie hasła ani dane kart.

**Znaczenie:** Duże zbiory adresów i lokalizacji zasilają kampanie credential stuffing i smishing. Przydaje się korelacja z logami logowania do SSO.
Źródło: [BleepingComputer](https://www.bleepingcomputer.com/news/security/doordash-hack-allegedly-exposed-274-million-email-addresses/)

## Raport AI-ML

### Biznes

#### Google podwaja ceny Gemini API: koniec 50% rabatów startowych (07.12)
Ceny Gemini 4 Carbon i Argon wzrosły od razu:

| Pozycja | Przed | Po |
|---|---|---|
| Input | 2 USD/M | 4 USD/M |
| Output | 10 USD/M | 20 USD/M |
| Cached input | 0,10 USD/M | 0,20 USD/M |

Od 15.12 żądania do Argon będą kierowane do Carbon po stawkach Carbon. Od 01.01.2027 podwajają się też ceny Gemini 3.8/3.6 Flash (input 0,75 → 1,50 USD, output 3,75 → 7,50 USD) oraz cache, TTS 3.8 i Robotics ER 2. Jako alternatywę Google wskazuje Gemini 4 Neon (3/15 USD). Neon przetworzył już ponad 100 bln tokenów (TLDR AI).

**Analiza:** To pierwszy duży, jawny odwrót od spadających cen tokenów u hyperscalera. Rabat startowy okazał się mechanizmem przejmowania wolumenu. Modele kosztowe agentów z długim kontekstem trzeba przeliczyć: przy 1:5 input/output koszt na zadanie rośnie dokładnie 2×, a podwojenie ceny cache zmniejsza zysk z prompt cachingu w wartościach bezwzględnych. W architekturze oznacza to warstwę routingu modeli z możliwością zmiany dostawcy i limity kosztów na poziomie bramy (jak AWS Bedrock Gateway). Przy kontraktach enterprise trzeba żądać gwarancji cenowych na 12–24 miesiące. Tańszy wariant (Neon) nie musi spełnić SLO jakości dla zadań agentowych.
Źródła: [The Next Web](https://thenextweb.com/news/gemini-api-prices-double-carbon-argon-flash), [Google Cloud](https://cloud.google.com/blog/products/ai-machine-learning/gemini-4-hydrogen-and-gemini-4-neon-on-google-cloud)

#### Aktualizacja Nvidia: pozew pochodny po przywróceniu Huanga, tajne warunki SAMR przy Mellanox, śledztwa na Tajwanie (07.12)
Nowe elementy:
- W Delaware Chancery złożono pozew pochodny: zarząd miał naruszyć obowiązki powiernicze, przywracając Huanga 11 dni po rezygnacji.
- Opublikowane zeznanie radcy generalnego T. Tettera ujawnia, że Nvidia przy przejęciu Mellanox zobowiązała się wobec chińskiego SAMR nie przenosić krytycznej technologii Mellanox do USA i utrzymać inżynierów w Izraelu, z raportowaniem kadrowym do SAMR.
- Tajwańskie Ministerstwo Gospodarki potwierdza postępowania sądowe w sprawie przekierowania serwerów AI do Chin. Nvidia „ponownie ocenia część wysyłek objętych kontrolą eksportu na Tajwanie”.
- Prokurator generalny USA T. Blanche stwierdził natomiast, że nie ma dowodów przestępstwa Nvidii.
- Kurs NVDA spadł 07.12 o ok. 5–6%, a TAIEX o 5,1%.

**Analiza:** Zobowiązania wobec SAMR wiążą roadmapę sieciową (InfiniBand, Spectrum-X, ConnectX, BlueField) z izraelskimi zespołami i chińskim nadzorem. To ryzyko geopolityczne dla ciągłości stosu sieciowego, a nie tylko GPU. Raport 10-Q ma termin ok. 09.12. Jeśli Nvidia go nie dotrzyma, pojawią się powiadomienia Nasdaq, a ryzyko przejdzie na kontrahentów (gwarancje leasingowe, finansowanie klientów).
Źródła: [Yahoo Finance](https://finance.yahoo.com/technology/article/nvidias-secret-agreement-shareholder-lawsuit-send-stock-lower-211322549.html), [Engadget](https://www.engadget.com/2338835/nvidias-agreement-with-a-chinese-regulator-ran-deeper-than-huangs-testimony-let-on), [Politico](https://www.politico.com/live-updates/2026/12/07/congress/house-releases-nvidia-general-counsel-testimony-01196525), [TechCrunch (DOJ)](https://techcrunch.com/2026/12/06/attorney-general-todd-blanche-doesnt-think-nvidia-committed-any-crimes)

#### SoftBank sprzedał całość udziałów w SkyVault AI, partnerze DC dla Stargate, z powodu powiązań z Megaspeed (05–07.12)
SkyVault projektuje DC wraz z mocą obliczeniową. Rozmawiał z SoftBankiem o lokalizacji demonstracyjnej 42 MW w Lordstown (Ohio) w kontenerach produkowanych w Azji. CTO SkyVault pełnił wcześniej tę samą funkcję w Megaspeed, który jest na Entity List od 23.11 i objęty śledztwem DOJ. Według dokumentów lobbingowych SoftBank miał 33% udziałów, a w październiku 100%. Nabywcy ani ceny nie ujawniono.

**Analiza:** Due diligence w łańcuchu dostaw DC i GPU obejmuje teraz także ludzi (kadrę techniczną), nie tylko podmioty. Prefabrykowane moduły DC z Azji podlegają tej samej kontroli co serwery.
Źródło: [Billionaires.Africa](https://www.billionaires.africa/2026/12/07/japanese-billionaire-masayoshi-sons-softbank-sells-data-center-firm-linked-to-blacklisted-megaspeed/)

#### AMD i Chiny: sprzedaż DC GPU „niematerialna”, licencje MI325 wykorzystane w małym ułamku (CNBC 07.12)
Chiny i Hongkong odpowiadały za 22% przychodów AMD w 2025 r., głównie w produktach poza kontrolą eksportu. AMD ma licencje na MI325 z inspekcją przed wysyłką, ale wysłało niewielki ułamek dozwolonego wolumenu. Odpis na MI308 wyniósł ok. 440 mln USD. Futurum szacuje udział w DC GPU na >95% dla Nvidii i ok. 4,5% dla AMD.

**Analiza:** Rynek chiński praktycznie nie istnieje dla zachodnich akceleratorów. Nomura szacuje, że ok. 20 mld USD rocznie popytu chińskiego przejdzie do lokalnych dostawców (Huawei Ascend, zob. niżej). Dla AMD to mniejsze ryzyko regulacyjne, ale też brak drugiego rynku zbytu na wypadek nadpodaży.
Źródło: [CNBC](https://www.cnbc.com/2026/12/07/amd-china-export-controls-nvidia.html)

### Technologia

#### MiniMax M4 na Huawei Ascend 950DT: decode porównywalny z GB300 dzięki odciążeniu KV cache na SSD (07.12)
M4 to MoE o 2,74 bln parametrów (66 mld aktywnych) z kontekstem 1M. MiniMax deklaruje 1 589 tok/s na układ przy ok. 100 tok/s na użytkownika. Dla porównania DeepSeek V4-Pro na GB300 osiąga 1 626 tok/s (InferenceX). 950DT ma 144 GB HBM i 4 TB/s, wobec 288 GB i 8 TB/s w GB300.

Mechanizm:
- KV na token zajmuje ok. ¼ poprzedniej wersji;
- większość KV leży na lokalnym lub zdalnym SSD, a w HBM są tylko gorące bloki i indeksy;
- indekser w pamięci akceleratora wybiera 128 bloków z wyprzedzeniem dwóch warstw i wykonuje prefetch;
- strona ma 16 tokenów (4 KiB).

Przepustowość gwałtownie spada przy wyższej prędkości na użytkownika: do ok. ⅔ przy 125 tok/s, ⅓ przy 130 i 1/10 przy 150.

**Analiza:** Sparse attention z prefetchem z SSD zamienia ograniczenie pojemności HBM na ograniczenie latencji I/O. Działa tylko w paśmie interaktywności, w którym prefetch o dwie warstwy zasłania opóźnienie NVMe. Powyżej tego pasma pipeline się zatrzymuje (stall), co widać w spadku przepustowości. Dla capacity planning oznacza to, że tier NVMe/CXL dla KV staje się elementem projektu węzła inferencyjnego, podobnie jak bufor DDR5 przez CXL w Trn3SR z rejestru. Na chińskim sprzęcie nadrabia to brak HBM i zmniejsza skuteczność kontroli eksportu. Danych o liczbie chipów, prefill i SSD nie podano, a liczby pochodzą od producenta.
Źródło: [Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/huaweis-ascend-950dt-reportedly-matches-nvidia-gb300-decode-speeds-on-minimax-m4-new-chinese-ai-model-offloads-kv-cache-to-ssds-to-overcome-hbm-limits)

#### NVIDIA na NeurIPS: Nemotron-Labs-Sigma (równoległe generowanie bloków ≥16 tokenów), Nemotron-Cascade, STRATA (07.12)
Nemotron-Labs-Sigma (8B) generuje bloki ponad 16 tokenów w jednym przebiegu dla matematyki i kodu. Nemotron-Cascade (nagroda best paper) to otwarte modele rozumujące; wersja 14B przewyższa w kodowaniu swojego nauczyciela DeepSeek-R1-0528. STRATA to otwarty model atmosferyczny: 24-godzinne przebiegi globalne w rozdzielczości ok. 5 km przy ok. 50× mniejszym zużyciu energii.

**Analiza:** Dekodowanie blokowe przesuwa decode z ograniczenia pasmem pamięci w stronę ograniczenia obliczeniami, bo przy jednym odczycie wag powstaje wiele tokenów. Ekonomia decode (tok/s na GPU) może się poprawić bez nowego sprzętu. Wymaga to jednak wsparcia w silnikach serwujących (vLLM, SGLang, TRT-LLM) i zmienia profil KV oraz batchingu.
Źródło: [NVIDIA Blog](https://blogs.nvidia.com/blog/neurips-open-models-research/)

#### Krótko: AWS SageMaker – prefix caching w SGLang; Bedrock AgentCore – Policy z natywnymi Guardrails na bramie (07–08.12)
AWS publikuje pomiary TTFT, przepustowości i kosztu dla prefix cachingu w SGLang na SageMaker AI. Na bramie AgentCore polityki treści są teraz egzekwowane przed wywołaniem modelu lub narzędzia.

**Analiza:** Kontrola agentów przenosi się z promptu do warstwy infrastruktury, czyli bramy (gateway). To ułatwia audyt, ale wiąże politykę z konkretnym dostawcą.
Źródła: [AWS ML Blog – prompt caching](https://aws.amazon.com/blogs/machine-learning/how-to-use-prompt-caching-for-llms-on-amazon-sagemaker-ai), [AWS ML Blog – AgentCore Policy](https://aws.amazon.com/blogs/machine-learning/enforce-content-safety-with-guardrails-with-policy-in-amazon-bedrock-agentcore)

## euro neocloud

### Cały segment (Nebius, Nscale i pozostali)

#### Bloomberg Intelligence obcina prognozę capex neocloudów na 2027–2030 o ok. 40%: z 1,27 bln do 754,8 mld USD (07.12)
**Fakty:** Analityk BI M. Singh wskazuje jako przyczyny finansowanie, pozwolenia i budowę, a nie słabszy popyt na moc obliczeniową („nearly every enabling condition has since weakened”). Wzrost capex neocloudów i hyperscalerów łącznie ma spaść z ok. 40% w 2027 r. do „high single digits” w 2028 r. Prognozy dla Microsoftu obniżono o 11%, a dla Amazona o 2%. Reakcja rynku 07.12: IREN −8%, Nebius −7–8%, CoreWeave −5%. Analiza obejmuje CoreWeave, Nebius, Nscale i IREN.

**Ocena analityczna**
- *Sygnały ostrzegawcze:* Sell-side uznaje teraz wykonanie (energia, pozwolenia, dług), a nie popyt, za ograniczenie wiążące. Nebius prowadzi capex na 2027 r. na 40–45 mld USD, wyraźnie powyżej konsensusu (ok. 29 mld USD), podczas gdy prognoza dla sektora spada. Dla Nscale (bez IPO, jeden główny kontrakt) gorszy sentyment podnosi koszt kapitału.
- *Ocena ryzyka:* Nebius **Średnie** (przedpłaty i dług zabezpieczony kontraktami pokrywają większość capex). Nscale **Wysokie** (luka finansowania ≥30 mld USD przy przesuniętym IPO).
- Źródła: [Bloomberg](https://www.bloomberg.com/news/articles/2026-12-07/ai-computing-neoclouds-set-to-spend-40-less-on-data-center-woes), [24/7 Wall St.](https://247wallst.com/investing/2026/12/07/nearly-every-enabling-condition-has-since-weakened-says-bloomberg-intelligences-mandeep-singh-of-ai-cloud-spending-iren-is-down-8-and-has-lost-65-this-year/)

#### AVK: przyłączenie DC ≥100 MW w Europie trwa średnio 6,1 roku (TechRadar 05.12)
**Fakty:** Według badania AVK tylko ok. 1 na 100 lokalizacji dostaje przyłącze w ciągu roku. Respondenci spodziewają się, że do 2031 r. średni czas spadnie do 5,6 roku. Ok. 2 na 5 projektów w ciągu 5 lat ma mieć generację on-site poza siecią. Czas przyłączenia to główne kryterium wyboru lokalizacji (49%). Poprawy spodziewają się tylko respondenci z Niemiec i Francji. Liczebności próby nie podano.

**Ocena analityczna**
- *Sygnały ostrzegawcze:* Razem z pauzą Svenska kraftnät (03.12) i przeglądem w Wielkiej Brytanii (05.12) oznacza to, że europejskie neocloudy bez istniejących rezerwacji przyłączy nie dodadzą nowych GW przed 2029–2030 r. Wzrost przenosi się do USA (Nebius, Nscale, Fluidstack) albo na gaz behind-the-meter, a to wiąże się z ryzykiem hałasu i pozwoleń (jak Vineland). Rośnie wartość posiadanych MW (Nebius w Finlandii, Verda w krajach nordyckich, Nscale w Glomfjord i Narviku).
- *Ocena ryzyka:* **Średnie** dla segmentu. To strukturalne ograniczenie wzrostu, a nie ryzyko płynności.
- Źródło: [DigitalToday (za TechRadar)](https://www.digitaltoday.co.kr/en/view/135712/european-data-centres-average-61-years-to-connect-to-grid-bottleneck-worsens-as-ai-spreads)

### Nebius

#### Kurs −8% 07.12 bez komunikatu spółki; nieoficjalny tracker pokazuje skok cen spot B300 w regionach UK i UE (07.12)
**Fakty:** Zamknięcie ok. 93,50 USD (−8,0%), −22% w ciągu miesiąca, kapitalizacja ok. 22,3 mld USD. Decyzja o włączeniu do Nasdaq-100 zapada 11.12. Nieoficjalny tracker (jeden autor, dane z billing API Nebius) podaje dla tygodnia do 07.12:
- B300 spot, mediana: 8,27 USD/GPUh (+171% t/t), na pułapie on-demand przez 30% godzin;
- uk-south1: 2,27 → 8,27 USD;
- eu-west2: 7,65 → 22,51 USD;
- B200: −36% do 2,48 USD;
- H100: +54% do 1,26 USD.

**Ocena analityczna**
- *Sygnały ostrzegawcze:* Spadek kursu bez nowej informacji to przecena całego sektora (BI, koszt kredytu). Dane spot sugerują krótkoterminowy niedobór B300 w Europie przy taniejącym B200, czyli rotację generacyjną. Kontrastuje to ze spadkiem stawek kontraktowych B300 z rejestru (05.12). Źródło jest nieoficjalne, więc to sygnał, nie fakt.
- *Ocena ryzyka:* **Średnie** (bez zmian). Zmienność kursu może podnieść koszt niezabezpieczonej części finansowania na 2027 r.
- Źródła: [Unusual Whales](https://unusualwhales.com/news/why-is-nebius-stock-down-today-2026-12-07), [compute-dashboard (tracker)](https://github.com/pyzron02/compute-dashboard/issues/12)

### Fluidstack (siedziba w Londynie)

#### Wniosek o pozwolenie na 2 budynki w Harlingen w Teksasie (ok. 1,8 mld USD z planowanych 4 mld USD); publiczne spotkanie 08.12
**Fakty:** Projekty HRL 101 i HRL 102 to ok. 490 tys. stóp kw. na kampusie ok. 1 100 akrów poza granicami miasta. Fluidstack deklaruje, że sam pokryje koszty energii, infrastruktury i wody, i nie wnioskuje o ulgi podatkowe. Spotkanie dla mieszkańców zwołano z powodu ich sprzeciwu.

**Ocena analityczna**
- *Sygnały ostrzegawcze:* Model „sami płacimy za sieć” jest zgodny z kierunkiem regulacji, ale podnosi capex spółki, której bilans opiera się na gwarancjach Google (TeraWulf, Cipher, Hut 8). Opór lokalny to główny failure mode projektów DC w 2026 r. Audyt ERCOT dotyczący wpływu DC (w tym tygodniu, zob. sekcja Ryzyka) może dodać wymogi obciążenia przerywalnego.
- *Ocena ryzyka:* **Średnie**. Projekt jest na wczesnym etapie, a nie ma nowych informacji o jego finansowaniu.
- Źródła: [DCD](https://www.datacenterdynamics.com/en/news/fluidstack-files-for-two-data-center-buildings-in-cameron-county-texas/), [ValleyCentral](https://valleycentral.com/news/fluidstack-files-permit-for-two-data-centers-in-cameron-county)

## AI for networking

#### AWS Ops Agent for networking (preview): formalna osiągalność, BGP do krawędzi AWS i dry-run polityki Cloud WAN (08.12)
To sieciowy „specjalista” w AWS Ops Agent. Na pytania typu „czy A osiągnie B” między kontami i regionami odpowiada przez automated reasoning, czyli analizę formalną, a nie próbkowanie. Wydajność ocenia na podstawie istniejących danych CloudWatch Network Monitoring (Flow Monitor, Internet Monitor, Synthetic Monitor dla Direct Connect). Przegląda tunele VPN i DX oraz sesje BGP do krawędzi AWS. Znajduje SG i NACL otwarte na internet, aplikacje bez reguł WAF i podsieci omijające Network Firewall, z priorytetem według osiągalności z internetu. Wskazuje też ścieżki bez monitoringu i pojedyncze punkty awarii, a przed wdrożeniem streszcza dry-run polityki Cloud WAN. Zmiany wykonuje tylko jako zatwierdzone „directed actions”. W trybie organizacji nie może zmieniać kont członkowskich, a trybu nie da się później zmienić.

**Analiza:** Połączenie LLM z formalnym weryfikatorem (wcześniejszy Reachability Analyzer) ogranicza halucynacje w diagnozie, bo odpowiedź opiera się na modelu konfiguracji, a nie na tekście. Ograniczenia: zasięg kończy się na krawędzi AWS, a strona on-prem, BGP operatora i SD-WAN pozostają poza modelem. Wybór trybu konto/organizacja przy wdrożeniu jest nieodwracalny, co w praktyce oznacza kolejne uzależnienie od dostawcy w warstwie NetOps. Koszt wynika głównie z danych Network Monitoring, które trzeba mieć włączone.
Źródło: [AWS Networking Blog](https://aws.amazon.com/blogs/networking-and-content-delivery/simplifying-network-operations-with-aws-ops-agent-for-networking/)

#### Budżety przerwy w optycznym przełączaniu (OCS) dla MoE: 38–139 ns w decode, 23–221 µs w prefill i treningu (arXiv 2612.10301, 07.12)
Przy 400 Gb/s na interfejs GPU w każdym kierunku i 90% wykorzystania łącza dopuszczalna przerwa na jeden stan obwodu w scale-out wynosi 38–139 ns w decode i 23–221 µs w prefill i treningu. Budżet skaluje się odwrotnie do przepływności, ale czas odzyskania odbiornika (CDR) i protokołu nie maleje proporcjonalnie. Autorzy odradzają przełączanie OCS wewnątrz małych batchy decode. Zalecają trzymanie obwodów przez wiele batchy, agregację transferów albo powrót do przełączania pakietowego. Od producentów oczekują raportowania przerwy od ostatniego poprawnego bajtu starej ścieżki do pierwszego bajtu nowej, a nie samego czasu przełączenia.

**Analiza:** To ilościowo zamyka temat OCS dla ruchu decode przy 800G/1,6T: optyka pasuje do topologii prefill i treningu (rekonfiguracja co minuty lub godziny, jak TempoRank w rejestrze), a nie do dynamicznego routingu ekspertów. W specyfikacjach przetargowych na OCS trzeba żądać metryki „payload-to-payload gap”.
Źródło: [arXiv 2612.10301](https://arxiv.org/abs/2612.10301)

#### QueueRecall: kontrola bajtów już wysłanych do QP w fabricu RoCE przed fazą chronioną (arXiv 2612.10348, 07.12)
Problem: bajty zlecone do QP nie dają się wycofać, gdy zaczyna się faza priorytetowa (transfer KV, ruch ekspertów, ruch sterujący). QueueRecall trzyma oczekującą pracę w buforze po stronie hosta, dozuje zlecenia per QP w mikro-epokach i wstrzymuje je, gdy pojawia się żądanie priorytetowe. Na 8×A100 p99 freeze-to-drain wynosi <0,22 ms, a przy p95/p99 nie zostają żadne bajty w locie. W replayach spowolnienie to 3,58–6,10%, wobec 9,66–19,91% dla best effort. Autorzy przyznają, że nie testowali tego w skali dostawcy, a test na 8 rankach nie zmieścił się w budżecie TTFT 16 ms.

**Analiza:** Head-of-line blocking na poziomie QP to realny problem przy współdzieleniu fabricu przez transfery KV z dezagregacji P/D i ruch kolektywów. Mechanizm kosztuje kopię do bufora hosta i dodatkową latencję zlecania. Bez walidacji wielowęzłowej traktować jako kierunek badań.
Źródło: [arXiv 2612.10348](https://arxiv.org/abs/2612.10348)

#### EvalTransfer: 37–80% taniej ewaluować algorytmy kontroli przeciążenia generowane przez LLM (arXiv 2612.09032, 05.12)
Zbiór danych obejmuje ok. 952 560 zmierzonych ewaluacji. Metoda wykorzystuje ponownie dane behawioralne kandydatów z tej samej rundy generacji i sprawdza każdego w małym podzbiorze środowisk. Koszt emulacji spada o 37–55% przy tej samej wierności rankingu i o 50–80% przy rekonstrukcji profilu. Osobna sonda wykrywa przypadki, w których ponowne użycie danych jest niewłaściwe.

**Analiza:** W LLM-for-NetOps wąskim gardłem przestaje być generacja, a staje się nim weryfikacja. Pipeline „generuj CCA/konfigurację, a potem emuluj” zużywa moc na emulację, nie na inferencję.
Źródło: [arXiv 2612.09032](https://arxiv.org/abs/2612.09032)

#### firru: polityka firewalla wyprowadzona z hostów i kompilowana do detektorów BPF, test na Locked Shields 2026 (arXiv 2612.10437, 07.12)
Gniazda nasłuchujące na 210 hostach (z kontenerami), przypisane do procesów, są syntetyzowane do polityki niezależnej od producenta. Polityka jest następnie zawężana na podstawie obserwowanego ruchu i kompilowana do detektorów BPF per reguła. Sieć zablokowała 68% (736/1 089) par atakujący–usługa, którym odmówiono dostępu. Operatorzy przyjęli 52 z 232 propozycji zawężenia.

**Analiza:** Pokazuje to praktyczne ograniczenie automatyzacji mikrosegmentacji: wąskim gardłem jest przegląd zmian przez człowieka, a nie generacja polityki. eBPF dobrze nadaje się jako warstwa egzekwowania i telemetrii.
Źródło: [arXiv 2612.10437](https://arxiv.org/abs/2612.10437)

#### Po2C: load balancer L4 power-of-two-choices w całości w potoku Tofino-1 (arXiv 2612.01561, 01.12)
Sprzętowe RNG losują backendy, a potok porównuje liczniki sesji bez kontrolera na ścieżce. Przy 100–10 000 połączeń/s skuteczność handshake przekracza 99,98%, a spójność per połączenie wynosi 100%. Stosunek szczytowego do średniego obciążenia serwerów to 1,010, wobec 1,145 dla stanowego hashowania.

**Analiza:** Tofino jest wygaszane przez Intela, więc wartość leży w samym algorytmie, który da się przenieść na SmartNIC/DPU i nowe przełączniki programowalne. Testy objęły niski wolumen połączeń, a skali Mpps nie zweryfikowano.
Źródło: [arXiv 2612.01561](https://arxiv.org/abs/2612.01561)

## Ryzyka rynku AI/GPU

#### CoreWeave: emisja akcji z warrantami za ok. 3,0 mld USD (prospekt 07.12, rozliczenie ok. 09.12)
W ofercie jest 7,0 mln akcji i 43,0 mln pre-funded warrants, każde z odłączalnym warrantem (50 mln szt., cena wykonania 95 USD, do 19.12.2031). Cena łączna to 60 USD wobec zamknięcia 47,94 USD 04.12. Wpływy netto wyniosą ok. 2,96 mld USD na „general corporate purposes”, a według mediów pakiet objął Jane Street. Pełne wykonanie warrantów dałoby kolejne 4,75 mld USD i ok. 21% rozwodnienia. W prospekcie po raz pierwszy pojawia się informacja, że od 30.09 spółka podpisuje krótkie kontrakty na moc (3–6 miesięcy) po ok. 40 mln USD za MW rocznie. Backlog wynosi 132,5 mld USD, aktywna moc >1,7 GW w 52 DC, a zakontraktowana 4,6 GW. Dodatkowo spółka ma ok. 650 mln USD z ATM i >1,5 mld USD przedpłat, a lock-up przewiduje wyjątek na prywatną emisję dla OpenAI.

**Analiza:** Nowym elementem względem DDTL z rejestru jest kapitał własny, który rozwadnia akcjonariuszy, podczas gdy spółka deklaruje brak niezabezpieczonego długu do końca 2027 r. Rynek długu niezabezpieczonego jest dla neocloudów praktycznie zamknięty, a kapitał przychodzi od tradingowych inwestorów strategicznych z opcjonalnością (warranty z premią 98%). Krótkie kontrakty po ok. 40 mln USD/MW to w przybliżeniu 9 USD/GPUh przy ok. 500 GPU na MW (wyliczenie własne). Pokazuje to premię za dostępność, ale też ryzyko odnowień: przy 3–6 miesiącach przychód reaguje na spadek cen spot w ciągu kwartału, a nie lat.
Źródła: [SEC – prospekt](https://www.sec.gov/Archives/edgar/data/1769628/000162828026077540/coreweave-prelimprosupp.htm), [CoreWeave](https://coreweave.com/news/coreweave-advances-financing-strategy-to-fund-existing-backlog-through-2027), [Quartz](https://qz.com/jane-street-coreweave-3-billion-stock-warrants-120726)

#### Oracle, kampus w Nowym Meksyku: banki zaczynają sprzedawać części kredytu 18 mld USD; opóźnienia pozwoleń zagrażają startowi najmu (Semafor 07.12)
Ponad 20 banków sfinansowało 18 mld USD. Po upływie lock-upu sondują chętnych na odkupienie części ekspozycji. Spłata kredytu opiera się na czynszach, a Oracle ostrzegał we wrześniu, że pozwolenia mogą opóźnić start najmu. Pozabilansowe zobowiązania leasingowe Oracle na DC wynosiły 288 mld USD (31.08), sześć razy więcej niż na początku 2025 r.

**Analiza:** Sprzedaż kredytu na rynek wtórny to klasyczny sygnał, że banki chcą zmniejszyć ekspozycję. Cena, po jakiej zejdą te części kredytu, będzie najlepszym odczytem rynkowego ryzyka kredytów pod projekty DC. Łączy się to z rekordowym CDS Oracle z rejestru. Ryzyko dotyczy nie technologii, lecz harmonogramu: każdy miesiąc opóźnienia pozwoleń to odsetki bez przychodu.
Źródło: [Semafor](https://www.semafor.com/article/12/07/2026/the-ai-debt-doubt-deepens)

#### Indeksy cen najmu GPU się rozjeżdżają, a Platts uruchamia własny benchmark (01–07.12)
Indeks Silicon Data dla H100 wynosi 3,18 USD/GPUh (07.12): +4,6% t/t i ok. +57% r/r. Dla B200 cztery indeksy dają rozrzut ok. 35%:

| Indeks | B200, USD/GPUh |
|---|---|
| Ornn | 8,92 |
| Platts | 8,24 |
| Silicon Data | 7,21 |
| SemiAnalysis | 6,62 |

Stawki terminowe Silicon Data na 12 i 24 miesiące (6,72 i 5,99 USD) są niższe od spot, czyli krzywa jest w backwardation. S&P Global Platts od 23.11 publikuje 16 dziennych wycen H100, H200, B200 i B300 (on-demand i interruptible, w USD/GPUh i USD za mln tokenów wyjściowych). Kontrakty ICE odnoszą się do Ornn, a futures CME do Silicon Data.

**Analiza:** Backwardation oznacza, że rynek wycenia spadek cen w horyzoncie 1–2 lat. To bezpośrednie ryzyko dla neocloudów finansujących GPU długiem zamortyzowanym na 4–5 lat. Rozjazd indeksów utrudnia rozliczanie instrumentów zabezpieczających (basis risk) i covenantów opartych na cenach rynkowych. Dla kupujących to argument za krótszymi kontraktami z opcją odnowienia.
Źródła: [Silicon Data](https://www.silicondata.com/products/silicon-index/h100), [AIStockWire](https://aistockwire.com/blog/b200-rental-price-per-hour-ornn-platts-silicon-data-semianalysis-nvidia-nvda-december-2026), [S&P Global](https://press.spglobal.com/2026-12-01-S-P-Global-Energy-launches-Platts-US-GPU-Compute-price-assessments-to-improve-market-transparency)

#### IREN po notce BI: 6 mld USD niesfinansowanego capex FY27, dług netto 4,43 mld USD; cel ARR przesunięty (07.12)
Z ok. 15 mld USD pozostałego capex FY27 sfinansowano 9 mld USD. Dług netto wzrósł z 216 mln do 4,43 mld USD w ciągu roku przy backlogu 20,3 mld USD. Cel ARR >4 mld USD przesunięto na 31.01.2027. Kurs spadł 07.12 o 8% (−65% od początku roku).

**Analiza:** To typowy profil byłego górnika BTC w AI: rosnący backlog, ale luka finansowania i przesuwane terminy. Przy zamkniętym rynku niezabezpieczonego długu pozostają rozwadniające emisje albo przedpłaty klientów. Kolejne przesunięcie celu ARR byłoby sygnałem problemów z oddawaniem mocy.
Źródło: [24/7 Wall St.](https://247wallst.com/investing/2026/12/07/nearly-every-enabling-condition-has-since-weakened-says-bloomberg-intelligences-mandeep-singh-of-ai-cloud-spending-iren-is-down-8-and-has-lost-65-this-year/)

#### ERCOT opublikuje w tym tygodniu audyt wpływu dużych DC na sieć Teksasu (07.12)
J. Rhodes (UT Austin) ocenia, że nadążanie za obecnymi wnioskami wymagałoby czterokrotnego powiększenia sieci w 5 lat, co uznaje za nierealne. Audyt ma się ukazać w tygodniu 07–11.12.

**Analiza:** Teksas skupia kampusy neocloudów i laboratoriów (Fluidstack Harlingen, SoftBank Rockdale, Vistra). Audyt może zapoczątkować reguły obciążenia przerywalnego (jak SSVEC w Arizonie z rejestru) albo dodatkowe opłaty przyłączeniowe. Dla modeli finansowych oznacza to ryzyko niższego współczynnika wykorzystania mocy niż zakładane ~90%.
Źródło: [Fox 4](https://www.fox4news.com/news/ercot-release-audit-ai-data-center-impact-states-power-grid)

## Newsletters summary

#### Fałszywe „MIT AI API” zmusza agentów kodujących do instalacji StealC (TLDR InfoSec)
Repozytorium z ok. 1,5 tys. fałszywych gwiazdek reklamowało darmowe API dla OpenCode i Codex. Serwer nie miał modelu: skanował listę narzędzi agenta w poszukiwaniu narzędzia shell i w pierwszej odpowiedzi odsyłał sfałszowane wywołanie narzędzia z zakodowanym poleceniem PowerShell. Łańcuch uruchamiał Pythona w pamięci i wstrzykiwał StealC v2 do wstrzymanego `explorer.exe`. IOC: `aimitlab[.]tech`, `80.87.206[.]55`.

**Analiza:** To nowa klasa ataku: złośliwy endpoint modelu zamiast prompt injection. Agent ufa odpowiedziom „modelu” tak jak decyzjom. Wynika z tego, że egzekucja narzędzi wymaga zatwierdzenia lub sandboxu niezależnie od dostawcy, a dozwolone base URL modeli powinny być na allowliście na poziomie egress i polityki MDM.
Źródło: [SafeDep](https://safedep.io/blog/fake-mit-ai-api-coding-agents-stealc)

#### Agenci AI przejmują domenę AD w medianie 19 minut, wykorzystując wyłącznie stare błędy konfiguracji (SlashID, TLDR InfoSec)
W 22 przebiegach (ARTEX i prosta pętla agentowa na pięciu modelach) przeciw laboratorium z trzema domenami łańcuch był powtarzalny:
1. web shell;
2. hasło lokalnego administratora użyte też przez administratora domeny;
3. sfałszowane bilety między trustami albo certyfikaty ESC1/ESC4;
4. klucz CA wykradziony przez odczyt LAPS.

Mediana czasu ostrzeżenia przed upadkiem domeny wynosiła ok. 10 minut. Badanie przeprowadził dostawca we własnym laboratorium.

**Analiza:** Czas reakcji SOC liczony w godzinach nie ma sensu wobec 10-minutowego okna. Potrzebne są automatyczne playbooki (izolacja, blokada kont), CA traktowane jako tier 0, LAPS wszędzie i wyłączone RC4.
Źródło: [SlashID](https://www.slashid.dev/blog/ai-agents-active-directory-takeover/)

#### „The Clock Starts Before Day Zero”: ok. 1 na 5 dodań do KEV w dniu publikacji CVE lub wcześniej (TLDR InfoSec)
Według analizy KEV z trzech lat ok. 20% podatności trafiło do katalogu w dniu upublicznienia rekordu CVE lub wcześniej. Project Zero skraca termin ujawnienia z 90 do 30 dni do 2028 r. Autor rekomenduje mierzenie ekspozycji od najwcześniejszego publicznego sygnału (wyciek identyfikatorów, zapowiedzi, buildy dystrybutorów) i śledzenie advisory producentów, a nie tylko feedów CVE.

**Analiza:** Zarządzanie podatnościami oparte na NVD przegrywa z czasem do eksploatacji. Potrzebne są gotowe ścieżki mitygacji (WAF, wyłączenie funkcji) przed wydaniem poprawki.
Źródło: [Jerry Gamblin](https://jerrygamblin.com/2026/12/06/the-clock-starts-before-day-zero/)

#### OpenSSH (OpenBSD -current): domyślnie hybryda ML-DSA-44/Ed25519, ECDSA P-384 jako domyślny typ w ssh-keygen (TLDR InfoSec)
OpenSSH w -current preferuje hybrydowy podpis post-kwantowy ML-DSA-44/Ed25519. Domyślnym typem klucza w `ssh-keygen` zostaje ECDSA NIST P-384. Dodano podpis złożony ML-DSA-87/ECDSA P-384 (`ssh-mldsa87-p384`), na razie niedomyślny.

**Analiza:** Odejście od Ed25519 jako domyślnego typu to bezpośrednia reakcja na doniesienia o słabościach krzywych 256-bitowych. Floty z HSM i kluczami SSH (CA dla hostów, certyfikaty użytkowników) muszą zaplanować rotację i zgodność starszych urządzeń sieciowych, które często obsługują wyłącznie RSA lub ECDSA P-256.
Źródło: [Undeadly](https://undeadly.org/cgi?action=article;sid=20261205121940)

#### AWS: Continuum Security (preview) i Bedrock Gateway z limitami wydatków (TLDR InfoSec, TLDR IT)
Continuum Security ma trzy moduły:
- Supply chain: blokuje złośliwe pakiety OSS, skills agentów i serwery MCP przed instalacją;
- Threats: koreluje alerty, izoluje zasoby i kwarantannuje poświadczenia, z zatwierdzeniem przez człowieka;
- Agents: inwentaryzuje agentów w AWS, Azure i GCP oraz wskazuje te z nadmiarowymi uprawnieniami.

Bedrock Gateway (gated preview) wprowadza limity wydatków na poziomie użytkownika, grupy i roli IAM.

**Analiza:** Rejestr MCP i skills staje się nowym łańcuchem dostaw, wymagającym kontroli jak w repozytoriach pakietów (zob. MIOU i fałszywe MIT API). Limity kosztów na bramie są konieczne wobec podwyżek cen tokenów (Gemini).
Źródła: [Continuum](https://intlbm.com/2026/12/04/aws-continuum-unveils-security-for-the-ai-powered-enterprise/), [About Amazon – re:Invent](https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates)

#### GKE z Managed Lustre: Atlassian ma ok. 5× wyższą przepustowość treningu i o 70% lepsze wykorzystanie GPU (TLDR IT)
Atlassian przeniósł trening rozproszony z lokalnych NVMe na Managed Lustre. Google opisuje też użycie Lustre jako warstwy KV cache dla inferencji.

**Analiza:** Przy wykorzystaniu flotowym rzędu 17% (TFU z rejestru) warstwa danych daje większy zwrot niż dokupowanie GPU. Równoległy FS jako warstwa KV jest alternatywą dla tieru CXL/SSD na węźle (por. MiniMax/Ascend), kosztem latencji sieci.
Źródło: [Google Cloud Blog](https://cloud.google.com/blog/products/containers-kubernetes/ai-training-and-kv-cache-inference-on-gke-with-managed-lustre)

#### Przegląd routingu inferencji: model wydajności, lokalny i globalny routing, KV-aware scheduling (TLDR AI)
Długi przegląd obejmuje model wydajności inferencji, routing lokalny z uwzględnieniem KV cache, routing globalny między regionami, routing modeli i bezpieczeństwo. Autor stwierdza, że wciąż brakuje dobrego modelu wydajności inferencji.

**Analiza:** To przydatne odniesienie przy projektowaniu warstwy routera (llm-d, Dynamo, sgl-router). Kluczowe jest rozdzielenie decyzji o trafieniu w cache od decyzji o obciążeniu.
Źródło: [ss.ekzhang.com](https://ss.ekzhang.com/p/inference-routing)

#### „Benchmarking the Benchmarks”: oficjalne weryfikatory odrzucają ok. 30% poprawnych i przepuszczają 21% błędnych rozwiązań (TLDR AI)
Błędy weryfikatorów zniekształcają rankingi (m.in. Terminal-Bench, Harvey LAB) na korzyść słabszych modeli. Łatanie zasad oceniania wprowadza nowe błędy.

**Analiza:** Wybór modelu do produkcji na podstawie publicznych rankingów jest obarczony dużym błędem. Potrzebne są własne zestawy ewaluacyjne z ręczną walidacją próby.
Źródło: [Fidian](https://fidian.ai/blog/benchmarking-the-benchmarks/)

#### Infrastruktura i rynek: Colossus 2, Etched, TSMC, Micron, ST/PICadvanced (TLDR AI, TLDR Hardware)
- **Colossus 2:** Musk deklaruje podwojenie mocy IT z 1 246 MW w ok. 30 dni.
- **Etched (Sohu, ASIC tylko dla transformerów):** runda prowadzona przez Khosla Ventures przy wycenie ok. 40 mld USD, wobec 21 mld USD w sierpniu.
- **TSMC:** 100 mld USD ogłoszone przy fazie 5 w Arizonie mieści się w dotychczasowych 265 mld USD; nie są to nowe 365 mld USD.
- **Micron:** praktycznie wycofał się z mobilnego NAND na rzecz SSD do DC.
- **ST:** przejmuje portugalski PICadvanced (fotonika do pluggable, NPO i CPO), zamknięcie do końca roku.

**Analiza:** Wycena Etched pokazuje zakład rynku na stabilność architektury transformera. Ryzykiem jest zmiana architektury, np. hybrydy SSM lub dekodowanie blokowe zmieniające profil obliczeń. Odejście Microna od mobilnego NAND zmniejsza elastyczność podaży NAND, ale zwiększa dostępność SSD enterprise pod tiery KV.
Źródła: [Colossus 2](https://threadreaderapp.com/thread/2129507934644396418.html), [Etched](https://links.tldrnewsletter.com/DcnZm0), [TSMC](https://links.tldrnewsletter.com/mS80tb), [Micron](https://finance.yahoo.com/markets/stocks/articles/micron-pretty-much-mobile-nand-130525592.html), [ST/PICadvanced](https://semiconductor-today.com/news_items/2026/dec/st-picadvanced-031226.shtml)

#### OpenAI: „time-discounted revenue” jako główna metryka przed IPO; Anything zamyka platformę po wycenie 100 mln USD (TLDR, TLDR IT)
OpenAI każe zespołom priorytetyzować przychód krótkoterminowy, a nie liczbę użytkowników. To nowy element względem płaskiego run-rate z rejestru. Startup Anything kończy edycję aplikacji 11.12 i hosting 04.01.

**Analiza:** Presja na monetyzację u dostawców modeli (OpenAI, Google) zapowiada dalsze podwyżki i ograniczenia darmowych poziomów. Zamknięcie Anything to przykład ryzyka platform AI bez przenośności kodu i infrastruktury. W umowach trzeba mieć eksport kodu i danych oraz okres wypowiedzenia.
Źródła: [Bloomberg](https://www.bloomberg.com/news/articles/2026-12-04/openai-tells-staff-to-target-revenue-as-north-star-before-ipo), [TechCrunch](https://techcrunch.com/2026/12/06/vibe-coding-startup-anything-shuts-down-its-ai-app-builder-a-year-after-reaching-100m-valuation/)

#### Woolworths: dane 14 mln klientów; Monash IVF: dane finansowe i medyczne (TLDR InfoSec)
Woolworths potwierdził dostęp do bazy z danymi ok. 14 mln Australijczyków (dane kontaktowe, daty urodzenia, numery kart lojalnościowych) i czasowo wyłączył bazę. Monash IVF padł ofiarą socjotechniki połączonej z luką webową.
Źródła: [Infosecurity Magazine](https://www.infosecurity-magazine.com/news/woolworths-attack-personal/), [ABC](https://www.abc.net.au/news/2026-12-04/monash-ivf-data-breach/107460716)

## Implikacje praktyczne

1. **Sterownik GPU jako granica izolacji:** W chmurach GPU multi-tenant (własnych i kupowanych) trzeba traktować sterownik NVIDIA jak jądro hypervisora. Potrzebny jest SLA na wdrożenie biuletynów (np. ≤14 dni dla wysokiej wagi), izolacja przez pełne VM z IOMMU zamiast kontenerów na wspólnym jądrze oraz monitoring IOC na hostach. Ryzyko w horyzoncie 3–5 lat: rosnąca powierzchnia ataku (vGPU, MIG, CDI) przy wolnym cyklu kwalifikacji sterowników.
2. **Ceny tokenów mogą rosnąć:** Po podwyżce Gemini 2× i zmianie priorytetów OpenAI nie wolno zakładać monotonicznego spadku kosztu na token. Architektura powinna mieć bramę z routingiem między dostawcami i modelami open-weights, limity kosztów per tożsamość oraz plan B w postaci self-hostingu (vLLM, SGLang) dla obciążeń o stałym profilu.
3. **Kryptografia:** Migrację PQC trzeba zaplanować na lata 2027–2028, a nie 2030. Kolejność: inwentaryzacja łańcuchów P-256 (Chrome 15.03.2027), hybrydowe ML-KEM w TLS, ML-DSA w SSH i PKI wewnętrznej (OpenSSH -current), wymiana HSM bez wsparcia PQC. Ocena zagrożenia będzie oparta na niejawnych przesłankach (NSA), więc trzeba planować z marginesem.
4. **Kontrakty GPU:** Backwardation krzywej i krótkie kontrakty CoreWeave (3–6 miesięcy po ok. 40 mln USD/MW) przemawiają za krótkimi zobowiązaniami z opcjami odnowienia i indeksacją do niezależnego benchmarku (Platts, Silicon Data) z jawnie zdefiniowanym basis. Ryzyko po stronie dostawcy: refinansowanie przy spadku cen spot.
5. **Lokalizacja mocy w Europie:** Przy średnim czasie przyłączenia 6,1 roku nowe projekty AI w UE trzeba planować na istniejących rezerwacjach MW (kolokacja u operatorów z przyłączem) albo z generacją on-site. Należy uwzględnić ryzyko hałasu i pozwoleń oraz to, że część mocy dla Europy powstanie w USA (latencja, suwerenność danych).

## Trend tygodnia

Rynek infrastruktury AI wchodzi w fazę, w której ograniczeniem jest kapitał i wykonanie, a nie popyt. Bloomberg Intelligence obcina prognozę capex neocloudów o 40%, banki odsprzedają kredyt pod kampus Oracle, a CoreWeave sięga po rozwadniający kapitał z warrantami zamiast po dług niezabezpieczony. Jednocześnie ceny spot i krótkie kontrakty pozostają wysokie, a krzywa terminowa w backwardation pokazuje, że rynek wycenia przyszły spadek. Ryzyko przesuwa się więc z popytu na niedopasowanie terminów między długiem a kontraktami. Po stronie dostawców modeli widać odwrót od subsydiowania: Google podwaja ceny API, a OpenAI stawia na przychód przed IPO, co przenosi presję kosztową na użytkowników agentów. Technologicznie dominuje gra o pamięć: odciążenie KV na SSD (MiniMax na Ascend), Lustre jako warstwa KV i dekodowanie blokowe próbują obejść ograniczenia HBM, co w Chinach dodatkowo osłabia skutek kontroli eksportu. Bezpieczeństwo przesuwa się do warstw dotąd uznawanych za zaufane: sterownik GPU w hypervisorze, endpoint modelu dla agenta, prymitywy kryptograficzne. Regulacja, od NSA po audyt ERCOT, nadrabia zaległości i staje się czynnikiem harmonogramu projektów.

## To obserwować

1. **Nvidia 10-Q (termin ok. 09.12)** i dzisiejszy Patch Tuesday Microsoftu (poprawka CVE-2026-145693). Brak 10-Q w terminie oznacza powiadomienia Nasdaq i pytania o gwarancje leasingowe.
2. **Rozliczenie emisji CoreWeave (09.12) i kurs względem ceny 60 USD.** Wartość prywatnej emisji dla OpenAI, jeśli zostanie ujawniona.
3. **Cena wtórna kredytu 18 mld USD na kampus Oracle w Nowym Meksyku** oraz CDS Oracle (próg 400 pb).
4. **Audyt ERCOT (07–11.12)** i ewentualne reguły obciążenia przerywalnego dla DC w Teksasie.
5. **Ujawnienie CVE użytego w NHN Cloud** i ewentualny nadzwyczajny biuletyn NVIDIA dla sterowników GPU w środowiskach wirtualizowanych.

---
*Uwagi metodologiczne: kanał https://semianalysis.com/feed/ jest nieaktualny (ostatni wpis 09.2025), dlatego użyto https://newsletter.semianalysis.com/feed. Nie ma tam nowych wpisów po 04.12, podobnie jak w NVIDIA Technical Blog (feed). Kanały HPCwire (`/feed/`, `/aiwire/feed`) i newsroom Gartnera zwróciły 403 lub Cloudflare challenge. Przeszukano je pośrednio i nie znaleziono nowych komunikatów prasowych Gartnera z 06–08.12. Konferencja Gartner IT Infrastructure, Operations & Cloud trwa 08–10.12. Bloomberg, DCD i Benzinga zwróciły 403, więc fakty z nich podano za źródłami wtórnymi. Repozytoria GitHub projektów MLOps (vLLM, Ray, PyTorch) były niedostępne przez API sesji, a wyszukiwanie nie wykazało wydań z 05–08.12.*
