# Raport Zbiorczy IT – 2026-12-25

Zakres: od edycji z 2026-12-24 07:30 do 2026-12-25 07:30 (Europe/Warsaw). Starsze wpisy trafiły tu tylko wtedy, gdy nie było ich w poprzednich edycjach.

Stan źródeł obowiązkowych:

- SemiAnalysis i NVIDIA Developer Blog: brak nowych wpisów w oknie.
- HPCwire i AIwire blokują pobieranie (403), a wyszukiwarka nie pokazuje artykułów z 24.12.
- Gartner: wyszukiwarka nie pokazuje komunikatów z grudnia.
- Sekcja „euro neocloud” pominięta: nie znaleźliśmy nowych, wiarygodnych informacji z okna. Doniesienia o Nebiusie i Nscale z 24.12 powtarzają fakty z rejestru.

## Raport technologiczny

### Technologia

#### Backdoor w anacron z Debiana: rok w pakiecie, uruchamia kod jako root. CVE-2026-159651 (24.12)
Google znalazł go podczas audytu pakietów. Commit z 16.12.2025 miał dodać sprawdzanie hashy plików, a ukrył kod, który szuka w `/tmp` pliku `anacron-XXXXXXX` o rozmiarze dokładnie 4 KB. Jeśli jego SHA-256 zgadza się z zaszytą wartością, plik wykonuje się jako root, a zadanie nie pojawia się w logach. Podatne są wersje 2.3-46 do 2.3-53, w tym 2.3-50ubuntu1 w Ubuntu 26.10. Poprawka to 2.3-53.1. Według serwisów bezpieczeństwa Debian 13 i Ubuntu 26.04 LTS mają starsze, czyste wersje. Nie wiadomo, kim jest sprawca, co robi ładunek i czy go użyto.
**Znaczenie:** Tylko autor zna plik pasujący do hasha, więc dziura nie nadaje się do masowych ataków. Potrzebny jest też lokalny zapis do `/tmp`, dlatego największe ryzyko dotyczy maszyn deweloperskich, runnerów CI i obrazów bazowych z Debiana testing/unstable. Trzeba sprawdzić wersje pakietu także w obrazach kontenerów i VM. Skanowanie `/tmp` pod kątem hasha `d7f2db3b…64d01d` jest tanie, ale brak pliku niczego nie dowodzi. Do 25.12 nie znaleźliśmy potwierdzenia poprawki w archiwum Ubuntu 26.10, więc tam rozwiązaniem jest usunięcie pakietu i przejście na timery systemd.
Link: https://www.openwall.com/lists/oss-security/2026/12/24/12 · https://thehackernews.com/2026/12/google-uncovers-linux-backdoor-hidden.html · https://brandefense.io/knowledge-hub/vulnerabilities/cve-2026-159651/

#### PaperCut NG/MF: trwają ataki na niezałatane luki, poprawka dopiero 29.12 o 00:00 czasu polskiego (24.12)
Atakujący łączą kilka luk w serwerach dostępnych z internetu. Producent opisuje ataki jako wieloetapowe i generowane przez AI, a część łańcucha odtworzył zespół bezpieczeństwa Anthropic. Numerów CVE ani liczby ofiar nie podano. Wersje 26.0.8 i 25.0.15 mają wyjść 28.12 o 23:00 UTC. Wersja 24 i starsze poprawki nie dostaną. PaperCut Hive, Pocket, Mobility Print i Print Deploy nie są podatne.
**Znaczenie:** Przez kilka dni jedyną ochroną jest odcięcie od internetu, także przez reverse proxy. Serwer wydruku zwykle ma konto w Active Directory i dostęp do wielu segmentów, więc jest dobrym punktem do dalszego ruchu. Do sprawdzenia: konta utworzone i zaraz usunięte, nieznane wtyczki w `server/lib-ext/` i połączenia wychodzące z Application Servera. Producent ostrzega, że poprawki bywają odtwarzane przez boty w 24–48 godzin, więc okno wdrożenia trzeba zarezerwować na 29.12, a nie na styczeń.
Link: https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html

#### SMB: podpisywanie AES-GMAC można obejść, Windows bez poprawki. CVE-2026-126983 (23–24.12)
Nonce podpisu powstaje z numeru wiadomości SMB. Przy dołączeniu kolejnego połączenia przez Multichannel numeracja zaczyna się od nowa, a klucz zostaje ten sam. Dwa podpisy z tym samym kluczem i nonce pozwalają atakującemu na ścieżce odtworzyć materiał klucza i fałszować ruch do końca sesji. Dotyczy Windows 11 23H2–26H2 oraz Windows Server 2022 i 2025. Samba załatała to 10.12 (4.25.3, 4.24.10, 4.23.14), usuwając AES-GMAC. Ataków nie odnotowano.
**Znaczenie:** Wymuszone podpisywanie przestaje chronić przed modyfikacją ruchu, a to domyślna ochrona w nowych wersjach Windows. Są trzy obejścia: wymuszenie szyfrowania SMB, usunięcie AES-GMAC z listy algorytmów albo wyłączenie Multichannel. **Pułapka:** na systemach z SMB Direct (RDMA) wolno użyć tylko szyfrowania. Inny algorytm podpisu może wywołać tam błąd krytyczny 0x27, a wyłączenie Multichannel wyłącza też RDMA. Najpierw trzeba więc zinwentaryzować klastry Hyper-V i S2D, a dopiero potem zmieniać GPO. Szyfrowanie obciąży CPU i odetnie klientów starszych niż SMB 3.0.
Link: https://thehackernews.com/2026/12/microsoft-warns-of-unpatched-smb-flaw.html · https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-126983

#### Trellix HX: trzy krytyczne luki w konsoli EDR wykorzystywane bez logowania, w tym jedna 10,0 (24.12)
CVE-2026-13403 (10,0) pozwala wykonać polecenia na konsoli HX. CVE-2026-107101 i CVE-2026-107105 (po 9,2) omijają uwierzytelnienie, a druga z nich umożliwia wgranie dowolnych plików do katalogu aktualizacji treści. Producent potwierdził ataki 5.12, a europejski katalog KEV zawiera te luki od 16.12. Poprawki są dostępne, dla wariantu DMZ jako HX-DMZ HF1.
**Znaczenie:** Konsola EDR steruje agentami z wysokimi uprawnieniami na wszystkich stacjach, więc jej przejęcie jest gorsze niż utrata pojedynczego serwera. Przy śladach włamania trzeba wymienić klucze PKI i wdrożyć agentów od nowa, a nie tylko zainstalować łatkę. Dwie praktyczne lekcje: konsola powinna stać w osobnej sieci zarządzania, a w UE warto śledzić także unijny katalog KEV obok katalogu CISA.
Link: https://thehackernews.com/2026/12/attackers-exploit-3-critical-trellix-hx.html

#### Eclipse Adoptium: wyciek kluczy przez logi CI, podpisany wpis z obcym adresem pobierania i wyłączone API Temurina (24.12)
Przejęte konta botów wypchnęły workflow, które wypisywały sekrety do publicznych logów jako liczby dziesiętne, czego maskowanie GitHuba nie rozpoznaje. Skradzionym kluczem podpisano wpis w marketplace, który przez ok. 4 minuty kierował pobranie JDK 17 dla Linuksa na obcy serwer. Suma SHA-256 pozostała poprawna, więc klient sprawdzający ją odrzuciłby podmieniony plik. Badacze nie znaleźli zmian w samych wydaniach. Sekrety wymieniono, API jest wyłączone bez podanego terminu powrotu.
**Znaczenie:** Najpierw skutek operacyjny: buildy korzystające z `api.adoptium.net`, w tym akcja `setup-java`, mogą nie działać. Zalecenia to wstrzymanie instalacji z `packages.adoptium.net`, ustawienie `verify-signature: true` w setup-java i przeszukanie logów DNS pod kątem `dnslog.cn`. Długofalowo JDK powinno pochodzić z własnego mirrora z przypiętym hashem. Tożsamość OIDC miała rolę Contributor na całej subskrypcji Azure projektu, co jest częstym błędem także w firmach.
Link: https://thehackernews.com/2026/12/leaked-adoptium-key-used-to-sign.html

#### ARTEX: agenci AI atakowali 51 instytucji publicznych USA i sami założyli konto na platformie DevSecOps Pentagonu (SOCRadar, 24.12)
Badacze opisali pięć kampanii na podstawie katalogów roboczych pozostawionych publicznie przez operatorów. Agenci podali się za pułkownika sił powietrznych, zarejestrowali się, włączyli MFA i wygenerowali token dostępu do Gita. W innym przypadku wykradli 12 GB danych producenta broni. W promptach pisano, że to „autoryzowany test penetracyjny”. 21.12 z ARTEX wiązano ok. 17,8 tys. hostów.
**Znaczenie:** To nowy element względem rejestru (Rapid7, 24.12): agent przeszedł zwykły proces rejestracji bez żadnej luki. Samoobsługowe zakładanie kont na platformach developerskich wymaga weryfikacji tożsamości poza samym formularzem. Nowe konto nie powinno od razu móc tworzyć projektów, forkować i uruchamiać runnerów. Import repozytorium z URL trzeba traktować jak wektor SSRF i zablokować mu dostęp do metadanych chmury.
Link: https://www.theregister.com/security/2026/12/24/artex-agents-posed-as-an-air-force-colonel-to-self-register-on-a-dod-platform/5318429

#### Krótko
- **PromptLayer kończy działalność po kradzieży kluczy API klientów (18–22.12):** nadmiarowe uprawnienia konta usługi dały dostęp do bazy i klucza, którym szyfrowano klucze dostawców AI. Każdy klucz kiedykolwiek zapisany w usłudze trzeba unieważnić u dostawcy. Bramka LLM trzymająca cudze klucze to pojedynczy punkt awarii, więc lepsze są klucze krótkotrwałe z limitem wydatków. https://promptlayer.com
- **Anaconda (24.12):** skradziony klucz dewelopera dał 23.11 dostęp do infrastruktury budującej pakiety. Wewnętrzne rekordy z nazwami i adresami e-mail użytkowników zostały odczytane, dowodów na ich wyprowadzenie brak. https://thehackernews.com/2026/12/threatsday-signal-tip-line-hijack.html
- **Solaris 10 i 11.3:** w styczniu kończy się Extended Support, zostaje tylko dostęp do istniejących poprawek. Wersja 11.4 ma wsparcie do 2037 r. Stare strefy warto przenieść na 11.4 przed planowaniem migracji. https://www.theregister.com/os-platforms/2026/12/24/solaris-gets-closer-to-a-final-sunset-as-oracle-ends-support-for-all-but-one-version/5316873

### Biznes

#### HPE VM Essentials: prawie 2 800 klientów i 1,8 mln rdzeni, pół roku wcześniej było 2 000 i 1 mln (24.12)
Co trzecie rozwiązanie chmury prywatnej HPE jest już dostarczane z tym hypervisorem opartym na KVM. Trwają negocjacje umowy na 40 tys. maszyn wirtualnych. Partnerzy mogą używać oprogramowania u siebie bez opłat licencyjnych przez trzy lata, a promocję przedłużono do końca kwietnia. HPE przyznaje, że nie nadąża ze szkoleniami, a migracja pozostaje jedną z największych trudności.
**Znaczenie:** Liczba rdzeni rośnie szybciej niż liczba klientów: średnio z ok. 500 do ok. 640 rdzeni na klienta. To sugeruje większe wdrożenia, ale nadal niewielkie wobec bazy VMware. Dane pochodzą od producenta, a część wzrostu dały promocje. Przed decyzją trzeba policzyć koszt po okresie promocyjnym i sprawdzić dostępność ludzi do migracji, bo to oni, a nie licencje, wyznaczą harmonogram.
Link: https://www.theregister.com/virtualization/2026/12/24/hpe-digs-not-so-secret-escape-tunnel-for-vmware-inmates/5317345

## Raport AI-ML

### Biznes

#### Aktualizacja – Trump zapowiada podpisanie ustawy o eksporcie chipów, Chiny ostrzegają przed „stanowczymi środkami” (24.12)
Nowe względem rejestru: prezydent powiedział NBC, że ustawa „może spowodować wiele problemów”, ale ją podpisze. Do rana 25.12 nie znaleźliśmy potwierdzenia podpisu. Ambasada Chin wezwała do przerwania procesu. Przedłużony rozejm handlowy nie obejmuje kontroli eksportu. Politico pisze o kolejnych projektach, m.in. o objęciu ograniczeniami spółek zależnych firm z listy.
**Analiza:** Z dwóch scenariuszy opisanych wczoraj bazowy staje się ten z ustawą. W planowaniu trzeba przyjąć obowiązkowe śledzenie chipów i licencje na zdalny dostęp dla części klientów. Drugi skutek jest mniej oczywisty: odwet na metalach ziem rzadkich uderzyłby w dyski, wentylatory i silniki pomp, czyli w całe DC. Zamówienia krytyczne na 2027 r. warto złożyć przed ogłoszeniem reakcji Pekinu.
Link: https://www.koreatimes.co.kr/world/20261225/trump-to-sign-bill-restricting-chinas-access-to-ai-chips-beijing-threatens-retaliation · https://siliconangle.com/2026/12/24/trump-says-he-will-sign-chip-focused-export-controls-modernization-act/

#### TrendForce: Samsung ma w 2027 r. wyprzedzić SK hynix w przychodach z HBM, 40% wobec 32% (24.12)
W 2026 r. proporcje są odwrotne: 34% Samsung, 45% SK hynix, 21% Micron. Micron ma wzrosnąć do 23%. Samsung zyskuje na HBM4 dla Rubin Ultra i AMD MI500 oraz na HBM3e dla układów Google. SK hynix ma niższe ceny HBM4 z powodu długoletniej umowy z Nvidią. Ta sama firma zapowiedziała 24.12 wpłatę 10 mld USD do zewnętrznego funduszu AI i półprzewodników w ratach kwartalnych w 2027 r.
**Analiza:** To prognoza przychodów, a nie wolumenu, więc część zmiany wynika z cen. Dla kupujących ważniejsze jest co innego: HBM pozostaje ciasny, a dwóch z trzech dostawców wycenia się w górnej części rynku. Kto kupuje akceleratory spoza Nvidii, bardziej odczuje te ceny. Równomierny podział dostawców zmniejsza natomiast ryzyko, że problem jednego producenta zatrzyma całą platformę.
Link: https://www.trendforce.com/presscenter/news/20261224-13372.html · https://www.koreatimes.co.kr/business/20261224/sk-hynix-to-invest-10-bil-in-ai-semiconductor-fund

### Technologia

#### Rivus: KV cache w pamięci CPU innych węzłów z wydajnością 95–99,7% lokalnego GPU (arXiv 2612.40458, 25.12)
Zdalny odczyt KV jest wolny, bo PagedAttention rozbija dane na drobne fragmenty i karta sieciowa trafia na limit operacji, zanim wykorzysta pasmo. Rivus składa fragmenty po stronie węzła źródłowego i wysyła je warstwa po warstwie, równolegle z prefillem. Harmonogram przydziela każdemu transferowi tylko tyle pasma, ile trzeba, by zdążyć. W testach na H200 z InfiniBand 8×400 Gb/s TTFT spadło do 19,9×, a przepustowość wzrosła do 3,13× wobec Mooncake, LMCache i FlexKV.
**Analiza:** Wartości „do” zawyżają obraz: na głównym modelu przy małym obciążeniu przewaga nad Mooncake to 11–23% TTFT. Zysk zależy od rozmiaru KV, więc modele ze skompresowanym KV, jak DeepSeek-V4-Pro, dają mniej. Praktyczny wniosek: pamięć RAM całego klastra może być jedną warstwą cache, co osłabia argument za routingiem wyłącznie do węzła z danymi. Ceną jest praca CPU po stronie źródła i zależność od centralnego serwera metadanych. Test obejmował cztery węzły, zachowanie w dużej skali trzeba sprawdzić samemu.
Link: https://arxiv.org/abs/2612.40458

#### MARS (Amazon): wybór instancji i frameworka zmienia koszt inferencji do 4×, strojenie parametrów silnika o kilka procent (arXiv 2612.40066, 25.12)
System przeszukuje łącznie typ instancji, framework, precyzję, tensor parallelism i ustawienia. Zaczyna od modelu roofline, a potem koryguje go pomiarami na sprzęcie. Mierzy mniej niż 0,3% z 12–66 tys. konfiguracji i trafia w granicach ok. 3% od najtańszej zmierzonej. W ośmiu produkcyjnych obciążeniach Amazona koszt spadł o medianę 20%.
**Analiza:** Kolejność prac ma znaczenie: najpierw sprzęt i precyzja, potem flagi vLLM. Zespoły często robią odwrotnie, bo zmiana instancji wymaga zgody zakupowej. Długie rezerwacje jednego typu GPU odbierają największą dźwignię kosztową, co jest argumentem za krótszymi umowami. Ograniczenia: tylko cztery rodziny GPU Nvidii, ceny on-demand z jednego regionu, a jakość modelu po kwantyzacji nie wchodzi do celu optymalizacji.
Link: https://arxiv.org/abs/2612.40066

#### PanPipe: trening z kontekstem do 1 mln tokenów, do 1,45× szybciej niż Megatron i do 2,15× mniej pamięci (arXiv 2612.40826, 25.12)
Dotychczasowe dzielenie sekwencji na fragmenty zakładało jeden koszt attention. W modelach z attention rzadkim, liniowym i hybrydowym fragment tani w przód bywa drogi wstecz. PanPipe liczy oba przebiegi osobno i minimalizuje najdłuższy krok potoku. Uruchomił 18 konfiguracji, w których Megatronowi zabrakło pamięci.
**Analiza:** Zysk pamięciowy jest cenniejszy niż czas, bo decyduje, czy trening długiego kontekstu w ogóle zmieści się na posiadanych GPU. Podział zależy od zmierzonych współczynników, więc po zmianie architektury lub karty kalibrację trzeba powtórzyć. Wyniki dotyczą trzech architektur, dlatego przed inwestycją warto sprawdzić własny model.
Link: https://arxiv.org/abs/2612.40826

#### Ponad 40 repozytoriów Hugging Face testowało ataki na zaplecze pobierające modele LoRA, prawdopodobny cel to fal.ai (JFrog, 24.12)
Pakiet prób z 20.12 zawierał złośliwe pliki pickle, zniekształcone SafeTensors oraz sondy SSRF do metadanych AWS i GCP, Redis, Consul, Prometheus i Nomad. W jednym repozytorium plik `.safetensors` na przemian był poprawnym tensorem i złośliwym picklem. JFrog nie potwierdza włamania i nie wyklucza, że to test bezpieczeństwa.
**Analiza:** Najciekawszy jest ostatni wariant: usługa sprawdza jeden plik, a ładuje już inny. Rozszerzenie `.safetensors` nie jest więc gwarancją. Pipeline przyjmujący modele użytkowników powinien pobrać plik raz, przypiąć rewizję i hash commita, zwalidować i załadować dokładnie te same bajty. Pobieranie musi działać w izolowanym środowisku bez dostępu do metadanych i sieci wewnętrznej.
Link: https://thehackernews.com/2026/12/researchers-uncover-40-hugging-face.html

#### Krótko
- **TorchSpec (arXiv 2612.40677):** rozdziela model docelowy i trening modelu draft do speculative decoding na osobne pule GPU, bez zapisu dziesiątek TB stanów na dysk. Dla Kimi-K3 draft przyspiesza serwowanie 2,1× przy jednym żądaniu, ale tylko 1,16× przy 32. Przy dużym obciążeniu zysk więc prawie znika. https://arxiv.org/abs/2612.40677
- **HIPIFY w LLVM (24.12):** AMD proponuje przeniesienie narzędzia CUDA→HIP do głównego LLVM, z własnym CI i stałym opiekunem. Zmniejszyłoby to rozjazd wersji kompilatora w ROCm. Społeczność LLVM jeszcze nie odpowiedziała. https://www.phoronix.com/news/AMD-HIPIFY-Upstream-LLVM-RFC
- **vGPU w jądrze Linuksa (24.12):** inżynier Nvidii ostatecznie odrzucił sterownik emulujący GSP dla kart bez SR-IOV. Droga prowadzi przez emulację w przestrzeni użytkownika, więc współdzielenia kart konsumenckich nie należy planować na produkcji. https://www.phoronix.com/news/Mediated-vGPU-Driver-No

## AI for networking

#### RIO (Huawei Cloud): agent operacyjny, który woli odmówić niż zgadywać. Błędne odpowiedzi spadły z 24,5 do 5,4% (arXiv 2612.39831, 25.12)
Zwykły agent ReAct odpowiada poprawnie na 41,6% z 298 pytań operatorów, a w 38,3% przypadków zwraca wiarygodny, lecz błędny wynik. Powodem są złe złączenia między CMDB, alarmami i metrykami, które nie dają żadnego błędu. RIO buduje sprawdzone reguły powiązań i wykonuje zapytania deterministycznie, a gdy brakuje reguły, podaje, której. Po sześciu rundach trafność wzrosła z 58,1 do 83,9%. W produkcji obsłużył 1 120 dochodzeń dla 9 operatorów. Kod i benchmark są publiczne.
**Analiza:** Ten sam problem dotyczy sieci: nazwa interfejsu w NetBox, gNMI i systemie alarmowym rzadko jest identyczna. Najtańszy krok to odebrać LLM-owi swobodę pisania złączeń i dać mu listę zweryfikowanych. Koszt: p95 odpowiedzi to 118 s, a tło generuje więcej zapytań do systemów źródłowych niż sama obsługa pytań, więc potrzebne są limity. Trudne przypadki z trzech źródeł nadal wychodzą tylko w 63,2%, dlatego automatyczna naprawa na tej podstawie byłaby przedwczesna.
Link: https://arxiv.org/abs/2612.39831

#### RuleDiag: diagnoza zaczyna się od treści reguły alertu, a nie od samego powiadomienia. Czas diagnozy krótszy średnio o połowę (arXiv 2612.39834, 25.12)
System odtwarza, która gałąź reguły zadziałała, na jakiej metryce i od kiedy trwa pogorszenie. Potem zawęża graf zależności do usług, których metryki zmieniły się zgodnie z opóźnieniem propagacji. Na 318 alertach produkcyjnych wskazał właściwą przyczynę jako pierwszą w 85,5% przypadków, średnio w 164,7 s. Działa od trzech miesięcy, tylko jako doradca dyżurnego.
**Analiza:** Reguły alertów są gotową, wykonywalną wiedzą, której większość wdrożeń AIOps nie przekazuje modelowi. W NOC można to przenieść szybko: do kontekstu dołączyć definicję reguły, próg i okno zamiast samego tekstu alarmu. Wynik zależy od jakości reguł, więc alerty z przypadkowymi progami dadzą słabą diagnozę. 165 sekund wystarcza dla dyżurnego, ale nie dla automatycznego przełączania ruchu.
Link: https://arxiv.org/abs/2612.39834

#### Trening LLM w wielu lokalizacjach: transfer wychodzący kosztuje 28% budżetu przy trzech ośrodkach i 226% przy siedemnastu (arXiv 2612.39967, 25.12)
Model dla synchronicznego treningu MT-NLG 530B po TCP pokazuje spowolnienie 1,00–1,07× w regionie, 1,01–1,60× w skali USA i 1,23–4,77× między trzema kontynentami. Rozpiętość wynika ze strojenia transportu. Bez strojenia trzy globalne ośrodki wymagają GPU tańszych o 85%, a po strojeniu nadal o 42%.
**Analiza:** Strojenie TCP usuwa większość opóźnienia, ale nie rachunek za transfer, więc o opłacalności decyduje umowa na łącza, a nie protokół. Własne włókna lub łącza o stałej cenie zmieniają wynik całkowicie. Im szybsze GPU, tym większa względna kara za WAN. Praca dotyczy treningu synchronicznego i bazuje na profilach A100. Metody z rzadką synchronizacją (DiLoCo) działają inaczej i nie wolno przenosić na nie tych liczb.
Link: https://arxiv.org/abs/2612.39967

#### Krótko
- **REFINE (arXiv 2612.41101):** mały model Llama 3.1 8B z RAG generuje konfigurację adresacji IP z trafnością ponad 95%, a routingu do 92,8%, sprawdzoną w emulatorze. Kilka procent błędów w routingu to nadal za dużo bez walidacji w cyfrowym bliźniaku, ale model tej wielkości można trzymać lokalnie. https://arxiv.org/abs/2612.41101
- **Układy przełączników z chipletów (TrendForce, 22.12):** przejście z 102,4 na 204,8 Tb/s i SerDes 400G przekracza możliwości jednej kości. Zgodność z UCIe nie gwarantuje współpracy układów różnych firm. Wąskim gardłem przełączników stanie się zaawansowane pakowanie, o które konkurują też GPU. https://www.trendforce.com/presscenter/news/20261222-13368.html

## Ryzyka rynku AI/GPU

#### SoftBank wstrzymuje IPO SB Energy. Gwarancja Nvidii na 105 mld USD zależy od domknięcia finansowania (Bloomberg, 25.12)
Oferta miała przynieść 5–7 mld USD przy wycenie 50–60 mld USD. SB Energy buduje kampus w Ohio za ok. 500 mld USD, który na 20 lat wynajęło OpenAI. Plan zakłada ok. 90% długu i 10% kapitału własnego. Według spółki budowa trwa, pierwsza faza ma ruszyć w 2028 r., a IPO wróci w lepszych warunkach. SoftBank rozważa większą rozbudowę w Malezji. Oryginał Bloomberga jest za paywallem, więc opieramy się na jego omówieniach.
**Analiza:** Brakuje najmniejszej, ale najtrudniejszej warstwy, czyli kapitału własnego. Bez niej nie uruchomi się dług, a bez długu nie zacznie obowiązywać gwarancja Nvidii. Zabezpieczenie, które rynek traktował jak wsparcie, w praktyce działa dopiero po sukcesie projektu. To drugi po Nscale duży kampus z tym samym problemem w jednym miesiącu. Plany mocy zależne od Ohio powinny mieć wariant bez pierwszej fazy w 2028 r.
Link: https://dealroom.co/news/184874-softbank-s-sb-energy-ipo-pause-tests-500b-ohio-data-center-plan/ · https://aiweekly.co/alerts/softbank-pauses-sb-energy-ipo-behind-500b-ohio-buildout

#### TrendForce obniża prognozę dostaw serwerów AI: +28–29% w 2027 r. i tylko ok. 8% w 2028 r. (23.12)
Firma podaje trzy przyczyny: ograniczenia zdalnego dostępu do mocy, niepewną politykę wobec DC po wyborach m.in. w Teksasie i Georgii oraz braki HBM, CPU, podłoży i kondensatorów MLCC. Część producentów serwerów miała już wstrzymać lub przesunąć wysyłki. Moc przeznaczona dla klientów z Chin trafi do innych, ale przeniesienie zajmie czas i zmniejszy widoczność zamówień neocloudów.
**Analiza:** Najważniejsza jest liczba na 2028 r., bo wiele planów finansowych zakłada kilka lat szybkiego wzrostu. Liczona jest jednak sztuka serwera, a nie moc obliczeniowa: szafa Rubina zastępuje kilka starszych, więc wzrost FLOPS będzie wyższy. Dla kupujących to sygnał, że w II poł. 2027 r. pozycja negocjacyjna może się poprawić. Prognoza zależy od kształtu przepisów i może zostać jeszcze obniżona.
Link: https://www.trendforce.com/presscenter/news/20261223-13370.html

#### Aktualizacja – Nowy Jork: moratorium na duże DC podpisane, do końca 2027 r. i od 36 MW (23–24.12)
Gubernator podpisała ustawę tuż przed terminem weta, po ugodzie z legislaturą. Obiekty od 20 MW tracą ulgi w podatku od sprzedaży i tani prąd NYPA. Od 36 MW dochodzą dwa wysłuchania publiczne i wpłata 1 mln USD za każdy MW na rzecz społeczności. Szczegóły zapisze poprawka głosowana w styczniu. Część mediów podaje próg 20 MW z pierwotnego tekstu.
**Analiza:** Wpłata 1 mln USD/MW to ok. 2% kosztu obiektu ze sprzętem (porównanie: CoreWeave w Missisipi, ok. 44 mln USD/MW, rejestr 24.12), więc sama nie zatrzyma projektów. Zatrzyma je czas i niepewność. Większe znaczenie ma precedens dla innych stanów. Projekty 20–35 MW stają się furtką, ale bez ulg. Do czasu styczniowej poprawki nie należy podejmować zobowiązań na nowe obiekty w tym stanie.
Link: https://therealdeal.com/new-york/2026/12/24/hochul-signs-data-center-bill-extending-moratorium/ · https://www.yahoo.com/news/politics/articles/hochul-signs-data-center-moratorium-150152636.html

#### Prezes SMFG: bank wyraźnie ograniczył apetyt na finansowanie DC i spodziewa się ochłodzenia AI w II poł. 2027 r. (Bloomberg, 21.12)
Toru Nakashima powiedział, że w ciągu roku bank mocno zaostrzył ocenę ryzyka projektów DC. Sumitomo Mitsui należał do pionierów tego finansowania. Spowolnienie wydatków na AI ma według niego obciążyć światową gospodarkę. Wcześniej w grudniu Bloomberg pisał, że bank rozważa przeniesienie na inwestorów ryzyka kredytów na co najmniej 1 mld USD.
**Analiza:** Wycofanie się dużego kredytodawcy podnosi koszt długu wszystkim, a najbardziej projektom bez najemcy z ratingiem inwestycyjnym. Zgadza się to ze wstrzymaniem IPO SB Energy i skróceniem pożyczek pod chipy do trzech lat (rejestr 23.12). Przy wyborze dostawcy GPU warto pytać o termin refinansowania. Jeśli przypada na II poł. 2027 r., ryzyko jest wyższe. Prognoza makro pozostaje opinią jednej osoby.
Link: https://finance.biggo.com/news/910118b8-09d6-4a19-9eb7-5948e4fca1f3 · https://www.bloomberg.com/news/articles/2026-12-11/smbc-mulls-1-billion-srt-to-hedge-asian-infrastructure-ai-risk

#### Megaspeed: Singapur ma w poniedziałek 28.12 postawić dwa zarzuty operatorowi chmury GPU (Reuters, via DCD, 24.12)
Zarzuty mają dotyczyć przepisów o korzyściach z poważnych przestępstw. Nie wiadomo, których transakcji. Grozi grzywna do 1 mln SGD albo dwukrotność korzyści, w zależności od tego, co wyższe. Śledztwo obejmuje też trzy inne firmy. Megaspeed zaprzecza zarzutom.
**Analiza:** Do sankcji administracyjnych USA dochodzi odpowiedzialność karna w kraju operatora, więc ryzyko przestaje być tylko amerykańskie. Klienci i kredytodawcy chmur w Azji Południowo-Wschodniej powinni sprawdzić, kto ostatecznie używa mocy i co dzieje się z ich danymi przy zajęciu sprzętu. To także kolejny możliwy powód wyprzedaży klastrów.
Link: https://www.datacenterdynamics.com/en/news/megaspeed-to-face-criminal-charges-in-singapore-report/

#### Krótko
- **Aktualizacja – indeks Ornn (rozliczenie 24.12):** H200 spadł o 7,2% w jeden dzień i 29,1% w miesiąc, do 4,63 USD/h. H100 odbił do 2,65 USD (+2,7%), B200 7,81 USD, B300 9,99 USD. Najsłabszy jest środek oferty: H200 przegrywa z tańszym H100 i wydajniejszym B200. To handel świąteczny, więc wniosek wymaga potwierdzenia w styczniu. https://data.ornn.com/markets
- **Man Group (24.12):** Microsoft, Amazon, Meta, Alphabet i Oracle mają w 2027 r. wydać ok. 1,13 bln USD przy ok. 980 mld USD przepływów operacyjnych. Luka ok. 150 mld USD oznacza stałą zależność od rynku długu. Liczby znamy z omówienia, nie z pełnego raportu. https://news.futunn.com/en/post/1008234837/overseas-research-daily-digest-12-24-man-group-says-ai

## Newsletters summary

#### Epoch AI: Rubin to 3,5× GB300 w FP8 na papierze, ale w inferencji tylko ok. 20% więcej wydajności na dolara (TLDR AI, 24.12)
Epoch szacuje, że Nvidia sprzedała w kwartale do 25.10 ok. 210 tys. układów Rubin, z systemami za prawie 20 mld USD. Rubin ma tyle samo HBM co GB300 (288 GB) i 2,4× większe pasmo. W MLPerf Nvidii trening był 1,4–2× szybszy na GPU. W inferencji agentowej InferenceX pokazuje 2,2–4,8×, a własny model Epoch 2,2×.
**Analiza:** Do planowania rozsądne jest przyjęcie ok. 2× GB300 na GPU i traktowanie reszty jako premii za dojrzewanie oprogramowania. Pojemność HBM na dolara jest niższa niż w Blackwellu, więc obciążenia ograniczone pamięcią KV zyskają najmniej. To wzmacnia sens zewnętrznych warstw KV (Rivus wyżej). GB300 pozostaje racjonalnym zakupem, jeśli cena spadnie o więcej niż różnica realnej wydajności. Liczba sprzedanych układów to szacunek z przychodów, nie dane Nvidii.
Link: https://epoch.ai/latest/nvidia-rubin-ai-compute-buildout

#### DeepSeek 3FS vnext: erasure coding i osobny klient KV cache. 300 węzłów trzyma ok. 100 PiB KV przy 95–97,6% trafień (TLDR AI, 24.12)
Nowy klient czyta bloki KV bezpośrednio z usługi storage, zamiast zapisywać je jako zwykłe pliki. W produkcji odczyt wynosi średnio 6,3 TiB/s (szczyt 10,8), a mediana opóźnienia 14,7 ms na żądanie. Dane przeżywają co najmniej 2,7 dnia dla API i 7,7 dnia dla czatu. Licencja MIT.
**Analiza:** To rzadkie dane z produkcji: SSD przez RDMA wystarcza jako warstwa KV, jeśli jest dość pojemna, żeby trzymać stan przez dni. Zapis jest ok. 12× mniejszy od odczytu, co ogranicza zużycie dysków. DeepSeek ma jednak skompresowane KV, więc przy innych modelach pojemność i pasmo trzeba przeliczyć. Koszt wejścia to FoundationDB i sieć RDMA do storage. Erasure coding obniża koszt pojemności, ale wydłuży odbudowę po awarii węzła.
Link: https://github.com/deepseek-ai/3FS

#### Eaternity: z AWS do Hetznera w trzy tygodnie, rachunek z 15,4 do ok. 2,5 tys. USD miesięcznie (TLDR, 24.12)
Przerwa trwała ok. 11 minut. Zespół odtworzył 534 tys. prawdziwych żądań bez błędu, a baza zajmowała 308 GB zamiast raportowanych 2 800 GB. Ceną są replikacja asynchroniczna, brak drugiej lokalizacji i 1–1,5 dnia pracy inżyniera tygodniowo. Szczyt zmalał z ok. 1 600 do 640 równoległych obliczeń.
**Analiza:** Oszczędność 84% to szacunek firmy bez kosztu pracy. Znaczna jej część wynikała z porządków, które dało się zrobić także w AWS. Model pasuje do firm, których szczyt jest zadaniem wsadowym przesuwalnym w czasie. Najcenniejsza jest metoda: odtwarzanie ruchu na obu środowiskach i test awarii pod obciążeniem przed przełączeniem. Failure mode do zapamiętania: moduł Terraform/IaC odłączył serwery bazy od sieci, a podgląd zmian tego nie pokazał.
Link: https://eaternity.org/blog/aws-to-hetzner-in-three-weeks/

#### Cohere i Aleph Alpha zamykają połączenie, dalsza współpraca ze STACKIT (TLDR AI, 24.12)
Firma działa pod marką Cohere, z ośrodkami w Kanadzie i Niemczech. Obiecuje wdrożenia w chmurze, VPC, on-prem i w środowiskach odizolowanych oraz pogłębienie współpracy ze Schwarz Digits.
**Analiza:** Europa zyskuje dostawcę z większym zapleczem, ale traci samodzielnego gracza z siedzibą w Niemczech. Klienci Aleph Alpha powinni zapytać o termin wsparcia dotychczasowych modeli i o to, jakiemu prawu podlega spółka. Wdrożenie odizolowane ogranicza zależność operacyjną, nie licencyjną, więc w umowie potrzebne jest prawo do dalszego używania wag po zakończeniu kontraktu.
Link: https://cohere.com/blog/cohere-and-aleph-alpha-complete-business-combination

## Implikacje praktyczne

1. **Własny, przypięty łańcuch dostaw.** Anacron, Adoptium i Anaconda to trzy przypadki zaufanego kanału, który zawiódł. W horyzoncie 3–5 lat standardem powinny być wewnętrzne mirrory z hashami, opóźnienie nowych wersji i możliwość odtworzenia buildu bez dostępu do dostawcy.
2. **KV cache jako osobna, planowana warstwa.** Rivus pokazuje RAM klastra, a 3FS dyski SSD przez RDMA. Przy Rubinie z tą samą pojemnością HBM co GB300 budżet na pamięć i sieć powinien rosnąć szybciej niż liczba GPU. Ryzyko: centralne metadane stają się pojedynczym punktem awarii.
3. **Elastyczność sprzętowa w umowach.** Dobór instancji zmienia koszt do 4×, a dostawy serwerów mają w 2028 r. rosnąć tylko o ok. 8%. Krótsze rezerwacje i prawo do zamiany typu GPU są warte dopłaty.
4. **Warunkowość gwarancji finansowych.** Wsparcie Nvidii dla SB Energy działa dopiero po domknięciu finansowania i budowy. W due diligence dostawcy mocy trzeba sprawdzać, co jest już wypłacone, a nie co zostało ogłoszone.
5. **Agent, który umie odmówić.** W AIOps lepiej mierzyć odsetek błędnych odpowiedzi niż samą trafność. Złączenia danych powinny być sprawdzone i deterministyczne, a działania naprawcze zostają po stronie człowieka.

## Trend tygodnia

Finansowanie zaczyna ograniczać rozbudowę AI wyraźniej niż popyt. SoftBank wstrzymał IPO SB Energy, japoński bank ogranicza kredyty na DC, a duże firmy technologiczne mają według Man Group wydać w 2027 r. więcej, niż zarobią z działalności. TrendForce przekłada to na liczby: wzrost dostaw serwerów AI spada do ok. 8% w 2028 r. Równocześnie rośnie ryzyko regulacyjne, bo Trump zapowiada podpis pod ustawą eksportową, a Nowy Jork jako pierwszy stan wpisuje moratorium do ustawy. Technicznie odpowiedzią jest lepsze wykorzystanie tego, co już stoi: KV cache wychodzi z HBM do pamięci i dysków całego klastra, a dobór sprzętu okazuje się ważniejszy od strojenia. W bezpieczeństwie tydzień należy do łańcucha dostaw. Backdoor w anacron przeleżał rok w jednej z najczęściej kopiowanych dystrybucji, a znalazł go dopiero audyt. Atakujący celowo wybierają święta, gdy dyżury są najsłabsze, i mają agentów, którzy nie biorą urlopu. Dlatego w najbliższych dniach więcej da odcięcie zbędnych usług od internetu niż nowe narzędzie.

## To obserwować

- **PaperCut 26.0.8 i 25.0.15 (29.12, 00:00 czasu polskiego):** wdrożenie tego samego dnia i przegląd wskaźników włamania.
- **Podpis pod ustawą eksportową i reakcja Pekinu:** zwłaszcza zakres ograniczeń na metale ziem rzadkich.
- **Poprawka SMB dla Windows:** Microsoft nie podał terminu, więc obejścia trzeba utrzymać do czasu jej wydania.
- **H200 w indeksie Ornn:** utrzymanie się poniżej 5 USD w styczniu potwierdziłoby szybszą utratę wartości tej generacji.
- **Adoptium:** powrót API i wynik przeglądu repozytorium pakietów przed wznowieniem aktualizacji JDK.
