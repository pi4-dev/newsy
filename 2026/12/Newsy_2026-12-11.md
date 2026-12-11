# Raport Zbiorczy IT – 2026-12-11

Zakres: od edycji 2026-12-10 do 2026-12-11 08:00 (Europe/Warsaw). Pozycje z 09.12 (Fed, OpenAI, Cloudflare, Ramp) dotyczą zdarzeń nieobecnych w rejestrze. Dostępność źródeł obowiązkowych:
- NVIDIA Technical Blog działa, ale nowe wpisy (OptiX, AV) są poza zakresem.
- SemiAnalysis (newsletter.semianalysis.com) nie ma nic nowszego niż VLSI 2026, które jest już w rejestrze.
- HPCwire (oba feedy) i Gartner zwracają 403.
- Oracle opublikuje wyniki FQ2 FY27 dopiero 14.12.

## Raport technologiczny

### Biznes

#### Cloudflare wyłączy resolver 1.1.1.1 w Belgii od 02.01.2027 zamiast blokować domeny na nakaz sądu (10.12)
Sąd gospodarczy w Brukseli na wniosek DAZN i The 12th Player (marzec 2025) nakazał publicznym resolverom DNS blokować domeny z pirackimi transmisjami sportowymi. Za brak wykonania grozi 100 tys. EUR kary dziennie. Cloudflare odwołuje się, ale apelacja nie zostanie rozpatrzona przed naliczeniem kar, więc firma zawiesza 1.1.1.1 w Belgii. Google wykonuje nakaz i blokuje domeny w Google Public DNS. Cisco wycofało OpenDNS z Belgii, przywróciło je i według doniesień zapowiada ponowne wyjście. W listopadzie Quad9 wyszedł z Francji po żądaniach BeIN.

**Znaczenie:** Hosty i urządzenia ze statycznie wpisanym 1.1.1.1 (resolvery forwardujące, appliance'y, kontenery, DoH w przeglądarkach) stracą w Belgii rozwiązywanie nazw. Dotyczy to też adresów błędnie geolokalizowanych do Belgii. Do 02.01 trzeba przejrzeć konfiguracje forwarderów i DoH w oddziałach BE i ustawić drugi resolver od innego dostawcy. W UE (BE, FR, IT – Piracy Shield) publiczny DNS przestaje być neutralną usługą infrastrukturalną.
Link: https://www.theregister.com/networks/2026/12/10/cloudflare-to-ditch-belgian-dns-service-rather-than-play-copyright-cop/5315913

#### Brytyjski sektor publiczny wydał 2,1 mld GBP na Microsoft w 2025/26, +64% w pięć lat (10.12)
Dane z odpowiedzi FOI uzyskanych przez organizację Aria obejmują umowy ramowe SPA24 i DTA21 oraz ich poprzedniczki. Wydatki w 2025/26 wyniosły ok. 2,1 mld GBP (+165 mln GBP r/r), a w latach 2020/21–2025/26 łącznie 9,8 mld GBP, co daje CAGR ok. 10,4%. Rząd zakładał, że SPA24 (11.2024–10.2029) utrzyma się na poziomie ok. 9 mld GBP w pięć lat, czyli ok. 1,8 mld GBP rocznie. Faktyczne wydatki są już powyżej tej średniej.

**Znaczenie:** Krajowe rabaty ramowe nie hamują wzrostu kosztów. Wzrost wynika z migracji licencji do droższych pakietów i usług chmurowych. Do budżetów 2027–2029 należy przyjąć wzrost kosztów licencji Microsoft o ok. 10% rocznie, a nie wartości z umowy ramowej. Przy 99% urzędników zależnych od komunikacji Microsoft koncentracja dostawcy jest też ryzykiem operacyjnym, co pokazała niedawna awaria Outlooka w NHS i policji.
Link: https://www.theregister.com/public-sector/2026/12/10/uk-public-sectors-annual-microsoft-bill-tops-2b/5315526

#### Xage Security: 65 mln USD na platformę zero trust dla OT, IT i agentów AI (10.12)
Rundę poprowadził GI Partners, a uczestniczyli w niej Piva Capital, SAIC, Aramco Ventures i nowy inwestor Academy Ventures. Łącznie Xage pozyskał 155 mln USD. Platforma Fabric łączy PAM, zdalny dostęp i mikrosegmentację, pierwotnie dla OT, i ma objąć IT, chmurę oraz polityki dostępu agentów AI. ARR wzrosło w 2026 r. ponad czterokrotnie, a spółka deklaruje dodatni cash flow i zysk GAAP. Środki pójdą na ekspansję w EMEA i Azji.

**Znaczenie:** Rentowny gracz OT-PAM wchodzi do Europy w momencie, gdy Turntag pokazuje skutki dostępu do PLC bez kontroli. Dla operatorów objętych NIS2 to kolejna opcja segmentacji i dostępu zdalnego do OT. Fundusz PE w akcjonariacie oznacza jednak ryzyko późniejszej konsolidacji i zmian cenników.
Link: https://www.securityweek.com/xage-security-raises-65-million-to-expand-zero-trust-platform/

#### Aktualizacja – RETN: Internet Society krytykuje zakaz BIS, RETN zaskarża decyzję (10–11.12)
Nowe wobec wpisów z 01.12 i 09.12: ISOC nazwała decyzję BIS „niebezpiecznym precedensem” zagrażającym otwartemu internetowi. Krytykę budzi to, że uzasadnienie opiera się na niejawnych dowodach i jest krótsze niż w sprawach Kaspersky'ego i chińskich operatorów. RETN zaskarżył decyzję, wskazując na błędy faktyczne i wydzielenie aktywów w Rosji i na Białorusi. Termin wypada w okresie świątecznym.

**Znaczenie:** Na decyzję sądu przed 01.01.2027 nie ma co liczyć. Sieci single-homed za AS9002 stracą osiągalność sieci i CDN z USA także poza USA. Zmianę upstreamów trzeba przeprowadzić przed okresem zamrożenia zmian.
Link: https://www.theregister.com/networks/2026/12/11/internet-society-warns-us-ban-on-carrier-retn-threatens-the-open-internet/5315987

### Technologia

#### Fortinet: aktywnie wykorzystywana luka FortiManager/FortiAnalyzer CVE-2026-147577 (CVSS 9,6) i trzy inne krytyczne w grudniowym pakiecie (09–10.12)
Pakiet obejmuje 17 luk. CVE-2026-147577 to błąd uwierzytelniania, który daje nieuwierzytelnione RCE przez spreparowane żądania HTTP/HTTPS. Podatne są FortiManager, FortiAnalyzer i ich wersje Cloud w wydaniach 8.0.1–8.0.2 i 7.6.8. Gałęzie 7.4 i 7.2 nie są podatne. Poprawki to 8.0.3 i 7.6.9, część dostępna od 30.11. Fortinet potwierdza eksploatację na FortiManager i opublikował IOC (IP i plik pozostawiany przez atakujących) w FG-IR-26-290. Obejścia: local-in policy tylko dla IP administratorów, trusted hosts dla wszystkich kont albo wyłączenie interfejsu HTTP/HTTPS. Inne krytyczne luki:
- CVE-2026-149137 (9,8), path traversal z RCE w FMG/FAZ, poprawione w 8.0.2, 7.6.8, 7.4.12 i 7.2.13.
- CVE-2026-142383 (9,8), obejście uwierzytelniania w GUI FortiWeb.
- CVE-2026-149138 (9,1), nieuwierzytelniony dostęp do kont użytkowników w FortiAuthenticator.

**Znaczenie:** FortiManager zarządza konfiguracją i politykami całej floty FortiGate, więc RCE na nim daje możliwość wypchnięcia zmian na wszystkie firewalle. Wersja 7.6.8 łata CVE-2026-149137, ale jest podatna na 147577. Kto zaktualizował do niej w listopadzie, musi przejść do 7.6.9. Oprócz patcha trzeba sprawdzić IOC i audyt zmian w politykach wypchniętych z FMG od 30.11, a interfejs zarządczy odciąć od sieci użytkowników.
Link: https://www.securityweek.com/fortinet-warns-of-exploited-fortimanager-vulnerability/ · https://www.helpnetsecurity.com/2026/12/10/fortinet-f5-palo-alto-attacks-confirmed/

#### F5 BIG-IP APM CVE-2026-145717 (CVSS 9,3): eksploatowane nieuwierzytelnione RCE w TMM, wpis do KEV (10.12)
Luka typu eval injection pozwala nieuwierzytelnionemu atakującemu wykonać kod w Traffic Management Microkernel. Warunki: moduł APM musi być provisioned, a profil VDI skonfigurowany. Podatne wersje: 21.1.0, 17.5.0–17.5.1 i 17.1.0–17.1.3. Poprawki to na razie Engineering Hotfixy dla każdej gałęzi, a do ich wdrożenia F5 Support udostępnia mitigację w postaci iRule. Lukę zgłosił Magnus Stubman z Mandiant. IOC są w K000163963, ale F5 ostrzega, że nie wszystkie przejęte systemy je wykazują i że atakujący mogą zacierać ślady. W tym samym pakiecie poza harmonogramem:
- Wykorzystywany SSRF w F5 AI Guardrails/Red Team (CVE-2026-144435, wymaga konta admina i niedomyślnego ustawienia).
- AS3 logujący poświadczenia przy przekierowaniu HTTP.
- Domyślna globalna polityka AFM przepuszczająca ruch, który powinien zostać odrzucony.
- 11 luk w rodzinie NGINX (Plus, OSS, Ingress Controller, Gateway Fabric).

**Znaczenie:** Kod w TMM działa w ścieżce danych, więc atakujący widzi ruch odszyfrowany na brzegu i sesje VPN/VDI. Po potwierdzonym ataku sam hotfix nie wystarcza. Trzeba zrotować klucze TLS i sekrety APM, a przy wątpliwościach odbudować urządzenie z czystego obrazu. Instancje APM z profilem VDI (Citrix/VMware Horizon przez APM) mają najwyższy priorytet. Błąd AFM warto zweryfikować testem, czy listenery są rzeczywiście zamknięte.
Link: https://www.securityweek.com/f5-patches-exploited-big-ip-apm-ai-security-vulnerabilities/ · https://www.helpnetsecurity.com/2026/12/10/fortinet-f5-palo-alto-attacks-confirmed/

#### Cisco Secure Email Gateway CVE-2026-131530: root przez nagłówki e-maila, trzecia taka luka od września, KEV z terminem 12.12 (09–10.12)
Silnik anti-spam przed wersją 3.13.3-118 źle obsługuje część nagłówków. Atakujący bez uwierzytelnienia wysyła e-mail i uzyskuje wykonanie poleceń jako root. Podatne są appliance'y sprzętowe i wirtualne niezależnie od konfiguracji. Cisco ocenia lukę jako Critical mimo CVSS 6,5, bo jest elementem łańcucha eskalacji. Aktualizacja silnika nie wymaga restartu, a w Secure Email Cloud została już wdrożona. Obejść nie ma. Cisco kontaktuje się z klientami chmurowymi, u których widzi oznaki kompromitacji. Przejęte urządzenia mogą ujawnić prywatne klucze SSH, które dają dostęp do pozostałych appliance'ów w klastrze. Cisco zaleca przebudowę przejętych VM oraz rotację poświadczeń i materiału kryptograficznego. To trzecia luka z root przez e-mail po CVE-2026-76461 (wrzesień) i CVE-2026-76519 (październik).

**Znaczenie:** Gateway pocztowy jest wystawiony z definicji, a ładunek dociera zwykłą pocztą, więc ACL nie pomogą. Logi lokalne mogą być wyczyszczone, dlatego kompromitację trzeba oceniać z zewnętrznego SIEM/syslog. Wspólne klucze SSH w klastrze oznaczają, że jedno przejęte urządzenie wymaga rotacji kluczy na całym klastrze. Trzy krytyczne luki w kwartał to argument za oceną ryzyka tej platformy przy najbliższym odnowieniu.
Link: https://www.securityweek.com/cisco-warns-of-another-exploited-secure-email-gateway-vulnerability/ · https://www.theregister.com/patches/2026/12/10/cisco-secure-email-gateway-remote-code-execution-vuln-under-active-exploit-says-cisa/5315861

#### PAN-OS CVE-2026-0342 (CVSS 4.0 8,3): próby ataku na SAML w GlobalProtect i interfejsie zarządczym, część poprawek dopiero 16.12 (09–10.12)
Błąd weryfikacji podpisu w odpowiedziach SAML (CWE-347) pozwala nieuwierzytelnionemu atakującemu zawiesić firewall albo wysyłać z niego żądania do usług wewnętrznych (SSRF). Powtarzane próby wprowadzają urządzenie w maintenance mode. Podatne są PA-Series, VM-Series i Panorama z aktywnym profilem SAML na portalu/gateway GlobalProtect (także Clientless VPN), interfejsie zarządczym, Captive Portal lub w regułach Authentication Policy. Cloud NGFW nie jest podatny. Palo Alto widzi próby eksploatacji. Poprawki obejmują m.in. 12.2.4-h5, 12.1.11-h1, 11.2.16-h4, 11.1.16-h8 i 10.2.18-h16, ale wiele hotfixów dla starszych pociągów ma ETA 16.12. Obejścia: profil inny niż SAML, ograniczenie interfejsu zarządczego i User-ID Portal do zaufanych IP albo Threat ID 510056/510059/510060 (content 9183-10399+). Sygnatury nie chronią Captive Portal.

**Znaczenie:** Maintenance mode na brzegowej parze HA oznacza utratę VPN i ruchu, a przywrócenie wymaga konsoli. To DoS z poważnymi skutkami operacyjnymi, a SSRF z firewalla omija segmentację. Tam, gdzie hotfix będzie dopiero 16.12, trzeba wdrożyć sygnatury lub tymczasowo zmienić metodę uwierzytelniania GlobalProtect.
Link: https://security.paloaltonetworks.com/CVE-2026-0342

#### Aktualizacja – HashiCorp zawiesza HCP Terraform po wykryciu nieautoryzowanego dostępu (09–10.12)
Nowe wobec wpisu z 09.12 (kompromitacja CI i kradzież kluczy): 09.12 HashiCorp zaktualizował biuletyn i wyłączył HCP Terraform (dawne Terraform Cloud) w ramach ograniczania incydentu. Nie podał daty przywrócenia ani zakresu dostępu, nie wiadomo też, czy to ten sam incydent co atak na CI. Według HashiCorp nie ma dowodów kompromitacji klucza „Signore1” ani nieautoryzowanego podpisywania w okresie 04–08.12. Opublikowane wydania i integralność providerów oraz pluginów Vault zostały zweryfikowane. Produkty self-managed (Vault, Terraform, Consul, Nomad, Boundary, Packer) nie są dotknięte.

**Znaczenie:** Pipeline'y z remote backend lub zdalnym wykonaniem w HCP Terraform stoją. Jeśli plan awaryjny przewiduje lokalne wykonanie, potrzebny jest dostęp do aktualnego state'u, a ten jest w HCP. Należy założyć ekspozycję zmiennych workspace'ów (poświadczenia chmurowe, dynamic credentials) i zrotować je, przejrzeć audit trail pod kątem IOC i przygotować awaryjny backend (S3/GCS/azurerm z blokadą) z ostatnim znanym state.
Link: https://www.helpnetsecurity.com/2026/12/10/hashicorp-hcp-terraform-breach-service-suspended/

#### Aktualizacja – NemesIIS: ponad 2 260 przejętych hostów, próby ransomware, do łatki trzeba dołożyć IIS2Bleed (10.12)
Nowe wobec wpisu z 10.12: Huntress liczy co najmniej 2 261 hostów w 2 064 organizacjach (wcześniej 1 579). Bitdefender widzi próby wdrożenia ransomware, a Rapid7 wstrzykiwanie beaconów Cobalt Strike. Coalition zarejestrował 6 251 żądań z payloadem w ciągu 8 godzin 09.12. VulnCheck szacuje liczbę serwerów z IIS na ponad 2,2 mln. Microsoft wdrożył reguły w Azure WAF i zaleca restart po aktualizacji. Badacze wskazują, że trzeba załatać także IIS2Bleed (CVE-2026-145705, CVSS 7,5, poprawka w grudniowej aktualizacji Windows), bo ta luka może ujawniać machine keys.

**Znaczenie:** Sama łatka .NET Framework nie zamyka ścieżki do kluczy, potrzebna jest też aktualizacja Windows. Bez restartu poprawka nie działa w pełni. Przejście z koparek na ransomware skraca czas na triage hostów IIS z dni do godzin.
Link: https://www.securityweek.com/exploitation-of-nemesiis-net-framework-flaw-surges/

#### Turntag (Dragos): dziesiąty znany malware ICS zmieniał nastawy w ponad 300 PLC CompactLogix bez żadnej luki (10.12)
Grupa Struvite w dwóch falach pod koniec lipca 2026 r. zaatakowała ponad 2 000 wystawionych do internetu PLC Rockwell w kilkudziesięciu krajach. W pierwszej fali ok. 1 800 MicroLogix w ponad 100 wodociągach USA otrzymało polecenia zatrzymania, kasowania pamięci i zmiany haseł oraz IP. W drugiej Turntag, czyli zestaw skryptów Python na publicznej bibliotece CIP, wykonał 21 operacji na ponad 300 CompactLogix (woda, ścieki, oil&gas, produkcja). W 97% sterowników nadpisał wartości: wydłużone timery alarmów, wymuszone bypassy, wyciszone alarmy. Narzędzie zapisywało poprzednie nastawy i weryfikowało zmiany. Atak nie wymagał żadnego CVE ani poświadczeń. Sterowniki z CIP Security były odporne, ale najczęściej atakowana rodzina CompactLogix 5370 tej funkcji nie obsługuje. Dragos nie potwierdza powiązania z CyberAv3ngers i z niską pewnością ocenia, że przy przygotowaniu konfiguracji użyto AI.

**Znaczenie:** Patchowanie tu nie pomaga, bo atak polega na legalnych zapisach protokołem CIP. Kontrolami są brak ekspozycji PLC do internetu, allowlista hostów z prawem zapisu (firewall CIP-aware lub DPI), przełącznik trybu RUN/PROG oraz niezależne zabezpieczenia SIS. Monitoring OT powinien alarmować przy każdym zapisie tagów spoza stacji inżynierskiej.
Link: https://www.securityweek.com/10th-known-ics-malware-turntag-hit-hundreds-of-plcs/

#### Linux CVE-2026-52910 (BPF reuseport, use-after-free) w CISA KEV po atakach wspomaganych LLM (09–10.12)
Klasyczny program cBPF podpięty do grupy SO_REUSEPORT może zostać odłączony bez odczekania okresu łaski RCU, podczas gdy czytelnicy nadal z niego korzystają. Powoduje to use-after-free i umożliwia lokalną eskalację do roota. Luka została ujawniona w czerwcu razem z działającym reproducerem, a poprawki są w gałęziach stable. Według raportu CrowdStrike z 07.12 w październiku próbowano ją wykorzystać na Ubuntu 24.04 w kampanii wspomaganej LLM przeciw wdrożeniom Apereo CAS (prawdopodobnie bez powodzenia). Termin w KEV to 3 dni według BOD 26-04, plus obowiązkowy triage forensyczny.

**Znaczenie:** Pół roku między publikacją reproducera a wpisem do KEV pokazuje, że automatyzowane ataki sięgają po starsze LPE jako drugi etap po RCE w aplikacji webowej. Na flotach z jądrami dystrybucyjnymi trzeba sprawdzić backport (Ubuntu 24.04 HWE/GA) i livepatch. Tam, gdzie się da, warto ograniczyć nieuprzywilejowane BPF (`kernel.unprivileged_bpf_disabled`), choć to nie blokuje klasycznego cBPF na sockecie.
Link: https://www.securityweek.com/linux-kernel-flaw-targeted-in-llm-assisted-attacks-added-to-cisa-kev/

#### IEEE zatwierdza P802.3dj: Ethernet 1,6 Tb/s na 8 torach po 200 Gb/s (11.12)
IEEE SA zatwierdził standard 1.6TbE, który podwaja szybkość toru względem 800GbE (8×100G). Sprzęt jest już na rynku: Cisco Silicon One G300 w części Nexus 9000 i routerach 8000, układy Broadcom i Nvidia oraz przełączniki Dell. Gartner spodziewa się szerokiej adopcji w ciągu 1–3 lat.

**Znaczenie:** Ratyfikacja zamyka okres „pre-standard” dla optyki i SerDes 200G, co ułatwia interoperacyjność między dostawcami i daje podstawę do porównywalnych testów. Przy 200 Gb/s na tor zasięg miedzi (DAC) spada do pojedynczych metrów, budżety strat optycznych się zawężają, a moduły na styku switch–transceiver stają się głównym źródłem ciepła. Przy projektowaniu kolejnej generacji spine/leaf okablowanie, zasilanie i chłodzenie trzeba planować razem z zespołem facilities, w tym ewentualne LPO/CPO.
Link: https://www.theregister.com/networks/2026/12/11/newly-approved-p8023dj-standard-spins-ethernet-to-16-terabits-per-second/5316002

#### Krótko: Citrix NetScaler, Exchange OWA, Nestlé (10.12)
- **Citrix (10.12):** cztery biuletyny, 14 luk. NetScaler Console CVE-2026-141122 (CVSS 9,4) i CVE-2026-141123, poprawka w 14.1-74.36 (CTX697402). ADC/Gateway/SVM poprawione w 13.1-64.43 i 14.1-73.64, FIPS w 14.1-73.64 / 13.1-37.296 (CTX697390). Do tego Secure Access Client dla Windows i Linux. Eksploatacji nie potwierdzono, ale wrześniowe luki NetScaler były wykorzystywane jako zero-day. https://www.cyber.gc.ca/en/alerts-advisories/citrix-security-advisory-av26-1257
- **Exchange SE OWA CVE-2026-145693:** stan na 11.12 bez zmian, łatki nadal brak. Obowiązuje mitygacja EEMS z CVE-2026-42897, a na serwerach air-gapped trzeba ręcznie uruchomić EOMT. https://www.forbes.com/sites/daveywinder/2026/12/09/microsoft-exchange-attack-what-you-need-to-do-now-no-patch-available/
- **Nestlé (10.12):** oficjalne potwierdzenie nieautoryzowanego dostępu do danych pracowników, części konsumentów i partnerów, bez wpływu na operacje. Wektora ani skali nie podano. Grupa Emperador żąda 80 mln USD, a próbki danych Emperador i The Cabal są identyczne, co wskazuje na wspólne źródło (katalog Entra ID). https://www.securityweek.com/nestle-confirms-hackers-accessed-employee-and-consumer-data/

## Raport AI-ML

### Biznes

#### Nvidia ma zachować własność systemów sprzedawanych mniejszym chmurom i objąć je „end-to-end compliance” (zeznania Huanga, 10.12)
W pisemnych zeznaniach przed House Intelligence Committee (trzecie wystąpienie w 10 dni, sesja niejawna) Jensen Huang zapowiedział zmianę modelu dla mniejszych dostawców chmury. Nvidia ma sprzedawać im kompletne systemy, ale „retain ownership of them for their entire useful life”, w ramach modelu „end-to-end compliance” obejmującego programowe śledzenie chipów (Fleet Intelligence). Według CNBC dostawcy mają też ujawniać Nvidii swoich klientów końcowych. To dalszy krok po lipcowym programie finansowania neocloudów w zamian za udział w przychodach. Nie podano harmonogramu ani tego, których generacji (Rubin) i regionów model dotyczy.
**Analiza:** Dla neocloudu sprzęt przestaje być aktywem bilansowym pod zabezpieczenie długu. Upraszcza to finansowanie (Nvidia bierze ryzyko rezydualne), ale odbiera dostawcy prawo do odsprzedaży, kanibalizacji części i swobodnej zmiany przeznaczenia floty. Obowiązkowa telemetria i ujawnianie klientów końcowych to nowy wektor lock-inu: obok oprogramowania (CUDA/NCCL) dochodzi warstwa kontraktowo-regulacyjna, której nie ma u AMD ani w ASIC hyperscalerów. Najemcy GPU poza USA powinni założyć, że telemetria lokalizacji i wykorzystania trafi do łańcucha compliance. Trzeba to uwzględnić w umowach o suwerenności danych. Otwarte pozostaje, kto księguje capex i marżę inferencji, gdy właścicielem jest Nvidia, i czy nie staje się ona przez to konkurentem własnych klientów.
Link: https://www.cnbc.com/2026/12/10/nvidia-jensen-huang-capitol-hill-classified.html

#### SpaceX: komisja hrabstwa Cochise przyjmuje 7:2 pozwolenie dla Colossus 3 (6 GW, 50 mld USD) z 13 warunkami (09/10.12)
Po ponad 9-godzinnym przesłuchaniu Planning and Zoning Commission zatwierdziła pozwolenie na użytkowanie gruntu dla kampusu pod Willcox w Arizonie. Teren powiększono do 1 351 akrów (w listopadzie ok. 750 akrów). SpaceX przyjął 13 warunków, w tym limit rutynowego poboru wody z Arizony na poziomie 15 akro-stóp rocznie. W konsultacjach ok. 1 200 opinii było przeciw, a 147 za. Do rozpoczęcia budowy potrzebna jest jeszcze zgoda Board of Supervisors, a infrastrukturę elektryczną dla 6 GW musi zatwierdzić Arizona Corporation Commission. Wcześniej (wpis z 04.12) spółdzielnia SSVEC deklarowała zasilanie „w pełni przerywalne”.
**Analiza:** Limit 15 akro-stóp rocznie (ok. 18,5 tys. m³) przy 6 GW wymusza praktycznie bezwodne chłodzenie (closed-loop z dry coolerami), co podnosi zużycie energii na chłodzenie w gorącym klimacie i pogarsza PUE latem. Zasilanie przerywalne oznacza, że kampus będzie potrzebował dużej generacji i magazynów on-site, inaczej jego dostępność będzie zależeć od stanu sieci. Najtrudniejsze etapy (ACC, przyłącze) są dopiero przed projektem, a opór lokalny pozostaje głównym failure mode dla kampusów wielogigawatowych.
Link: https://aiweekly.co/alerts/spacex-wins-7-2-zoning-vote-for-50b-arizona-colossus-3

### Technologia

#### OpenAI publikuje pomiar energii i wody na zapytanie: mediana 0,33 Wh, średnia 2,9 Wh (09.12)
Dane z lipca 2026 obejmują ChatGPT i Codex łącznie oraz nieco ponad ćwierć mocy inferencyjnej OpenAI. „Zapytanie” to całe zadanie: wieloetapowe rozumowanie, wyszukiwanie, obrazy, audio, a także chłodzenie i sprzęt zapasowy. Mediana wynosi 0,33 Wh i 0,002 ml wody bezpośredniej, a średnia 2,9 Wh i 0,97 ml. Woda pośrednia z wytwarzania energii (tylko lokalizacje w USA) to mediana 0,91 ml i średnia 11 ml. Od marca do lipca średnia energia na zapytanie spadła o 27%, a woda o 49%, mimo większej liczby tokenów na zapytanie. OpenAI przypisuje to głównie zmianom programowym. Pretraining jednego flagowego modelu to dotąd ok. 2,43 Wh na zapytanie i nie wchodzi do głównych liczb. Brak PUE/WUE, API i produkcji chipów.
**Analiza:** Stosunek średniej do mediany (ok. 9×) pokazuje silnie ciężki ogon. Capacity planning trzeba robić na rozkładzie zadań agentowych i długich kontekstów (np. Codex), a nie na „typowym promptcie”. Szacunki mocy oparte na medianie zaniżą zapotrzebowanie o rząd wielkości. Spadek o 27% w 4 miesiące przy rosnącej liczbie tokenów wskazuje, że optymalizacje serwingu (batching, routing, spekulacja, kwantyzacja) dają dziś więcej niż wymiana generacji sprzętu w tym samym czasie. Metodyka obejmuje jeden miesiąc i część floty, więc to snapshot, nie benchmark porównywalny między dostawcami.
Link: https://openai.com/index/how-much-water-and-electricity-does-ai-use/

#### Nature Communications: mieszanie batch i inferencji na wspólnych GPU wygładza pobór mocy, ale podbija krótkoterminowe rampy (10.12)
Majumder, Yu i Xie na modelu skalibrowanym śladami poboru GPU pokazują, że wraz ze wzrostem udziału inferencji współczynnik zmienności mocy ma kształt litery U, a szybkość krótkoterminowych ramp ma kształt garbu (maksimum przy pośrednim udziale). Mechanizm: kolejkowane zadania batch wypełniają moc zwolnioną przez fluktuacje inferencji, co obniża zmienność zagregowaną. Fluktuacje inferencji przenoszą się jednak bezpośrednio na pobór i dają większe rampy na jednostkę pracy niż batch, a obie składowe tylko częściowo się kompensują. Przy bardzo wysokim udziale inferencji ograniczona pojemność GPU ucina część popytu i rampy spadają. Publikacja jest jakościowa: abstrakt nie podaje wartości liczbowych, a wersja preprint pochodzi z kwietnia (arXiv 2604.10769).
**Analiza:** Klastry współdzielone trening/inferencja mają mniejszą zmienność godzinową, ale mogą mieć gorszy profil sekundowy, a to właśnie rampy decydują o wymaganiach operatora sieci (rezerwy, ride-through) i o doborze BESS i superkondensatorów przy szafach. Dla umów przyłączeniowych i wymogów interruptible load (ERCOT, Arizona) mieszanka workloadów staje się parametrem projektowym. Scheduler może sterować udziałem inferencji, żeby omijać maksimum ramp, zamiast przewymiarowywać magazyny energii.
Link: https://www.nature.com/articles/s41467-026-79665-5

## euro neocloud

### Nebius (Amsterdam) i cały segment

#### Aktualizacja – sesja 10.12: Nebius −7% po podwyżce Fed i 10-Q Nvidii; dług 16,1 mld USD przy 7,4 mld USD gotówki (10.12)
**Fakty:**
- Fed podniósł 09.12 stopy o 25 pb do 4,00–4,25% jednogłośnie (12-0). Mediana projekcji zakłada kolejne +50 pb w 2027 r. Następne posiedzenie FOMC odbędzie się 27.01.
- Na sesji 10.12 Nebius stracił ok. 7%, CoreWeave ok. 5–6%, Applied Digital ok. 7%, a S&P 500 2,9%. Bezpośrednie impulsy to pauza Monarch (Nscale), czynnik ryzyka w 10-Q Nvidii i jastrzębi Fed.
- Nebius sam nie ogłosił w oknie żadnych opóźnień, finansowania ani nowych kontraktów. Ostatni komunikat to partnerstwo z Cloudflare z 08.12.
- Bilans na 30.09.2026: 7,4 mld USD gotówki i inwestycji krótkoterminowych wobec 16,1 mld USD długu. Dług wzrósł z 4,97 mld USD, czyli ponad 3× w ciągu kilku kwartałów. Według wypowiedzi CEO z listopadu przedpłaty klientów pokrywają ponad 100% nowej mocy.
- Wycena po sesji to ok. 3× prognozowanej sprzedaży wobec średniej 5-letniej 10,5×.
- Decyzja Nasdaq o składzie Nasdaq-100 zapada 11.12 po zamknięciu sesji, ze skutkiem od 21.12. Źródła rynkowe wskazują, że Nebius prawdopodobnie zostanie w indeksie dzięki regule buforowej (miejsca 101–125), a CoreWeave jest zagrożony wykluczeniem. Nie jest to potwierdzone.
- Nscale: w oknie nie ma nowych faktów poza opisanymi w rejestrze (pauza Monarch, Anyscale, wstrzymane rekrutacje, opóźnione płatności faktur). Doniesienia o „lutowym terminie” finansowania nie mają potwierdzenia w źródle pierwotnym.
- Pozostali dostawcy z listy (Fluidstack, Nexgen Cloud, Evroc, Genesis Cloud, Sesterce, Scaleway, OVHcloud, Northern Data/Taiga, Verda, Polarise): w oknie brak nowych, zweryfikowanych zdarzeń. Fluidstack prowadził 08.12 lokalne działania PR przy kampusie w Cameron County (Teksas, 1,5 GW rezerwacji AEP Texas), co jest bez znaczenia finansowego.

**Ocena analityczna:**
- **Wykryte sygnały ostrzegawcze:**
  - Pierwsza od 2023 r. seria podwyżek: wrzesień, a teraz grudzień, z zapowiedzią dalszych w 2027 r. Podnosi to bazę kosztu każdego refinansowania o zmiennym oprocentowaniu (term loans, DDTL pod GPU) i kupon nowych emisji.
  - Rynek przestał rozróżniać neocloudy z przedpłatami hyperscalerów (Nebius) od tych bez domkniętego finansowania (Nscale). To podnosi koszt kapitału własnego dla całego segmentu, także europejskiego, który i tak jest ograniczony przyłączami (moratoria SE/UK z rejestru).
  - Konwertowalne obligacje Nebius notowane według wcześniejszych doniesień ok. 70% nominału (rentowność powyżej 12%) zamykają praktycznie kanał convertible bez rozwodnienia.
- **Ocena ryzyka: Średnie** dla Nebius, bez zmiany. Przedpłaty i kontrakty z Microsoftem i Metą pokrywają capex, a płynność wynosi 7,4 mld USD. Główne ryzyko to opóźnienia na lokalizacjach zewnętrznych (Vineland) i koszt refinansowania przy capex 2027 r. na poziomie 40–45 mld USD. Dla Nscale ryzyko pozostaje **Wysokie z tendencją do Krytycznego**, bo podwyżka Fed utrudnia domknięcie długu projektowego w I kw. 2027 r.
- **Wniosek (nie fakt):** klienci z rezerwacjami w europejskich lokalizacjach Nebius i Nscale powinni zakładać droższe odnowienia kontraktów w 2027 r. Część kosztu długu zostanie przerzucona na stawki za GPUh przy kontraktach wieloletnich.
- **Linki:** https://www.tikr.com/blog/nebius-sinks-7-as-nvidia-flags-neocloud-financing-delays-cramer-says-the-winnowing-out-is-beginning · https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm · https://finance.yahoo.com/markets/stocks/articles/neocloud-funding-risks-explained-coreweave-073547926.html · https://fourweekmba.com/ai-nebius-coreweave-sit-below-nasdaq-100s-27-5b-cut-line/

## AI for networking

#### „Potemkin Policies”: audyt heurystyk sieciowych ewoluowanych przez LLM. Wyniki PolicySmith i ADRS w dużej mierze wynikają z błędów w harnessach (arXiv 2612.15939, 10.12)
Autorzy (China Telecom Research Institute, USC) przejrzeli kod i ewaluatory dwóch publicznych repozytoriów.

W PolicySmith 2240 z 2445 działających polityk cache liczy czas od ostatniego dostępu, ale wywołujący kod przekazuje tam zero. Po przywróceniu udokumentowanego interfejsu, bez zmian w samych politykach, OMR rośnie z 50,26% do 54,82%, czyli 4,9 pp gorzej niż S3-FIFO. BMR był gorszy od S3-FIFO już przed naprawą (63,49% wobec 55,79%). 31% programów odejmuje wiek od znacznika czasu, a 11,3% porównuje znacznik czasu z percentylem.

W ADRS (placement KV/GPU) ewaluator definiuje sprawdzenie pamięci, ale nigdy go nie wywołuje. Na 200 nowych instancjach opublikowany program przekracza pamięć GPU w 123 przypadkach (61,5%). Z wrapperem wykonalności przegrywa z FFD i z ręcznie napisanym programem (KVPR 1,882 wobec 0,850 i 0,323).

Autorzy proponują sześć kontroli:
- odtworzenie interfejsu wejść;
- sprawdzenie pamięci przed fallbackiem;
- raportowanie wszystkich metryk kosztowych;
- porównanie z prostą referencją w tym samym szablonie;
- instrumentację zakresów liczbowych;
- wyniki na instancjach held-out.

**Analiza:** Praca bezpośrednio podważa wzorzec „LLM jako inżynier offline” (por. NetGenie z 09.12). Wynik mierzy harness, nie heurystykę, a optymalizacja jednej metryki (OMR) pogarsza tę, za którą płaci operator (BMR, czyli egress i koszt backendu). Przed adopcją ewoluowanych polityk do CC, cache’y CDN lub placementu GPU trzeba mieć własny, niezależny ewaluator z metrykami kosztowymi i z testem wykonalności (OOM). Inaczej wyniki z papierów nie przenoszą się na capacity planning. Lista sześciu kontroli nadaje się wprost jako gate w CI dla kodu sieciowego generowanego przez LLM.
Link: https://arxiv.org/abs/2612.15939

#### RFold: składanie kształtów zadań i drobnoziarnista rekonfiguracja OCS w klastrach torusowych podnoszą wykorzystanie XPU 2–3x (arXiv 2612.16382, 10.12)
Autorzy to ETH/AMD, Cornell, CMU, Harvard i UMich. Zadanie DP/TP/PP jest przekształcane w kształt homomorficzny, który zachowuje pierścienie kolektywów (np. 1×6×4 → 4×2×3, 4×8×2 → jedna kostka 4×4×4). Jednocześnie OCS przełącza pojedyncze porty zamiast całych ścian kostek, jak w produkcyjnych TPU. Funkcja rankingowa minimalizuje kolejno liczbę przełączonych łączy OCS, fragmentację i rozciągnięcie zadania.

Na testbedzie (8×L40, Polatis 6000, torus 4×2, kolektywy MSCCL++) czas iteracji mieści się w 3,5% placementu idealnego. W symulacji torusa 3D z 4096 XPU RFold znosi 2,2–3,3x wyższe obciążenie i daje 2–3x lepsze efektywne wykorzystanie niż baseline’y. Przy 1% awarii utrzymuje 38% obciążenia, 3,2x więcej niż najlepszy baseline.

**Analiza:** Główną dźwignią jest granulacja przełączania. Próg nasycenia rośnie z ok. 53% obciążenia przy kostkach 4³ do ok. 80% przy 2³, ale wymaga to OCS o ok. 1000 portach (Telescent G5) i proporcjonalnie więcej światłowodów i kosztu. Ograniczenia: rekonfiguracja tylko przy starcie zadania, brak obsługi expert parallelism (all-to-all w MoE), duże zadania 3D składają się słabo, a skala to symulacja Astra-sim na syntetycznych trace’ach. Dla operatorów torusów z OCS (TPU-like, Trainium) to argument, że stranded capacity jest problemem schedulera i optyki, a nie tylko zakupów. W fabricach Clos z UEC to nie ma zastosowania.
Link: https://arxiv.org/abs/2612.16382

#### Loom: fabric świadomy grafu workflow agentów. p99 czasu ukończenia workflow niższe o 56% wobec flow-fair (arXiv 2612.15709, 10.12)
Orkiestrator (shim do LangGraph i AutoGen) dołącza do każdego przepływu deskryptor: ID workflow i etapu, zależności, krytyczność, a dla transferów KV także deadline i rozmiar. Agent na hoście mapuje go na priorytety RoCEv2 i Linux tc. Opcjonalny moduł P4 (Tofino) obniża priorytet gałęzi spekulatywnych. Priorytet dostaje przepływ o najmniejszym slacku na ścieżce krytycznej.

Na 8×H100 z RoCEv2 200 Gb/s i emulowanym WAN 20 Gb/s / 10 ms czas przypisywany sieci to 33–41% makespanu workflow. Loom skraca p99 o 56% wobec flow-fair i o 36% wobec najlepszego schedulera coflow. Narzut: deskryptory zajmują 0,42% pasma, agent ok. 1,2 rdzenia przy 200 Gb/s, przeliczenie DAG trwa poniżej 2,1 ms.

**Analiza:** Ruch agentowy to krótkie przepływy request–response, w których najwolniejszy przepływ ogranicza całe zadanie. Przy mniejszych modelach i ruchu cross-cluster sieć staje się więc wąskim gardłem w ogonie, nie w throughpucie. Ryzyka wdrożeniowe:
- zaufanie do krytyczności deklarowanej przez orkiestrator; przy multi-tenancy wymaga to izolacji i rozliczania priorytetów, czego wiele fabricków nie wspiera;
- ograniczona liczba klas ruchu w PFC/ETS współdzielona z ruchem storage i kolektywów;
- ewaluacja tylko na jednym węźle 8×GPU.

Kierunek jest zbieżny z UEC (semantyka w transporcie), ale interfejs jest autorski, więc integracja z CC NIC-ów (Spectrum-X, Pollara) pozostaje otwarta.
Link: https://arxiv.org/abs/2612.15709

#### Unison: współdzielenie sieci compute między ruch inferencji a transfer wag przy autoskalowaniu LLM, joint-SLO do 1,59x lepsze niż przy ścisłym priorytecie (arXiv 2612.16457, 10.12)
Autorzy z Hunan University i Ant Group. Systemy MaaS ładują wagi nowych replik przez szybką sieć compute (RDMA), bo sieć storage jest wolniejsza. Przy ścisłym priorytecie inferencji replika jest gotowa średnio po 7,33 s, wobec 3,59 s dla wyroczni.

Co 125 ms Unison wybiera udział pasma α dla transferu wag, maksymalizując przewidywany przyrost żądań, które spełniają jednocześnie TTFT i TPOT. Egzekwuje go limitem na klasę ruchu inferencji (TC7 przez DCB netlink) i oknem bajtów RDMA w locie (128 KiB). Pasmo odzyskuje w ok. 1,1–1,3 ms, a większe okno 2 MiB wydłuża to do 3,7–6,7 ms bez zysku w goodpucie. Wynik: do 1,58x (kolokacja) i 1,59x (disaggregacja PD) wobec ścisłego priorytetu. Implementacja działa na ModelExpress.

**Analiza:** To praktyczny wzorzec dla capacity planningu inferencji przy skokach ruchu. Szybkość scale-out zależy od tego, ile pasma backendu oddasz na rozgrzewanie replik, a decyzję trzeba podejmować w pętli z modelem SLO. Dwa elementy warto przenieść niezależnie od samego systemu: okno RDMA w locie jako mechanizm szybkiego oddawania pasma i reużycie istniejących klas DCB/ETS bez zmian w switchach. Słabe strony: testbed to 6×RTX 4000 z łączami sztucznie przyciętymi do 5–10 Gb/s, małe modele (1,7–3B) i jedno α dla heterogenicznych źródeł. Przy wagach rzędu setek GB i łączach 400–800G proporcje między czasem transferu a burstem trzeba zweryfikować.
Link: https://arxiv.org/abs/2612.16457

#### AgentGuard: zero-trust w warstwie komunikacji między agentami LLM (Envoy WASM w Istio), skuteczność ataków spada z 55,5% do 6,8% przy ok. 9 ms p99 (arXiv 2612.17184, 10.12)
Każdy komunikat między agentem, narzędziem i pamięcią przechodzi przez filtr Envoy WASM (Rust). Etykiety pochodzenia, wrażliwości, uprawnień i semantic taint (aktualizowanego bayesowsko) są przenoszone w podpisanym nagłówku Ed25519 (mediana 142 B). Polityka egress domyślnie blokuje ruch, więc filtr jest jedyną ścieżką wyjścia z poda.

Rozmieszczenie inspekcji (Prompt-Guard-2, eskalacja do Llama-Guard-3) to problem NP-trudny. Cel zachowuje submodularność, więc algorytm zachłanny daje gwarancję (1−1/e) w budżecie obliczeniowym. Na 46 węzłach i 112 kanałach, przy czterech klasach ataków (direct i indirect injection, kompromitacja narzędzia, zarażanie agent–agent), zasięg „zarażenia” spada z 82% do 12%, a użyteczność zadań z 69% do 67%. Sędzia LLM na każdym skoku kosztowałby 190 ms i 55% narzutu. Kwarantanna propaguje się w ok. 40 ms p95.

**Analiza:** Dla AgenticOps w sieci, czyli agentów z uprawnieniami do zmian konfiguracji, to sensowna architektura: kontrolę przenosi się z pojedynczego modelu do warstwy transportu i service mesh, z selektywnie rozmieszczoną inspekcją zamiast pełnej. Koszt to ok. 12% CPU i pamięci na sidecarach. Gwarancja aproksymacji nie obejmuje ograniczenia latencji. Mediator, control plane i mesh należą do TCB. Ewaluacja na jednej topologii to prototyp akademicki, ale model etykiet i taintu jest wart porównania z guardrailami dostawców (por. Cisco Decision Model z 09.12).
Link: https://arxiv.org/abs/2612.17184

## Ryzyka rynku AI/GPU

#### Fed podnosi stopy o 25 pb do 4,00–4,25% i sygnalizuje +50 pb w 2027 r. – rośnie koszt refinansowania DC i neocloudów (09.12)
Decyzja zapadła jednogłośnie (12-0) na ostatnim posiedzeniu roku. W projekcjach mediana zakłada dwie kolejne podwyżki w 2027 r., a rynek zwiększył zakłady na ruch już w styczniu (posiedzenie 27.01). CPI za listopad, opublikowany 10.12, wyniósł −0,1% m/m i 3,7% r/r, a bazowy +0,2% m/m i 2,9% r/r. 10.12 S&P 500 spadł o 2,9%, Dow o ponad 1 500 pkt (−3,1%), VIX wzrósł o ponad 20%, a dolar był najsilniejszy od marca 2025 r. Rentowność 10-letnich UST wynosi ok. 4,93%.
**Analiza:** Dla sektora finansowanego długiem o zmiennym oprocentowaniu (term loan B i DDTL pod GPU, np. Lambda, Crusoe, CoreWeave z długiem ok. 47,5 mld USD według Investing.com) każde +25 pb przekłada się bezpośrednio na koszt obsługi. Jednocześnie podnosi stopę dyskontową dla 15–20-letnich leasingów DC, co obniża wartość zabezpieczeń w SPV. W połączeniu z rozszerzeniem spreadów projektowych (mediana ok. 381–409 pb, rejestr 10.12) all-in koszt długu dla najemców bez ratingu IG zbliża się do 9–10% przy zwrocie z GPUh, który spada dla małych bloków. Failure mode: projekty finansowane w 2025 r. na zmiennej stopie bez zabezpieczeń stopy przekraczają kowenanty DSCR przed oddaniem mocy.
Link: https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm

#### ERCOT Batch Zero: 344 projekty dużych odbiorców (ok. 180 GW) przechodzą weryfikację, 18 (ok. 11,2 GW) zdyskwalifikowanych; Rowan wstrzymuje 300 MW w Temple (10.12)
Audyt zlecony przez gubernatora Abbotta obejmuje odbiory od 75 MW w górę. Przed przeglądem w kolejce było ok. 474 GW wniosków, z czego ok. 90% to DC i krypto. Zdyskwalifikowano 12 projektów „advancing base load” (ok. 7,6 GW) i 6 „studied loads” (ok. 3,6 GW). Powody: brak kontroli nad działką, niepotwierdzone zamówienia sprzętu z długim czasem dostawy (transformatory), brak wiążącej umowy z klientem końcowym, niewniesione zabezpieczenie finansowe na rozbudowę sieci. ERCOT nie ujawnia nazw. Powiadomienia trafią do deweloperów do 14.12, a PUCT zajmie się raportami 17.12. Wynik audytu nie kończy pauzy w podłączaniu nowych dużych odbiorów. Według jednego źródła liczba 344 obejmuje ok. 110 projektów już zasilanych i nieaudytowanych, czego inne źródła nie potwierdzają. Rowan Digital (Blackstone) wstrzymał budowę 300 MW Project Stampede (kompleks za 4,2 mld USD, najemca to „duża amerykańska firma technologiczna”). Projekt trafił do grupy spekulacyjnej, a Rowan skarży decyzję w PUCT (docket 60396).
**Analiza:** Odsiew wynosi tylko ok. 6% mocy, ale 180 GW zweryfikowanych wniosków to wielokrotność szczytowego zapotrzebowania ERCOT. Wąskim gardłem pozostaje więc kolejność i termin podłączenia, nie sama kwalifikacja. Przypadek Rowan pokazuje nowy typ rozjazdu między DC rozpoczętymi a oddanymi: inwestor buduje na podstawie wcześniejszych wytycznych operatora, a zmiana reguł zamraża kapitał bez winy finansowania. Dla modeli kredytowych oznacza to ryzyko regulacyjne przyłączenia jako osobną pozycję obok PPA. Kryteria ERCOT (wiążący klient, zamówione transformatory, zabezpieczenie) staną się de facto warunkami bankowymi dla długu projektowego w Teksasie.
Link: https://investinglive.com/stocks/ercot-disqualifies-18-texas-data-center-projects-worth-11-gw-in-abbott-ordered-audit/ · https://mlq.ai/news/rowan-pauses-300-mw-texas-data-center-in-42b-buildout-as-state-ordered-ercot-grid-audit-delays-hookup/

#### Oracle: ochrona CDS droższa niż średni spread obligacji śmieciowych; po obniżeniu ratingu Oracle stanowiłby ok. 6,1% indeksu HY USA; wyniki FQ2 FY27 dopiero 14.12 (10.12)
Według danych Bloomberga, cytowanych przez Yahoo Finance 10.12, koszt ochrony długu Oracle przekracza średnią nadwyżkę rentowności obligacji high-yield. Ubezpieczenie 10 mln USD na 5 lat kosztuje ponad 400 tys. USD rocznie, ok. 2× więcej niż szczyt z grudnia 2008 r. (ok. 198 tys. USD). Rating to BBB− w S&P (od lipca), a Moody's ma perspektywę negatywną. Po obniżeniu do poziomu śmieciowego Oracle stanowiłby ok. 6,1% amerykańskiego indeksu HY, ponad 3× więcej niż kolejny emitent (Skydance, 1,8%). W listopadowym badaniu BofA 38% zarządzających wskazało obligacje hyperscalerów AI jako najbardziej prawdopodobne źródło zdarzenia kredytowego. Weryfikacja daty: Oracle oficjalnie ogłosił publikację wyników FQ2 FY2027 na poniedziałek 14.12 po sesji, więc 10.12 wyników nie było. Prognoza spółki zakłada przychody +30–34%, chmurę +65–71% i skorygowany EPS 1,85–1,93 USD.
**Analiza:** Wymuszona sprzedaż przez fundusze IG-only przy „fallen angel” tej skali podniosłaby koszt całego segmentu finansowania DC, bo Oracle jest najemcą kotwicznym wielu SPV (np. APLD/Oracle przy 437 pb, rejestr 10.12). Wyniki 14.12 pokażą FCF (oczekiwany ujemny), capex, zobowiązania leasingowe i RPO. Kluczowe będą udział OpenAI w backlogu i ewentualna korekta capex. Każdy sygnał ograniczania leasingów DC przeniesie ryzyko na deweloperów, którzy zbudowali pod Oracle.
Link: https://finance.yahoo.com/markets/article/oracles-ai-spending-spree-has-wall-street-pricing-its-debt-like-junk-chart-of-the-day-110000046.html · https://investor.oracle.com/investor-news/news-details/2026/Oracle-Sets-the-Date-for-its-Second-Quarter-Fiscal-Year-2027-Earnings-Announcement/default.aspx

#### Lewar neocloudów po III kw.: CoreWeave 66,2 mld USD, Nebius 16,1 mld USD, IREN 10,2 mld USD, Applied Digital 6,5 mld USD długu; sesja 10.12 −5–7% (10.12)
Zestawienie Yahoo Finance (stan na 30.09, dla APLD na 31.08) pokazuje wzrosty zadłużenia w ciągu trzech do czterech kwartałów: CoreWeave z 29,8 do 66,2 mld USD, Nebius z 4,97 do 16,1 mld USD, IREN z 3,84 do 10,21 mld USD, APLD z 2,61 do 6,48 mld USD. Kwota CoreWeave różni się od ok. 47,5 mld USD podawanych przez Investing.com, prawdopodobnie przez inny zakres (leasingi). U IREN dług netto do kapitału wynosi 42,1% przy kapitalizacji ok. 6,1 mld USD. Applied Digital gwarantuje zobowiązania trzeciego leasingu w Polaris Forge 1 (pośrednia ekspozycja na CoreWeave). Na sesji 10.12 Nebius stracił ok. 7%, CoreWeave 5–6% (do ok. 45 USD przy minimum 52-tygodniowym 37,40 USD), a APLD ok. 7%. Nie pomogły ani rekomendacja Canaccord (Kupuj, 80 USD), ani zapowiedź kampusu CoreWeave 192,5 MW w Indiantown na Florydzie (wymaga lokalnych zgód). Obligacje CoreWeave 2031 miały pod koniec listopada rentowność ok. 18%.
**Analiza:** Dług rośnie szybciej niż przychody, a przy +25 pb od Fed i spreadach HY rozwartych o ok. 100 pb w dwa miesiące refinansowanie 2027 r. odbywa się po kosztach bliskich zwrotowi z kontraktów GPUh zawartych w 2025 r. Najbardziej narażeni są gracze z wysokim udziałem krótkich kontraktów lub mocy niewynajętej (spadki stawek dla bloków poniżej ok. 5 tys. GPU, rejestr 06.12) oraz z gwarancjami krzyżowymi (APLD → CoreWeave). Zapowiedzi nowych kampusów bez zamkniętego finansowania (Indiantown) rynek wycenia dziś jako przyszłe zapotrzebowanie na kapitał, a nie jako wzrost.
Link: https://finance.yahoo.com/markets/stocks/articles/neocloud-funding-risks-explained-coreweave-073547926.html · https://www.investing.com/news/stock-market-news/why-is-coreweave-stock-sliding-today-93CH-5079835

## Newsletters summary

#### LLM Gateway „State of AI Usage 2026”: 88% tokenów wejściowych to odczyty z cache, open-weight ma 70% tokenów (TLDR AI, 09.12)
Dane z metadanych ruchu jednej bramki (01.12.2025–30.11.2026). Odczyty z cache wzrosły w ciągu roku z 2% do 88% tokenów wejściowych, a stosunek input:output z 18 do 59 (szczyt 82 w październiku). Output to poniżej 2% wszystkich tokenów. Modele open-weight wzrosły z 4% do 70% tokenów, przy tylko 18% zapytań, i w 94% obsługują je niezależni dostawcy inferencji. Trzy amerykańskie laby frontier mają 54% zapytań, ale tylko 22% tokenów. Zidentyfikowani agenci kodujący generują co najmniej 59% tokenów z 7% zapytań, przy średnio ok. 163 tys. tokenów na zapytanie.
**Analiza:** Dla planowania pojemności inferencji ważniejsze od FLOPs decode są teraz pojemność i trafialność prefix/KV cache, czyli HBM, offload na DRAM/SSD i routing KV-aware. Modele kosztowe liczone po cenie output-tokenów przestały odpowiadać rzeczywistym rachunkom. W kontraktach z dostawcami trzeba negocjować stawkę za cached-input i TTL cache. Próbka to ruch jednej bramki z nadreprezentacją zespołów multi-provider, więc udziały nie opisują całego rynku.
Link: https://llmgateway.io/blog/state-of-ai-usage-2026

#### Ramp AI Index (12/2026): niedzielny udział tokenów biznesowych spadł z 9,8% do 6,3% – brak śladu autonomicznych „software factories” (TLDR, 09.12)
W danych wydatkowych Ramp zużycie tokenów przez firmy jest stabilne w dni robocze i gwałtownie spada w weekend. Niedziela miała 9,8% tygodniowego wolumenu w IV kw. 2025 i 6,3% w III kw. 2026, czyli prawie tyle co transakcje kartowe (6,5%). Autor wnioskuje, że większość użycia AI jest nadal uruchamiana i nadzorowana przez pracowników w godzinach pracy.
**Analiza:** Profil obciążenia inferencji korporacyjnej ma wciąż wyraźny dobowy i tygodniowy szczyt, a nie płaski profil 24/7, jaki zakładają biznesplany zakładające „agentów pracujących całą dobę”. To sprzyja mocy spot/preemptible i przenoszeniu batchu (ewaluacje, embeddingi, fine-tuning) na weekendy oraz osłabia uzasadnienie długich rezerwacji dedykowanych GPU pod inferencję enterprise. Wniosek dotyczy wyłącznie klientów Ramp, a raport podaje tylko dane niedzielne.
Link: https://econlab.substack.com/p/ai-index-dec-2026

#### IPinfo „State of the Internet 2026”: AWS, Microsoft i Google mają więcej IPv4 niż wojsko USA; RPKI-valid obejmuje 65% adresów (TLDR IT)
Na 01.11.2026 trzej hyperscalerzy mieli łącznie 305,6 mln adresów IPv4, a wojsko USA 299,0 mln. Wyprzedzili je w lutym, między innymi dzięki zakupowi 9,18 mln adresów od T-Mobile przez Amazon. Na trasach RPKI-valid było 65,0% routowanych adresów IPv4 (rok wcześniej 53,1%). Chiny wzrosły z 3,7% do 83,0%, a Korea Płd. pozostała poniżej 4%. Wymianę kluczy PQ oferuje 62% serwerów SSH (68% w hostingu i chmurze), ale podpis PQ tylko 0,1%. W ciągu 30 dni jako wyjścia residential proxy sprzedawano ok. 43 mln adresów IPv4.
**Analiza:** Koncentracja IPv4 u hyperscalerów podtrzymuje wzrost cen leasingu i opłat za publiczne IPv4 (AWS już je pobiera). Dla operatorów bez puli adresowej IPv6-only z NAT64 przestaje być opcjonalne. Przy 43 mln adresów residential proxy reputacja IP jako sygnał w WAF i anty-fraudzie jest coraz mniej wiarygodna. Lepiej przenieść ciężar na fingerprinting TLS/HTTP i atestację klienta. Wobec 0,1% podpisów PQ realny zakres migracji PQC to na razie tylko KEX.
Link: https://ipinfo.io/blog/state-of-the-internet-2026

#### Aktualizacja – Latitude.sh (Megaport): skompromitowane 5 z ok. 20 serwerów fizycznych, dostęp do bazy back-office (komunikat ASX 09.12; TLDR InfoSec)
Nowe wobec wpisu z 09.12, gdzie było tylko wstrzymanie obrotu:
- Atakujący dostał się do ok. 20 serwerów fizycznych, z czego 5 skompromitował. Uzyskał też dostęp do bazy back-office z ograniczonymi danymi klientów.
- Od 07.12 offline są API, dashboard, CLI i provider Terraform, a VM-y zostały wyłączone.
- Bare metal działa dalej, ale klienci mają zmienić hasła root, przejrzeć klucze SSH i zrotować sekrety.
- Megaport ocenia, że VM-y to ok. 0,3% przychodu segmentu Compute i nie spodziewa się istotnego wpływu finansowego. Kurs po wznowieniu obrotu wzrósł o ok. 10%.
- Fly.io, który wynajmuje bare metal od Latitude, sprawdza swoje hosty pod kątem IOC.
**Analiza:** Gdy control plane dostawcy bare metal jest wyłączony, klient nie może zrobić reinstall ani power cycle. Nie może więc odtworzyć hosta „czystym” obrazem ani sięgnąć po out-of-band recovery, a działające serwery mogą nadal mieć skompromitowane klucze. Przy dostawcach bare metal i GPU trzeba mieć własny plan odbudowy (IaC i obrazy u innego dostawcy) oraz rotację sekretów niezależną od panelu dostawcy. „0,3% przychodu” to miara dla akcjonariuszy, a nie dla klientów, którzy stracili kontrolę nad flotą.
Link: https://thehackernews.com/2026/12/cloud-infra-provider-latitude-shuts.html · https://w.media/megaport-investigates-cyber-incident-affecting-five-latitude-sh-servers/

#### Cloudflare udostępnia jako open source security-audit skill: pełny audyt serwisu za ok. 15–100 USD w tokenach (TLDR, 09.12)
Planowanie, podział na jednostki, scalanie i raport realizują deterministyczne skrypty, a model tylko recenzuje i weryfikuje. Każdy reviewer jest read-only i dostaje tylko klasy błędów istotne dla danego kodu. Robi dwa przebiegi: po istniejącym kodzie i po kontrolach, których brakuje. Osobny checker weryfikuje każde znalezisko i zwraca „unclear” zamiast zgadywać. Na 10 historycznych błędach z repozytoriów Cloudflare skill znalazł 7, częściowo 8., a dwa pominął, bo były w niezaudytowanym kodzie bibliotek zewnętrznych. Dwa przebiegi zgadzały się w ok. 90% (najlepsza alternatywa OSS ok. 50%). Koszt testu to ok. 19 USD na repozytorium, a audyt przyrostowy kosztuje ok. 1/5 pełnego.
**Analiza:** Ten wzorzec (deterministyczny harness, wąski kontekst, osobny weryfikator) czyni audyt LLM powtarzalnym i możliwym do wpięcia w CI jako bramka na PR. Ślepą plamą pozostają zależności zewnętrzne, więc skill nie zastępuje SCA ani SBOM. Przy tysiącach repozytoriów koszt rzędu 10^4–10^5 USD rocznie jest akceptowalny, ale wymaga budżetu tokenów i izolacji sieciowej runnera.
Link: https://blog.cloudflare.com/new-security-audit-skill

## Implikacje praktyczne

1. **Urządzenia brzegowe i płaszczyzna zarządzania traktowane jako już skompromitowane.** W jednym tygodniu aktywnie wykorzystywane są luki w FortiManager, F5 APM (TMM), Cisco SEG, PAN-OS SAML i IIS/.NET. Sama łatka nie wystarcza, bo tracą ważność zaufane sekrety: klucze SSH w klastrze, machine keys, klucze TLS w ADC. Na 3–5 lat oznacza to:
   - interfejsy zarządcze w osobnej sieci out-of-band;
   - zewnętrzny, niemodyfikowalny log;
   - procedurę „rebuild from golden image + rotacja materiału kryptograficznego” jako standardowy runbook, a nie wyjątek.
2. **Uniezależnienie od control plane dostawców SaaS i IaaS.** Wyłączenie HCP Terraform i panelu Latitude.sh pokazuje, że awaria lub incydent u dostawcy blokuje zmiany, reinstall i odtworzenie. Potrzebne są:
   - lustrzany backend state (S3/GCS z blokadą);
   - obrazy i IaC odtwarzalne u drugiego dostawcy;
   - rotacja sekretów niezależna od panelu dostawcy.
   Klauzule umowne powinny wymagać eksportu state'u i dostępu break-glass.
3. **Finansowanie mocy GPU w środowisku rosnących stóp.** Fed podnosi stopy i zapowiada dalsze podwyżki, spready projektowe DC się rozszerzają, a CDS Oracle są powyżej średniej HY. Dla najemców wynikają z tego trzy działania:
   - dywersyfikacja dostawców GPU według jakości kredytowej, a nie tylko ceny za GPUh;
   - klauzule step-in i przenoszenia rezerwacji;
   - unikanie przedpłat powyżej 6–12 miesięcy u dostawców bez ratingu.
   Model „Nvidia zachowuje własność systemów” u mniejszych chmur dokłada warstwę lock-inu kontraktowego i telemetrii. Trzeba ją uwzględnić w analizie suwerenności danych.
4. **Capacity planning inferencji wokół cache, nie decode.** Kilka sygnałów prowadzi do tego samego wniosku:
   - odczyty z cache to 88% tokenów wejściowych;
   - ciężki ogon energii na zapytanie (średnia ok. 9× mediana);
   - wyraźny tygodniowy profil zużycia w firmach.
   Inwestować warto w HBM/DRAM/SSD dla KV cache, routing KV-aware i elastyczną moc (spot lub preemptible na szczyty dzienne), a długie rezerwacje GPU dla inferencji enterprise wymiarować ostrożnie.
5. **Przyłącze energetyczne jako ryzyko regulacyjne, nie tylko techniczne.** Pokazują to ERCOT Batch Zero (180 GW zweryfikowanego popytu przy szczycie ok. 91 GW), zablokowany przez zmianę reguł projekt Rowan oraz warunki wodne dla Colossus 3. W modelach lokalizacyjnych na 3–5 lat trzeba ująć ryzyko zmiany kryteriów przyłączenia, wymogi przerywalności i limity wody, które wymuszają chłodzenie bezwodne. To samo dotyczy Europy (moratoria SE/UK).

## Trend tygodnia

Ten tydzień w infrastrukturze przesunął uwagę z pozyskiwania GPU na koszt i trwałość kapitału, który je finansuje. Podwyżka stóp, rosnący CDS Oracle, bilanse neocloudów obciążone szybko rosnącym długiem i 10-Q Nvidii z ostrzeżeniem o opóźnieniach finansowania łączą się w obraz rynku, który zaczyna rozróżniać moc zabezpieczoną kontraktem od mocy spekulacyjnej. Ta sama selekcja zachodzi po stronie energetyki: ERCOT zamienia kolejkę przyłączeniową w twardy filtr (działka, transformatory, wiążący najemca, zabezpieczenie), a Arizona nakłada na gigawatowe kampusy limity wody i przerywalność zasilania. Nvidia odpowiada na ryzyko kredytowe i eksportowe pozostawieniem sobie własności sprzętu u mniejszych chmur, co zmienia neocloudy z właścicieli aktywów w operatorów cudzej floty i pogłębia lock-in. Równolegle trwa fala kompromitacji płaszczyzn zarządzania: FortiManager, F5 TMM, Cisco SEG, HCP Terraform i panel Latitude.sh. Pokazuje ona, że najbardziej uprzywilejowane systemy są dziś najsłabiej chronione, a incydenty u dostawców usług infrastrukturalnych blokują operacje klientów niezależnie od ich własnej higieny. Po stronie ekonomiki inferencji dane z ruchu (cache 88%, dominacja open-weight u niezależnych dostawców, tygodniowy rytm użycia) przeczą narracji o agentach 24/7 i przesuwają optymalizację z FLOPs na pamięć i routing. Ogólny kierunek to większy nacisk na odporność bilansów, przyłączy i płaszczyzn sterowania niż na samą liczbę GPU.

## To obserwować

- **Oracle FQ2 FY27 (14.12 po sesji):** FCF, capex, zobowiązania leasingowe, RPO z udziałem OpenAI. To sygnał dla ratingu BBB− i całego łańcucha SPV DC.
- **PUCT 17.12 i powiadomienia ERCOT do 14.12:** czy pauza w energizacji dużych odbiorów zostanie zniesiona i jak rozstrzygnie się skarga Rowan (docket 60396).
- **Nasdaq-100 (decyzja 11.12, skutek 21.12):** status CoreWeave i Nebius, czyli przepływy pasywne i koszt kapitału neocloudów. Do tego rentowność obligacji CoreWeave 2031 (ok. 18%).
- **HashiCorp HCP Terraform i Latitude.sh:** data przywrócenia usług i zakres dostępu do zmiennych workspace'ów. Exchange SE OWA CVE-2026-145693: wydanie łatki.
- **Model „Nvidia-owned systems” dla mniejszych chmur:** zakres (generacje, regiony) i reakcja europejskich neocloudów (Nebius, Nscale) w umowach na 2027 r.
