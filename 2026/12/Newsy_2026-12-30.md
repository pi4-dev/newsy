# Raport Zbiorczy IT – 2026-12-30

Zakres: od edycji z 2026-12-29 07:35 do 2026-12-30 07:50 (Europe/Warsaw). Starsze wpisy trafiły tu tylko wtedy, gdy nie było ich w poprzednich edycjach.

Stan źródeł obowiązkowych:

- SemiAnalysis i NVIDIA Developer Blog: brak nowych wpisów w oknie. Prognozę analityka SemiAnalysis podajemy za źródłem wtórnym.
- HPCwire i AIwire blokują pobieranie (403), a wyszukiwarka nie pokazuje artykułów z tego okna.
- Gartner: nie znaleźliśmy nowych publikacji w oknie.
- arXiv: lista z 30.12. Jeśli nie zaznaczono inaczej, prace oceniamy na podstawie streszczeń.

## Raport technologiczny

### Technologia

#### ConfusedTCP: zdalne uszkodzenie pamięci jądra Linux przez otwarty port TCP (CVE-2026-157840, 8,1; 29.12)
Jądro myli gniazda IPv6 obsługujące klientów IPv4 ze zwykłymi gniazdami IPv4. Sfałszowany komunikat ICMP „fragmentation needed” prowadzi wtedy do zapisu pod błędny adres. Podatne są serwery z IPv4 i IPv6 na jądrach od 3.6 (2012 r.). Atakujący musi odgadnąć jedną wartość. Na maszynie z 4 vCPU, nginx i Ubuntu 24.04 wywołanie awarii jądra zajęło 48 minut. Wykonanie kodu pokazano tylko w laboratorium, przy wyłączonym KASLR. Poprawki są w 7.4, 7.3.11 i 6.18.71. Gałęzie 6.12, 6.6 i 6.1 ich 29.12 nie miały.
**Znaczenie:** Realne ryzyko na dziś to zdalne wyłączenie serwera, a nie przejęcie. Odgadnięcie wartości wymaga ok. 40 GB ruchu, więc atak widać na wykresach. Autor podaje regułę iptables, która odrzuca ICMP cytujące pakiet z 127.0.0.6. Działa ona tylko w jednej przestrzeni nazw, więc kontenery z własnym IPv4 potrzebują osobnej, i znika po restarcie. Tunele L2TP po UDP/IPv6 bez ustawionego portu zdalnego są podatne bez zgadywania i reguła ich nie chroni.
Link: https://www.openwall.com/lists/oss-security/2026/12/29/9 · https://agus.red/ConfusedTCP

#### QEMU: ucieczka z maszyny wirtualnej przez vhost-net, restart z wnętrza systemu nie wystarcza (CVE-2026-137688, 8,2; 28–29.12)
Administrator maszyny wirtualnej może wykonać kod w procesie QEMU na hoście. W testach odkrywcy na Proxmox VE 9.2 udało się 22 na 22 razy i dało roota hosta. Na AlmaLinux z SELinux potrzebna była druga luka, w libvirt. Niemiecki netcup wymusza wyłączenie i włączenie serwerów klientów. Proxmox ma poprawkę w `pve-qemu-kvm` 11.1.3-5. Debian, Ubuntu i Red Hat 29.12 nie miały gotowych pakietów. Kod ataku nie jest publiczny, a ataków nie zgłoszono.
**Znaczenie:** Aktualizacja pakietu nie zmienia działających maszyn. Każdą trzeba zatrzymać i uruchomić albo przenieść na żywo na zaktualizowany host. Najpilniejsze są hosty z obcymi najemcami, bo klient VPS z definicji ma roota u siebie. Na RHEL obejściem jest `<backend type='qemu'/>` w konfiguracji virtio, kosztem CPU i części przepustowości. W Proxmoksie z OVMF i virtiofs warto sprawdzić kompilację 11.1.3-7, która usuwa problem ze startem maszyn, ale była w repozytorium testowym.
Link: https://thehackernews.com/2026/12/qemu-vm-escape-flaw-forces-vps-power.html

#### BunkerBuster: pofragmentowany ruch IPv6 omija reguły zapory w Linuksie (CVE-2026-157642, 28–29.12)
Przy składaniu fragmentów conntrack zapisuje złe położenie nagłówka z portem. Zapora sprawdza więc jeden port, a jądro dostarcza pakiet na inny. Badacze dotarli tak do zablokowanego SSH, gdzie nadal obowiązywało logowanie. Poprawki są w 6.6.166, 6.12.123, 6.18.69 i 7.3.10. Ubuntu, Debian, RHEL i Amazon Linux nie wydały jeszcze jąder.
**Znaczenie:** To inna luka niż CVE-2026-139281 z naszego raportu z 7.12 i tamta łatka jej nie usuwa. Lokalny ip6tables lub nftables nie może być jedyną barierą dla portów administracyjnych. Usługi zarządzania powinny nasłuchiwać tylko na adresach wewnętrznych. Wyłączenie IPv6, które proponuje Red Hat, może zepsuć sieć kontenerów. Grupy zabezpieczeń chmur i osobne zapory nie były objęte testem.
Link: https://thehackernews.com/2026/12/new-bunkerbuster-linux-kernel-flaw-lets.html

#### glibc: opis ataku na `su` i `sudo`, root bez hasła (CVE-2026-136270, 7,8; poprawka 8.12, szczegóły 29.12)
Programy setuid przyjmowały od użytkownika zmienną `OUTPUT_CHARSET`, co pozwalało wstrzyknąć ciąg formatujący do komunikatu błędu. Atak zadziałał na Debianie, Ubuntu desktop, RHEL, Fedorze, Amazon Linux 2023, Arch i openSUSE. Zwykle trwa sekundy, a na RHEL 9 ok. pół godziny. Wymaga zainstalowanych tłumaczeń.
**Znaczenie:** Opublikowany opis ułatwia odtworzenie ataku, więc systemy bez grudniowej poprawki trzeba traktować pilniej. Serwerowe i chmurowe obrazy Ubuntu są bezpieczne, o ile nikt nie dodał pakietu językowego. Wyjątkiem wśród kontenerów są oficjalne obrazy `postgres` i `postgis`: użytkownik z prawem `COPY ... TO PROGRAM` zostaje rootem w kontenerze. Obrazy trzeba przebudować, bo aktualizacja hosta ich nie obejmuje.
Link: https://wakefield.co/research/glibc-local-privilege-escalation · https://thehackernews.com/2026/12/26-year-old-glibc-flaw-could-let-local.html

#### Apache Software Foundation: włamanie przez publiczne demo Syncope, odsłonięte kopie zapasowe i poświadczenia (wykryte 8.12, opis 30.12)
Demo systemu zarządzania tożsamością dawało gościom konto administratora. Domyślny konektor pozwalał z niego uruchamiać polecenia na serwerze (CVE-2026-149407). Fundacja nie sądzi, by naruszono kod lub wydania projektów. Nie mówi, czy dane skopiowano.
**Znaczenie:** Środowisko demonstracyjne miało drogę do systemów wewnętrznych, więc zawiodła izolacja, a nie sam produkt. Użytkownicy Syncope muszą przejść na 4.1.5 lub 4.2.0, bo gałęzie 3.0 i 4.0 nie dostaną poprawki. Po aktualizacji trzeba jeszcze usunąć plik JAR konektora ConnId CMD z katalogu pakietów i zrestartować Core. Serwery demo powinny stać na osobnym koncie, bez wspólnych poświadczeń i kopii.
Link: https://thehackernews.com/2026/12/apache-software-foundation-breached-via.html

#### CISA dodaje cztery wykorzystywane luki, w tym w sterownikach chłodzenia CAREL i we wtyczce GLPI (KEV 29.12)
CAREL boss ma przewidywalne hasło wbudowanego konta (CVE-2026-149358, 9,3), wykorzystywane od listopada. Luka we wtyczce GLPI genericobject (CVE-2026-52728, 8,9) łączona jest z inną słabością i daje wykonanie kodu bez logowania. Na liście są też stara luka GLPI z 2020 r. i Nu.Validator (CVE-2026-161211, 9,8), przez którą włamano się do W3C.
**Znaczenie:** CAREL nadzoruje chłodnictwo i klimatyzację, więc atakujący może zmienić temperatury zadane i alarmy. Warto sprawdzić, czy taki nadzorca nie pracuje w serwerowni albo u wynajmującego obiekt. Potrzebny jest Service Pack 1.15.0 i odcięcie panelu od internetu. W GLPI numer wersji rdzenia nie wystarczy, trzeba osobno skontrolować wtyczki: genericobject 2.14.15 lub nowsza.
Link: https://thehackernews.com/2026/12/cisa-flags-4-actively-exploited-flaws.html

#### Krótko
- **Laravel Livewire (29.12):** wersje od 4.3.2 do 4.4.13 pozwalają wykonać kod PHP bez logowania, jeśli dostępny jest komponent z `WithPagination`. Naprawia to 4.4.14, obejścia nie ma. Przy podejrzeniu ataku trzeba wymienić `APP_KEY` i sekrety z konfiguracji. https://thehackernews.com/2026/12/laravel-livewire-patches-critical-flaw.html
- **Amazon RDS (29.12):** Blue/Green Deployments pozwalają zmienić klucz KMS albo zaszyfrować niezaszyfrowaną bazę bez odtwarzania ze snapshotu. Działa dla Aurora, MySQL, PostgreSQL i MariaDB. Ułatwia to przejście na klucze własne, ale na czas zmiany płaci się za dwa środowiska. https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-rds-blue-green-encryption-changes/

### Biznes

#### Trzy holenderskie banki ograniczyły usługi online z powodu zagrożenia atakiem (29.12)
NIBC i Ayvens Bank zamknęły dostęp do kont oszczędnościowych, każdy dla ok. 300 tys. klientów. BNG, bank samorządów, szkół i szpitali, wyłączył platformy z powodu „problemu bezpieczeństwa”. NIBC przywrócił logowanie tego samego dnia, a BNG nie spodziewał się naprawy przed jego końcem. Banki nie podały, czy zdarzenia są powiązane.
**Znaczenie:** Zapobiegawcze odcięcie usług staje się normalną reakcją, podobnie jak w Krakowie kilka dni temu. Plan ciągłości powinien więc określać, kto może wyłączyć usługę, jak długo i co działa zastępczo. Klienci instytucjonalni BNG powinni mieć drugi kanał płatności na przełom roku. Wspólnego dostawcy na razie nikt nie wskazał, więc nie należy go zakładać.
Link: https://securityaffairs.com/206840/security/dutch-banks-face-cyber-threats-as-customers-lose-online-access.html

## Raport AI-ML

### Biznes

#### AWS podnosi cenę rezerwacji B200 o 10%, do 15,63 USD za GPU na godzinę od 7.01.2027 (29.12)
Capacity Blocks P6-B200 drożeją z 14,208 do 15,629 USD. Instancja z ośmioma GPU kosztować będzie ok. 125 USD za godzinę. To piąta podwyżka od maja 2025 r., gdy stawka wynosiła 8,14 USD. Mumbaj i Hajdarabad są wyłączone, a GovCloud drożeje o ok. 6%. Ceny on-demand i Savings Plans się nie zmieniają. Danych nie potwierdziliśmy w cenniku AWS.
**Analiza:** Tego samego dnia indeks Ornn pokazał B200 po 7,84 USD, o 17,4% taniej niż miesiąc wcześniej. AWS wycenia więc gwarancję krótkiego terminu, sieć i integrację na dwukrotność rynku. Porównanie jest przybliżone, bo to różne produkty. Dla zadań, które można przenieść, różnica uzasadnia drugi kontrakt u innego dostawcy, po doliczeniu transferu danych. AWS zmienia te stawki co miesiąc, dlatego budżet na 2027 r. nie powinien opierać się na Capacity Blocks jako stałej cenie. Rezerwacje na styczeń warto rozważyć przed 7.01.
Link: https://chipdispatch.com/articles/15-63-per-gpu-hour-aws-b200-capacity-increase-starts · https://www.tradingview.com/news/stocktwits:2d04ab7ae094b:0-aws-raises-nvidia-b200-rental-rates-by-10-what-s-driving-the-hikes/

#### Reuters: Google chce w 2027 r. wyprodukować mniej więcej tyle chipów co Nvidia, a Meta bierze większość TPU z Crux AI (29.12)
Według dwóch osób znających plany wolumen TPU u producentów takich jak TSMC ma dorównać Nvidii. Meta miała wynająć większość mocy TPU na 2027 r. od Crux AI, spółki Google i Blackstone. Według jednego menedżera z branży część dystrybutorów Nvidii notuje więcej anulowanych zamówień. Powodem mają być zamieszanie w kierownictwie, kontrole eksportu i trudniejsze finansowanie. Nvidia nadal zapowiada wzrost przychodów o 75%.
**Analiza:** Równa liczba układów nie oznacza równej mocy obliczeniowej, bo pojedynczy TPU i GPU mają inną wydajność i pamięć. Ważniejsza jest druga część: TPU stają się dostępne poza Google Cloud, przez pośrednika. Daje to kupującym realną kartę w negocjacjach. Ceną jest nowa zależność od XLA i Pallas oraz jednego projektanta układu. Kto chce zachować wybór, powinien już teraz sprawdzać modele na dwóch platformach. Źródła są anonimowe, a firmy informacji nie potwierdziły.
Link: https://finance.yahoo.com/technology/ai/articles/nvidias-grip-ai-market-loosens-170325560.html

#### Google: skradziono kod z wersji Gemini 4 Hydrogen i Carbon (24–25.12, ujawniono 29.12)
Atakujący wykorzystał lukę związaną z poświadczeniem pracownika i wszedł do osobnego środowiska testowego w chmurze. Google nie widzi śladów manipulacji modelami ani dostępu do danych klientów i treningowych. Firma pisze o „kodzie”. Nie wyjaśnia, czy obejmuje to wagi.
**Analiza:** Bez tej odpowiedzi nie da się ocenić skutków. Kod serwowania ułatwia szukanie luk, a wagi pozwoliłyby uruchomić model poza kontrolą Google. Środowiska testowe często mają prawdziwe modele i słabszy nadzór niż produkcja. Zasady dla wag powinny być wszędzie takie same: krótko żyjące poświadczenia, limit ruchu wychodzącego i alarm na duży odczyt z rejestru. Klienci Gemini nie muszą teraz nic zmieniać.
Link: https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/

### Technologia

#### Moodist: otwarta biblioteka Mety do komunikacji między GPU, średnio 1,44–1,98× szybsza od NCCL na GB300 (arXiv 2612.45769, 29.12)
Zamiast stałych algorytmów NCCL biblioteka kompiluje plan transferu dla danej operacji i steruje nim z CPU, bez kopii pośrednich. Najlepszy wynik to 4,98×. Model z 671 mld parametrów przesłano w 0,5 s, 32× szybciej niż przez PyTorch DTensor. Porównanie dotyczy najszybszego trybu NCCL dla każdej konfiguracji.
**Analiza:** Największy zysk jest tam, gdzie wagi często wędrują między treningiem a generowaniem, czyli w RL. Przy małych komunikatach przewagi czasem nie ma: ReduceScatter 64 KiB w trybie samego RoCE był wolniejszy niż NCCL. Każdy nowy kształt danych wymaga 1–2 s kompilacji, więc zmienne rozmiary osłabiają efekt. Bufory spoza alokatora Moodist są kopiowane. Wyniki pochodzą od autorów i dotyczą układów Nvidii. Przed wdrożeniem trzeba sprawdzić zachowanie przy awarii łącza, bo o tym decyduje się koszt długich treningów.
Link: https://arxiv.org/abs/2612.45769 · https://github.com/facebookresearch/moodist

#### NextUpdate: przerwany trening można dokończyć na innym typie akceleratora (arXiv 2612.45686, 28.12)
System sprawdza, które stany i gotowe odpowiedzi można bezpiecznie wykorzystać po przeniesieniu zadania. Testy objęły A100, H100, GB200, MI350X, TPU v7 i MTIA Iris, modele do 35 mld parametrów. W pięciominutowych próbach zadanie przeniesione wykonało 48 kroków, a czekające na swoje GPU 16. Wykorzystanie gotowych odpowiedzi skróciło wznowienie na H100 o 28%.
**Analiza:** Tanie moce z możliwością odebrania stają się użyteczne także dla fine-tuningu, a nie tylko dla zadań wsadowych. Samo wczytanie checkpointu nie dowodzi poprawności, bo RL ma też kolejkę odpowiedzi z konkretnej wersji modelu. Wynik 48 do 16 zakłada dane przygotowane wcześniej w obu miejscach. W praktyce trzeba doliczyć stałą replikację danych. Próby były krótkie i nieliczne, a skala daleka od treningu na tysiącach GPU.
Link: https://arxiv.org/abs/2612.45686

#### Cast: dobór agentów do wspólnej repliki skraca zadania nawet o 42% (arXiv 2612.46239, 29.12)
Planer przewiduje, które prefiksy KV przetrwają w pamięci, i na tej podstawie grupuje agentów. W czterech scenariuszach średni czas wywołania spadł nawet o 44%, a czas całego zadania o 42% względem systemu Agentix. W modelach MoE liczy się też to, czy agenci używają tych samych ekspertów.
**Analiza:** To rozwinięcie wczorajszego wątku o vLLM-Router: przywiązanie sesji do repliki pomaga dopiero wtedy, gdy wiadomo, kto na niej siedzi. Metoda wymaga profili agentów, więc najlepiej pasuje do stałych przepływów. Przy ruchu wielu klientów i nowych promptach profile szybko się zdezaktualizują. Podane wartości to najlepszy przypadek. Wspólna replika dla agentów różnych klientów wymaga też oceny kanałów bocznych cache.
Link: https://arxiv.org/abs/2612.46239

#### Moore Threads C256: 256 układów w jednej domenie, „106% GB300 NVL72” bez warunków testu (29.12)
Układ S6000 ma 1,2 PFLOPS w FP16, 144 GB HBM3E i 4,32 TB/s. System C256 łączy 256 takich układów jedną warstwą przełączników i ma 37 TB pamięci. Firma podaje 106% wydajności GB300 NVL72 w treningu Kimi K3.1 Pro. Nie podała precyzji, liczby GPU po obu stronach, mocy, ceny ani terminu dostaw.
**Analiza:** Jeśli porównano cały C256 z jedną szafą Nvidii, na układ przypada ok. 30% wydajności GB300. Chiny nadrabiają więc liczbą układów i siecią, co podnosi zużycie energii i liczbę możliwych awarii. Jednowarstwowa domena z 256 GPU jest mimo to istotna, bo upraszcza trening MoE. Do czasu niezależnego testu to deklaracja producenta. W planowaniu poza Chinami układ nie ma dziś znaczenia.
Link: https://cloudnews.tech/moore-threads-mtt-c256-nvidia-gb300-nvl72-106-percent-claim/

#### UI-TARS (ByteDance): trwają ataki na serwery MCP bez logowania, pakiety npm nadal podatne (CVE-2026-81735, 10,0; 29.12)
W trybie HTTP serwery MCP z tego projektu słuchają na wszystkich interfejsach i nie pytają o hasło. Poprawka trafiła do GitHuba, ale nie do npm, a repozytorium zarchiwizowano 9.11. Podatne są `mcp-http-server` 1.2.4 oraz `@agent-infra/mcp-server-commands` i `mcp-server-filesystem` 1.2.29. Od sierpnia pobrano je ponad 24 tys. razy.
**Analiza:** Serwer z narzędziem `run_command` jest zdalną powłoką, więc wystawiony port oznacza przejęcie maszyny. Nasłuch tylko na localhost nie wystarcza, bo druga, niezałatana luka pozwala atakować przez DNS rebinding ze strony w sieci wewnętrznej. Pakiety trzeba usunąć, a nie czekać na nową wersję. W wyborze narzędzi agentowych warto sprawdzać, czy projekt żyje i czy wydania w rejestrze odpowiadają kodowi. Lokalne MCP bezpieczniej uruchamiać przez stdio.
Link: https://thehackernews.com/2026/12/hackers-exploit-cvss-100-bytedance-ui.html

#### Krótko
- **CacheSplice (arXiv 2612.45583, 28.12):** w pamięci GPU zostaje cache KV o niskiej precyzji, a brakujące bity leżą w pamięci hosta i wracają tylko dla ważnych pozycji. Daje to do 5,5× mniejszy cache na GPU i do 3,3× wyższą przepustowość niż vLLM, ale pomiary są tylko na A100. https://arxiv.org/abs/2612.45583
- **Kwantyzacja i usuwanie tokenów KV (arXiv 2612.46622, lista 30.12):** oszczędności sumują się w zapisie, lecz nie w szczytowym zużyciu pamięci, gdzie połączenie wypada o 6% gorzej niż samo usuwanie. Test na Apple M1 Max, więc na GPU trzeba go powtórzyć. Wniosek jest ogólny: mierzyć szczyt, a nie liczyć z liczby bitów. https://arxiv.org/abs/2612.46622
- **PyTorch na AMD (29.12):** wsteczne przejście `index_select` na MI300X i MI350X działa średnio 5,6–6,7× szybciej w kwalifikujących się wywołaniach, maksymalnie 119×. Zysk dotyczy rekomendacji z powtarzającymi się identyfikatorami. Pierwsza wersja przy równomiernym rozkładzie była wolniejsza od standardowej. https://pytorch.org/blog/from-atomic-contention-to-100x-speedups-redesigning-pytorchs-index_select-backward-on-amd-gpus/
- **vLLM-Omni na TPU v7x (30.12):** generowanie obrazu i wideo (FLUX, Qwen-Image, Wan, LTX-2) działa bez zmian w kodzie modelu, do 8 układów na jednym hoście. Pierwsze żądanie w nowej rozdzielczości uruchamia kompilację, więc potrzebne jest rozgrzanie. https://vllm.ai/blog/2026-12-30-vllm-omni-torchtpu

## euro neocloud

### Fluidstack (firma o londyńskich korzeniach)

#### Partnerzy omijają Fluidstack i podpisują umowy bezpośrednio z Anthropic (The Information, za źródłami wtórnymi, 29.12)
TeraWulf, Hut 8 i Cipher Digital miały wycofać się ze wspólnych przedsięwzięć albo szukać umów z pominięciem firmy. Powodem są opóźnienia i przekroczone koszty budów. Anthropic miał podpisać z Cipher umowę na 10 lat o wartości ok. 5,2 mld USD. Obejmie ona DC Barber Lake w Teksasie po wygaśnięciu najmu Fluidstack. Firma zebrała w tym roku ponad 2,3 mld USD kapitału i chce sama budować kampusy w Wirginii, Teksasie i Indianie. Oryginalnego artykułu nie mogliśmy przeczytać, a oficjalnego stanowiska firm nie znaleźliśmy.
**Ocena analityczna:**
- **Sygnały ostrzegawcze:** główny klient uczy się działać bez pośrednika, partnerzy tracą zaufanie do terminów, a firma przechodzi z lekkiego modelu najmu do kapitałochłonnej budowy w momencie, gdy kredyt drożeje.
- **Ocena ryzyka: Wysokie.** Kapitał daje czas, ale 2,3 mld USD to niewiele wobec kosztu kilku kampusów. Przychody zależą w dużej mierze od jednego klienta. Umowy z Fluidstack powinny wskazywać właściciela obiektu i dawać prawo przejęcia najmu.
- Linki: https://www.chaincatcher.com/en/article/2316148 · https://tilt.now/news/story/2026-12-29-fluidstack-pivots-to-data-center-development-after-anthropic-bq518vwjm2sbt62aej2r6uc7m

## AI for networking

#### NetTune: mały model po fine-tuningu tworzy poprawne konfiguracje w ok. 95% testów (arXiv 2612.45822, 29.12)
Autorzy dostroili Llama 3.1 8B do adresacji IP, routingu, ACL i VLAN na sprzęcie komercyjnym. Każdą konfigurację sprawdzali w emulatorze GNS3 na zasadzie „działa albo nie”. Końcowe wyniki to 98% dla VLAN, 95% dla IP i routingu oraz 92% dla ACL, ok. 20% lepiej niż duże modele ogólne.
**Analiza:** Model tej wielkości działa lokalnie na jednym GPU, więc konfiguracje nie opuszczają firmy. Skuteczność 95% nie wystarcza jednak do pracy bez nadzoru: przy 200 zmianach miesięcznie to ok. 10 błędnych. Najsłabsze są ACL, gdzie błąd zwykle nie psuje łączności, tylko po cichu otwiera dostęp. Emulator potwierdza składnię i podstawowe działanie, ale nie skutki dla polityk BGP czy skali. Rozsądny układ to generowanie, walidacja w Batfish lub cyfrowym bliźniaku i `commit confirmed` na urządzeniu. Model trzeba dostrajać ponownie po zmianie wersji systemu.
Link: https://arxiv.org/abs/2612.45822

#### Ranking detektorów włamań zależy od podziału danych, a oba modele przepuszczają ok. 90% ataków (arXiv 2612.46376, 29.12)
Badacze porównali popularne zbiory NetFlow: UNSW-NB15, CSE-CIC-IDS2018 i ToN-IoT. Zmiana losowego podziału na chronologiczny odwraca kolejność regresji logistycznej i Random Forest na zbiorze CSE. Klasyfikator rozpoznaje pochodzenie normalnego ruchu z F1 0,995, czyli zbiory różnią się samym środowiskiem.
**Analiza:** Losowy podział pozwala modelowi zobaczyć przyszłość, dlatego wyniki 99% z materiałów producentów niewiele mówią. Test chronologiczny zawierał ataki nieobecne w treningu, a to jest normalna sytuacja w produkcji. Przy zakupie NDR lub SASE z ML trzeba żądać próby na własnym ruchu, w kolejności czasu i z podaniem liczby przeoczeń dla każdej klasy ataku. Model przeniesiony między sieciami wymaga nowej kalibracji progu. To uzupełnia pracę o progach z naszego raportu z 27.12.
Link: https://arxiv.org/abs/2612.46376

#### MaaT: sterowanie siecią, które wie, kiedy nie zna sytuacji (arXiv 2612.46494, 29.12)
Zamiast jednej polityki RL system uczy osobnych agentów dla powtarzających się stanów sieci i wybiera właściwego w mniej niż 0,5 ms. Nieznane warunki oznacza jako nowe. W testach RAN mediana przepustowości była do 2,7× wyższa niż przy uczeniu ciągłym, ale tylko o 2–17% wyższa niż przy jednym agencie ogólnym. W strumieniowaniu wideo zysk znikał, gdy zwykła polityka widziała historię przepustowości.
**Analiza:** Najcenniejszy jest sygnał „nie znam tego stanu”, bo pozwala wrócić do sterowania klasycznego. Ten sam wzorzec pasuje do inżynierii ruchu w WAN, choć tego nie zbadano. Dane wyraźnie pokazują, że lepsza telemetria bywa tańsza niż bardziej złożony model. Niejednoznaczne próbki trafiają do najbliższego agenta, więc przy krytycznych zmianach lepiej ustawić twardą blokadę.
Link: https://arxiv.org/abs/2612.46494

#### Krótko
- **Energooszczędny routing SDN w DC (arXiv 2612.45731, 29.12):** wybór ścieżek przez sieć neuronową dał do 7% oszczędności energii w symulacji i ok. 5% w topologiach rzeczywistych względem OSPF. Wymaga własnego rozszerzenia OpenFlow, co praktycznie wyklucza sprzęt seryjny. Przy tak małym zysku lepszą inwestycją są sprawniejsza optyka i usypianie portów. https://arxiv.org/abs/2612.45731

## Ryzyka rynku AI/GPU

#### Aktualizacja – Oracle: 15,7 mld USD kredytu dostawcy ma pochodzić od Broadcoma, a nie od Nvidii, i finansować chipy OpenAI (The Information, 29.12)
18.12 podaliśmy za Semaforem, że pożyczkodawcą jest Nvidia. The Information twierdzi teraz, że pieniądze daje Broadcom, a Oracle kupi za nie układy Jalapeño zaprojektowane przez OpenAI. Oprocentowanie wynosi 5,5%, a spłata trwa pięć lat. OpenAI i Oracle odmówiły komentarza. Sprzeczności między oboma doniesieniami nie da się dziś rozstrzygnąć.
**Analiza:** Jeśli to prawda, finansowanie sprzedaży przez dostawcę obejmuje już układy własne, a nie tylko GPU Nvidii. Zabezpieczeniem jest wtedy sprzęt przydatny głównie jednemu klientowi, bez rynku wtórnego. Przy problemach OpenAI Broadcom i Oracle nie odsprzedadzą go tak jak H100. Ryzyko trzech firm staje się wspólne. Dla klientów OCI ważne jest, jaka część nowej mocy będzie zarezerwowana dla tego jednego najemcy.
Link: https://www.theinformation.com/articles/oracle-borrowing-16-billion-buy-openais-jalapeno-chips · https://www.investing.com/news/stock-market-news/oracle-borrowing-up-to-16-billion-to-buy-openais-jalapeno-chips-the-information-reports-5107061

#### Włochy rezygnują z dużej gigafabryki AI, bo nie widać popytu (Bloomberg, 29.12)
Grupa z udziałem rządu, TIM i Leonardo nie złoży oferty w konkursie UE, którego termin mija dziś. Chodziło o obiekt na co najmniej 100 tys. chipów i do 1 mld EUR wsparcia. Austria też nie złożyła wniosku, a w Niemczech z jednego z konsorcjów odeszły Vodafone i Ionos. W grze pozostają m.in. Deutsche Telekom z Bawarią i projekt hiszpański. Rząd Włoch decyzji oficjalnie nie ogłosił.
**Analiza:** Operatorzy, którzy znają lokalnych klientów, uznali popyt za zbyt niepewny mimo dopłat. Większość publicznych pieniędzy ma pochodzić z budżetu UE na lata 2028–2035, więc wcześniejsze ryzyko ponosi inwestor. EuroHPC obiecuje kupować czas obliczeniowy, ale nie podaje jaką część. Dla kupujących w Europie to dobra pozycja do negocjacji: projekty potrzebują nazwisk klientów. Nabór na mniejsze obiekty trwa do 4.02.2027 i może lepiej odpowiadać realnemu popytowi.
Link: https://startupfortune.com/italy-is-dropping-its-eu-ai-gigafactory-bid-over-demand-bloomberg-says/ · https://news.sbs.co.kr/english/article.do?news_id=N1008916072

#### SemiAnalysis: w 2027 r. co najmniej cztery przejęcia neocloudów, każde za 500 mln USD lub więcej (26–28.12)
Abhilash Jain wlicza w to likwidacje, w których większy gracz kupuje GPU, energię i gotowe obiekty „za grosze”. Według tej prognozy rynek kredytowy wysechł w ok. 15 dni. CoreWeave ma do spłaty 10,97 mld USD w 2027 r., a w III kw. odsetki wyniosły 846 mln USD przy 207 mln USD zysku operacyjnego. IREN musi zebrać jeszcze ok. 6 mld USD. Większość długu Nebiusa zapada dopiero od 2029 r.
**Analiza:** To osobista prognoza analityka, a nie model firmy, i nie wskazuje celów. Dla klientów przejęcie w toku umowy bywa groźniejsze niż bankructwo: nowy właściciel może zmienić lokalizację, wersję sprzętu i priorytety. Umowa powinna zawierać zgodę na cesję, prawo wyjścia przy zmianie kontroli i gwarancję dostępu do danych przez co najmniej 30–60 dni. Prowadzący program nie spodziewa się masowych upadłości, bo większość firm ma pięcioletnie kontrakty.
Link: https://247wallst.com/investing/2026/12/28/money-is-the-new-bottleneck-semianalysis-sees-an-ai-cloud-shakeout-in-2027/

#### Aktualizacja – indeks Ornn: odbicie dzienne, miesiąc nadal wyraźnie w dół (rozliczenie 29.12)
H100 kosztuje 2,68 USD za godzinę (+2,3% w dzień, −16,3% w miesiąc). H200 wrócił do 4,75 USD (+6,5% i −33,6%). B200 to 7,84 USD (+1,4% i −17,4%), a B300 9,67 USD (−0,8% i −9,8%).
**Analiza:** H200 zmienił się w dwa kolejne dni o −10,4% i +6,5%, więc jako podstawa rozliczeń jest dziś bezużyteczny bez uśredniania. B300 traci 8,5% w tydzień, najwięcej z całej czwórki, choć w miesiąc nadal najmniej. Spadek zaczyna więc obejmować nowszą generację, na której opiera się większość tegorocznych kredytów. Przy nowych umowach na B300 warto żądać corocznej korekty ceny.
Link: https://data.ornn.com/markets

#### Krótko
- **Szef HPE o finansowaniu (29.12):** Antonio Neri nie widzi bańki po stronie popytu do 2030 r., ale pyta, czy kapitał jest nieskończony. To głos sprzedawcy sprzętu, więc istotniejsze jest zastrzeżenie niż optymizm. W tym samym tekście Airbus ocenia, że wartość AI w gospodarce nie dorównuje wydatkom. https://www.theregister.com/ai-and-ml/2026/12/29/hpe-boss-says-theres-no-ai-bubble-just-a-possible-shortage-of-bottomless-money/5317461

## Newsletters summary

#### Bedrock Managed Agents dla OpenAI: AWS prowadzi pętlę agenta Codex, narzędzia działają u klienta (TLDR AI, 29.12)
Wersja testowa przechowuje sesję i wywołuje model w Bedrocku. Polecenia wykonuje mały proces w środowisku klienta, który łączy się tylko wychodząco. Dostęp opiera się na IAM i SigV4 zamiast kluczy API, a żądania można rejestrować w CloudTrail. Osobnej opłaty w okresie testów nie ma, płaci się za inferencję i zasoby.
**Analiza:** Brak portów wejściowych i kluczy API usuwa dwa częste słabe punkty agentów. Historia rozmów zostaje jednak w Bedrocku do czasu usunięcia sesji, domyślnie z kluczem AWS. Przy danych wrażliwych trzeba od razu ustawić własny klucz KMS i harmonogram kasowania. API jest zgodne z Agents API OpenAI, ale tożsamość, brama narzędzi i audyt wiążą z AWS. AWS sam zaznacza, że instrukcja dla agenta nie wymusza reguł, więc limity biznesowe muszą być w kodzie narzędzia. Prefiks `global.` w identyfikatorze modelu wymaga sprawdzenia, gdzie odbywa się inferencja.
Link: https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview

#### SourceFS: checkout repozytorium 26× szybszy, bo pliki pobierają się dopiero przy otwarciu (TLDR, 29.12)
Wirtualny system plików pobiera commity i drzewa, a treść plików bierze z cache. Przy kodzie Androida transfer spadł o 99,9%, a miejsce na dysku ze 120 GB do 307 MB. Zapisane commity omijają serwer Git całkowicie. Klient i serwer Git pozostają bez zmian.
**Analiza:** Agenci kodujący mnożą liczbę równoległych checkoutów, więc serwer Git staje się wąskim gardłem CI. Sam cache plików producentowi nie wystarczył, bo przy tysiącach jednoczesnych pobrań połączenia nadal się zrywały. Zysk maleje, gdy kompilacja i tak czyta większość plików. Backend SourceFS staje się nowym punktem awarii i miejscem z całym kodem firmy, a producent nie opisuje kosztu jego utrzymania. Najpierw warto sprawdzić tańsze środki: partial clone, sparse checkout i lokalne mirrory. Pomiar pochodzi od producenta i dotyczy jednego repozytorium.
Link: https://www.source.dev/journal/beyond-the-git-bottleneck

#### Krótko z newsletterów
- **Projekty open source zamykają pull requesty (TLDR, 29.12):** autor podaje, że w Go w trzy miesiące potroiła się liczba przygodnych zmian, a odsetek przyjętych spadł z ok. 60 do 30%. Część projektów przyjmuje już tylko zgłoszenia. Firmy, które utrzymują własne łatki do takich zależności, muszą liczyć się z dłuższym utrzymaniem forka. https://flaviocopes.com/issues-only/
- **Learner-1 (TLDR AI, 29.12):** osobny model zapisuje pamięć agenta, żeby nie robił tego drogi model główny. W LongMemEval-S ma 94,0% wobec 93,4% u Mem0. Różnica jest mała, a producent nie podaje kosztu w dolarach. https://supermemory.ai/learner-1/

Newsletter DCD (29.12) powtarza informacje o Nebiusie, DataOne i KCOM, które opisaliśmy 23.12.

## Implikacje praktyczne

1. **Izolacja najemców nie może zależeć od samego hypervisora.** Luka w QEMU pokazuje, że root w maszynie klienta może oznaczać roota hosta. W horyzoncie 3–5 lat obciążenia o różnym poziomie zaufania powinny trafiać na osobne pule hostów, z SELinux i QEMU bez uprawnień roota. Ryzyko: rezerwa mocy na szybkie przenoszenie maszyn kosztuje, ale bez niej poprawka oznacza przestój.
2. **Filtrowanie w co najmniej dwóch warstwach.** BunkerBuster i ConfusedTCP omijają albo atakują sam stos sieciowy serwera. Zapora hosta powinna być drugą linią, a pierwszą filtr w sieci lub w chmurze, z osobnymi regułami dla IPv6 i ICMP. Ryzyko: zbyt agresywne blokowanie ICMP psuje wykrywanie MTU.
3. **Dwie platformy akceleratorów od początku projektu.** TPU spoza Google Cloud, wznawianie treningu między typami układów i vLLM na TPU obniżają koszt zmiany dostawcy. Ryzyko: utrzymanie dwóch ścieżek jest opłacalne dopiero przy dużej skali, a własne kernele szybko się rozjeżdżają.
4. **Klauzula zmiany kontroli w umowach na GPU.** Przy spodziewanych przejęciach neocloudów kontrakt na 3–5 lat musi określać cesję, prawo wyjścia i dostęp do danych. Ryzyko: dostawcy pod presją banków mogą nie zgodzić się na takie zapisy bez wyższej ceny.
5. **Cena rezerwacji jako zmienna, a nie stała.** Krótkie rezerwacje w AWS drożeją, a rynek najmu tanieje. Budżet powinien mieć dwa scenariusze i limit udziału jednego kanału zakupu.

## Trend tygodnia

Koniec grudnia przynosi serię luk w warstwach, które zwykle traktuje się jako dane: jądro, biblioteka C, hypervisor i zapora hosta. Część z tych błędów ma od kilkunastu do ponad dwudziestu lat, a część wykryto z pomocą agentów AI. Poprawki powstają szybko, ale dystrybucje i działające maszyny za nimi nie nadążają. Dlatego o bezpieczeństwie decyduje zdolność do restartu i migracji całej floty w ciągu dni, a nie sama data łatki. Na rynku AI widać podobne napięcie między pozorem a stanem faktycznym. AWS podnosi cenę B200, choć indeks najmu spada, a kredyt dostawcy zastępuje zwykły dług. Włochy i część firm niemieckich pytają głośno o klientów, zanim zbudują obiekt. Jednocześnie Google i Meta przenoszą duże wolumeny na TPU, więc Nvidia traci część siły przetargowej mimo rosnących przychodów. W 2027 r. przewagę będą miały firmy, które potrafią szybko zmienić zarówno wersję jądra, jak i dostawcę mocy.

## To obserwować

- **Jądra dystrybucyjne z poprawkami CVE-2026-157840 i CVE-2026-157642:** Ubuntu, Debian, RHEL i Amazon Linux oraz gałęzie 6.1, 6.6 i 6.12.
- **Pakiety QEMU dla Debiana, Ubuntu i RHEL (CVE-2026-137688):** a także pierwszy publiczny kod ataku.
- **Google Gemini 4:** czy firma wyjaśni, czy skradziono też wagi modeli.
- **Konkurs UE na gigafabryki:** liczba ofert po zamknięciu naboru 30.12.
- **Cennik AWS Capacity Blocks po 7.01 i Ornn B300:** spadek B300 poniżej 9 USD przy droższym AWS oznaczałby dalsze rozejście się rynku.
