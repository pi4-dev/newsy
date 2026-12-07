# Raport Zbiorczy IT – 2026-12-07

Zakres: od edycji 2026-12-06 do 2026-12-07 07:30 Europe/Warsaw. Uzupełniono fakty z 01–05.12, których nie ma w rejestrze (dni wydań 30.11–06.12). Rejestr obejmuje edycje 30.11–06.12; powtórzonych faktów nie podajemy. Ze źródeł obowiązkowych: SemiAnalysis i NVIDIA Technical Blog nie opublikowały nic nowego po 04.12, a kanały HPCwire i newsroom Gartnera zwróciły 403 (szczegóły na końcu).

## Raport technologiczny

### Technologia

#### Exchange Server SE: aktywnie wykorzystywany zero-day XSS w OWA (CVE-2026-145693, CVSS 9,3), poprawki brak (06–07.12)
Microsoft potwierdził 06.12 eksploatację luki XSS w Outlook Web Access lokalnego Exchange Server Subscription Edition. Podatne są wszystkie poziomy aktualizacji, Exchange Online nie. Spreparowany e-mail otwarty w OWA uruchamia JavaScript w sesji ofiary, co pozwala czytać i wysyłać pocztę w jej imieniu. Atakujący nie potrzebuje konta w organizacji. Poprawki nie ma. Microsoft ponownie włączył majową mitygację (CVE-2026-42897), która przez Emergency Mitigation Service trafi automatycznie na serwery z aktualizacją co najmniej z czerwca 2026 r. Tam, gdzie administrator wcześniej zablokował tę mitygację (tak zalecano po aktualizacji lipcowej), sama nie wróci. Exchange 2016 i 2019 są poza wsparciem i poprawki nie dostaną.

**Znaczenie:** Stan mitygacji sprawdza `Get-ExchangeServer | fl Name,MitigationsApplied,MitigationsBlocked`. W środowiskach air-gapped trzeba ją wdrożyć ręcznie przez EOMT (`-CVE "CVE-2026-42897"`). Skutki uboczne mitygacji: nie działa drukowanie kalendarzy, obrazy inline mogą się nie wyświetlać, a opublikowane kalendarze mogą zwracać HTTP 500. Mitygacja nie chroni klientów w trybie IE w Edge. Majowy wariant posłużył TA488/Void Blizzard do instalacji implantu, który utrzymywał dostęp do skrzynki po zmianie hasła, dlatego warto przejrzeć logi OWA pod tym kątem.
Źródła: [The Hacker News](https://thehackernews.com/2026/12/new-microsoft-exchange-zero-day-cve.html), [MSRC](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145693)

#### Linux netfilter, CVE-2026-139281 (Red Hat 9,1): fragmenty IPv6 z długim łańcuchem nagłówków omijają reguły stanowe conntrack (03.12)
Błąd w `nf_conntrack_reasm.c` istnieje od jądra 2.6.15. Offset pola nagłówka jest trzymany w zmiennej 8-bitowej. Długi łańcuch extension headers przesuwa go powyżej 255, wartość się zawija i przy reasemblacji nadpisywany jest niewłaściwy bajt. W efekcie conntrack klasyfikuje pakiet jako UDP/53, a ten trafia na UDP/9999. Atak jest zdalny i nie wymaga uwierzytelnienia. Eksploatacji na razie nie odnotowano, ale szczegóły są publiczne od 22.08. Poprawki są w 5.10.275, 5.15.226, 6.1.193, 6.6.163, 6.12.119, 6.18.65 i 7.3.6. Red Hat wydał RHSA-2026:107608. Debian bookworm i trixie są nadal podatne.

**Znaczenie:** Dotyczy linuksowych firewalli i routerów, węzłów Kubernetes z kube-proxy na iptables oraz appliance’ów nftables przyjmujących fragmentowane IPv6. Do czasu aktualizacji jądra można na brzegu odrzucać fragmenty IPv6 albo pakiety z nadmiernym łańcuchem nagłówków. To typowy przypadek, w którym filtrowanie oparte na stanie daje fałszywe poczucie izolacji.
Źródło: [The Hacker News](https://thehackernews.com/2026/12/critical-21-year-old-linux-kernel-flaw.html)

#### Veeam Service Provider Console (CVE-2026-58072/58073) wykorzystywana w atakach; 8 luk OpenEMR pod masowym atakiem (02–05.12)
Kanadyjskie Cyber Centre potwierdziło w zaktualizowanym AV26-777, że obie luki VSPC są wykorzystywane. CVE-2026-58073 (CVSS 9,5) pozwala bez uwierzytelnienia podszyć się pod zarządzanego agenta i przejąć jego poświadczenia. CVE-2026-58072 (9,0) to zapis dowolnych plików prowadzący do RCE. Poprawka jest w wersji 9.3.0.35057, wydanej w sierpniu. ENISA EUVD ma obie luki na liście eksploatowanych, CISA KEV jeszcze nie. VulnCheck odnotował od 09.11 ponad 1 000 ataków na 8 luk OpenEMR (CVSS do 9,9). Od kradzieży poświadczeń do bazy do postawienia web shella mijały niecałe 4 minuty.

**Znaczenie:** VSPC ma dostęp do backupów wielu klientów MSP, więc jego przejęcie to klasyczny pierwszy krok przed ransomware z niszczeniem kopii. Należy zaktualizować VSPC, wyszukać nieznanych agentów i zrotować poświadczenia. Brak luk w KEV nie oznacza, że nie są wykorzystywane: warto korelować kilka list (EUVD, CCCS, VulnCheck).
Źródła: [The Hacker News](https://thehackernews.com/2026/12/hackers-exploit-10-veeam-and-openemr.html), [Cyber Centre AV26-777](https://www.cyber.gc.ca/en/alerts-advisories/veeam-security-advisory-av26-777), [Veeam KB4893](https://www.veeam.com/kb4893)

#### CODESYS „PLC2SHELL” (CVE-2026-127148, CVSS 9,8): nieuwierzytelnione RCE w runtime Control, połowa poprawek dopiero w grudniu (03–04.12)
Limes Security i Nozomi Networks znaleźli około 40 luk w CODESYS. Najgroźniejsza to zapis poza zakresem bufora (out-of-bounds write) w obsłudze „online services”: atakujący potrzebuje tylko dostępu sieciowego do sterownika i może niezawodnie wykonać kod. Luka dotyczy 26 produktów. Dla 13 z nich jest wersja 3.5.22.50, a dla pozostałych 13 (m.in. Control for Linux SL, PLCnext SL, Virtual Control SL) wersja 4.24.0.0 ma się ukazać w 12.2026. CODESYS działa na około 1 000 typach urządzeń ponad 500 producentów, więc faktyczna poprawka zależy od firmware’u każdego OEM.

**Znaczenie:** W sieciach OT trzeba od razu segmentować porty online services i dopuszczać do nich ruch tylko ze stacji inżynierskich przez VPN. Potrzebna jest też inwentaryzacja urządzeń z wbudowanym CODESYS, często nieujawnionym w nazwie produktu. Kolejne ok. 30 luk jest jeszcze w trakcie skoordynowanego ujawniania.
Źródła: [The Hacker News](https://thehackernews.com/2026/12/critical-codesys-flaw-lets-hackers-take.html), [plc2shell.com](https://plc2shell.com/en/plc2shell-vulnerability/)

#### Acquia (hosting Drupal): wyciek sekretów klientów i nawrót atakującego w trakcie odtwarzania (aktualizacja 04.12)
Atak zaczął się prawdopodobnie 19.11, a wykryto go 21.11. Celem było zbieranie poświadczeń z plików, konfiguracji i baz klientów. Mogły wyciec zmienne środowiskowe, `secrets.settings.php`, klucze API, prywatne klucze i certyfikaty SAML oraz poświadczenia do usług zewnętrznych. 27.11 wykryto ponowną aktywność atakującego i wstrzymano odtwarzanie. Kluczowe usługi wróciły 30.11, ale część funkcji nie działała jeszcze 02.12.

**Znaczenie:** Klienci Acquia powinni uznać za skompromitowane wszystkie sekrety ze środowisk i Pipelines. Należy je zrotować, wygenerować nowe klucze SAML, wymienić certyfikaty TLS i przejrzeć logi od 16.11. Powrót atakującego po 6 dniach pokazuje, że jednorazowa rotacja na platformie PaaS nie wystarcza, gdy dostawca nie potwierdził wyeliminowania przyczółka.
Źródła: [SecurityWeek](https://www.securityweek.com/acquia-data-breach-puts-customer-credentials-at-risk/), [CMSWire](https://www.cmswire.com/digital-experience/acquia-says-attackers-may-have-copied-configuration-data-customer-credentials/)

#### Aktualizacja – FBI IC3 PSA261205 (05.12): ataki prowadzone przez agentów AI obejmują też organy ścigania; IOC behawioralne i plik STIX
FBI rozszerza FLASH 261113 (ARTEX) na całą klasę zautomatyzowanych ataków agentowych. Do celów dołączają organy ścigania. Nowe są wskaźniki behawioralne: bursty rekonesansu i zapytań API, konta zakładane w ciągu sekund, ciąg „artex” w User-Agent lub nazwie konta oraz password spraying. Do PSA dołączono plik STIX. FBI zastrzega, że adresy IP z chmury szybko zmieniają właściciela.

**Znaczenie:** Detekcja powinna opierać się na wzorcach czasowych, a nie na listach IP. Dalsze zalecenia to rate limiting na krytycznych API biznesowych, krótkotrwałe tokeny maszynowe i zautomatyzowane playbooki izolacji.
Źródło: [The Hacker News](https://thehackernews.com/2026/12/fbi-warns-hackers-are-using-autonomous.html)

### Biznes

#### F5 przejmuje Zenity (bezpieczeństwo agentów AI) za ok. 700 mln USD (03.12)
Transakcja jest gotówkowa (cash-free/debt-free). F5 sfinansuje ją gotówką i nowym kredytem terminowym do 500 mln USD, a zamknięcie planuje na II kwartał FY2027. Według Calcalist łączny koszt z akcjami retencyjnymi może przekroczyć 900 mln USD. To trzecie przejęcie F5 w obszarze AI security od 09.2025, po CalypsoAI i SurePath AI. Zenity profiluje oczekiwane zachowanie agentów i ogranicza ich uprawnienia w SaaS, na endpointach i w chmurze.

**Znaczenie:** F5 rozszerza kontrolę z warstwy aplikacji i API (BIG-IP, Distributed Cloud) na tożsamość i uprawnienia agentów. Dla organizacji z F5 jako bramą to perspektywa polityk dla ruchu agentów w jednej konsoli. Do czasu integracji trzeba jednak liczyć się z ryzykiem zmian w roadmapie i licencjonowaniu Zenity.
Źródła: [Business Wire / Morningstar](https://www.morningstar.com/news/business-wire/20261203699880/f5-to-acquire-ai-agent-security-leader-zenity), [SEC – Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/0001048695/000104869526000080/exhibit991-december2026.htm), [SecurityWeek](https://www.securityweek.com/f5-bets-700-million-on-ai-agent-security-with-zenity-deal/)

#### VMware (Broadcom) pozywa Rimini Street o kopie vSphere poza licencją i blokowanie audytu (pozew 03.12, publikacja 07.12)
VMware twierdzi, że Rimini kopiowało vSphere licencjonowane na USA do spółek zależnych w Brazylii i Indiach. Według pozwu w ograniczonym audycie wyszło nietypowo duże środowisko deweloperskie oraz setki VM w backupach, których nie było w zgłoszonych danych. Spór obejmuje vSphere 7/8 i umowę na vSphere+ i SRM, która wygasa 16.12.2026. Rimini nazywa sprawę „sporem umownym”.

**Znaczenie:** Wsparcie od firm trzecich było główną drogą ucieczki przed subskrypcjami Broadcom przed końcem wsparcia vSphere/VCF 8 w 10.2027. Dla klientów Rimini rośnie ryzyko prawne i ryzyko ciągłości wsparcia. Plan B, czyli subskrypcja albo migracja na Nutanix, Proxmox lub OpenShift Virtualization, powinien mieć konkretne terminy.
Źródło: [The Register](https://www.theregister.com/virtualization/2026/12/07/vmware-sues-rimini-street-for-alleged-license-breaches/5314878)

## Raport AI-ML

### Biznes

#### TSMC Arizona, faza 5 (04.12): C.C. Wei mówi klientom „nie mam więcej wafli”, a przyczynę widzi w dostawach narzędzi ASML, AMAT i Lam
[letsdatascience.com](https://letsdatascience.com/news/tsmc-breaks-ground-on-fifth-phoenix-fab-phase-with-100b-pled-35113dc1)
Podczas wbicia łopaty pod piątą fazę kampusu w Phoenix C.C. Wei powiedział klientom, że nie ma więcej wafli. Ograniczenie wolumenu przypisał opóźnieniom w dostawach sprzętu front-end. Lisa Su publicznie prosiła o dodatkowe wafle. Druga fabryka w Arizonie ma ruszyć w III kw. 2027 r., a advanced packaging nadal odbywa się w Azji. **Analiza:** Wąskim gardłem przestały być wyłącznie CoWoS i HBM. Teraz ogranicza też przepustowość narzędzi front-end, czyli tempo zwiększania N3/N2 w 2027 r. niezależnie od popytu. Alokacje wafli dla custom ASIC (Broadcom, Marvell, AMD) pozostaną sztywne. Ewentualne osłabienie popytu na GPU nie przełoży się więc szybko na tańszy krzem niestandardowy. Chipy „made in USA” nadal wracają na Tajwan do pakowania, co jest ryzykiem logistycznym i regulacyjnym.

#### Hon Hai: rekordowy listopad, NT$1,26 bln (+49,3% r/r), segment cloud/networking rośnie m/m (05.12)
[Focus Taiwan](https://focustaiwan.tw/business/202612050011)
Przychód wyniósł ok. 38,1 mld USD. Za 11 miesięcy to NT$10,24 bln (+41,4% r/r). Wyraźnie wzrósł m/m tylko segment cloud & networking, napędzany szafami AI. Spółka zapowiada istotny wzrost w IV kw. **Analiza:** Twarde dane od największego ODM szaf GB300/VR NVL72 przeczą tezie o załamaniu fizycznych dostaw. Pogarsza się finansowanie (zob. Ryzyka), a nie wolumen. Rośnie rozjazd między liczbą dostarczanych szaf a zdolnością odbiorców (neocloudy, Oracle) do ich sfinansowania i obsadzenia klientami. To ryzyko narastania zapasów albo przesuwania odbiorów w 1H 2027.

#### Baseten: Series G za 3 mld USD przy wycenie 30 mld USD; ARR ×3 od czerwca, NDR >400% (03.12)
[Baseten](https://www.baseten.co/blog/announcing-our-series-g/)
Rundę prowadzą Sands Capital i Altimeter, uczestniczy m.in. NVIDIA. Wycena wzrosła 2,3× wobec Series F. Baseten deklaruje moc w ponad 20 chmurach i ponad 100 klastrach oraz SLA 99,99%. **Analiza:** Warstwa inference-as-a-service agreguje rozdrobnioną podaż GPU. Przy tanieniu bloków poniżej ok. 5 tys. GPU marża przesuwa się od neocloudów do orkiestratora. Klient zyskuje ochronę przed lock-inem u jednego dostawcy GPU, ale uzależnia się od routingu i kontraktów pośrednika. NDR >400% oznacza silną koncentrację na kilku klientach agentowych. Przy szoku popytowym ryzyko spada najpierw na dostawców mocy z krótkimi kontraktami.

#### AirTrunk (Blackstone): ok. 20 mld USD na ok. 900 MW IT w Japonii, pierwsza moc od 2029 r. (04.12)
[TelecomTV](https://www.telecomtv.com/content/digital-platforms-services/airtrunk-plans-circa-20bn-for-new-developments-in-japan-under-its-30bn-roadmap-56809/)
Plan obejmuje Osakę (130+ MW), Greater Tokyo (360+ MW) i klaster regionalny w strefie GX (pierwsza faza 400 MW). Platforma w Japonii przekroczy 1,4 GW. **Analiza:** Implikowany capex to ok. 22 mln USD/MW IT, czyli poziom hyperscale z zapasem pod gęste szafy chłodzone cieczą. Lokalizacja przy generacji (strefy GX) to ta sama logika co wyjątek w szwedzkim moratorium (zob. Ryzyka): dostęp do mocy wygrywa z latencją do metropolii. Horyzont 2029 wykracza poza bieżący cykl GPU, więc ryzyko technologicznego starzenia się budynku jest niższe niż ryzyko starzenia się sprzętu.

### Technologia

#### SGLang v1.0.0 (04.12): stabilne API 1.x, sgl-router, wymagane CUDA 13, wsparcie dla TPU7x i chińskich akceleratorów
[GitHub – sglang releases](https://github.com/sgl-project/sglang/releases)
Wycofane flagi blokują teraz start serwera, a trasy administracyjne wymagają `--admin-api-key`. Dodano wsparcie dla Cambricon MLU, T-Head PPU i TPU7x (TorchTPU). Deklarowane wyniki: DeepSeek-V4.1-Flash w trybie PD na GB300 do +59% przepustowości na GPU przy ruchu agentowym multi-turn; TTFT −36–49% przy długich współdzielonych prefiksach. **Analiza:** Gwarancja kompatybilności 1.x obniża koszt utrzymania. Jednorazowa migracja (usunięte flagi, wymóg CUDA 13 i nowych sterowników) wymaga jednak testów obrazów przed rolloutem. Szeroka macierz akceleratorów czyni SGLang realną warstwą abstrakcji między dostawcami.

#### Ray 2.61.0 (05.12): token auth domyślnie włączony (breaking), detektor zawieszeń NCCL w Ray Train, ModelExpress w Ray Serve LLM
[GitHub – ray-2.61.0](https://github.com/ray-project/ray/releases/tag/ray-2.61.0)
Uwierzytelnianie tokenem jest teraz domyślne dla wszystkich klastrów, także dla endpointów Prometheus. KubeRay ≤1.7.x wymaga ustawienia `authOptions: {mode: token}`. Ray Train dostaje detektor zawieszeń NCCL z flight recorderem, który wskazuje winny rank. W Ray Serve LLM nowe repliki pobierają wagi i cache kompilacji z działającej repliki (ModelExpress); dochodzi KVAwareRouter z pinningiem sesji. W zestawie jest vLLM 0.34.0, usunięto wheels dla Pythona 3.10. **Analiza:** Domyślne uwierzytelnianie zamyka znany wektor nieuwierzytelnionego RCE na klastrach Ray. Aktualizacja bez zmiany manifestów zerwie jednak klientów i scraping metryk. Detektor zawieszeń skraca MTTR w treningu wielowęzłowym. ModelExpress skraca cold start i czyni scale-to-zero dużych modeli wykonalnym.

#### AMD Octave KV: natywny 3-bitowy KV cache w vLLM (ROCM_OCTAVE) na MI300X, bez kalibracji (04.12)
[ROCm Blogs](https://rocm.blogs.amd.com/software-tools-optimization/octave-kv/README.html)
Metoda łączy losowe odbicie znaku, rotację Walsha-Hadamarda i stały 8-poziomowy kodebook Lloyda-Maxa. Zajmuje 196 B na token na głowicę wobec 1024 B w fp16. Na jednym MI300X mieści 7,01 mln tokenów KV, wobec 3,6 mln w fp8 i 1,95 mln w fp16. Decode przy 126k kontekstu jest na poziomie fp8, a GSM8K i NIAH bez regresji. Przy 16 równoległych użytkownikach i w TTFT przy 100k nadal wygrywa fp8. **Analiza:** Niemal 2× więcej kontekstu niż w fp8 na tym samym HBM to więcej równoległych sesji agentowych na GPU, czyli wyższy przychód na GPUh przy długim kontekście. Ograniczenia to wąska macierz sprzętowa (gfx942, gfx1100) i przewaga fp8 przy dużym batchu. To format dla długiego kontekstu przy małym batchu, nie nowy format domyślny.

#### AMD ATOMesh: dezagregacja prefill/decode dla agentów kodujących na MI355X (04.12)
[ROCm Blogs](https://rocm.blogs.amd.com/software-tools-optimization/atomesh-pd-serving/README.html)
Stos tworzą router w Rust, osobno skalowane pule P i D oraz transfer KV kilkoma dużymi zapisami RDMA (12 zamiast 163 840 na 8k tokenów). Dla GLM-5.2 konfiguracja 1P1D daje szczyt 42,1 tys. tok/s na GPU przy c=96, ale przy c=112 mediana TTFT rośnie z 2,9 do 12,3 s. Konfiguracja 1P2D daje o 41% szybsze tokeny dla użytkownika kosztem 21% przepustowości. Przy c=64 0,59% żądań kończyło się timeoutem handoffu KV. **Analiza:** Proporcję P:D trzeba dobierać do SLO TTFT i TPOT, a nie do szczytowej przepustowości. Kolano krzywej przy c≈96–112 wymusza zapas współbieżności w planowaniu pojemności. Timeouty transferu KV pokazują, że dojrzałość transportu KV jest dziś głównym wyróżnikiem implementacji PD (por. Trn3SR i Cerebras+Dynamo w rejestrze).

## euro neocloud

### Nebius

#### Plan finansowania capex 2027 (BofA Leveraged Finance Conference, 01.12): przedpłaty 17–20 mld USD, ponad 10 mld USD długu zabezpieczonego kontraktami
**Fakty:** Capex wynosi 40–45 mld USD: ok. 30–35 mld USD na ok. 1 GW nowej mocy w 2027 r. i ok. 10 mld USD na przygotowanie własnych DC na 2028 r. Zarząd oczekuje 17–20 mld USD przedpłat klientów w 2027 r. i ponad 10 mld USD finansowania zabezpieczonego kontraktami z Meta (do 27 mld USD w 5 lat) i Microsoftem. Pierwsza transza, 775 mln USD, miała koszt „mid-single-digit”. Gotówka to ok. 7,4 mld USD. Zarząd przyznał przesunięcia terminów oddania mocy w III kw. i określił je jako „niestrukturalne”. W lokalizacji w New Jersey Nebius współpracuje z Bloom Energy przy zasilaniu. Spółka podtrzymuje cel pre-tax break-even na koniec 2027 r. Według źródła wtórnego kontrakt z Microsoftem (17,4 mld USD) pozwala Microsoftowi po okresie karencji wypowiedzieć usługi, jeśli moc nie zostanie dostarczona w terminie.

**Ocena analityczna**
- *Sygnały ostrzegawcze:* przedpłaty i dług zabezpieczony kontraktami pokrywają ok. 75–85% capexu. Pozostałe 6–10 mld USD zależy od rynku przy rosnących spreadach dla DC. Zabezpieczenie opiera się na dwóch klientach, więc opóźnienia (Vineland) uderzają jednocześnie w przychód i w bazę zabezpieczeń. Klauzula wypowiedzenia Microsoftu zamienia poślizg operacyjny w ryzyko utraty backlogu. Doniesienie o raporcie short-sellera (luka ≥6 mld USD) jest niepotwierdzone u źródła i nie uznajemy go za fakt.
- *Ocena ryzyka:* **Średnie.** Struktura finansowania jest spójna i oparta na kontrahentach z ratingiem inwestycyjnym, ale wrażliwa na terminowość w obiektach stron trzecich.
- Linki: [Investing.com – transkrypt BofA](https://www.investing.com/news/transcripts/nebius-at-bofa-securities-leveraged-finance-conference-funding-growth-93CH-5058926), [ad-hoc-news (05.12)](https://www.ad-hoc-news.de/boerse/news/unternehmensnachrichten/nebius-stock-a-12-prozent-slide-a-6-billion-funding-question-and-the-microsoft-deadlines-that/70648888)

#### Snowflake potwierdza Nebius jako dostawcę GPU (moc od IV kw.); Jane Street ujawnia 5,8% pasywnego udziału (02.12)
**Fakty:** Na konferencji wynikowej Snowflake zapowiedział „expanding our cloud footprint with Oracle and Nebius”. Nie ujawniono wartości ani wolumenu. Tego samego dnia Jane Street zgłosił 5,8% pasywnego udziału w Nebius.

**Ocena analityczna**
- *Sygnały:* to dywersyfikacja poza Microsoft i Meta, ale bez ujawnionej skali. Nebius jest jednym z kilku dostawców Snowflake obok Azure i Oracle, więc najpewniej chodzi o moc przejściową. Start w IV kw. przypada na okres, w którym Nebius zgłasza opóźnienia oddawania mocy.
- *Ocena ryzyka:* **Niskie** dla samego zdarzenia.
- Linki: [Stocktwits](https://stocktwits.com/news-articles/markets/equity/snow-stock-pops-on-higher-product-revenue-forecast-expanded-azure-deal-what-s-the-nebius-connection/cN55aAlR9qB), [ad-hoc-news (04.12)](https://www.ad-hoc-news.de/boerse/news/corporate-news/nebius-stock-snowflake-names-ai-cloud-as-gpu-provider/70638488)

### Pozostali dostawcy
Dla Nscale, Fluidstack, Genesis Cloud, Evroc, Sesterce, Scaleway, OVHcloud, Northern Data/Taiga, Verda, Hyperstack, Mistral Compute i Beyond.pl nie znaleziono w oknie 04–07.12 nowych, zweryfikowanych zdarzeń. Dla całego regionu istotny jest jednak wpis o szwedzkim moratorium przyłączeniowym w sekcji Ryzyka.

## AI for networking

#### Marvell rezygnuje z natywnych przełączników UALink: „nie ma już rynku na dedykowane switche UAL”, zostają UALoE i scale-up po Ethernecie (konferencja wynikowa, 01–04.12)
[Tom’s Hardware](https://www.tomshardware.com/networking/ualink-adopters-drop-the-technology-as-marvell-cancels-native-ualink-switches-as-they-say-in-the-networking-business-ethernet-always-wins-says-ceo-during-earnings-call), [shattered.io (06.12)](https://shattered.io/marvell-drops-native-ualink-switches-ethernet-scale-up-1024-xpus-dec-6)
Matt Murphy powiedział, że wiodący klienci wybrali Ethernet do scale-up w kolejnych generacjach akceleratorów. Zespół UALink przeszedł do prac nad Ethernetem, a protokół UAL ma działać po Ethernecie (UALoE). Pierwsze przychody ze scale-up switchy Ethernet spodziewane są w 2027 r. Broadcom i Cisco nigdy nie wspierały natywnego UALink, więc Astera Labs zostaje praktycznie jedynym dużym niezależnym dostawcą. **Analiza:** Poza NVLink scale-up konsoliduje się na Ethernecie (ESUN/UEC 1.1/UALoE). Daje to wspólny łańcuch dostaw PHY, SerDes i optyki oraz jedno narzędzie do zarządzania. Do weryfikacji pozostaje, czy UALoE utrzyma domeny do 1 024 XPU przy porównywalnej latencji, mimo narzutu ramkowania Ethernetu. Platformy projektowane pod natywny UALink, jak deklarowany w Trainium4, mają teraz wąską bazę dostawców. Przy wyborze architektury na lata 2027–2028 bezpieczniej zakładać Ethernet scale-up albo NVLink.

#### PRISM (arXiv 2612.06953): odtwarzanie po awarii w fabricu RDMA z rozróżnieniem ruchu TP, PP i DP
[arXiv:2612.06953](https://arxiv.org/abs/2612.06953)
W klastrze 16 384 GPU awaria sprzętowa zdarza się średnio co ok. 3 h. Dodatkowa 1 ms opóźnienia na jednym ranku zwiększa p95 kolektywu TP 7,0×, PP 1,57×, a DP tylko 1,13×. PRISM łączy trzy mechanizmy: ECMP świadomy tieru równoległości, asymetryczne pre-markowanie przy FRR (dławienie DP w obronie TP) oraz kolejność migracji QP według czasu od ostatniego checkpointu. Model dla 16k GPU daje odtworzenie w 1 065 ms i dostępność rosnącą z 94,8% do ok. 99,99%. **Analiza:** Walidacja sprzętowa objęła tylko 4× H100, a skalę 16k pokazano wyłącznie w modelu. Fabric musi znać tier kolektywu, czyli NCCL musi tagować ruch. To dodatkowa zależność w stosie i potencjalny lock-in przy innych bibliotekach kolektywów. Kierunek jest jednak słuszny: QoS powinien wynikać z wrażliwości kolektywu na opóźnienie, a nie z samej klasy ruchu RoCE.

#### ReComp (arXiv 2612.07690): odtwarzanie kolektywów w treningu geo-rozproszonym po awarii łącza WAN bez cofania postępu
[arXiv:2612.07690](https://arxiv.org/abs/2612.07690)
Autorzy pokazują, że reroute przy stałych „rodzicach” kolektywu więzi job za wąskim gardłem nawet przy idealnym scentralizowanym TE. ReComp sprowadza odtwarzanie do frakcyjnego pakowania arborescencji rozwiązywanego metodą MWU w 56,3 ms dla 50 węzłów. „Zero-Stall Byte-Range Handoff” maskuje 50–200 ms latencji control plane WAN. Czas odtworzenia AllReduce spada o 16–58% wobec hot-repair, a w ns-3 router drops są o 42,8% niższe. **Analiza:** Dla treningu rozpiętego na wiele kampusów awaria SRLG jest zdarzeniem pewnym, więc mechanizm adresuje realny failure mode. Wyniki pochodzą jednak z symulacji i prototypu, nie z produkcyjnego WAN.

#### ScaleWeave (arXiv 2612.04762): tensor parallelism 2D w dużych domenach scale-up
[arXiv:2612.04762](https://arxiv.org/abs/2612.04762)
W domenach od kilkudziesięciu do kilkuset GPU klasyczne TP i EP komunikują się nieefektywnie, a schematy 2D, nieopłacalne na 8 GPU, zaczynają wygrywać. 2D ETP dla MoE z rebalancingiem ekspertów daje na 64 GPU do 1,53× przepustowości i do −40,6% czasu iteracji. **Analiza:** Wartość większych domen (NVL72/144, UALoE) zależy od zmiany strategii równoległości, nie od samego pasma. Planując zakup większej domeny scale-up, trzeba też zaplanować pracę nad frameworkiem. Brakuje danych dla 144+ GPU.

#### TempoRank (arXiv 2612.02749): rozmieszczenie GPU minimalizujące czas rekonfiguracji OCS
[arXiv:2612.02749](https://arxiv.org/abs/2612.02749)
Opóźnienie rekonfiguracji OCS zależy od wolumenu i rozkładu ruchu optycznego między rundami kolektywu. Algorytm w czasie liniowym wyznacza placement, który ukrywa rekonfigurację, bez zmiany algorytmu kolektywu. Autorzy podają do 1,63× przyspieszenia i do 60% mniej wymaganych OCS. **Analiza:** Mniej OCS to bezpośrednio niższy capex fabricu optycznego (wzorzec Apollo). Wymaga to jednak kontroli schedulera nad placementem, trudnej w neocloudach o współdzielonych klastrach. Wyniki są wyłącznie numeryczne.

#### OpenC2 dla cyklu życia programów eBPF (arXiv 2612.05843)
[arXiv:2612.05843](https://arxiv.org/abs/2612.05843)
Profil aktuatora OpenC2 obejmuje discovery, transfer artefaktu, attach, inspect i detach programów na hooku TC, z tokenami, allowlistą komend i wykonaniem bez powłoki. Latencja wynosi od 17,7 ms (query) do 135,4 ms (transfer), czyli 15–42 ms narzutu wobec natywnego `tc`. **Analiza:** Standaryzowany interfejs ogranicza uzależnienie od narzędzi jednego dostawcy (Cilium, Calico) przy wdrażaniu programów mitygacji DDoS na brzegu. Narzut jest akceptowalny w płaszczyźnie zarządzania, ale nie w pętli reakcji. Brakuje testów na setkach węzłów i atomowości rolloutu.

## Ryzyka rynku AI/GPU

#### SpaceX 8-K (04.12): leasing GPU od Apollo do 51,3 mld USD sprzętu, ok. 8,28%, 15% wpłaty przed każdą transzą
[SEC 8-K](https://www.sec.gov/Archives/edgar/data/1181412/000162828026077444/spcx-20261201.htm)
Master Equipment Lease z 01.12 obejmuje pody GPU dostarczane transzami, każdą z najmem na ok. 5 lat. Czynsz kwartalny to 1/19 kosztu transzy plus odsetki ok. 8,28%. Przed każdą transzą SpaceX wpłaca 15% (ok. 7,7 mld USD przy pełnym wolumenie). Wcześniejsze wyjście wymaga spłaty z make-whole. **Analiza:** Koszt ok. 8,3% dla najsilniejszego kredytobiorcy w sektorze wyznacza dolną granicę kosztu długu pod GPU. Amortyzacja w 19 kwartałach przy spadających stawkach wynajmu B300/GB300 zostawia mały bufor na wartość rezydualną. Make-whole zamyka SpaceX w zobowiązaniu niezależnie od popytu najemców, głównie Anthropic. Słabsi gracze będą płacić więcej, zwłaszcza po ewentualnej podwyżce stóp Fed 08–09.12.

#### Oracle: 5-letni CDS na rekordowych ok. 385 pb (+21 pb 04.12); sąd nie oddalił pozwu obligatariuszy o emisję 18 mld USD
[PrimeXBT (dane Reuters)](https://primexbt.com/news/oracles-credit-default-swaps-hit-a-record-384-87-basis-points-as-ai-buildout-wor/), [ad-hoc-news](https://www.ad-hoc-news.de/boerse/news/unternehmensnachrichten/oracle-s-borrowing-costs-spike-and-a-bondholder-suit-survives-as-openai-revenue-miss-rattles/70650665)
Po raporcie WSJ o płaskich przychodach OpenAI kurs spadł o ok. 9,5%, a CDS ustanowił rekord (356 pb 25.11, 371 pb 30.11, 384,87 pb 04.12). Rentowność obligacji 2031 to ok. 8,47%. Sąd stanu NY dopuścił do dalszego biegu pozew dotyczący dokumentów emisji obligacji za 18 mld USD. Według zebranych danych Oracle ma ok. 125 mld USD długu, ok. 288 mld USD zobowiązań leasingowych DC i ujemny FCF do 2H FY2028. **Analiza:** CDS na poziomie high-yield przy ratingu BBB−/Baa2 z perspektywą negatywną to rynkowa wycena obniżenia ratingu do poziomu śmieciowego (junk). Taki downgrade podniósłby koszt refinansowania i mógłby uruchomić kowenanty w leasingach DC. Backlog 664 mld USD jest skoncentrowany na OpenAI, co czyni retencję jednego klienta głównym ryzykiem. Klienci OCI powinni negocjować przenośność obciążeń i krótsze zobowiązania.

#### TeraWulf: ok. 5 mld USD obligacji high-yield pod kampus 401 MW dla Anthropic; gwarancja Google wygasa, gdy Anthropic uzyska rating IG (FT 03.12)
[The News (za FT)](https://www.thenews.com.pk/latest/1426296-ai-data-center-developer-terawulf-announces-high-yield-debt-sale)
Obligacje są 5-letnie, prowadzi Morgan Stanley, do tego ok. 1 mld USD equity TeraWulf. Obiekt w Hawesville (KY) ma 20-letni najem wart ok. 19 mld USD. Pierwsza hala ma być gotowa pod koniec 2027 r., reszta do połowy 2028 r. Gwarancja czynszu od Google wygasa po 3 miesiącach utrzymywania przez Anthropic ratingu inwestycyjnego. **Analiza:** Ryzyko kredytowe przechodzi z Google na Anthropic właśnie wtedy, gdy obiekt zaczyna generować przychód, a Anthropic ma setki mld USD zobowiązań compute. Struktura „5-letni dług na 20-letni najem” zakłada refinansowanie w 2031 r. przy nieznanych stopach. Każde opóźnienie budowy przesuwa przychód, ale nie odsetki.

#### Szwecja: Svenska kraftnät wstrzymuje do 30.06.2027 decyzje o nowych przyłączach ≥50 MW, głównie z powodu DC (03.12)
[Svenska kraftnät (TT)](https://via.tt.se/pressmeddelande/4672000/besked-om-nya-stora-elanslutningar-pausas-for-att-varna-elforsorjningen?lang=sv)
Do 30.06.2027 operator nie wydaje wstępnych ani ostatecznych decyzji przyłączeniowych dla poboru od 50 MW. Wyjątkiem są projekty, które wnoszą nową generację w tym samym obszarze, a już zarezerwowana moc nie jest objęta pauzą. **Analiza:** Nordyckie lokalizacje (tania energia, free cooling) przestają być rezerwą mocy dla europejskich neocloudów w horyzoncie 2027–2028. Projekty bez własnej generacji tracą co najmniej 7 miesięcy na samą decyzję, a pierwsze MW przesuwają się o 1–2 lata. Rośnie wartość istniejących rezerwacji przyłączy, a premię zyskują operatorzy z zakontraktowaną mocą i modele behind-the-meter.

#### Wielka Brytania: komisja Izby Gmin bada krajową politykę dla DC – próg 100 MW liczony tylko dla IT, koszty sieci, przyłącza do 15 lat (05.12)
[The Register](https://www.theregister.com/on-prem/2026/12/05/mps-probe-the-price-of-britains-ai-infrastructure-ambitions/5314647)
Komisja NPS for Data Centres zbiera dowody do 21.12, a konsultacja rządowa trwa do 08.01. Pytania dotyczą progu 100 MW liczonego bez chłodzenia, wpływu DC na rachunki odbiorców i kolejek przyłączeniowych sięgających 15 lat. **Analiza:** Liczenie samego IT zaniża realny pobór o 20–40%, więc zmiana definicji objęłaby procedurą krajową więcej projektów. Debata o przerzucaniu kosztów sieci (por. BAAJA/FERC w rejestrze) zapowiada wyższe opłaty przyłączeniowe i przesunięcia harmonogramów AI Growth Zones.

## Newsletters summary

#### The Business Engineer – „The Economics of Intelligence in 2027” (07.12)
[businessengineer.ai](https://businessengineer.ai/p/the-economics-of-intelligence-in)
Autor analizuje esej Satyi Nadelli o „cost-to-outcome frontier”: powyżej pewnego progu dokładanie inteligencji do zadania przestaje się opłacać. Dane z tekstu: Copilot Fusion (routing per zadanie między modelami Anthropic i OpenAI) uzyskał 60 pkt w Artificial Analysis Coding Agent Index wobec 62 dla Claude Code z Opus 5.5, przy koszcie 5,59 zamiast 11,42 USD za zadanie. Ewaluację finansował GitHub. Microsoft-Decision-1, czyli Qwen3.5-9B dotrenowany do wyboru spośród zdefiniowanych opcji, ma być 35× szybszy od modelu frontier przy koszcie ok. 0,04 USD za mln tokenów. Według prospektu Anthropic ma 7 dostawców mocy i ponad 750 mld USD zobowiązań, część typu take-or-pay. Umowę compute ze SpaceX można wypowiedzieć z 90-dniowym wyprzedzeniem po początku 2027 r. Micron potwierdził 05.12 wyjście z mobilnego NAND na rzecz dostaw dla DC.

**Analiza:** Dla architekta wniosek jest konkretny: warstwa routingu modeli (router, ewaluacje, trace’y) staje się punktem kontroli kosztu i marży. Powinna być własna albo przynajmniej przenośna, a nie wbudowana w jednego dostawcę. Klasyfikatory decyzyjne 9B przy 0,04 USD/Mtok przesuwają dużą część ruchu agentowego z GPU klasy frontier na tanie inferencje, co zmienia mix pojemności: więcej małych, gęstych endpointów i mniej długich sesji na B300. Klauzule 90-dniowego wyjścia w umowach compute Anthropic to sygnał ryzyka dla finansowania DC dedykowanych jednemu najemcy (por. TeraWulf). Wyjście Microna z mobilnego NAND wzmacnia presję cenową na pamięć w urządzeniach brzegowych.

*(Druga wiadomość z etykietą NEWSY, „The Business of AI in 2027”, została już omówiona w rejestrze 04.12 i tu jej nie powtarzamy.)*

## Implikacje praktyczne

1. **Scale-up fabric 2027–2029:** przy projektowaniu klastrów poza ekosystemem Nvidii zakładać Ethernet scale-up (ESUN/UEC/UALoE) zamiast natywnego UALink. Wymagać od dostawców roadmapy interoperacyjności na warstwie transportowej i testów latencji dla domen ≥256 XPU. Pozostać przy natywnym UALink oznacza ryzyko jednego dostawcy krzemu (Astera).
2. **Koszt kapitału jako parametr architektury:** dolna granica długu pod GPU to ok. 8,3% (SpaceX/Apollo), a Oracle płaci już stawki high-yield. W TCO na 3–5 lat przyjmować krótszą ekonomiczną żywotność GPU i wyższy WACC dostawców. Kontrakty z neocloudami i OCI zabezpieczać klauzulami przenośności, prawem do step-down i escrow na przedpłaty.
3. **Energia ważniejsza niż lokalizacja:** szwedzkie moratorium (≥50 MW do 06.2027) i brytyjskie kolejki do 15 lat sprawiają, że w Europie realna jest tylko moc już zarezerwowana albo własna generacja. Planując ekspansję w regionie, trzeba wyceniać opcje na istniejące przyłącza, a nie greenfield.
4. **Higiena platform zarządzających:** Exchange OWA, VSPC, CODESYS i Acquia pokazują, że konsole zarządcze i PaaS z sekretami są głównym celem. Potrzebne są inwentaryzacja ekspozycji, wyłączenie dostępu z internetu, rotacja sekretów jako proces cykliczny i detekcja behawioralna zamiast list IP (FBI PSA).
5. **Serving LLM:** standaryzować dezagregację P/D z jawnymi SLO TTFT i TPOT oraz zapasem współbieżności. Testować sub-4-bit KV (Octave) dla długich kontekstów. Uwzględnić łamiące zmiany w Ray 2.61 (token auth) i SGLang 1.0 (CUDA 13) w oknie aktualizacji Q1 2027.

## Trend tygodnia

Fizyczna podaż sprzętu AI nadal rośnie: Hon Hai ma rekordowy listopad, a TSMC brakuje wafli i narzędzi front-end. Jednocześnie warstwa finansowa wyraźnie się napina: CDS Oracle bije rekordy, a koszt długu pod GPU nawet dla SpaceX wynosi ok. 8,3%. Kredytodawcy przenoszą ryzyko na najemców przez gwarancje warunkowe (Google/TeraWulf) i przedpłaty (Nebius), co koncentruje ryzyko na kilku laboratoriach frontier. Ograniczenie podaży przesuwa się z krzemu na energię: Szwecja dołącza do Danii i Norwegii, a Wielka Brytania przegląda zasady przyłączania DC. Na poziomie technologii rynek scale-up konsoliduje się wokół Ethernetu i NVLink, a dezagregacja P/D i agresywna kwantyzacja KV stają się standardem u wszystkich dostawców akceleratorów. W warstwie aplikacyjnej rośnie znaczenie routingu modeli, który przenosi marżę z dostawcy modelu na właściciela routera i ewaluacji. Bezpieczeństwo dryfuje w stronę ataków prowadzonych przez agentów i celujących w płaszczyzny zarządzania.

## To obserwować

1. **Poprawka Microsoftu dla CVE-2026-145693** (Exchange SE) i ewentualne dodanie do CISA KEV. Równolegle CODESYS 4.24.0.0 i firmware OEM w grudniu.
2. **Oracle 5Y CDS i decyzje agencji ratingowych** (BBB−/Baa2 z perspektywą negatywną): przekroczenie 400 pb lub downgrade to sygnał dla całego finansowania DC.
3. **Posiedzenie Fed 08–09.12** i spready project bonds DC: wpływ na kolejne emisje neocloudów (TeraWulf, Nebius).
4. **Nebius:** terminy dostaw mocy dla Microsoftu (połowa do końca 2026 r.) i pierwsze przedpłaty 2027 r.
5. **Ethernet scale-up:** pierwsze krzemy UALoE i ESUN (Marvell, Broadcom, Astera) oraz deklaracje AWS co do interkonektu Trainium4 po decyzji Marvella.

---
*Uwagi metodologiczne: kanał https://semianalysis.com/feed/ jest nieaktualny (ostatni wpis 09.2025); użyto https://newsletter.semianalysis.com/feed, gdzie po 04.12 nie ma nowych wpisów. Kanały HPCwire (`/feed/`, `/aiwire/feed`) i newsroom Gartnera zwróciły 403, dlatego przeszukano je pośrednio, bez nowych pozycji z 05–07.12. NVIDIA Technical Blog: brak wpisów po 04.12.*
