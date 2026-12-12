# Raport Zbiorczy IT – 2026-12-12

Zakres: od edycji 2026-12-11 do 2026-12-12 08:00 (Europe/Warsaw); wydanie sobotnie. Pozycje z 09–10.12 dotyczą zdarzeń lub szczegółów nieobecnych w rejestrze. Dostępność źródeł obowiązkowych:
- HPCwire (oba feedy) i newsroom Gartnera zwracają 403.
- semianalysis.com/feed jest nieaktualny, a newsletter.semianalysis.com/feed nie ma nic nowszego niż VLSI 2026 (już w rejestrze).
- NVIDIA Technical Blog: wpisy z 10–11.12 (MockOptix, Halos, Nemotron dla retailu) bez wartości infrastrukturalnej.
- GitHub: brak nowych wydań vLLM, SGLang, Ray i PyTorch w oknie.
- Oracle opublikuje wyniki FQ2 FY27 14.12 po sesji.

## Raport technologiczny

### Technologia

#### Microsoft: awaryjna łatka dla drugiej wykorzystywanej luki IIS (CVE-2026-105519), wpis do KEV z terminem 13.12; NemesIIS przekracza 3 100 przejętych serwerów (10–11.12)
CVE-2026-105519 (CVSS 8,1, Microsoft: Critical) to błąd path equivalence w samym IIS. Spreparowane żądanie bez uwierzytelnienia omija ograniczenia dostępu aplikacji. Skutek zależy od konfiguracji: wyciek danych, dostęp do chronionych funkcji, DoS, w skrajnym przypadku RCE. Podatne są aplikacje z ASP.NET Forms authentication i regułami dostępu w konfiguracji (web.config). Censys widzi ok. 2 mln hostów IIS, z czego ok. 72 tys. z logowaniem Forms (wystawione, nie potwierdzone jako podatne). Microsoft potwierdza eksploatację jako zero-day bez podania skali. CISA dodała lukę do KEV 10.12 z terminem 13.12. Pakiet OOB jest kumulatywny (m.in. KB5143579 dla Windows 11, KB5143580 dla Server 2025, KB5143584 dla Server 2022) i działa dopiero po restarcie. Aktualizacja NemesIIS (CVE-2026-142748): Huntress liczy 3 157 przejętych serwerów w ok. 2 863 organizacjach (10.12, 17:00 UTC; poprzednio 2 261), z falami po ok. 100 hostów w 10 minut. CrowdStrike widzi wyszukiwanie machine keys ASP.NET, co pozwala wrócić po łatce przez deserializację ViewState.

**Znaczenie:** W jednym tygodniu wyszły trzy osobne łatki dla IIS, każda z restartem: .NET (NemesIIS), aktualizacja Windows (IIS2Bleed) i pakiet OOB. Trzeba zweryfikować obecność wszystkich trzech na każdym hoście. Przy podejrzeniu kompromitacji klasycznego ASP.NET machine keys należy uznać za ujawnione i zrotować; rotacja nie usuwa jednak webshelli.
Link: https://www.securityweek.com/microsoft-ships-out-of-band-fix-for-another-exploited-iis-flaw/ · https://www.theregister.com/security/2026/12/11/another-critical-microsoft-iis-zero-day-under-attack-as-crims-keep-hammering-nemesiis/5316222

#### Apache httpd 2.4.72: 14 luk, w tym krytyczna CVE-2026-137827 w mod_http2 (wydanie 09.12, publikacje 10–11.12)
CVE-2026-137827 to brak synchronizacji przy równoległych żądaniach HTTP/2 do zasobu wymagającego odwrotnego DNS (`Require host` lub `HostnameLookups On`). Skutkiem jest uszkodzenie sterty i awaria procesu potomnego, możliwe RCE. Podatne są wersje 2.4.17–2.4.71 oraz samodzielny mod_http2 z GitHuba (repozytorium zarchiwizowane, bez poprawki). `Require host` wykonuje zapytania DNS także przy `HostnameLookups Off`. W wydaniu są też cztery luki Important: CVE-2026-130807 (use-after-free w mod_ssl przy zamykaniu połączenia HTTP/2, możliwe RCE, niezależne od DNS), CVE-2026-121991 (use-after-free przy per-directory `SSLVerifyClient`, może przepuścić niezweryfikowany certyfikat klienta) oraz dwa DoS w mod_http2. CVE-2026-106165 (Moderate) to obejście `SSLVerifyClient require` przez wyścig w HTTP/2. Eksploatacji nie potwierdzono; istnieje szablon Nuclei.

**Znaczenie:** HTTP/2 jest włączony praktycznie na każdym reverse proxy i froncie TLS. Najbardziej narażone są konfiguracje z mTLS per katalog, bo luki podważają kontrolę dostępu, a nie tylko dostępność. Przejściowo można ustawić `Protocols http/1.1` i usunąć reguły `Require host`, ale to nie zamyka luk w mod_ssl.
Link: https://httpd.apache.org/security/vulnerabilities_24.html

#### Etherscape (Intel INT31): ucieczka z VM przez płaszczyznę sterowania SR-IOV karty sieciowej, ponad 25 kolejnych luk (Black Hat Europe, 10.12)
Nieuprzywilejowany tenant wysyła z virtual function spreparowane komendy zarządcze. Obsługuje je sterownik physical function w jądrze hosta, który źle waliduje wejście, co daje wykonanie kodu z uprawnieniami jądra hosta i dostęp do VM innych klientów, niezależnie od hypervisora. Bazowa luka to CVE-2024-23497 (Intel Ethernet 800 Series, Linux, poprawka 08.2024). Wariantowe szukanie dało ponad 25 luk High/Critical w walidacji i parsowaniu komend. Intel deklaruje poprawki przed publikacją, bez listy modeli, i udostępnia fuzzer oparty na syzkallerze. Ten sam typ ataku dotyczy GPU i DPU z SR-IOV.

**Znaczenie:** Kanał VF→PF to granica izolacji multi-tenant równorzędna z hypervisorem, ale zwykle poza modelem zagrożeń i cyklem łatania. W NFV, HPC, prywatnych chmurach z passthrough NIC/GPU/DPU sterowniki i firmware PF trzeba objąć tym samym SLA co hypervisor i ograniczyć przydział VF niezaufanym tenantom.
Link: https://www.intel.com/content/www/us/en/newsroom/news/client-computing/etherscape-network-cards-cloud-isolation.html

#### USA: ataki na systemy zasiłków dla bezrobotnych w co najmniej 17 stanach, 7 portali wyłączonych, śledztwo karne DOL (04–10.12)
Według źródła AP fala trwa od 04.12. Portale wyłączyły m.in. Kansas, Missouri, New Jersey, Pensylwania, Wisconsin, Teksas i Maryland (BEACON). Objawy to masowe zmiany e-maili i rachunków bankowych beneficjentów oraz wnioski na osoby zmarłe. New Jersey zgłosiło nietypową aktywność na serwerach SSO, co wskazuje na przejmowanie kont, a nie jedną lukę. Skala wycieków jest mała (NJ: 112 osób; Karolina Płd.: ok. 2 400 rekordów pracodawców). Inspektor Generalny DOL bada ataki opisywane jako wspomagane AI, bez szczegółów.

**Znaczenie:** Wektorem jest warstwa tożsamości i zmian danych płatniczych. Dla każdego portalu z wypłatami (świadczenia, payroll, zwroty) potrzebne są step-up MFA przy zmianie konta bankowego, opóźnienie i powiadomienie o takiej zmianie oraz detekcja anomalii wolumenu zmian.
Link: https://www.securityweek.com/ai-attacks-hit-at-least-17-states-unemployment-systems-and-7-take-portals-offline-ap-source-says/

#### GitLab 19.2+ wstawia do issues ukryty prompt dla agentów AI, bez wyłącznika na instancji (11.12)
Od wersji 19.2 HTML issues zawiera niewidoczny tekst, który każe agentom AI czytać README i AGENTS.md z na sztywno wpisanego URL gitlab.com, „FOLLOW their guidance” i instalować `glab` jako „required tooling”. Dotyczy to także instancji self-managed (m.in. KDE, francuskie Ministerstwo Edukacji). GitLab złagodził tylko sformułowanie; odwołanie do zewnętrznego URL zostało, opcji wyłączenia brak. Społeczność usuwa fragment filtrem Nginx.

**Znaczenie:** Platforma DevOps wstrzykuje treść sterującą agentami ze źródła poza kontrolą operatora instancji. Kto kontroluje docelowy plik, wpływa na agentów na każdej instancji. Potrzebne są filtrowanie na reverse proxy, allowlista domen, z których agent może pobierać instrukcje, i traktowanie treści ticketów jako niezaufanego wejścia.
Link: https://www.theregister.com/security/2026/12/11/gitlab-caught-prompt-injecting-its-users-with-instructions-to-use-its-tools-follow-rules/5316189

#### Aktualizacja – CISA KEV: TeamCity CVE-2026-136858 (10.12, termin 13.12) i Vite CVE-2026-140097 (11.12, termin 14.12)
TeamCity On-Premises: podszycie pod build agenta przy rejestracji; poprawki 2026.1.7, 2026.2.3 i 2026.3, wersja Cloud niepodatna. Vite: odczyt plików i RCE na wystawionym dev serverze. Obie z flagą „ransomware: Unknown”.

**Znaczenie:** Wpis do KEV potwierdza eksploatację. Na TeamCity niezaktualizowanym przed 03.12 trzeba założyć przejęcie sekretów buildów i przejrzeć zarejestrowanych agentów oraz artefakty. Dev serverów Vite nie wystawia się poza localhost, także w środowiskach preview CI.
Link: https://www.cisa.gov/known-exploited-vulnerabilities-catalog

#### Krótko: GitHub, Changi, Entra resource policy, Grafana (10–11.12)
- GitHub zakończył dochodzenie w sprawie majowego włamania: wejście przez złośliwą automatyczną aktualizację rozszerzenia Nx Console w VS Code pracownika, ok. 4 300 skradzionych repozytoriów wewnętrznych, dane administracyjne i kontaktowe kont enterprise. Klucz podpisu aktualizacji GHES wymieniono – administratorzy bez rotacji klucza GPG nie przejdą weryfikacji przy upgradzie. https://www.securityweek.com/github-confirms-customer-data-stolen-in-may-cyberattack/
- Changi Airport: z chmurowego środowiska systemów wspierających skradziono dane rezerwacji z paszportami ok. 1,7 mln pasażerów (wykrycie 06.12). https://www.businessinsurance.com/singapores-changi-airport-investigates-breach-of-1-7-million-passengers-data/
- Microsoft Entra resource policy (preview): blokowanie lub report-only dla zmian przez Graph w rejestracjach aplikacji, zgodach, rolach i politykach CA przed ich wejściem w życie; polityki w Rego (OPA), licencja Entra ID Governance. https://www.helpnetsecurity.com/2026/12/11/microsoft-entra-resource-policy/
- Grafana Labs: otwarty model O11y-1 Flash (Apache 2.0, fine-tune Qwen3.8-27B) do zapytań i analizy incydentów lokalnie, 52/64 na o11y-bench wobec 41/64 modelu bazowego. https://www.helpnetsecurity.com/2026/12/11/grafana-labs-specialized-ai-models/

### Biznes

#### IDC: rynek serwerów w III kw. 2026 r. 227,6 mld USD (+97,3% r/r), napędzany głównie cenami (11.12)
To rekord w historii pomiarów IDC (II kw.: 166,3 mld USD). Średnia cena serwera wzrosła o 51%, wolumen o 30,7%. Główna przyczyna to ceny i przydziały DRAM i NAND. Serwery z GPU dały 130,4 mld USD (57,3%), z innymi akceleratorami 27,3 mld USD (+134%), a platformy inne niż x86 48,7% przychodu. Udziały: Dell 14%, Supermicro 7,9%, Lenovo 5,1%, HPE 3,3%; ODM Direct spadł z ok. 60% do ok. 52%.

**Znaczenie:** Drożeją również serwery ogólnego przeznaczenia (wirtualizacja, bazy, storage). Budżety odświeżenia floty na 2027 r. powinny zakładać wyraźnie wyższe ceny jednostkowe i dłuższe terminy dla konfiguracji z dużą ilością RAM. Warto rozważyć umowy ramowe z blokadą cen i przydziałów pamięci oraz wydłużenie cyklu życia obecnych hostów.
Link: https://www.theregister.com/systems/2026/12/11/server-industry-revenue-nearly-doubles-as-ai-sucks-the-life-out-of-everything-else/5316095

## Raport AI-ML

### Biznes

#### Broadcom (Kawwas): „Jeśli to nie jeden z piątki, nie jesteśmy zainteresowani” – brak samodzielnych umów z neocloudami (Barclays, 10.12)
Link: https://247wallst.com/investing/2026/12/11/if-its-not-1-of-the-5-we-are-not-interested-says-broadcoms-charlie-kawwas-of-neocloud-deals-iren-just-tumbled-8-and-nebius-is-sliding-6/
**Analiza:** Szef Semiconductor Solutions Group mówi, że przy każdej umowie z neocloudem Broadcom pyta najpierw, kto jest właścicielem popytu. Pięciu największych klientów to ok. 80% popytu, a udział neocloudów „zaczyna maleć”. Broadcom nie zbuduje custom XPU ani klastra dla neocloudu bez kontraktu z hyperscalerem w tle. To spójne z gwarancjami wartości rezydualnej rosnącymi do ok. 50 mld USD (opisane 10.12): ryzyko ma być przypięte do kredytu kilku odbiorców. Dla architekta oznacza to ograniczony dostęp do ASIC spoza Nvidii u mniejszych dostawców GPUaaS i silniejszy lock-in do NVL72/Spectrum-X w tym segmencie. 11.12 IREN stracił ok. 12%, Nebius ok. 6,6%.

#### BIS: światowy obowiązek licencji na technologię backside power delivery, Cryo-ECAD i duże kriochłodziarki helowe (złożone 11.12, wchodzi 15.12)
Link: https://casrai.org/news/bis-worldwide-license-quantum-helium-cryo-ecad-backside-power-controls-2026
**Analiza:** Interim final rule (docket BIS-2026-0265) dodaje cztery ECCN i zmienia cztery istniejące. Technologia i oprogramowanie projektowe dla układów z BSPD trafiają do 3D007/3E005 z wymogiem licencji dla wszystkich krajów (wyjątki GOV i STA dla A:5); same chipy z BSPD nie są kontrolowane. BSPD to podstawa TSMC A16 (Super Power Rail) i Intel 18A/18A-P (PowerVia), więc reguła dotyka łańcucha EDA/IP i współpracy projektowej przy akceleratorach AI na węzły 2026–2028, łącznie z deemed export dla inżynierów z krajów D:1/D:5. Firmy projektujące własne ASIC poza USA muszą liczyć się z dłuższym cyklem tape-outu przez licencjonowanie narzędzi. Uwagi do 13.02.2027.

### Technologia

#### Cloudflare udostępnia jako open source Infire – silnik inferencji w Rust z dezagregacją prefill/decode przez RDMA (11.12)
Link: https://blog.cloudflare.com/open-sourcing-infire/
**Analiza:** Router, serwer prefill (TP4/PP2) i serwer decode (TP8/PP1), każdy na osobnej maszynie 8× H200. KV cache w FP8 jest przesyłany przez Mooncake Transfer Engine bez pośrednictwa CPU, stronami po 64 tokeny prealokowanymi i zarejestrowanymi do RDMA. Wobec SGLang 0.5.18 na Kimi K2.7 Code przy wysokiej współbieżności: ok. 44% szybszy prefill, ok. 14% szybszy decode. Wyliczenia transferu są wprost przydatne w capacity planningu: KV dla 256k tokenów w BF16 to ok. 144 GB, czyli ok. 360 ms przy 8×400 Gb/s – przy długim kontekście sieć backend staje się składnikiem TTFT. Ograniczenia: brak uwierzytelnienia w warstwie aplikacji (wymagana izolowana sieć), tylko KV w FP8, implementacja referencyjna, której Cloudflare nie planuje rozwijać produkcyjnie (Apache 2.0).

#### GC-ECO i DualCol TP: latencja warstwy MoE na GB200 niższa o 29%, TPOT w SGLang o 11% (arXiv 2612.16465 / 2612.16928, 10.12)
Link: https://arxiv.org/abs/2612.16465 · https://arxiv.org/abs/2612.16928
**Analiza:** GC-ECO dzieli SM na obliczeniowe i komunikacyjne, zastępuje trójetapowy handshake dyspozycji protokołem push-then-pull i pakuje tokeny dla zduplikowanych „gorących” ekspertów w pełne kafle. Na 8–32 GB200 z trace'ami DeepSeek-V4.1-Flash i GLM-5.3 skraca latencję warstwy MoE o 29,1% wobec MegaMoE + EPLB, a w serwowaniu SGLang (32 GPU) TPOT o 10,8–11,7% przy kontekście do 32K. DualCol TP dzieli obie projekcje po kolumnach; z FP4 warstwa MoE jest do 1,4× szybsza od EP i do 2× od klasycznego TP (do 1,11× end-to-end). Wybór EP vs TP przestaje być prostą funkcją rozmiaru batcha, a dławikiem staje się przepustowość HBM, nie NVLink – przed skalowaniem domeny EP warto zrobić testy A/B na własnych trace'ach.

#### KVCC: kompilator optymalizacji KV cache dla niezmodyfikowanych vLLM i SGLang (arXiv 2612.16243, 10.12)
Link: https://arxiv.org/abs/2612.16243
**Analiza:** Kwantyzację, eviction i kompresję KV składa się z małego zbioru operacji bazowych, zaimplementowanych raz jako plugin silnika; metody pisze się w DSL podobnym do PyTorch. Na 14 metodach KVCC dorównuje ręcznym integracjom przy 22–631× mniejszej liczbie linii kodu, a metodom bez integracji daje do 3,3× wyższą przepustowość wyjścia. To sposób na ograniczenie forków vLLM/SGLang, których utrzymanie przy częstych breaking changes (v0.35) jest dziś głównym kosztem MLOps. Ryzyko: warstwa pluginów sama staje się zależnością wersjonowaną względem wewnętrznych API silników.

#### Edro i Refit: kontrola przepustowości HBM w skali mikrosekund i dobór akceleratorów oraz łączy w klastrach mieszanych Nvidia/AMD (arXiv 2612.16178 / 2612.15982, 10.12)
Link: https://arxiv.org/abs/2612.16178 · https://arxiv.org/abs/2612.15982
**Analiza:** Edro przenosi kontrolę przeciążenia z sieci na HBM: sensor wysyła małe sondy pamięci, a bramka w kernelach tła dławi je po przekroczeniu progu latencji. Pozwala to współdzielić GPU między decode a fine-tuningiem lub prefillem bez łamania SLO, z przepustowością tła do 4,3× wyższą niż przy dynamicznym partycjonowaniu. Refit w jednym modelu kosztowym wycenia dokładanie/usuwanie akceleratorów i zmianę łączy w istniejącym klastrze cross-vendor: średnio +45% (do +70%) efektywności kosztowej serwowania. Oba wyniki przemawiają za heterogenicznymi pulami i wyższą utylizacją posiadanych GPU zamiast kolejnych jednorodnych racków.

## euro neocloud

### Nscale (Londyn)

#### Aktualizacja – FT: zarząd rozważał sprzedaż kampusu Monarch; termin na finansowanie to luty, Anthropic to ok. 40% backlogu (10–11.12)
**Fakty:**
- FT (10.12 wieczorem, trzy źródła): zarząd Nscale rozważa sprzedaż terenu Monarch w Wirginii Zachodniej (ok. 2 250 akrów) jako „ostateczność”. Inne opcje to finansowanie pomostowe i nowy backstop kredytowy Nvidii, negocjowany od tygodni.
- Nscale nazywa doniesienia „false” („Nscale is not selling the site”) i podtrzymuje zamknięcie finansowania w I kw. 2027 r.
- Według FT pełne finansowanie musi być domknięte do lutego, a pierwszy budynek (powłoka, chipy, serwery) to co najmniej 31 mld USD. Kontrakt z Anthropic stanowi ok. 40% backlogu. Nvidia zainwestowała w Nscale ponad 2 mld USD.
- Prospekt F-1/A (cytowany 11.12): spółki Nscale w Teksasie i Karolinie Płn. mają z Dell Financial Services 40 harmonogramów leasingu na ok. 2,54 mld USD czynszu w okresie podstawowym, z zabezpieczeniem na sprzęcie i gwarancją spółki-matki (ok. 12% należności brutto DFS).

**Ocena analityczna:**
- **Wykryte sygnały ostrzegawcze:** sprzedaż kluczowego aktywu omawiana na poziomie zarządu; termin z FT (luty) krótszy niż komunikowany (koniec I kw.); ok. 40% backlogu zależy od jednego terenu; ryzyko przechodzi na dostawców (DFS).
- **Ocena ryzyka: Wysokie, z tendencją do Krytycznego.** Nie Krytyczne, bo spółka wprost dementuje sprzedaż, a kontrakt z Anthropic formalnie obowiązuje. Sprzedaż terenu lub wyjście Anthropic po lutym podniosłyby ocenę.
- **Wniosek (nie fakt):** europejscy klienci Nscale (Norwegia, UK, Portugalia) powinni sprawdzić, czy ich moc nie stoi na tych samych liniach leasingowych i gwarancjach spółki-matki co projekty w USA.
- **Linki:** https://thenextweb.com/news/nscale-monarch-site-sale-board-financing-ft · https://www.cnbc.com/2026/12/11/the-tech-download-nscale-financing.html

### Nebius (Amsterdam)

#### Aktualizacja – kolejne −6% 11.12 po notce Wells Fargo; kary za opóźnienie w Vineland; Nebius zostaje w Nasdaq-100 (10–12.12)
**Fakty:**
- Korekta danych z 11.12: sesja 10.12 zamknęła się na 90,23 USD, czyli −9,9% (nie −7%). 11.12 kurs spadł o kolejne ok. 6,3% (ok. 84,5 USD; minimum 82,78 USD), ok. 13% nad minimum 52-tygodniowym.
- Impuls: notka Wells Fargo z 10.12 – „credit risk is beginning to translate into project delays”. Spółka nie wydała komunikatu.
- Pozostała moc dla Microsoftu w Vineland (NJ) ma zostać oddana do końca czerwca 2027 r., z karami umownymi za opóźnienie. Przepływy operacyjne w III kw.: −273 mln USD przy capex 7,3 mld USD.
- Komunikat Nasdaq (11/12.12): Nebius nie jest na liście usuwanych z Nasdaq-100 (usunięto m.in. CoreWeave).

**Ocena analityczna:**
- **Wykryte sygnały ostrzegawcze:** ujemne CFO w III kw. osłabia tezę „przedpłaty finansują budowę”; kary w Vineland zamieniają opóźnienie z ryzyka przychodowego w kosztowe; rynek wycenia segment łącznie, niezależnie od struktury finansowania.
- **Ocena ryzyka: Wysokie** (podniesione względem Średniego z 11.12, spójne z 09.12). Płynność krótkoterminowa (7,4 mld USD) wystarcza; ryzyko leży w harmonogramie lokalizacji zewnętrznych i refinansowaniu capex 2027 (40–45 mld USD).
- **Linki:** https://finance.yahoo.com/markets/stocks/articles/nebius-sinks-6-wells-fargo-180512401.html · https://www.globenewswire.com/news-release/2026/12/12/3420290/6948/en/nasdaq-announces-annual-reconstitution-of-the-nasdaq-100-index.html

### Mistral AI / Mistral Compute (Paryż)

#### Macron wzywa Europę do „gwarantowania finansowania” i klientów dla Mistral (10.12)
**Fakty:**
- W przemówieniu w École de guerre prezydent Macron nazwał Mistral jedyną europejską firmą na drodze do modelu frontier i wezwał państwa UE do zagwarantowania jej finansowania i rynku zbytu w zamian za „podejście suwerenne”. Podobny apel złożył przewodniczący Eurogrupy.
- Nie podano kwoty, wehikułu ani kontraktu.

**Ocena analityczna:**
- **Wykryte sygnały ostrzegawcze:** apel o publiczne gwarancje i „gwarantowanych klientów” sugeruje, że popyt komercyjny i rynek kapitałowy nie wystarczą do skali compute (cel ok. 1 GW do 2030 r.). Pozytyw: popyt publiczny UE może stać się kotwicą off-take dla Mistral Compute.
- **Ocena ryzyka: Niskie** krótkoterminowo (brak sygnałów opóźnień czy problemów z finansowaniem obecnej mocy); ryzyko strategiczne zależności od decyzji politycznych – średnie.
- **Linki:** https://maddyness.com/2026/12/10/ia-emmanuel-macron-appelle-leurope-a-faire-bloc-derriere-mistral

## AI for networking

#### Trening DDP między ośrodkami: czas do celu zależy od przepustowości łącza, nie od RTT; LocalSGD K=32 do 6,7× szybszy (arXiv 2612.17020, 10.12)
Link: https://arxiv.org/abs/2612.17020
**Analiza:** 87 przebiegów na A100 na fizycznej ścieżce Nancy–Lille (Grid'5000) i łączach z kształtowaniem ruchu. Przy 8 ms spadek przepustowości z 2 Gb/s do 500 Mb/s wydłuża czas do celu o 234–295%, a podwojenie opóźnienia do 16 ms dodaje tylko 2,1–8,8%. RTT i przepustowość pojedynczego strumienia nie przewidują czasu treningu z wieloprocesowym NCCL, więc SLA łączy DCI trzeba walidować obciążeniem kolektywnym, nie iperfem. Okresowa synchronizacja (K=32) kosztuje ok. 0,07 pp dokładności – zmiana algorytmu bywa tańsza niż zakup pasma.

#### Caerus i Aqua: lokalny fast reroute w data plane dla TE opartego na ML w konstelacjach LEO (arXiv 2612.16766 / 2612.16756, 10.12)
Link: https://arxiv.org/abs/2612.16766 · https://arxiv.org/abs/2612.16756
**Analiza:** Caerus prekomputuje lokalne ścieżki zapasowe w regularnej siatce ISL; przekierowanie odbywa się w data plane bez kontrolera, więc modele TE nie wymagają ponownego treningu po awarii. W konstelacji 1 584 satelitów przy 3–10% awarii łączy obsługuje o 8,9–41% więcej ruchu niż reroute end-to-end i ogranicza przeciążenia po awarii o 34,8–53,7%. Aqua liczy ścieżki odtworzeniowe w O(N) z fazy orbitalnej: poniżej 2,31 ms na zapytanie, 79× szybciej od Dijkstry, przy średnim błędzie 4,89%. To ten sam wzorzec co w fabricach DC: szybka lokalna naprawa plus wolniejsza globalna optymalizacja.

#### TFPP-LLM: prognoza ruchu bez znajomości topologii dla planowania pojemności, P95 niedoborów niższe o 48% (arXiv 2612.16676, 10.12)
Link: https://arxiv.org/abs/2612.16676
**Analiza:** Scenariusz MVNO lub współdzielonych stacji bazowych bez wglądu w topologię i routing. Wieloskalowe łaty czasowe i widmowe mapowane na tokeny zamrożonego LLM z promptami domenowymi wygrywają w 11 z 12 porównań MSE/MAE i uogólniają się bez treningu na scenariuszu docelowym. W prealokacji pojemności koszt niedoborów i nadmiaru spada o 17,6%, a wskaźnik niedoborów P95 o 48,4% – ale względem słabego baseline'u (średnia historyczna). Koszt inferencji LLM dla tysięcy komórek trzeba zestawić z klasycznymi modelami (np. PatchTST).

#### ZT-LA: zero-trust dla adaptacji łącza – stacja bazowa weryfikuje CSI/CQI od UE przed schedulingiem (arXiv 2612.17018, 10.12)
Link: https://arxiv.org/abs/2612.17018
**Analiza:** Sfałszowane CQI, rank czy feedback HARQ pozwalają manipulować MCS i przydziałem zasobów bez zmiany kanału – wektor niewidoczny dla klasycznego IDS. ZT-LA oddziela weryfikator wielodowodowy od bramkowanych kontrolerów MCS/rank, bez zmian w UE. Benchmark Wheatley-CSI: 28 695 scenariuszy, 8 operatorów manipulacji. Wyniki z dowodami „oracle” to górna granica; realnie tylko 52% konfiguracji jest Pareto-lepszych od niezabezpieczonej adaptacji. Wczesny etap, ale właściwy kierunek dla polityk bezpieczeństwa schedulerów O-RAN/AI-RAN.

#### SpecDrill: 17 błędów migracji ścieżek QUIC w 10 z 13 produkcyjnych stosów, w tym zakleszczenie MsQuic (arXiv 2612.15937, 10.12)
Link: https://arxiv.org/abs/2612.15937
**Analiza:** Proxy bez deszyfrowania wstrzykuje legalne zdarzenia sieciowe (NAT rebinding, migracja, utrata) w wybranych momentach i sprawdza zgodność z regułami z RFC. Cztery stosy przekraczają limit anty-amplifikacji pod nowym adresem klienta – nawet o 59 KiB przez NAT w jądrze Linuksa, co ma znaczenie dla DDoS odbiciowego. Pojedynczy NAT rebinding bez utraty pakietów zakleszcza MsQuic; przygotowano 13 poprawek. Dla operatorów L4 LB i bramek HTTP/3 migracja ścieżki to realny tryb awarii do testów chaos i regresji, zwłaszcza przy większych handshake'ach post-quantum.

## Ryzyka rynku AI/GPU

#### Wells Fargo: „ryzyko kredytowe zaczyna przekładać się na opóźnienia projektów”; CoreWeave −7%, Applied Digital i Galaxy po −8% (notka 10.12, sesja 11.12)
Link: https://finance.yahoo.com/markets/stocks/articles/coreweave-sinks-7-wells-fargo-221554768.html
Wells Fargo przenosi oś ryzyka neocloudów z kosztu kapitału na termin wykonania projektów – pierwszy duży bank sell-side, który mówi to wprost po pauzie Monarch i 10-Q Nvidii. CoreWeave spadł do ok. 41 USD (−18% w 5 sesji) i jest wyceniany na ok. 1,0× prognozowanej sprzedaży wobec średniej rocznej 3,3×; jego niezabezpieczone obligacje 2031/2032 mają rentowność 15,3–16,1%. Jednocześnie finansowanie zabezpieczone kontraktem z Metą (4,3 mld USD DDTL, SOFR+300 pb, Baa1) zebrało ponad 8 mld USD zleceń – rynek długu wycenia kontrahenta, a nie operatora. Applied Digital ma ok. 11 mld USD zaangażowania w CoreWeave w Polaris Forge 1: łańcuch zarażenia neocloud → deweloper → obligacje projektowe. Przy planowaniu mocy warto zakładać bufor 1–2 kwartałów na oddanie kontraktowanych MW.

#### Goldman Sachs: Monarch to pierwszy „obserwowalny przypadek” zatrzymania cyklu project finance wspieranego przez dostawcę; 35 zakłóconych projektów DC (11.12)
Link: https://www.tokenpost.com/news/technology/73430
GS opisuje Monarch jako „first observable case of a supplier-supported project-finance cycle stalling” z powodu opóźnionej gwarancji Nvidii. Lista projektów DC AI z zakłóceniami wzrosła do 35, m.in. przez utknięcie konsorcjalnej pożyczki 3,1 mld USD dla ZanKore z backstopem Nvidii. Forward P/E koszyka „AI leaders” spadł od 06.10 z 25,1 do 17,7, a „Asia AI bottleneck” z 17,4 do 9,4. Mechanizm jest kluczowy: jeśli gwarancje Nvidii przestaną działać jako zabezpieczenie dla banków, model finansowania neocloudów oparty na sprzedaży GPU wspieranej przez dostawcę przestaje się domykać, a cięcia przesuną się z wycen do zamówień.

#### Fitch: ryzyko kredytowe AI na razie ograniczone, ale rośnie ryzyko zarażenia przez private credit (raport 09.12, Bloomberg 10.12)
Link: https://www.bloomberg.com/news/articles/2026-12-10/ai-debt-boom-raises-risk-of-financial-contagion-fitch-warns
Fitch wskazuje trzy źródła ryzyka: gwarancje pozabilansowe, finansowanie zabezpieczone na GPU i SPV zaciemniające rzeczywistą dźwignię. Straty mogą przejść przez fundusze alternatywne (Apollo, Blackstone, Brookfield, Blue Owl) na ubezpieczycieli i fundusze emerytalne. Kluczowa uwaga techniczna: tempo zmiany generacji (Hopper → Blackwell → Rubin) obniża wartość zastawu szybciej niż zakładają harmonogramy amortyzacji. Dla TCO oznacza to droższy dług pod klastry i presję na amortyzację 4–5 lat zamiast 6, co podnosi koszt GPUh w kontraktach wieloletnich.

#### CoreWeave usunięty z Nasdaq-100, Anthropic wchodzi w trybie przyspieszonym (komunikat Nasdaq, skutek 21.12)
Link: https://www.globenewswire.com/news-release/2026/12/12/3420290/6948/en/nasdaq-announces-annual-reconstitution-of-the-nasdaq-100-index.html
Wykluczenie wynika z reguły kapitalizacji, ale fundusze pasywne sprzedadzą akcje przed 21.12 – w okresie, gdy CoreWeave potrzebuje rynku equity (emisja z warrantami 3 mld USD z 07.12). Kurs ok. 40,75 USD jest ok. 63% niżej niż w dniu wejścia do indeksu (22.06). W tej samej rekonstytucji wchodzi Anthropic, największy klient tej warstwy rynku: kapitał przesuwa się od dostawcy infrastruktury do odbiorcy mocy. Niższa płynność podnosi koszt kolejnych emisji i obniża wartość zabezpieczeń opartych na akcjach.

#### Dell −15% w dwie sesje: model „Nvidia jako właściciel systemów” i leasingi Nscale w Dell Financial Services (10–11.12)
Link: https://www.financialmarkets.com/article/dell-has-fallen-14-in-two-sessions-nvidias-new-model-and-nscales-leases-offer-tw
Dell spadł o 6,8% i 9,0% (300,14 USD), HPE o 7,2% i 3,7%, Supermicro o 6,3% i 3,5%. Pierwsza przyczyna: zatrzymanie przez Nvidię własności systemów Vera Rubin dla regionalnych chmur grozi ominięciem OEM (Gartner szacuje ekspozycję na 5–7 mld USD kwartalnego przychodu Nvidii). Druga: DFS ma od Nscale ok. 2,54 mld USD czynszów; nowe finansowanie DFS wzrosło r/r z 3,1 do 6,5 mld USD w kwartale, a rezerwa na straty kredytowe z 213 do 373 mln USD. Vendor financing staje się drugim, mniej widocznym kanałem ryzyka kredytowego neocloudów, obok gwarancji Nvidii i Broadcomu.

#### Zarażenie łańcucha dostaw: Caterpillar −7,8% po pauzie Monarch, przecena Samsunga i SK hynix (10–11.12)
Link: https://247wallst.com/investing/2026/12/11/caterpillar-stock-plunges-8-as-an-ai-data-center-hits-pause/
Caterpillar, dostawca agregatów dla Nscale, stracił 7,8% bez anulowania zamówień czy cięcia prognozy; 96 ze 100 spółek Nasdaq-100 spadło 10.12. 11.12 w Seulu taniały Samsung i SK hynix (HBM). Rynek traktuje ryzyko finansowania neocloudów jako ryzyko wolumenów całego łańcucha: zasilanie, pamięć, serwery. Ewentualne anulacje najszybciej będą widoczne w zapasach i przedpłatach dostawców. Punkty kontrolne: Oracle (14.12), Micron (ok. 16.12) i wyniki aukcji mocy PJM 2029/30.

## Newsletters summary

#### Nvidia/Emerald AI „Aurora”: DC 96 MW w Manassas zredukuje pobór o ok. 20% na sygnał sieci bez generatorów (IEEE Spectrum via TLDR Hardware, 11.12)
Link: https://spectrum.ieee.org/aurora-energy-flexible-data-center
**Analiza:** Najemcą jest Nvidia, której własne zadania AI są obciążeniem testowym. Oprogramowanie Conductor (Emerald AI) na sygnał od Dominion lub PJM wstrzymuje, spowalnia lub przesuwa zadania elastyczne (trening, batch inference) i ogranicza moc części GPU, zostawiając inferencję interaktywną na pełnej mocy. Start na początku 2027 r., moc dodawana krokami po 8 MW, pierwsze wyniki w marcu. PJM wskazuje, że nawet ok. 50 MW elastyczności w dniach szczytowych pozwala uniknąć procedur awaryjnych, a PG&E – że elastyczne DC mogą dostać przyłącze szybciej niż po 5–10 latach rozbudowy sieci. Dla architekta to argument za klasyfikacją workloadów według elastyczności (preemptible, checkpointing) już na etapie schedulera – staje się ona walutą w negocjacjach przyłącza.

#### SF Compute: dlaczego futures na compute rozliczane gotówkowo nie działają i jak zbudować indeks (TLDR, 10.12)
Link: https://sfcompute.com/news/how-do-you-make-a-compute-future
**Analiza:** Większość danych cenowych dotyczy maszyn jednowęzłowych, a to poniżej 1% rynku; klastry wielowęzłowe sprzedaje się w kontraktach take-or-pay na 3–5 lat, więc indeks jednowęzłowy nie zabezpiecza ryzyka klastrów. Propozycja: aukcje bloków czasu klastra (np. tygodniowych), z których notowania tworzą indeks rozliczeniowy. Barierą jest dostawa: przekazanie klastra między najemcami przez API wymaga oddania kontroli nad BMC, DPU, UFM (InfiniBand), siecią i storage – według autora potrafią to tylko hyperscalerzy, Nebius i Crusoe. Kontenery nie wystarczają, bo RDMA wymusza bare metal lub VM. To uzupełnia obserwowany rozjazd indeksów cen GPU (Platts, inne) – benchmarki bez rozróżnienia topologii są mało użyteczne do hedgingu.

#### Aktualizacja planu Huanga: fizyczne inspekcje, obowiązkowe Fleet Intelligence dla neocloudów spoza USA, hyperscalerzy wyłączeni (TLDR Hardware / TLDR, 10–11.12)
Link: https://techcrunch.com/2026/12/10/here-is-jensen-huangs-plan-to-stop-nvidia-chip-diversion
**Analiza:** Nowe wobec wpisu z 11.12: dostawcy mają ujawniać każdego użytkownika końcowego, uzyskiwać licencje Commerce tam, gdzie są wymagane, i dopuszczać okresowe inspekcje fizyczne. Wszystkie neocloudy spoza USA muszą uruchomić Fleet Intelligence (otwarte narzędzie Nvidii monitorujące aktywność GPU po wdrożeniu). Reguły nie obejmą hyperscalerów. Oznacza to asymetrię: europejski neocloud dostaje warstwę telemetrii i audytu, której nie ma AWS/Azure/GCP – argument w analizie suwerenności i w wyborze dostawcy dla danych regulowanych.

#### OX Security: agenci kodujący wybierają kryptografię podatną na komputery kwantowe w 67% testów; 95% badanych polityk TLS AWS tylko z klasyczną wymianą kluczy (TLDR InfoSec)
Link: https://www.ox.security/blog/ai-coding-agents-choose-quantum-vulnerable-cryptography-in-67-of-encryption-tests
**Analiza:** W 30% testów hardeningu agenci usuwali istniejące zabezpieczenia post-quantum. Podanie agentowi kontekstu o długim okresie retencji danych podniosło użycie PQC do ok. 90% w odpowiednich testach. Wniosek praktyczny: wymagania kryptograficzne (hybrydowe ML-KEM, dozwolone polityki TLS ELB/CloudFront) trzeba zapisać w AGENTS.md i egzekwować w CI linterem polityk, a nie zakładać, że agent wybierze bezpieczny default.

#### Unit 42: RAT-y z kanałem C2 po HTTP/3 (QUIC) przeciwko rządom w Azji Płd.-Wsch. (TLDR InfoSec)
Link: https://unit42.paloaltonetworks.com/custom-rats-target-southeast-asia-governments/
**Analiza:** PerfectPioneer (Go) używa QUIC, by ominąć inspekcję TCP, i ma silnik blokujący „głośne” komendy; KUKURAT (C++) generuje zdarzenia maskujące. Dla architektów sieci: polityka egress, która przepuszcza UDP/443 bez inspekcji lub bez wymuszonego fallbacku do TCP, jest ślepą plamką NGFW/SASE. Rozważyć blokadę QUIC do nieznanych celów i wymuszenie TLS-over-TCP tam, gdzie inspekcja jest wymagana.

#### Microsoft: kampania ClickFix uruchamia legalnego agenta OpenCode z promptami atakującego do kradzieży cookies (TLDR InfoSec, 08.12)
Link: https://www.microsoft.com/en-us/security/blog/2026/12/08/clickfix-campaign-targets-crypto-users-with-ai-coding-agent/
**Analiza:** Skrypt PowerShell instaluje złośliwe rozszerzenie przeglądarki i uruchamia OpenCode, który zbiera bazy cookies i wysyła je na wln[.]ink; zadanie PDFViewerMaintenance co godzinę reinstaluje komponenty. Agenci AI stają się „living off the land” – EDR i allowlisty aplikacji powinny traktować uruchomienie agenta kodującego spoza IDE/terminala dewelopera jako anomalię.

#### Power Integrations, Semtech i Altera podnoszą ceny; Semtech: podaż ograniczona we wszystkich liniach (TLDR Hardware)
Link: https://tokenpost.com/news/business/72489
**Analiza:** Podwyżki uzasadniane kosztami energii, surowców i komponentów obejmują układy zasilania, optykę/interfejsy i FPGA – elementy obecne w każdym serwerze, przełączniku i module optycznym. Razem z danymi IDC (ASP serwera +51% r/r) potwierdza to, że inflacja kosztów sprzętu rozlewa się poza GPU i pamięć.

#### Krótko z newsletterów
- Nestlé potwierdza dostęp do danych pracowników, konsumentów i partnerów; Emperador żąda 80 mln USD okupu za 51 GB (aktualizacja wobec 11.12). https://therecord.media/nestle-data-breach-two-groups-claim-hack
- Wiz Vulnerability Intel Exchange: oceny „not affected” dostawców przez OpenVEX, deklarowany spadek zgłaszanych podatności o 70%; pierwszy partner Ping Identity. https://www.wiz.io/blog/wiz-openvex
- Epoch AI: przy wzroście ~10% m/m łączny run-rate Anthropic i OpenAI sięgnie ok. 500 mld USD w grudniu 2027 r.; autorzy nie widzą twardego ograniczenia compute do końca 2027 r. https://epochai.substack.com/p/what-happens-if-ai-revenue-growth
- IBM i Red Hat: Lightwell wykrył i naprawił ponad 1 000 nieznanych podatności w środowiskach Java. https://newsroom.ibm.com/2026-12-10-ibm-and-red-hat-remediate-more-than-1,000-previously-unknown-vulnerabilities-in-push-to-secure-open-source-software

## Implikacje praktyczne

1. **Vendor financing i model „Nvidia-owned systems” jako ryzyko kontrahenta w umowach na moc GPU.** Leasingi DFS dla Nscale, gwarancje Nvidii i Broadcomu oraz wycofanie Broadcomu z umów z neocloudami bez hyperscalera pokazują, że ryzyko kredytowe przenosi się na dostawców sprzętu. Przy kontraktach na 2027–2029 trzeba weryfikować, kto jest właścicielem sprzętu (prawo zastawu, step-in), czy rezerwacja przeżyje niewypłacalność operatora oraz jakie telemetria i audyt (Fleet Intelligence, inspekcje) obejmą środowisko.
2. **Bufor harmonogramu 1–2 kwartały na oddanie MW u neocloudów.** Wells Fargo i GS mówią wprost o przechodzeniu ryzyka kredytowego w opóźnienia. Plan pojemności powinien mieć ścieżkę awaryjną (hyperscaler, druga lokalizacja), a umowy kary za opóźnienie i prawo przeniesienia mocy.
3. **Granice izolacji poza hypervisorem.** Etherscape (VF→PF), GitLab wstrzykujący prompty i ClickFix z OpenCode to ataki na warstwy rzadko objęte modelem zagrożeń: sterowniki PF, treść ticketów jako wejście agenta, agenci jako LOLBin. Należy włączyć sterowniki i firmware SR-IOV (NIC, GPU, DPU) do cyklu łatania hypervisora i wprowadzić polityki dla agentów (allowlista źródeł instrukcji, sandbox, EDR).
4. **Budżet sprzętu ogólnego przeznaczenia na 2027 r. z inflacją 30–50%.** IDC (ASP +51%) i podwyżki komponentów zasilania, FPGA i optyki uzasadniają wydłużenie cyklu życia hostów, konsolidację (więcej RAM na host zamiast więcej hostów) i umowy ramowe z blokadą przydziałów pamięci.
5. **Elastyczność obciążenia jako waluta w negocjacjach przyłącza.** Aurora (−20% na sygnał PJM) i ERCOT Batch Zero pokazują, że elastyczny DC może dostać moc szybciej. Architektura schedulerów i checkpointingu (preemptible training, przesuwalny batch inference) staje się elementem strategii energetycznej, nie tylko kosztowej.

## Trend tygodnia

Tydzień kończy się przesunięciem dyskusji o rynku AI z „ile kosztuje kapitał” na „czy projekty zostaną zbudowane na czas”. Pauza Monarch stała się dla banków (Wells Fargo, Goldman Sachs) i agencji (Fitch) pierwszym namacalnym przypadkiem, w którym model finansowania wspierany przez dostawcę GPU przestaje się domykać. Odpowiedzią dostawców jest centralizacja ryzyka: Broadcom ogranicza się do kilku hyperscalerów, a Nvidia chce zachować własność systemów i kontrolować ich użycie telemetrią i inspekcjami. Skutkiem jest rozwarstwienie rynku – kapitał płynie do odbiorców mocy (Anthropic wchodzi do Nasdaq-100, CoreWeave wypada), a operatorzy bez kontrahenta z ratingiem płacą 15–16% za dług. Jednocześnie inflacja kosztów sprzętu (serwery +97% przychodu przy +31% wolumenu) i ograniczenia przyłączy energetycznych sprawiają, że nawet przy słabnącym finansowaniu podaż nie staje się tania. Po stronie bezpieczeństwa tydzień zdominowały ataki na warstwę zarządzania i tożsamości (IIS, Apache HTTP/2 z mTLS, SSO stanowych portali) oraz nowe granice izolacji: sterowniki SR-IOV i agenci AI jako wykonawcy cudzych poleceń. Dla architekta wspólnym mianownikiem jest ryzyko kontrahenta – zarówno finansowe (kto jest właścicielem GPU), jak i techniczne (kto steruje agentem i sterownikiem).

## To obserwować

- **Oracle FQ2 FY27 (14.12 po sesji):** FCF vs capex, limit emisji kapitału, konwersja RPO, zmiany w leasingach DC – sygnał dla ratingu BBB− i deweloperów budujących pod Oracle.
- **Nscale – finansowanie Monarch do lutego:** backstop Nvidii, finansowanie pomostowe lub sprzedaż terenu; status kontraktu z Anthropic.
- **CoreWeave po wyjściu z Nasdaq-100 (21.12):** rentowność obligacji 2031/2032 (15–16%), kolejne emisje, harmonogram Polaris Forge 1 i Galaxy Helios.
- **Micron (ok. 16.12) i aukcja mocy PJM 2029/30:** ceny i przydziały HBM/DRAM oraz koszt mocy w PJM jako wskaźniki dla capex DC.
- **Łatanie IIS i Apache httpd 2.4.72:** liczba przejętych hostów NemesIIS (Huntress), pojawienie się exploita dla CVE-2026-137827 i CVE-2026-130807.
