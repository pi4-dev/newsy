# Raport Zbiorczy IT – 2026-12-10

Zakres: od edycji 2026-12-09 do 2026-12-10 07:30 (Europe/Warsaw); dwie pozycje (Munich Re, Australia Post) dotyczą zdarzeń z 04–07.12, których nie ma w rejestrze. Źródła obowiązkowe: NVIDIA Technical Blog osiągalny (nowy wpis NCCL z 09.12). Stary adres semianalysis.com/feed/ nie aktualizuje się od 09.2025, więc użyty został newsletter.semianalysis.com (wpis VLSI 2026 z 10.12). HPCwire (oba feedy) zwraca 403. Gartner nie opublikował w oknie komunikatu o infrastrukturze AI.

## Raport technologiczny

### Biznes

#### Broadcom FQ4 FY2026: oprogramowanie infrastrukturalne (VMware) +28% r/r przy marży operacyjnej 83% (09.12)
Przychód za kwartał zamknięty 01.11.2026 wyniósł 35,4 mld USD (+97% r/r). Infrastructure software dał 8,91 mld USD (+28% r/r), półprzewodniki 26,5 mld USD (+140%). Za cały FY26 przychód to 106,5 mld USD, a FCF 45,3 mld USD. Według rozmowy z inwestorami marża brutto oprogramowania wynosi 94%, a operacyjna 83%. Na Q1 FY27 Broadcom prognozuje ok. 8,6 mld USD z oprogramowania (+27% r/r). Przychodu VMware osobno nie podano.
**Znaczenie:** Wzrost o 27–28% przy takiej marży pochodzi z konwersji na subskrypcje VCF i podwyżek cen, a nie z przyrostu wdrożeń. Odnowienia w 2027 r. będą miały ten sam profil cenowy. Kalkulacje TCO migracji (OpenShift Virtualization, Nutanix, Proxmox) należy liczyć bez założenia rabatów.
Link: https://investors.broadcom.com/news-releases/news-release-details/broadcom-inc-announces-fourth-quarter-and-fiscal-year-2026

#### Cloudflare podnosi cenę R2 Standard o 23%, egress nadal bez opłat (09.12)
Stawka rośnie z 0,015 do 0,0185 USD za GB-miesiąc. Nowe subskrypcje pay-as-you-go płacą ją od 01.01.2027, istniejące od marca 2027, a kontraktowe przy odnowieniu. Ceny Infrequent Access i operacji klasy A/B się nie zmieniają. Cloudflare uzasadnia podwyżkę kosztem sprzętu i nie zapowiada obniżki po poprawie podaży. Jednocześnie wprowadza rezerwowane pasmo na dedykowanych łączach w krokach po 100 Gbps.
**Znaczenie:** Inflacja NAND/HDD przechodzi do cenników object storage. Przewaga „zero egress” zostaje, ale różnica do S3 Standard (0,023 USD) się kurczy. W budżetach 2027 trzeba przyjąć wzrost ceny za GB-miesiąc o 15–25% i zabezpieczyć cenę w kontraktach na cały okres umowy.
Link: https://www.theregister.com/saas/2026/12/09/cloudflare-hikes-r2-storage-prices-23-keeps-egress-free/5315545

#### Synergy: kolokacja przekracza 20 mld USD przychodu na kwartał, hyperscalerzy mają 42% (09.12)
Według Synergy przychody kolokacji w III kw. 2026 wyniosły 20,3 mld USD (+18% r/r). Średni wzrost z ostatnich czterech kwartałów to 17%, wobec 11% w czterech poprzednich. AWS, Microsoft, Meta i Google odpowiadają za 42% przychodów i są też największymi klientami segmentu retail. Wholesale zyskuje ponad 1 pp udziału na kwartał. Synergy prognozuje, że do 2029 r. hyperscalerzy przekroczą 60% całej mocy DC.
**Znaczenie:** Enterprise konkuruje z hyperscalerami o te same zasilone hale, co oznacza wcześniejsze rezerwacje MW, dłuższe terminy umów i mniejszą podaż retail w hubach FLAP-D.
Link: https://www.theregister.com/off-prem/2026/12/09/ai-appetite-pushes-colocation-revenue-past-20b-a-quarter/5315615

#### Wielka Brytania: National Cyber Action Plan – zakaz okupu dla sektora publicznego i części CNI (09.12)
Plan zakazuje płacenia okupu sektorowi publicznemu i „wybranym” operatorom CNI, ale wymogi raportowania zostały okrojone. Dostawcy sektora publicznego będą musieli mieć Cyber Essentials lub równoważne kontrole. Reforma Computer Misuse Act wprowadzi ochronę dla testów bezpieczeństwa, choć nie określono, kogo obejmie. Data center i część MSP trafią pod Cyber Security and Resilience Bill, z egzekwowaniem nie wcześniej niż w 2028 r.
**Znaczenie:** Operatorzy DC i MSP w UK mają ok. 2 lata na przygotowanie się do reżimu w stylu NIS2. Przy zakazie okupu w CNI jedyną opcją po ataku jest sprawdzony restore.
Link: https://therecord.media/uk-national-cyber-action-plan

### Technologia

#### NemesIIS (CVE-2026-142748): masowa eksploatacja IIS/ASP.NET, ok. 1 600 przejętych serwerów w 36 h, wpis do KEV (09.12)
Nowe wobec wpisu z 09.12, gdzie luka była tylko pozycją Patch Tuesday:
- Luka (CVSS 9,8) to łańcuch błędów logicznych w pipeline kompilacji ASP.NET w .NET Framework. Do RCE wystarcza jedno nieuwierzytelnione żądanie HTTP ze spreparowaną ścieżką na domyślnym IIS z ASP.NET.
- Na Exchange daje RCE bez uwierzytelnienia. Na SharePoint wymaga konta z prawem edycji. ASP.NET Core i .NET 5+ nie są podatne.
- VulnCheck opublikował PoC. Według Huntress do 21:00 UTC 09.12 przejęto 1 579 serwerów w 1 437 organizacjach.
- Działania po przejęciu: GodPotato, kradzież kluczy AWS i ASP.NET machine keys, webshelle, Cobalt Strike, NukeRAT, koparki.
- CISA dodała lukę do KEV z terminem 12.12.

**Znaczenie:** Sama łatka nie wystarcza. Skradzione machine keys pozwalają dalej wykonywać kod przez ViewState, dopóki nie zostaną zrotowane razem z sekretami aplikacji. Trzeba też przeszukać hosty pod kątem webshelli. Najtrudniejsza jest inwentaryzacja: aplikacje firm trzecich na .NET Framework i zapomniane serwery IIS na brzegu.
Link: https://www.theregister.com/security/2026/12/09/critical-microsoft-nemesiis-bug-under-widespread-attack-just-hours-after-disclosure/5315704 · https://www.securityweek.com/microsoft-nemesiis-vulnerability-exploited-within-hours-of-disclosure/

#### Munich Re odcina od internetu wszystkie systemy na świecie po atakach na spółki grupy (07–09.12)
Odłączone zostały Munich Re, ERGO i MEAG we wszystkich lokalizacjach. Od 07.12 trwa „kontrolowany restart” w kolejności krytyczności usług, a według spółki pełne przywrócenie „może potrwać”. Wektor ataku nie jest znany, nikt się nie przyznał i nie wiadomo, czy wyciekły dane. Sprawę prowadzi bawarska prokuratura ds. cyberprzestępczości.
**Znaczenie:** To ten sam wzorzec co w Woolworths: globalny kill switch, a potem etapowy restart. Procedura izolacji całego brzegu musi być przećwiczona razem z kolejnością przywracania usług. Atak na największego reasekuratora ryzyka cyber zwiększa też prawdopodobieństwo ostrzejszego underwritingu polis cyber w 2027 r.
Link: https://therecord.media/munich-re-cyber-insurance-offline · https://www.securityweek.com/cyberattacks-hit-several-munich-re-group-companies/

#### Ivanti ITSM: pierwsza próba eksploatacji dzień po ujawnieniu luki CVSS 10 (09.12)
Nowe wobec wpisu z 09.12: Previdian zarejestrował w honeypotach próbę RCE (polecenia Windows przez PowerShell i połączenie zwrotne do zewnętrznego serwera). Nie wiadomo, czy celem była CVE-2026-126124 (deserializacja, CVSS 10), czy starsze CVE-2026-12744/12745. Poprawki: SaaS w wersji 2026.3.1.3, on-prem w listopadowej aktualizacji gałęzi od 2025.3 do 2026.2.
**Znaczenie:** Okno od ujawnienia do pierwszych prób wynosi ok. 24 h, podobnie jak przy NemesIIS. Instancje on-prem wystawione do internetu trzeba załatać albo schować za ZTNA bez czekania na KEV.
Link: https://www.securityweek.com/hackers-target-ivanti-itsm-a-day-after-max-severity-flaw-comes-to-light/

#### Windows Server 2025: awaryjny „hotpatch do hotpatcha” KB5143439 dla luki VM escape (08–09.12)
Grudniowy hotpatch na CVE-2026-122215 nie instalował się na serwerach z październikową aktualizacją OOB KB5134137. Luka to RCE w usługach kryptograficznych, które pozwala administratorowi VM wykonać kod w procesie worker VM na hoście. Microsoft wydał tego samego dnia KB5143439, także dla Datacenter: Azure Edition. To druga w krótkim czasie wpadka hotpatchy, bo listopadowy mógł powodować crash.
**Znaczenie:** Na hostach Hyper-V z hotpatchingiem trzeba sprawdzić faktyczny stan łatki tej luki, bo dla platform wielodzierżawczych to ścieżka ucieczki z VM. Model bez restartów wymaga osobnej weryfikacji compliance.
Link: https://www.theregister.com/on-prem/2026/12/09/microsoft-issues-a-hotpatch-for-a-hotpatch-on-the-same-day/5315494

#### Australia Post: dane 5,3 mln osób, w tym płace 335 tys. pracowników (wykrycie 04.12, ujawnienie 08–09.12)
Wyciekły dane ok. 5 mln klientów (imię i nazwisko, adres, e-mail) oraz ok. 335 tys. obecnych i byłych pracowników, w tym data urodzenia, wynagrodzenie i fundusz emerytalny. Dane kart i dokumentów tożsamości według firmy nie wyciekły. Wektora nie ujawniono.
**Znaczenie:** Dane CRM i kadrowo-płacowe w jednym incydencie wskazują na wspólny magazyn danych (SaaS lub hurtownię) i słabą segmentację. To kolejny duży incydent w AU po Woolworths.
Link: https://www.securityweek.com/australia-post-data-breach-impacts-5-3-million-people/

#### Nvidia: wyciek opublikowany przez The Gentlemen pochodzi ze środowiska nienazwanego dostawcy (09–10.12)
Nowe wobec wpisu z 06.12 (roszczenie INC Ransom): 08.12 grupa The Gentlemen opublikowała zbiór z dokumentacją inżynieryjną i dziesiątkami tysięcy e-maili. Nvidia oświadczyła, że to „informacje techniczne ze środowiska dostawcy zewnętrznego” i nie ma śladów kradzieży danych klientów ani pracowników. Grupa zarzuca Nvidii, że nie poinformowała inwestorów.
**Znaczenie:** Kolejny wyciek przez ODM/EMS. Dokumentacja płyt, BOM i walidacji ułatwia ataki na firmware BMC i UEFI, więc ocena ryzyka dostawców musi sięgać poziomu ODM.
Link: https://www.theregister.com/security/2026/12/10/nvidia-blames-ransomware-gangs-leak-on-third-party-supplier/5315739

#### Krótko: ICS Patch Tuesday i IBC Bank (09.12)
- **ICS Patch Tuesday:** Siemens wydał 13 biuletynów (ok. 30 luk), w tym krytyczne RCE w Sicam FCM Configurator i Sentron PAC1261 Data Manager oraz luki wysokie w S7-1500, PCS i Comos. Schneider wydał 2 biuletyny. Część luk nie ma jeszcze poprawek. https://www.securityweek.com/ics-patch-tuesday-siemens-schneider-close-out-the-year/
- **International Bank of Commerce (Teksas):** socjotechnika polegająca na podszyciu się pod pracowników, a potem dostęp do zewnętrznego konta chmurowego z SSN i dokumentami klientów (25–26.11) i szantaż. Najsłabszym ogniwem są helpdesk i konta chmurowe poza głównym tenantem. https://therecord.media/texas-bank-cyberattack-ransomware

## Raport AI-ML

### Biznes

#### Broadcom: AI za 22,3 mld USD w IV kw. (+245% r/r), cel AI na FY27 podniesiony do 125 mld USD, marża spada do ok. 71% (09.12)
Custom XPU stanowią ok. 75% przychodu AI i rosną o 270% r/r. Na Q1 FY27 Broadcom prognozuje 26 mld USD z AI. Marża brutto spada z 73% do ok. 71%, bo HBM w XPU przechodzi przez bilans Broadcomu niemal bez narzutu, a firma płaci z góry za wafle i pamięć. Plan wolumenowy: w FY27 4 XPU dla 4 klientów, w 2028 r. co najmniej 5. Tomahawk 6 (100 Tb/s) jest już w wolumenie, Tomahawk 7 (200 Tb/s) ma wejść pod koniec 2027 r. Hock Tan przesuwa istotny scale-up po Ethernecie na 2H 2027, a w praktyce na 2028 r. Broadcom śledzi ok. 40 lokalizacji land-power-shell na 2028 r. i zakłada uruchomienie tylko ok. 60% z nich.
**Analiza:** Lock-in przesuwa się z GPU na XPU projektowane pod jednego klienta, co dla hyperscalera obniża koszt tokena, ale zamyka ścieżkę migracji. Przesunięcie Ethernet scale-up na 2028 r. oznacza, że do tego czasu NVLink pozostaje jedyną dojrzałą domeną scale-up dla zakupów „off the shelf”. Założenie 60% uruchomień to wprost przyznany rozjazd między planowaną a oddaną mocą.
Link: https://in.investing.com/news/stock-market-news/earnings-call-transcript-broadcom-tops-q4-2026-forecasts-lifts-ai-outlook-93CH-5749875

#### AMD na konferencji Barclays: MI450 w produkcji od III kw., data center ok. +50% kw/kw w IV kw., popyt ograniczony podażą (09.12)
CFO Jean Hu zapowiada w 2027 r. wzrost przychodów o ponad 80%, a w data center ponad dwukrotny. Wąskie gardła to wafle od 2 do 6 nm, pakowanie CoWoS/EFB i DRAM. AMD przenosi moce waflowe i back-end z segmentów client i gaming do DC. Helios startuje z wąską grupą ODM/OEM, a zarząd mówi o potrzebie budowy „o rząd wielkości więcej szaf”. Docelowa marża brutto to 55–58%, przy czym AI w DC ma niższą marżę niż serwerowe CPU.
**Analiza:** Ryzyko przesuwa się na integrację na poziomie szafy (zasilanie, chłodzenie cieczą, walidacja fabricu u nowych ODM). Pierwsze dostawy Helios należy planować z buforem na burn-in i niższą dostępnością w pierwszych kwartałach. Przesuwanie mocy z segmentu client do DC może też podnieść ceny i wydłużyć terminy dostaw stacji roboczych i laptopów.
Link: https://www.investing.com/news/transcripts/amd-at-barclays-tech-conference-ai-demand-outruns-supply-93CH-5077160

#### Intel na konferencji Barclays: zapasy CPU wyczerpane, substraty głównym ograniczeniem, Microsoft wybiera pakowanie EMIB (09.12)
Produkcja Granite Rapids wzrośnie ponad dwukrotnie i nadal nie pokryje popytu. Microsoft wybrał EMIB, a przychody z tego tytułu mają ruszyć w 2H 2027. Diamond Rapids wygrał w Microsofcie i Oracle. AMD równolegle raportuje silny popyt na 64–96-rdzeniowe EPYC jako head node dla GPU i TPU.
**Analiza:** W 2027 r. węższym gardłem dla zakupów węzłów AI mogą być CPU hostów, a nie GPU. Zamówienia na head node i serwery CPU dla orkiestracji agentów warto składać razem z GPU. EMIB to realna druga ścieżka pakowania obok CoWoS, ale z innym ekosystemem narzędzi.
Link: https://www.investing.com/news/transcripts/intel-at-barclays-tech-conference-supply-ai-demand-drive-outlook-93CH-5077543

#### TSMC: listopad 561,9 mld NT$ (+63,5% r/r, −4,3% m/m) (10.12)
Od stycznia do listopada przychody wyniosły 5,05 bln NT$ (+45,3% r/r). Od sierpnia przychód miesięczny utrzymuje się powyżej 500 mld NT$.
**Analiza:** Spadek m/m przy deklaracji C.C. Weia „nie mam więcej wafli” (wpis z 07.12) wskazuje na sufit wolumenowy, a nie słabnący popyt. To spójne z sygnałami AMD, Intela i Broadcomu z tego samego dnia.
Link: https://ijr.com/discover/tsmc-november-revenue-jumps-63-5-on-ai-demand-7d447257

#### Giga Energy: 465 mln USD na modułowe DC AI, plan 7,4 GW do 2030 r. (09.12)
GigaBase składa się z 8 modułów kontenerowych (zasilanie, chłodzenie, compute) z własnymi transformatorami SN, rozdzielnicami i chłodzeniem direct-to-chip, produkowanych w Long Beach i Houston. Spółka deklaruje uruchomienie w 9 miesięcy i ma 14 lokalizacji z zatwierdzonym przyłączem. Plan mocy: 1,2 GW (2027), 2,5 GW (2028), 7,4 GW (2030). Nie podano żadnego klienta.
**Analiza:** Pionowa integracja omija kolejki na transformatory i rozdzielnice, które dziś wyznaczają czas budowy. Ścieżka do 7,4 GW opiera się jednak wyłącznie na deklaracjach i nie jest zakontraktowana.
Link: https://globenewswire.com/news-release/2026/12/09/3418274/0/en/giga-energy-raises-465m-to-deliver-turnkey-ai-data-centers-faster-and-accelerate-time-to-intelligence.html

### Technologia

#### NCCL 2.32 Runtime Diagnostics: test pasma przy inicjalizacji i kontrole RAS na całym klastrze (NVIDIA, 09.12)
- **Diagnostyka aktywna** (`NCCL_RUN_DIAGNOSTICS=1`): przy tworzeniu komunikatora uruchamia `ib_write_bw` do maksymalnie dwóch sąsiednich węzłów i flaguje ranki odbiegające o ponad 30% od mediany. Kosztuje ok. 5,7 s na 8 rankach. W przykładzie zajęty `mlx5_0` dawał 136 Gb/s przy medianie 440 Gb/s.
- **Diagnostyka RAS** (`NCCL_RUN_RAS_DIAGNOSTICS=1` lub `ncclras -D` na działającym jobie): porównuje między rankami ACS/ATS/IOMMU (warunek GPUDirect RDMA), Xid/SXid, wersje sterowników, liczbę i prędkość łączy NVLink oraz faktyczny transport. Wychwytuje więc ciche przejście z NVLink na PCIe. Przebieg na 512 rankach (64×8 H100) trwa ok. 42 ms.
- **Przypadek z wpisu:** nieaktualny `/etc/nccl.conf` na przeinstalowanym węźle zostawił `NCCL_IB_HCA` nieustawione. Ruch poszedł przez NIC storage’owy i cały job zwolnił o ok. 30% bez żadnego błędu.

**Analiza:** Problem „wolnego joba bez błędów” przechodzi z ręcznego triage’u do telemetrii runtime. Wyniki są jednak tylko informacyjne i nic nie przerywają. Trzeba je parsować (`NCCL DIAG`) w health checkach Slurm/K8s i bramkach CI obrazów węzłów, a zbieranie SXid wymaga uprzywilejowanego dostępu. Rozwiązanie działa tylko na stosie NVIDIA (IB/RoCE) i uzupełnia NVIDIA Health Validation (wpis z 09.12).
Link: https://developer.nvidia.com/blog/solve-nccl-communication-issues-faster-with-runtime-diagnostics/

#### SemiAnalysis – VLSI 2026: TSMC A16 kontra Intel 18A-P kontra Samsung SF2P oraz 3D DRAM „Z-Angle” (10.12)
- **TSMC A16** (Super Power Rail, direct backside contacts, wolumen od IV kw. 2026): względem N2P +8–10% częstotliwości, ok. −20% mocy i −8–10% powierzchni, Vmin niższe o 70 mV. Backside 3D MIM daje 1010 nF/mm² decap, dwa razy więcej niż N2P. Działa odbiornik 224G PAM-4 w krzemie; Intel na 18A nie pokazał jeszcze 224G.
- **Intel 18A-P:** jest w risk production i daje ponad 9% wydajności przy tej samej mocy lub ponad 18% mniej mocy względem 18A. Ma piątą parę Vt i tranzystory „PowerBoost” z podwójnym kontaktem źródła.
- **Samsung SF2P:** zostaje przy zasilaniu wyłącznie od frontu.
- **SAIMEMORY/Intel/PSMC (Z-Angle):** prototyp stosu 8 wafli DRAM 25 nm (każdy zcieniony do ok. 3 µm) na wafel peryferii, łączonych fusion bondingiem z przelotkami wykonywanymi po złożeniu stosu. Stos ma ok. 64 µm i 9 GB na chip, wobec 720–775 µm dla HBM.

**Analiza:** Dla akceleratorów z lat 2028+ backside power i gęsty decap zmniejszają guardband napięciowy przy prądach rzędu kA, co daje kilka procent mocy na układ. 224G SerDes na A16 ma znaczenie dla chipletów I/O pod przełączniki 200T. Z-Angle eliminuje TSV per warstwa, czyli główny koszt BEOL w HBM. Na razie to prototyp i nie pokazano kluczowych parametrów pasma, ale kierunek może obniżyć koszt pamięci przy akceleratorze, dziś głównego czynnika marży XPU.
Link: https://newsletter.semianalysis.com/p/vlsi2026

## euro neocloud

### Nscale (Londyn)

#### Budowa kampusu Monarch (Wirginia Zachodnia, kontrakt z Anthropic na ok. 45 mld USD) wstrzymana do czasu domknięcia finansowania (09.12)
**Fakty:**
- Nscale ogłosił „managed ramp-down of work at the Monarch Compute Campus”. Prace są „tymczasowo wstrzymane, while we address project financing”, bo finansowanie „not yet secured”.
- Spółka zakłada zamknięcie finansowania w I kw. 2027 r. i dopiero wtedy wznowi budowę. Na placu zostają ekipy krytyczne ze względów bezpieczeństwa.
- Rozmowy o kredycie pomostowym z gwarancją kredytową Nvidii trwają dłużej niż planowano. Bloomberg pisze o zamrożeniu zatrudnienia i problemach z płatnościami dla dostawców.
- Kontrakt z Anthropic (ok. 44,6–45 mld USD na 6 lat, sierpień 2026) według relacji pozwala Anthropic odstąpić, jeśli Nscale nie dotrzyma terminów finansowania lub dostaw. Kampus miał dawać do 2 GW w 1H 2028.
- Reakcja rynku po sesji 09.12: CoreWeave −2,2%, Nebius −2,5%, IREN −3,2%.
- Nowe wobec rejestru: wpis z 04.12 mówił o przesunięciu IPO i potrzebie ponad 30 mld USD. Teraz budowa faktycznie stoi i jest data docelowa finansowania.

#### Rezygnacja z przejęcia Anyscale (Ray) za 1,65 mld USD w akcjach (Bloomberg, 09.12)
**Fakty:**
- Transakcja z 30.07, płatna w akcjach i zależna od IPO, w dokumencie IPO była opisana jako „central”. Anyscale pozostaje niezależny, a obie firmy mają ogłosić wspólną usługę.
- Powody: opóźniony backstop Nvidii dla kredytu pomostowego i IPO przesunięte na 2027 r. COO Justin Osofsky: „We've put more discipline in place on spending”.
- Źródła wtórne podają też zamrożenie rekrutacji i cięcie wydatków uznaniowych. Źródło pierwotne tego nie potwierdza.

**Ocena analityczna (Nscale):**
- **Wykryte sygnały ostrzegawcze:**
  - Trzy źródła kapitału zawodzą jednocześnie: IPO (przesunięte), gwarancja Nvidii (opóźniona) i dług projektowy (niedomknięty).
  - Prawo odstąpienia Anthropic jest powiązane z terminami, więc każdy miesiąc postoju zjada bufor harmonogramu.
  - Z wcześniejszych wpisów: klauzula Macquarie (do 256 mln GBP) zależna od najmu dla ByteDance.
  - Rezygnacja z „centralnego” przejęcia oznacza zmianę strategii z full-stack na ochronę kapitału.
- **Ocena ryzyka: Wysokie, z tendencją do Krytycznego.** To podniesienie względem 04.12, bo ryzyko finansowe przeszło w wykonawcze (budowa stoi). Nie oceniamy jako Krytyczne, bo kontrakt kotwiczny z Anthropic obowiązuje i podano konkretny termin finansowania. Brak finansowania w I kw. 2027 r. przy odstąpieniu Anthropic oznaczałby gwałtowną utratę wartości aktywów.
- **Wniosek (nie fakt):** przy ograniczonym kapitale projekty europejskie (Stargate Norway, Loughton w UK, Portugalia) prawdopodobnie spadną w priorytetach. Klienci z rezerwacjami mocy w tych lokalizacjach powinni sprawdzić harmonogramy i zabezpieczenia przedpłat.
- **Linki:** https://www.bloomberg.com/news/articles/2026-12-09/nscale-pauses-construction-of-a-major-data-center-for-anthropic · https://www.investing.com/news/stock-market-news/nscale-to-temporarily-pause-work-at-west-virginia-ai-campus-over-financing-delays-5077953 · https://www.siliconrepublic.com/business/nscale-reportedly-drops-1-65bn-anyscale-deal-over-cost-concerns

### Cały segment (Nebius, Nscale, Fluidstack i inni partnerzy Nvidii)

#### 10-Q Nvidii (09.12): neocloudy mają opóźnienia w pozyskiwaniu kapitału, a Nvidia odkupi niesprzedaną moc
**Fakty:**
- Nowy czynnik ryzyka: „Our neocloud partners have experienced, and may continue to experience, delays or changes in planned capital raising… Adverse market conditions could further constrain their access to capital or delay these projects.”
- Umowy usług chmurowych Nvidii z neocloudami to 32 mld USD (2028–2032+), wobec 36 mld USD w lipcu. Nvidia zobowiązała się odkupić moc, której partnerzy nie sprzedadzą.
- Według wcześniejszych wypowiedzi CFO gwarancja działa dopiero po tym, jak partner pozyska finansowanie i uruchomi moc.
- Nowe wobec rejestru: wpis z 05.12 opisywał tylko opóźnienie 10-Q i słabości kontroli.

**Ocena analityczna:**
- **Wykryte sygnały ostrzegawcze:** formalne przyznanie przez dostawcę, który dotąd był de facto kredytodawcą ostatniej instancji, że neocloudy mają problem z finansowaniem. Gwarancje są warunkowe, więc nie chronią etapu budowy, a tam leży dziś największe ryzyko (przypadek Monarch).
- **Ocena ryzyka: Średnie** dla segmentu. Najbardziej narażeni są gracze z budowami greenfield bez kontraktów take-or-pay z hyperscalerami. Nebius ma przedpłaty od Microsoftu i Mety, więc jest mniej narażony.
- **Linki:** https://techcrunch.com/2026/12/09/nvidia-just-issued-a-slew-of-new-warnings-about-problems-with-its-business/ · https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000101/nvda-20261025.htm

## AI for networking

#### Cisco Decision Model 1: „decision plane” dla AgenticOps z ustrukturyzowanymi decyzjami i latencją poniżej 250 ms (09.12)
Model zwraca decyzje z prawdopodobieństwami zamiast wolnego tekstu, w trzech trybach: wybór, scoring, tak/nie. Ma służyć do routingu modeli, guardraili i triage’u incydentów. Jest w developer preview przez Cisco Cloud Control. Według Cisco dorównuje modelowi referencyjnemu lub go przewyższa w 4 z 5 benchmarków, z mocną stroną w walidacji dowodów i detekcji intruzów.
**Analiza:** Rozdzielenie „decyduj” od „generuj” umożliwia progowanie (auto-remediacja tylko powyżej zadanej pewności) i audyt, czyli wzorzec bezpieczniejszy niż LLM sterujący zmianami bezpośrednio. Latencja poniżej 250 ms wystarcza do triage’u, ale nie do pętli sterowania w ścieżce danych. Dostęp tylko przez Cisco Cloud Control oznacza lock-in i wymaga sprawdzenia, czy telemetria opuszcza środowisko klienta. Kalibracja prawdopodobieństw na własnych danych jest warunkiem użycia progów.
Link: https://blogs.cisco.com/ai/cisco-decision-model-1-the-decision-plane-for-agenticops

#### EVPN nad EBGP na Cisco IOS XE: prawie minuta konwergencji przez domyślny advertise-interval 30 s (ipSpace, 09.12)
W testach na Catalyst 8000v pierwsza aktualizacja EVPN typu 2 wychodzi od razu, a każda kolejna czeka na 30-sekundowy timer MRAI, także w AF L2VPN EVPN. Obejście to `advertise-interval 0` dla sąsiadów EBGP w tej AF. Błąd jest trudny do diagnozy, bo debug zmienia timing. Autor zauważa, że wyjaśnienie przyczyny od asystenta AI było zawodne.
**Analiza:** W fabricach leaf–spine z EBGP w underlay i overlay, także front-endach klastrów AI i sieciach storage, ruch MAC/IP i failover hostów kończą się dziesiątkami sekund blackholingu. Domyślne MRAI różnią się między NX-OS, EOS i IOS XE. Szablony IaC, zwłaszcza generowane przez LLM, muszą ustawiać timery jawnie, a testy integracyjne powinny mierzyć czas konwergencji, nie tylko osiągalność.
Link: https://blog.ipspace.net/2026/12/cisco-ios-xe-evpn-ebgp/

#### NetGenie: LLM ewolucyjnie przepisuje regułowy estymator pasma WebRTC i wyprzedza GCC (arXiv 2612.15033, 09.12)
Działa w dwóch zagnieżdżonych pętlach. Najpierw LLM ewoluuje reguły wyboru bitrate’u (mutacja i krzyżowanie na podstawie statystyk reguł), potem poprawia definicje stanów sieci według korelacji z ground truth. Na 600 trace’ach mediana QoE wynosi 0,43–0,50, wobec 0,27 dla Google Congestion Control i 0,20 dla kontrolera wygenerowanego przez Codex jednorazowo. Jest też mniej zamrożeń obrazu.
**Analiza:** To wzorzec „LLM jako inżynier offline, deterministyczny i audytowalny kod w produkcji”, bez kosztu inferencji w ścieżce danych. Ryzyka: przeuczenie do rozkładu trace’ów i brak gwarancji fairness wobec innych przepływów, więc potrzebna jest bramka ewaluacyjna (por. EvalTransfer, wpis z 08.12).
Link: https://arxiv.org/abs/2612.15033

#### Lokalizacja anomalii w sieciach wielodomenowych z pomiarów perfSONAR (WLCG), wdrożenie produkcyjne (arXiv 2612.15079, 09.12)
System łączy traceroute, straty, one-way delay i przepustowość. Najpierw odróżnia niegroźne zmiany ścieżek od degradacji, a potem rzadką tomografią lokalizuje wspólne segmenty problemów bez dostępu do telemetrii operatorów. Został zwalidowany na znanych incydentach i ticketach.
**Analiza:** Podejście przydaje się dla ruchu DC–DC przez wiele AS-ów (trening geo-rozproszony, replikacja datasetów). Koszt sond rośnie jak O(n²) par, a przy rzadkich trasach identyfikowalność jest słaba. Rozwiązanie jest otwarte i niezależne od dostawcy.
Link: https://arxiv.org/abs/2612.15079

#### Olympus: modułowy framework do trenowania kontroli przeciążenia opartej na RL, gotowej do wdrożenia (arXiv 2612.14711, 09.12)
Framework rozdziela środowisko, stan, akcję, nagrodę i learnera. Obsługuje trening single- i multi-agent, symulację, emulację i realne stosy transportowe bez zmian w aplikacjach. Odtwarza Orca i Astraea i dodaje wariant model-based (DreamerV3) z adaptacją po wdrożeniu.
**Analiza:** Obniża koszt powtarzalnej ewaluacji RL-CC, która jest główną barierą wdrożeń. Adaptacja online niesie ryzyko dryfu polityki i niestabilności przy współistnieniu z CUBIC i BBR, więc w DC potrzebne są guardraile i kanarki. Na razie dotyczy WAN i hostów, nie fabricu RoCE.
Link: https://arxiv.org/abs/2612.14711

## Ryzyka rynku AI/GPU

#### Nscale wstrzymuje budowę kampusu dla Anthropic – modelowy przypadek rozjazdu między DC rozpoczętymi a oddanymi (09.12)
Szczegóły w sekcji euro neocloud. Z perspektywy rynku kontrakt z kontrahentem o wysokiej jakości (Anthropic, ok. 45 mld USD) nie wystarczył do domknięcia długu projektowego, mimo że rozmowy obejmowały gwarancję Nvidii. Jeśli Anthropic skorzysta z prawa odstąpienia, część popytu na moc w 2028 r. przejdzie do innych dostawców. Dla rynku długu to sygnał, że wartość kontraktu przestała wystarczać jako zabezpieczenie projektu bez sponsora z bilansem klasy IG.
Link: https://www.investing.com/news/stock-market-news/nscale-to-temporarily-pause-work-at-west-virginia-ai-campus-over-financing-delays-5077953

#### Broadcom: gwarancje wartości rezydualnej mają wzrosnąć z 1,5 mld USD do ok. 50 mld USD na koniec FY27 (09.12)
Po Nvidii, która ma 118 mld USD gwarancji brutto, w tym 105 mld USD dla SB Energy, drugi duży dostawca krzemu przejmuje ryzyko kredytowe i rezydualne klientów, żeby zrealizować sprzedaż. Ekspozycja ma wzrosnąć ponad 30-krotnie w rok i odpowiadać ok. 40% prognozowanego przychodu AI na FY27. Broadcom jednocześnie płaci z góry za wafle i HBM. Przy założeniu, że uruchomionych zostanie tylko ok. 60% z ok. 40 lokalizacji na 2028 r., rośnie prawdopodobieństwo, że gwarancje zostaną wywołane przez opóźnione projekty.
Link: https://in.investing.com/news/stock-market-news/earnings-call-transcript-broadcom-tops-q4-2026-forecasts-lifts-ai-outlook-93CH-5749875

#### Nvidia 10-Q: 11 nowych czynników ryzyka, zobowiązania łącznie 518 mld USD, kary eksportowe „reasonably possible and could be material” (09.12)
Nowe wobec wpisu z 05.12:
- przegląd sprzedaży na Tajwan nadal trwa;
- nowe wymogi licencyjne dla Brazylii, Indonezji, Malezji, Singapuru i Tajlandii;
- odpis ok. 1,8 mld USD na niepublicznych papierach wartościowych;
- ryzyko dla przejęcia Hugging Face (12,93 mld USD);
- kontrolom finansowym „should no longer be relied upon”.

Zobowiązania dostawcze i na moc wynoszą 390 mld USD, gwarancje 118 mld USD, a umowy chmurowe z neocloudami 32 mld USD. Dwóch klientów odpowiada za 18% i 17% należności.
**Analiza:** Część popytu końcowego jest syntetyczna, bo dostawca sam podtrzymuje wykorzystanie mocy partnerów. Spadek wykorzystania u neocloudów trafi więc do rachunku wyników Nvidii. Licencje dla Azji Płd.-Wsch. wydłużą cykl dostaw i rozpoznawania przychodu w tym kanale.
Link: https://techcrunch.com/2026/12/09/nvidia-just-issued-a-slew-of-new-warnings-about-problems-with-its-business/

#### Spready obligacji projektowych DC: mediana +107 pb w dwa miesiące, rozwarstwienie według najemcy (dane 08.12)
Mediana spreadu 11 obligacji projektowych DC w JNK wzrosła z 274 pb (08.10) do 381 pb (08.12), a z nową emisją Applied Digital do 409 pb. To bliżej poziomu single-B (397 pb) niż BB (214 pb). Nowe wobec wpisu z 09.12: ComputeCo 4 wyceniono na 95,607% nominału przy kuponie 8,5%, co daje ok. 9,6% rentowności do 2031 r. Rozrzut według najemcy:
- Cipher/Amazon: 179–243 pb;
- WULF/Fluidstack z backstopem Google: 228 pb;
- APLD/Oracle: 437 pb;
- APLD/CoreWeave: 487 pb;
- Galaxy Helios (CoreWeave): 854 pb;
- niezabezpieczone obligacje CoreWeave: mediana 1 072 pb (z 848 pb).

**Analiza:** Koszt kapitału zależy bardziej od najemcy niż od aktywa. Emisja TeraWulf na ok. 5,25 mld USD (Anthropic) według stanu na 09.12 nadal nie była wyceniona. To analiza wtórna, liczona z holdingów JNK i raportów 8-K.
Link: https://aistockwire.com/blog/ai-data-center-bonds-single-b-junk-applied-digital-terawulf-december-2026

#### Podaż: AMD, Intel i Broadcom jednego dnia o niedoborach wafli, pakowania, DRAM i substratów; Samsung podnosi ceny DRAM o kolejne 20% (09.12)
AMD wskazuje wafle 2–6 nm, CoWoS/EFB i DRAM. Intel ma wyczerpane zapasy CPU i głównym ograniczeniem są u niego substraty. Broadcom wskazuje wafle, pamięć i substraty i płaci dostawcom z góry. Samsung według TechPowerUp podniósł ceny DRAM w IV kw. o kolejne 20%, co daje skumulowany wzrost o 274% od IV kw. 2025 (DDR5: z 8,7 USD w X.2025 do 48 USD w IX.2026).
**Analiza:** Ryzyko przesuwa się z kryzysu popytu na kryzys wykonania. Komponenty płacone z góry, gwarancje i kontrakty take-or-pay wiszą na DC, które się opóźniają (Nscale, Nebius NJ). Stawki najmu dla mniejszych bloków GPU spadają (wpisy z 06–08.12), a koszt nowego serwera rośnie przez DRAM, co ściska marżę neocloudów z obu stron. Rozjazd najwcześniej będzie widać w zapasach i przedpłatach dostawców.
Link: https://www.investing.com/news/transcripts/amd-at-barclays-tech-conference-ai-demand-outruns-supply-93CH-5077160 · https://www.techpowerup.com/355550/samsung-pushes-for-another-20-dram-price-hike-in-q4

## Newsletters summary

#### MIT: pierwszy satelitarny pomiar emisji z DC – Colossus 2 emituje ok. 870 kg NOx/h, ok. 19× więcej niż przy standardowych kontrolach (TLDR Hardware)
Zespół MIT uśrednił godzinowe odczyty NASA TEMPO w oknach dwutygodniowych z korektą na wiatr i skalibrował metodę na danych z kominów 7 elektrowni. Kampus w Memphis, zasilany głównie tymczasowymi turbinami gazowymi bez kontroli emisji, emitował średnio ok. 870 kg NOx/h, maksymalnie 1 250 kg/h. Metoda daje regulatorom i społecznościom niezależny od operatora pomiar „behind-the-meter”. To zwiększa ryzyko prawne i regulacyjne dla mostów gazowych w DC (por. pozew przeciw Nebius w NJ, wpis z 06.12) i może wymusić SCR i droższe turbiny w budżetach zasilania tymczasowego.
Link: https://news.mit.edu/2026/data-centers-can-produce-pollution-detectable-from--space-1208

#### OpenRouter State of AI 2026: 250 bln tokenów tygodniowo, ok. 46× więcej niż rok wcześniej (TLDR, TLDR AI)
W ostatnim pełnym tygodniu listopada OpenRouter przetworzył 250 bln tokenów, wobec 5,4 bln w tygodniu 01.12.2025. Od 28.09 każdy tydzień przekracza wolumen z całego roku XII.2024–XI.2025, a głównym motorem są autonomiczni agenci. Dla capacity planningu inferencji oznacza to, że ruch agentowy (długie konteksty, wiele wywołań na zadanie) dominuje nad czatem. Rośnie znaczenie prefix cache i routingu KV-aware, a prognozy liczone według liczby użytkowników przestają być miarodajne.
Link: https://openrouter.ai/state-of-ai/2026

#### Workload Authorization Grant (WAG): otwarty standard na OAuth dla dostępu agentów z indywidualnymi poświadczeniami (TLDR AI)
Standard współtworzą Anthropic, Defakto, Okta, OpenAI i Ping Identity. Każdy agent dostaje własne, śledzone poświadczenie zamiast współdzielonych kluczy API. Wsparcie jest w becie w Claude Managed Agents. Dla architektury IAM oznacza to, że tożsamość agentów przechodzi do warstwy OAuth i workload identity (obok SPIFFE). Wymaga to rozliczalności per agent w logach (Datadog, SIEM) i polityk wygasania tokenów, a w praktyce eliminuje długowieczne sekrety w konfiguracjach agentów, czyli wektor z ostatnich incydentów CI.
Link: https://claude.com/resources/articles/workload-authorization-grant

#### Aarno Labs PTSan: LLM pisze exploity n-day za 8,9–78 mln tokenów, a na binariach z PTSan nie znalazł obejścia po 2 mld tokenów (TLDR InfoSec)
Niecenzurowany model DeepSeek napisał zweryfikowane PoC dla n-day w Redis, rsync, ImageMagick i NGINX. Po przebudowie tych samych binariów z PTSan (sanitizer LLVM wiążący każdy wskaźnik z granicami jego alokacji) nie znalazł obejścia mimo dostępu do kodu źródłowego. Badanie objęło tylko 4 cele i jeden model. Wniosek praktyczny: dla wystawionych usług C/C++ z wolnym cyklem łatek przebudowa z sanitizerem jest mierzalnym środkiem przejściowym. Trzeba jednak zmierzyć narzut CPU i pamięci przed użyciem w ścieżce krytycznej (Redis jako cache inferencji).
Link: https://www.aarno-labs.com/blog/post/raising-the-token-cost-of-memory-safety-exploitation/

#### Tolmo: audyt PQC na żywych handshake’ach – 79% ze 112 endpointów już negocjuje X25519MLKEM768 (TLDR InfoSec)
Hybrydowa wymiana kluczy działa domyślnie przez Cloudflare, CloudFront, Node 24 i Go 1.27. Luki: własna polityka AWS ELB, systemowe git i curl na OpenSSL 3.0, żadna z 8 rodzin kluczy podpisu nie jest PQ, a GitHub HTTPS, Slack, Stripe i logowanie Azure pozostają klasyczne. Sugerowana kolejność: najpierw sprawdzić rzeczywiste handshake’i (`openssl s_client -groups X25519MLKEM768`) i KEX (nie wymaga nowych certyfikatów), potem biblioteki TLS w subprocesach, a na końcu łatwa rotacja kluczy podpisu.
Link: https://tolmo.com/blog/post-quantum-migration-pre-flight/

#### Mops Stealer: 3 560 złośliwych repozytoriów GitHub z ponad 350 kont, uruchomionych w ok. 22 h (TLDR InfoSec)
Socket opisał nowy wektor: fałszywe narzędzia i cheaty w ZIP-ach z hasłem (omijają skanery). Stub w Rust podnosi uprawnienia, dodaje wykluczenia Defendera i omija UAC i AMSI, a pluginy kradną m.in. poświadczenia VPN i serwerów oraz konfiguracje narzędzi AI do kodowania. Wpis z 03.12 dotyczył dystrybucji przez skills agentów. Nowe są skala i infrastruktura (IOC: moooooooooooops[.]cv, 192.162.199[.]167, exfil na TCP 1488) do zablokowania na proxy i firewallach.
Link: https://socket.dev/blog/github-mops-stealer

#### Redis 8.12: SQ8 dla wektorów, skompresowane bitmapy i kompaktowe sorted sets (TLDR IT)
Wydanie obniża zużycie pamięci w wielu strukturach danych. Wprowadza też atomowe przenoszenie w kolejkach priorytetowych, TTL dla pojedynczych członków zbioru i ochronę kluczy przed eviction. SQ8 (8-bitowa kwantyzacja skalarna) zmniejsza pamięć indeksu wektorowego ok. 4× kosztem niewielkiej utraty recall, co przy obecnych cenach DRAM jest bezpośrednią oszczędnością w warstwie RAG i semantic cache.
Link: https://redis.io/blog/more-room-for-your-data-and-simpler-application-workflows-in-redis-812/

#### Microsoft wzywa Kongres do pilnych regulacji AI, w tym KYC dla dostępu do modeli w chmurze (TLDR AI)
Brad Smith proponuje ograniczenie najbardziej zaawansowanych badań do rządów i laboratoriów narodowych oraz obowiązek identyfikacji przez dostawców chmury, kto korzysta z modeli. Dla operatorów chmur i neocloudów KYC na poziomie dostępu do modeli i GPU oznaczałby nowe procesy onboardingu i retencji logów. Wpisuje się to w reguły BIS o zdalnym dostępie (wpis z 05.12).
Link: https://www.theguardian.com/technology/2026/dec/08/microsoft-calls-for-ai-safety-laws-brad-smith

## Implikacje praktyczne

1. **Kontrakty na moc AI muszą mieć zabezpieczenia na etapie budowy, nie tylko eksploatacji.** Nscale/Monarch pokazuje, że kontrakt z najlepszym kontrahentem nie gwarantuje finansowania. Gwarancje Nvidii działają dopiero po uruchomieniu mocy, a spready obligacji DC zależą od najemcy (od 180 do ponad 1 000 pb). W horyzoncie 3–5 lat rezerwacje mocy u neocloudów powinny zawierać kamienie milowe finansowania z prawem wyjścia, escrow zamiast przedpłat i plan B u drugiego dostawcy na 20–30% wolumenu.
2. **Planowanie zakupów pod ograniczenia komponentów, nie GPU.** Wyczerpane CPU (Intel), substraty, DRAM (+274% w rok) i wafle oznaczają, że w 2027–2028 wąskim gardłem będą head node, pamięć i storage (R2 +23%). Należy zamawiać pełne konfiguracje węzłów z twardą ceną, rozważyć ponowne użycie DDR4 przez CXL i kwantyzację indeksów (SQ8) w warstwach RAG.
3. **Lock-in przesuwa się na XPU projektowane pod klienta i na domeny scale-up.** Broadcom przesuwa Ethernet scale-up na 2028 r., a custom XPU to 75% jego przychodu AI. Przez 2–3 lata NVLink pozostaje jedyną dojrzałą opcją scale-up „z półki”. Warstwa inferencji powinna być przenośna (vLLM/SGLang, OCI, otwarte formaty wag), żeby można było migrować między GPU a XPU chmur.
4. **Okno od publikacji do eksploatacji spadło do godzin.** NemesIIS (ok. 1 600 serwerów w 36 h) i Ivanti ITSM (próby po 24 h) wymagają procesu łatania w 24–72 h dla systemów wystawionych do internetu, rotacji sekretów (machine keys) jako elementu procedury łatania oraz przećwiczonego kill switcha z etapowym restartem (Munich Re).
5. **Tożsamość agentów i telemetria fabricu jako warstwa kontrolna.** WAG (OAuth dla agentów), Cisco Decision Model (decyzje z prawdopodobieństwem) i NCCL RAS (diagnostyka runtime) to elementy jednej architektury: agent ma własną tożsamość, decyzje są progowane i audytowane, a stan fabricu weryfikowany automatycznie przed i w trakcie joba.

## Trend tygodnia

Najważniejszy sygnał dnia: kryzys finansowania neocloudów przestał być prognozą analityków i stał się faktem operacyjnym. Nscale wstrzymał budowę kampusu dla Anthropic, a Nvidia w 10-Q formalnie przyznała, że jej partnerzy mają problemy z pozyskaniem kapitału. Równocześnie AMD, Intel, Broadcom i TSMC zgodnie mówią o popycie przewyższającym podaż wafli, pakowania, DRAM i substratów. Rynek ma więc jednocześnie niedobór komponentów i nadmiar ryzyka wykonawczego po stronie budowy DC. Dostawcy krzemu coraz częściej sami finansują sprzedaż: Nvidia ma 118 mld USD gwarancji, a gwarancje Broadcomu mają wzrosnąć do ok. 50 mld USD. Ryzyko kredytowe przenosi się w ten sposób z neocloudów na bilanse producentów chipów, a koszt kapitału zależy coraz bardziej od tego, kto jest najemcą. W bezpieczeństwie dominuje kompresja czasu: od ujawnienia do masowej eksploatacji mijają godziny, a odpowiedzią dużych organizacji staje się globalne odcięcie od internetu i etapowy restart. W sieciach i MLOps widać przejście od ręcznej diagnostyki do wbudowanej telemetrii (NCCL RAS) i do LLM jako narzędzia offline, które generuje audytowalne reguły zamiast sterować w ścieżce danych.

## To obserwować

- **Nscale / Anthropic:** postęp finansowania Monarch przed terminem z I kw. 2027 r. (według części relacji luty), ewentualne skorzystanie przez Anthropic z prawa odstąpienia oraz wpływ na projekty europejskie (Stargate Norway, Loughton).
- **Spready obligacji projektowych DC i wycena emisji TeraWulf/Anthropic:** czy mediana przekroczy poziom single-B i jak rynek wyceni projekty z najemcami z sektora AI wobec hyperscalerów.
- **NemesIIS:** liczba przejętych serwerów IIS (Huntress), kampanie z użyciem skradzionych machine keys po załataniu oraz termin KEV 12.12.
- **Ceny DRAM i storage na I kw. 2027:** kolejne podwyżki Samsunga i SK hynix, przenoszenie kosztów do cenników chmurowych (R2, S3, instancje) i serwerów OEM.
- **ERCOT i FOMC:** raporty Batch Zero i Community Impact Review dla PUCT (spodziewane 10.12) oraz decyzja Fed o stopach, która wpłynie bezpośrednio na koszt refinansowania neocloudów.
