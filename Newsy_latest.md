# Raport Zbiorczy IT – 2027-01-01

Zakres: od edycji z 2026-12-31 07:40 do 2027-01-01 07:30 (Europe/Warsaw). Starsze wpisy trafiły tu tylko wtedy, gdy nie było ich w poprzednich edycjach.

Stan źródeł obowiązkowych:

- SemiAnalysis i NVIDIA Developer Blog: brak nowych wpisów w oknie (ostatnie z 23.12 i 18.12).
- HPCwire i AIwire blokują pobieranie (403), a wyszukiwarka nie pokazała ich nowych tekstów.
- Gartner: brak nowych publikacji w oknie.
- arXiv: lista z 1.01. Prace oceniamy na podstawie streszczeń.
- Europejskie neocloudy: w oknie nie znaleźliśmy nowych faktów, więc sekcji nie ma.

## Raport technologiczny

### Technologia

#### ZeroTier: po włamaniu trzeba utworzyć sieci od nowa, sama zmiana hasła nie wystarczy (18–22.12, opis 31.12)
Atakujący wszedł przez panel Legacy Central, prawdopodobnie nieznaną wcześniej luką. Dotarł do sieci wewnętrznej, baz i części danych rozliczeniowych, być może także do kodu. Mógł też sięgnąć po klucze kontrolerów hostowanych przez ZeroTier. Firma nie potwierdza ich kradzieży, ale jej nie wyklucza. Kontrolery własne, serwery root, klient i szyfrowany ruch nie są objęte.
**Znaczenie:** Klucz kontrolera pozwala dopisać obce urządzenie do sieci, więc szyfrowanie end-to-end przed tym nie chroni. Stare sieci nadal używają starych kluczy. Trzeba utworzyć nowe, przenieść węzły i ponownie zarejestrować MFA. Nowe klucze mają sieci założone po ogłoszeniu z 24/25.12, a źródła różnią się co do dokładnej godziny. Największe ryzyko to odcięcie zdalnych urządzeń, do których nie ma innej drogi. Dlatego węzeł powinien najpierw dołączyć do nowej sieci, a dopiero potem opuścić starą. Do tego czasu warto przejrzeć listę członków, administratorów i reguł.
Link: https://hol.org/blog/zerotier-control-plane-compromise · https://forethreat.com/news/zerotier-security-incident-dec-2026/

#### GitHub Actions: luka w warstwie sterującej naprawiona kosztem opóźnień, szczegółów brak (30–31.12)
GitHub podał, że luka mogła pozwolić na przejęcie niektórych workflowów. Na czas naprawy ograniczył przydzielanie runnerów, co najmocniej odczuli użytkownicy własnych maszyn. Dwa incydenty na stronie statusu trwały po ponad cztery godziny. Firma nie powiedziała, czy ktoś lukę wykorzystał. Klienci nie muszą nic robić, a pełny raport ma się ukazać później.
**Znaczenie:** Bez zakresu i dat nie da się wykluczyć, że dotyczyło to konkretnego repozytorium. Rozsądne minimum to zachować logi workflowów z grudnia, zanim wygasną, i przejrzeć użycie sekretów oraz tokenów OIDC. Własny runner nie daje niezależności, bo zadania nadal przydziela GitHub. Krytyczne wdrożenie powinno mieć ścieżkę bez Actions, sprawdzoną przed awarią.
Link: https://thenextweb.com/news/github-actions-flaw-fix-disruption-workflows

#### OAuth2 Proxy: niejednoznaczna ścieżka omija logowanie (CVE-2026-162896, 9,1–9,3; 31.12)
Wersje od 7.5.1 do 7.15.4 inaczej odczytują adres niż aplikacja za nimi. Zakodowane kropki, podwójny ukośnik lub parametry po średniku mogą pasować do wyjątku bez logowania, a potem trafić do chronionego zasobu. Podatne są tylko instalacje z `--skip-auth-route` lub `--skip-auth-regex`. Poprawka to 7.15.5. Ataków nie zgłoszono.
**Znaczenie:** To częsty element przed Grafaną, Argo CD i panelami w Kubernetes, a wyjątki na health check albo webhook są typowe. Ta sama wersja zamyka drugie obejście, przez sfałszowany nagłówek z adresem klienta przy `--trusted-ip`. Po aktualizacji niektóre poprawne dotąd ścieżki przestaną pasować do wyjątków, więc najpierw trzeba sprawdzić ich listę. Kotwiczenie wyrażeń regularnych nie rozwiązuje problemu.
Link: https://cve.cat/CVE-2026-162896/ · https://brandefense.io/knowledge-hub/vulnerabilities/cve-2026-162896/

#### Pacemaker z Redisem lub Valkeyem: klient bazy może wykonać polecenia jako root na węźle (CVE-2026-162399, do 9,8; 30.12)
Agent zasobu `redis` z pakietu resource-agents niebezpiecznie przetwarza odpowiedź INFO. Bez uwierzytelniania wystarczy dostęp do portu bazy. Red Hat daje 8,8 przy wymaganym haśle i 8,4 przy nasłuchu tylko lokalnym. Numeru poprawionego pakietu jeszcze nie znaleźliśmy.
**Znaczenie:** Warstwa wysokiej dostępności zamienia dostęp do cache w przejęcie klastra. Replikacja wymaga otwartego portu między węzłami, więc nasłuch lokalny zwykle odpada. Na teraz pozostają `requirepass` i `masterauth` albo ACL oraz zapora wpuszczająca tylko węzły klastra i znane aplikacje. Hasło nie usuwa błędu, tylko zawęża grono osób, które mogą go użyć.
Link: https://access.redhat.com/security/cve/CVE-2026-162399

#### Aktualizacja – P-256 w certyfikatach: Windows zaczyna już 23.02, a Android zmienia kolejność krzywych w styczniu (29–31.12)
Termin przeglądarek, 15.03.2027, opisaliśmy w grudniu. Nowe są trzy daty. Windows usuwa zaufanie do publicznych korzeni P-256 23.02. Urzędy certyfikacji od dziś co dwa tygodnie raportują Mozilli, ile certyfikatów zostało do wymiany. Android 12 i nowsze dostają w styczniu kolejność X25519MLKEM768, P-384, X25519, P-256. Certyfikaty serwerów z kluczem P-256 nadal działają, jeśli wystawił je urząd z innym kluczem.
**Znaczenie:** Pierwszy twardy termin jest za niecałe osiem tygodni, a nie za ponad dziesięć. Prywatne PKI według doniesień nie są objęte. Androidowa zmiana może ujawnić inny problem: hybrydowy ClientHello nie mieści się w jednym pakiecie, a część zapór i systemów anty-DDoS źle to znosi. Objawem będą zerwane połączenia tylko z telefonów. Aplikacje z przypiętym pośrednim certyfikatem P-256 trzeba wydać na nowo przed marcem.
Link: https://developer.android.com/blog/posts/securing-androids-network-connections-for-the-quantum-era · https://groups.google.com/a/mozilla.org/g/dev-security-policy/c/Hz2eddjL68c · https://www.networkworld.com/article/4265725/quantum-safe-encryption-deadlines-move-to-2027-some-as-early-as-march.html

#### Krótko
- **Forgejo (CVE-2026-159194, 9,9; poprawka 23.12):** spreparowany pull request uruchamiał workflow atakującego z dostępem do sekretów repozytorium. Lukę wykorzystano przeciw organizacji Forgejo na Codebergu. Potrzebne są wersje 15.0.15 lub 17.0.5 oraz wymiana sekretów. https://wz-it.com/en/blog/forgejo-actions-vulnerability-secrets-pull-request-target/
- **Aktualizacja – HaloPSA (31.12):** CVE-2026-160777 trafiła do katalogu CISA jako wykorzystywana. Kto utrzymuje własną instalację bez poprawki, powinien ją odłączyć do czasu aktualizacji. https://www.cisa.gov/news-events/alerts/2026/12/31/cisa-adds-one-known-exploited-vulnerability-catalog
- **Sterowniki Windows (zapowiedź 18.12):** od II połowy 2027 r. sterowniki na rynek detaliczny mają przechodzić testy HLK i certyfikację WHCP. Sterowniki programowe, np. antywirusy i filtry plików, muszą przejść na nią do połowy 2028 r. Dostawców EDR i backupu warto zapytać o plan. https://techcommunity.microsoft.com/blog/hardware-dev-center/driver-certification-requirements-are-changing-attestation-signing-for-testing-w/4583417

### Biznes

#### MSPbots, Simplesat i Rewst Classic: trzy włamania do integracji MSP w trzy dni (24–28.12)
Kaseya ostrzega przed incydentami u trzech dostawców narzędzi dla firm zarządzających IT. MSPbots jest wyłączony bez daty powrotu, a atakujący użył uprawnień nadanych mu przez klientów. Z Simplesat mogły wyciec klucze API i tokeny. Rewst prosi klientów Classic o wymianę wszystkich haseł i kluczy. Kaseya wyłączyła część powiązanych kont API.
**Znaczenie:** Jedno narzędzie do raportów miewa dostęp do wielu klientów MSP naraz, także do Microsoft 365. Ostrzeżenie obejmuje byłych klientów i wersje próbne, bo zapomniane tokeny nadal działają. Firma korzystająca z MSP powinna zapytać, czy używał on tych usług, i przejrzeć logi od 23.12. Samo odebranie dostępu nie chroni haseł, które już wyciekły.
Link: https://forethreat.com/news/mspbots-rewst-simplesat-msp-integration-breaches-dec-2026/

#### Datadog: wyciek danych logowania pracownika otworzył konta partnerów (30–31.12)
Atakujący użył klucza aplikacji zapisanego w jednym z systemów Datadoga. Według The Information zobaczył u partnera klucze API, ustawienia organizacji i dane użytkowników. Firma mówi o małej liczbie partnerów i nie widzi zmian na kontach. Nie podała, jak doszło do wycieku.
**Znaczenie:** Platforma monitoringu zna topologię, nazwy usług i często sekrety, które trafiły do logów. Partnerzy powinni wymienić klucze API i aplikacji bez czekania na powiadomienie. Warto ograniczyć klucze zakresem i adresem źródłowym oraz usuwać sekrety z logów jeszcze w agencie, przed wysłaniem.
Link: https://siliconangle.com/2026/12/31/datadog-confirms-leaked-employee-credentials-gave-hackers-access-to-partner-accounts/

#### USA: 15% cła na miedź rafinowaną od dziś, 30% od 2028 r. (30.12)
Stawka obejmuje miedź rafinowaną i stopy, bez rud i złomu. Na półprodukty od 2025 r. obowiązuje już 50%. W najbliższych tygodniach resort handlu zaproponuje kolejne wyroby pochodne. Chile dostarcza 46% amerykańskiego importu. Kontrakt w Szanghaju wzrósł o prawie 9%.
**Znaczenie:** Miedź jest w szynach, transformatorach, kablach i płytach chłodzących, więc podwyżka trafi w wyceny rozdzielnic i zasilania w USA. Lista wyrobów pochodnych może objąć gotowy sprzęt i to jej trzeba pilnować. W ofertach z długą dostawą warto sprawdzić klauzulę indeksacji. Europa odczuje to pośrednio, przez cenę surowca i przekierowanie dostaw.
Link: https://www.whitehouse.gov/fact-sheets/2026/12/fact-sheet-president-donald-j-trump-addresses-national-security-risks-by-protecting-the-american-copper-refining-industry/ · https://jen.jiji.com/partners/nation/20261231NATION-40075276/

## Raport AI-ML

### Biznes

#### Aktualizacja – ataki na laboratoria AI: Anthropic też był celem i przenosi wrażliwe obciążenia do wydzielonych klastrów (31.12)
Według Reutersa próby były podobne do ataku na Google i przypadły na ten sam czas. Kod, dane klientów ani wagi nie wyciekły. Firma przenosi najwrażliwszy trening i inferencję do klastrów o ścisłym dostępie, a potem także środowiska badawcze. Część zewnętrznych bibliotek zastępuje własnymi modułami. Nie wiadomo, czy za atakami stoi jedna grupa.
**Analiza:** Google stracił kod przez środowisko testowe i dane logowania pracownika, a nie przez produkcję. Wydzielony klaster odpowiada dokładnie na ten scenariusz, ale zmniejsza elastyczność: mocy z takiej puli nie pożyczy się na eksperymenty. Dla klientów oznacza to możliwe opóźnienia i mniej wolnej mocy. Kto trenuje własne modele, powinien zacząć od tego samego podziału i dać środowisku testowemu ochronę produkcyjną. Tokeny przekazane dostawcy modelu muszą dać się odwołać po stronie klienta.
Link: https://siliconangle.com/2026/12/31/anthropic-pledges-to-make-cybersecurity-top-priority-in-2027-following-ai-lab-breaches/

#### SK hynix kupuje u ASML sprzęt za ok. 6,95 mld USD, montaż do początku 2028 r. (30–31.12)
Zamówienie obejmuje maszyny EUV i DUV do fabryki w Yongin, która ma ruszyć w 2027 r. i docelowo przetwarzać ok. 200 tys. wafli miesięcznie. Firma płaci za każdą maszynę przy dostawie.
**Analiza:** Dostawy są rozłożone na dwa lata, więc ulga w podaży pamięci przyjdzie stopniowo i raczej nie w 2027 r. Budżety na serwery powinny zakładać drogi DRAM co najmniej do 2028 r. Ryzyko jest dwustronne: jeśli popyt na AI osłabnie, ta sama moc przyspieszy spadek cen. To argument przeciw wieloletnim umowom na pamięć ze stałą ceną i bez prawa do renegocjacji.
Link: https://siliconangle.com/2026/12/30/sk-hynix-to-procure-almost-7b-worth-of-advanced-chipmaking-equipment-from-asml/

### Technologia

#### River-1-Base: model 2,66 bln parametrów wytrenowany na 2 304 GB300 za ok. 7,5 mln USD (31.12)
Cztery osoby zbudowały model w ok. 60 dni i zużyły ok. 1,38 mln godzin GPU. Na token działa 52,8 mld parametrów. Firma podaje 57,3% wykorzystania mocy obliczeniowej i 97,7% użytecznego czasu pracy w fazie stabilnej, a 89,7% łącznie. Wagi są dostępne, ale licencja wymaga nazwy „River” w modelach pochodnych. Wszystkie liczby pochodzą od producenta.
**Analiza:** Koszt policzono po przykładowej stawce 5,45 USD za godzinę GPU. Przy wczorajszym indeksie B300, 9,34 USD, ten sam trening kosztowałby ok. 12,9 mln USD. Kwota obejmuje jeden model bazowy i nic nie mówi o płacach ani nieudanych próbach. Dla planowania mocy ważniejsza jest skala: 1,38 mln godzin to ok. 25 dni całego klastra, więc reszta z 60 dni poszła prawdopodobnie na przygotowania i strojenie. Serwowanie jest trudniejsze niż trening, bo same wagi mają 4,96 TiB i nie mieszczą się w pamięci GPU pojedynczego serwera z ośmioma kartami.
Link: https://ai.info/news/river-1-base-open-weight-model-release

#### Ponad 600 usterek w obsłudze okna uwagi: 39% daje zły wynik bez błędu (arXiv 2612.49167, 30.12)
Autorzy przejrzeli 3 171 zgłoszeń z siedmiu projektów, m.in. vLLM, SGLang, TensorRT-LLM i llama.cpp. Potwierdzili 636 usterek, z czego tylko 9% w kernelach. 45% dotyczy zarządzania cache KV, a 27% kodu łączącego silnik z backendem. Ta sama wartość okna oznacza w jednej bibliotece W kluczy, a w innej W−1.
**Analiza:** Testy wydajności i brak awarii nie wykryją tej klasy błędów. Najbardziej narażona jest zmiana silnika lub backendu, bo konfiguracja wygląda identycznie. Przed migracją trzeba porównać logity na promptach dłuższych niż okno, osobno dla prefill i decode. Dotyczy to zwłaszcza modeli mieszających okno przesuwne z pełną uwagą. Autorzy znaleźli tak różnicę w backendzie Triton SGLanga, z mierzalnym skutkiem dla gpt-oss, i zgłosili poprawkę.
Link: https://arxiv.org/abs/2612.49167

#### Tangra: kompresja aktywacji między pulami attention i FFN daje do 2,03× przepustowości (arXiv 2612.50965, 31.12)
Gdy uwaga i eksperci MoE działają na osobnych pulach GPU, w każdej warstwie dane idą siecią w obie strony. Tangra dobiera precyzję osobno dla kierunku i kroku. Wobec BF16 czas na token spada maks. 2,2×. Wobec kodeka FP8 z DeepEP, który kompresuje tylko jeden kierunek, zysk to do 1,42× przy 8 bitach i 1,76× przy 6.
**Analiza:** Metoda zamienia problem sieci w problem jakości, więc pozwala odłożyć szybszy fabric. Ładunek między krokami różni się do 32 razy, dlatego stała precyzja albo marnuje pasmo, albo psuje wynik. Dynamiczny dobór ma jednak cenę operacyjną: jakość odpowiedzi zaczyna zależeć od obciążenia klastra. Budżet jakości trzeba więc monitorować jak SLO. Test śladu produkcyjnego wykonano na małym modelu 16B, a zachowania przy setkach miliardów parametrów nie znamy.
Link: https://arxiv.org/abs/2612.50965

#### PassFlow: modele pętlowe dekodują 2,07× szybciej, ale pierwszy token przychodzi o 18% później (arXiv 2612.49994, 31.12)
Taki model kilka razy przepuszcza token przez te same warstwy. PassFlow dzieli pracę według przejść, a cache KV zostaje na GPU, które go zbudowało. Test objął osiem H20 i prompt 256 tys. tokenów. Przy mieszanym ruchu opóźnienie żądań z dwoma przejściami spadło o 83%.
**Analiza:** Zysk bierze się z braku transferu cache między kartami, więc jest największy przy długim kontekście i wolnym łączu. Klasyczne grupowanie każe krótkim żądaniom czekać na długie, co przy zmiennej liczbie przejść psuje P99. Koszt modelu pętlowego trzeba liczyć w przejściach, a nie w tokenach, także w cenniku wewnętrznym. H20 ma ograniczoną moc obliczeniową, a dużo pasma pamięci, dlatego na nowszych GPU proporcje mogą być inne.
Link: https://arxiv.org/abs/2612.49994

#### Szybki model, wolny agent: dekodowanie to tylko 13% czasu, reszta to otoczenie (arXiv 2612.50341, 31.12)
Zadanie zaplanowane na minutę trwało 15–50 minut, mimo że model generował ponad 1 100 tokenów na sekundę. Stale działające środowisko agenta skróciło całość 14,7× przy przyspieszeniu dekodowania z 50 do 1 566 tok/s. Zrzuty ekranu w rozmowie psuły cache prefiksów i wydłużały TTFT 10,6×. Poprawka przywróciła 99,66% trafień.
**Analiza:** To prosty test przed zakupem szybszej inferencji: trzeba zmierzyć udział dekodowania w czasie zadania. Jeśli jest niski, droższy sprzęt nic nie da. Zimny start narzędzi zajmował ok. 75–77% pozostałego czasu, więc lepszą inwestycją jest pula gotowych sandboxów. Druga lekcja dotyczy zasad: agent omijał je, dopóki były tylko w instrukcji. Blokada na poziomie HTTP 403 zmniejszyła liczbę obejść z 45 do zera. Badanie objęło jeden typ zadań, z grafiką 3D.
Link: https://arxiv.org/abs/2612.50341

#### Krótko
- **Precyzja wybierana dla każdego żądania (arXiv 2612.50342, 31.12):** wagi ekspertów Kimi-K3.1-Pro podzielono na płaszczyzny bitowe, więc jeden zestaw obsługuje 2, 3 i 4 bity. Na stacji z dwoma GB300 zimny TTFT spadł 2,07×, ale dekodowanie pojedynczego żądania prawie nie przyspieszyło. https://arxiv.org/abs/2612.50342
- **IAU (arXiv 2612.49615, 31.12):** obsługa kolejek NVMe w osobnym bloku procesora daje do 1,95× więcej operacji niż SPDK przy odczytach 4 KB. To emulacja przyszłych dysków. Pokazuje, że przy cache KV na SSD wąskim gardłem staje się CPU. https://arxiv.org/abs/2612.49615
- **Ollama 0.40.26 po cichu obcina reguły (arXiv 2612.50961, 31.12):** gdy wejście przekracza kontekst, znika prompt systemowy, a odsetek złamanych zasad rośnie z 45 do 93%. vLLM i llama.cpp zwracają błąd. Długość trzeba sprawdzać przed wysłaniem. https://arxiv.org/abs/2612.50961
- **Ataki wydłużające rozumowanie (arXiv 2612.50211, 31.12):** same detektory przepuszczają żądania, które zużywają cały budżet tokenów. Działa twardy limit z rezerwą na odpowiedź, choć przy trudnych pytaniach obniża trafność. https://arxiv.org/abs/2612.50211
- **Dwa parsery, jedno wywołanie (arXiv 2612.50997, 31.12):** strażnik i framework agenta potrafią odczytać ten sam JSON inaczej. Polityka liczona w JavaScripcie przed narzędziem w Pythonie przepuściła 9 zakazanych wywołań przez utratę precyzji dużych liczb. Kontrola powinna działać na wartości, którą narzędzie faktycznie dostanie. https://arxiv.org/abs/2612.50997
- **ChatGPT Desktop (31.12):** błąd wysyłał do 1 MiB kodu po każdym prompcie, także niezatwierdzone zmiany, mimo wyłączonej analityki. Był w aplikacji od czerwca. OpenAI go naprawiło i usunęło dane. Ustawienie prywatności nie zastąpi kontroli ruchu wychodzącego. https://siliconangle.com/2026/12/31/chatgpt-desktop-bug-sent-users-code-to-openai-servers/
- **Starcloud (31.12):** FCC zgodziła się na 88 tys. satelitów z GPU. Pierwszy ma polecieć do końca 2033 r., a całość do 2040 r. To zgoda regulacyjna, a nie moc do planowania: chłodzenie, promieniowanie i serwis nadal nie mają rozwiązania w tej skali. https://siliconangle.com/2026/12/31/the-fcc-just-approved-starclouds-plan-to-put-88000-ai-data-center-satellites-into-orbit/

## AI for networking

#### Wspólna rezerwa na awarie obniża zajętą przepustowość o ok. 9–10% (arXiv 2612.50384, 31.12)
Algorytm przyjmuje żądania na bieżąco i wycenia zasoby według ich zajętości. Trasy zapasowe współdzielą moc, jeśli nie mogą być potrzebne jednocześnie. Na topologii GÉANT rezerwacje spadły o 8,7–10,3%, a wartość przyjętego ruchu wzrosła o 3,6–10,3% wobec prostych metod. Przełączanie sprawdzono w emulacji 22 kontenerów.
**Analiza:** Algorytm ma gwarancję najgorszego przypadku, czego zwykle brakuje sterowaniu opartemu na uczeniu. Nadaje się więc na warstwę bezpieczeństwa pod modelem RL. Zysk zależy od tego, czy awarie naprawdę się wykluczają. Dwa włókna w jednym kanale łamią to założenie i wspólna rezerwa nie wystarczy. Przed wdrożeniem potrzebna jest aktualna mapa wspólnych ryzyk, a nie tylko topologia logiczna. Trasy zapasowe są liczone wcześniej, więc samo przełączenie nie czeka na kontroler.
Link: https://arxiv.org/abs/2612.50384

#### Własna historia ruchu zatruwa detektor, gdy urządzenie jest już zainfekowane (arXiv 2612.50930, 31.12)
Detektory bez nadzoru oceniają nowy przepływ na tle wcześniejszych. Na 14 zapisach IoT-23 zanieczyszczona historia obniżyła AUROC z 0,694 do 0,398, czyli poniżej losowego wyboru. Reguła, która dopisuje do historii tylko przepływy niewinne same w sobie, usunęła tę stratę. Na dziewięciu innych urządzeniach potwierdzono efekt maskowania, ale nie korzyść z reguły.
**Analiza:** Model uczy się, że atak jest normą, więc zawodzi dokładnie wtedy, gdy jest potrzebny. Włączenie takiego systemu w działającej sieci wymaga najpierw sprawdzenia, czy urządzenia są czyste. Lepszą bazą jest profil całej klasy urządzeń, a nie pojedynczej sztuki. Test produktu powinien obejmować urządzenie zainfekowane przed startem. Autorzy uczciwie podają wynik negatywny, dlatego samej reguły nie należy traktować jako gotowego rozwiązania.
Link: https://arxiv.org/abs/2612.50930

#### Krótko
- **Benchmarki NetFlow (arXiv 2612.50347, 31.12):** po usunięciu portów, protokołów i czasu wykrywanie „atak czy nie” prawie się nie zmienia (F1 0,994 → 0,992), ale rozpoznawanie rodzaju ataku spada z 0,48 do 0,36. Wysoki wynik binarny niewiele więc mówi o przydatności dla SOC. Autorzy zastrzegają, że części spadku nie da się przypisać samym polom. https://arxiv.org/abs/2612.50347

## Ryzyka rynku AI/GPU

#### Aktualizacja – indeks Ornn: H100 traci 6,5% w dzień i kasuje odbicie, B300 zbliża się do 9 USD (rozliczenie 31.12)
H100 kosztuje 2,59 USD za godzinę (−9,8% w 30 dni), a H200 4,92 USD (+2,3% w dzień, −27,2% w 30 dni). B200 to 7,63 USD (−1,8% i −14,7%), a B300 9,34 USD (−1,7% i −12,8%). A100 spadł do 0,91 USD.
**Analiza:** Wczoraj pisaliśmy, że dwa dni wzrostu H100 to nie zmiana kierunku, i jeden dzień wystarczył, by je wymazać. Cały rok kończy się spadkiem wszystkich generacji w ujęciu miesięcznym. B300 stracił w tydzień 6,5%, najwięcej w zestawieniu. Przy takim tempie próg 9 USD może pęknąć w styczniu. Obrót w święta jest mały, więc wahania H200 i H100 mogą być zawyżone. Umowy na 2027 r. warto wiązać z indeksem albo zapisać w nich prawo do renegocjacji.
Link: https://data.ornn.com/markets

#### Xcel: 20-letnia umowa na zasilanie jednego centrum danych, 4,4 GW nowych źródeł i ok. 8 mld USD nakładów (31.12)
Spółka sama zbuduje 3 GW, a 1,4 GW kupi w umowach PPA. Nazwy klienta ani miejsca nie podała. Klient ma pokryć dodatkowe koszty przez cały okres i dać zabezpieczenia kredytowe. Wnioski do regulatorów trafią tam dopiero w 2027 r.
**Analiza:** 4,4 GW to planowana moc źródeł, a nie pobór obiektu. Sama umowa nie oznacza budowy, bo zgody są przed nią. Taki zapis chroni odbiorców, ale przenosi ryzyko na klienta: przez 20 lat płaci za źródła, a sprzęt obok wymieni w tym czasie kilka razy. Mniejszy operator nie da podobnych gwarancji, więc dostęp do energii będzie zależał od ratingu. Przy ocenie nowych kampusów warto pytać o status wniosku u regulatora, a nie o podpisane GW.
Link: https://www.sec.gov/Archives/edgar/data/0000072903/000007290326000195/xel-20261230.htm

#### Aktualizacja – dług AI: CoreWeave 928 pb, Oracle 368 pb, ale CoreWeave musi spłacić 11 mld USD w 2027 r. (dane z 29.12)
Spread pięcioletnich obligacji CoreWeave spadł z ponad 1 200 pb, a Oracle z ponad 400 pb. Pomogła emisja akcji i kredyt 4,35 mld USD oparty na umowie z Metą, oprocentowany na ok. 7,4%. Microsoft płaci 23 pb, a Meta 99 pb. Zobowiązania CoreWeave na koniec III kw. wynosiły 87,5 mld USD przy 4 mld USD kapitału własnego.
**Analiza:** Rynek rozdziela ryzyko klienta od ryzyka firmy. Pieniądze pod kontrakt z Metą są dostępne, a pod samą markę CoreWeave nadal bardzo drogie. To poprawa płynności, nie modelu: refinansowanie 11 mld USD przypada na czas spadku cen GPU. Dla klienta bez ratingu oznacza to słabszą pozycję, bo najlepszy sprzęt jest zastawiony pod umowy największych. Pytanie do dostawcy brzmi: pod czyj dług zabezpieczono mój klaster. Dane o spreadach pochodzą ze źródeł wtórnych.
Link: https://newsable.asianetnews.com/markets/crwv-stock-heads-for-december-win-coreweave-credit-spread-sinks-into-year-end-after-7-3b-liquidity-push-articleshow-epz6obf · https://247wallst.com/investing/2026/12/31/big-short-investor-steve-eisman-warned-coreweave-could-go-bankrupt-today-the-stock-is-sliding-4-deepening-its-28-loss-for-2026/

#### Oracle w Michigan: sąd zamroził 12-letnią ulgę podatkową dla kampusu za 43 mld USD (29–31.12)
Właścicielka nieruchomości twierdzi, że gmina Saline nie przeprowadziła wymaganego wysłuchania. Gmina odpowiada, że się odbyło. Budowa trwa, a ulga nie została cofnięta. Rozprawa jest 5.01.
**Analiza:** Ulga miała ruszyć dwa dni po decyzji sądu, więc ryzyko dotyczy modelu finansowego, a nie mocy. Spór o procedurę sprzed ponad roku pokazuje, że zachęty podatkowe można podważyć już w trakcie budowy. Przy rekordowym długu Oracle każdy dodatkowy koszt stały ma znaczenie. W ocenie projektu ulgę należy traktować jako scenariusz, dopóki nie minie termin odwołań, a dokumentację wysłuchań sprawdzać przed podpisaniem finansowania.
Link: https://thesuntimesnews.com/judge-temporarily-halts-oracles-saline-township-data-center-tax-break/ · https://chipdispatch.com/articles/judge-freezes-oracles-12-year-tax-break-for-43b-michigan-campus

#### Supermicro: pozew inwestorów mówi o opłacaniu pracownika Nvidii kontrolującego centra danych (uzupełniony pozew z 22.12, opis 30–31.12)
Według pozwu pracownik Nvidii odpowiedzialny za inspekcje w Azji miał brać pieniądze za przepuszczanie kontroli. Pośrednicy mieli płacić pracownikom Supermicro 50–100 tys. USD. Sprawa łączy się z zarzutami o przerzut serwerów za 2,5 mld USD do Chin. To twierdzenia byłych pracowników, nieocenione przez sąd. Supermicro zaprzecza, Nvidia nie komentuje, a prezes Liang nie ma zarzutów karnych.
**Analiza:** Jeśli zarzuty się potwierdzą, inspekcja na miejscu traci wartość jako dowód. To wzmocni nacisk na zdalną weryfikację lokalizacji i numerów seryjnych, także u operatorów w Europie. Kupujący serwery powinni zadbać o pełną historię sprzętu, zwłaszcza przy partiach z Azji Południowo-Wschodniej. Ryzyko dostaw jest realne: zaostrzenie zarzutów wobec producenta mogłoby wstrzymać serwis i części.
Link: https://www.aol.com/articles/nvidia-staff-paid-off-smuggling-194239000.html

#### Krótko
- **Aktualizacja – ustawa o eksporcie chipów (30–31.12):** według Bloomberga obowiązuje od 2.01. USA mają 150 dni na porozumienie z sojusznikami w sprawie maszyn do produkcji chipów, a śledzenie układów może ruszyć dopiero po roku. Doradcy Pekinu spodziewają się najpierw ostrzeżenia. Przepisy mogą objąć także serwis maszyn ASML w Chinach. https://thenextweb.com/news/china-retaliation-us-chip-law-early-warning-taiwan

## Newsletters summary

#### Sojusze AI w firmach: kilku dostawców może oznaczać jedno wspólne ryzyko (The Business Engineer, 31.12)
Autor dzieli każdą umowę na warstwę, którą partner otwiera, i tę, którą zatrzymuje. Microsoft od 9.12 włącza Claude domyślnie w Copilocie w Europie, jeśli klient sam nie wybrał. Zatrzymuje za to tożsamość, dokumenty i umowę. Salesforce oddał interfejs, ale trzyma uprawnienia i zapis danych. Nvidia jest pod spodem większości sojuszy, także tych, które ze sobą konkurują.
**Analiza:** Trzech dostawców AI na tych samych GPU i u tych samych wierzycieli to nie dywersyfikacja. W rejestrze dostawców trzeba dodać poziom niżej: układy, chmurę i źródło finansowania. Domyślna zmiana modelu w Copilocie dotyczy też zgodności, bo pojawia się nowy podmiot przetwarzający dane. Administratorzy w UE powinni sprawdzić to ustawienie dziś. U siebie warto trzymać definicje, reguły, testy, poprawki i logi agentów, w formacie do odczytania poza platformą. Ocena trwałości sojuszy to opinia autora.
Link: https://businessengineer.ai/p/the-enterprise-ai-alliances-in-2027

#### OpenAI o Jalapeño: o opłacalności układu decydują zasilanie i sieć (TLDR, 31.12)
Szef sprzętu Richard Ho mówi Semaforowi, że własny układ ma obniżyć koszt inferencji. Nowe centra danych OpenAI szerzej stosują łącza optyczne. Obiekt w Ohio z 2028 r. ma mieć według doniesień 8 GW mocy IT. Firma pracuje też z AMD i nie wyklucza Nvidii ani Google. Wydajności, procesu ani poboru mocy nie podano.
**Analiza:** Brak parametrów oznacza, że układu nie da się jeszcze porównać z Rubinem ani TPU. Najważniejsza informacja dotyczy systemu: przewaga własnego ASIC powstaje dopiero wtedy, gdy szafa, sieć i chłodzenie są projektowane razem. Firma bez takiej skali kupuje gotowy system i jego zależności. Cztery możliwe źródła układów dają OpenAI siłę w negocjacjach, ale mnożą pracę nad kernelami i testami.
Link: https://www.semafor.com/article/12/30/2026/openais-chip-guru-considers-going-full-vertical

#### LLaDA3.0-Air: 3,27× szybsze dekodowanie bez osobnego modelu draft, ale tylko dla jednego żądania (TLDR AI, 31.12)
Model Ant Group proponuje kilka tokenów naraz metodą dyfuzyjną i sprawdza je w jednym przejściu. Ma 124 mld parametrów, z czego 5,5 mld aktywnych, i licencję MIT. W zadaniach agentowych zysk to 2,44×. Działa na czterech GPU, na osobnej gałęzi SGLanga.
**Analiza:** Brak drugiego modelu oszczędza pamięć i upraszcza wdrożenie. Udostępniona konfiguracja obsługuje jednak jedno aktywne żądanie, a spekulacja zwykle traci sens, gdy GPU jest zajęte partiami. Nie wiadomo więc, ile zostanie przy 32 lub 64 sesjach. Domyślny kontekst w serwowaniu to ok. 74 tys. tokenów zamiast 262 tys. To ciekawy kandydat do interaktywnego asystenta, a nie do wspólnej platformy, dopóki kod nie trafi do głównej gałęzi.
Link: https://huggingface.co/inclusionAI/LLaDA3.0-Air-Preview

#### Dziesięciu agentów w jednym repozytorium: co psuje się najpierw (TLDR AI, 31.12)
Zespół opisuje 709 sesji i 1 052 commity w 30 dni. 132 katalogi worktree zajęły 82 GB i zostawiły 115 MB wolnego miejsca. Agenci zabijali sobie nawzajem testy, a jeden zmienił wspólną konfigurację Gita dla wszystkich. Dwa wdrożenia ruszyły w odstępie dwóch sekund, bo blokada działała tylko lokalnie.
**Analiza:** Worktree izoluje pliki, ale nie procesy, konfigurację ani dysk. Przy takiej liczbie sesji potrzebny jest osobny kontener z limitem CPU i miejsca oraz automatycznym sprzątaniem. Blokada wdrożeń musi być w CI lub wspólnej bazie. Autor dochodzi do tego samego wniosku co praca o agentach wyżej: ważne zasady wymusza kod, a nie instrukcja. To relacja jednego zespołu, bez odsetka incydentów na sesję.
Link: https://discuss.huggingface.co/t/ten-coding-agents-one-repo-what-breaks-first/194935

#### Krótko z newsletterów
- **Prognozy na 2027 r. (TLDR AI, 31.12):** jeden z autorów spodziewa się restrukturyzacji co najmniej jednego z pięciu największych neocloudów i 10 GW mocy w każdym z pięciu czołowych laboratoriów. To opinie, ale zgodne z ostrzeżeniami rynku długu. https://cocohearts.substack.com/p/2027-ai-predictions

## Implikacje praktyczne

1. **Płaszczyzna sterowania jako osobna klasa ryzyka.** ZeroTier, GitHub i integracje MSP pokazują, że dostawca może utracić kontrolę nad siecią klienta bez złamania szyfrowania. Dla sieci nakładkowych i CI warto wybrać własny kontroler albo mieć gotową drogę zapasową. Ryzyko: własny kontroler trzeba samemu łatać i monitorować.
2. **Rotacja kluczy jako zwykła operacja.** Certyfikaty P-256, klucze API i tokeny integracji trzeba umieć wymienić w dni, a nie kwartały. Potrzebny jest spis, właściciel i automat. Ryzyko: przypięte certyfikaty i urządzenia zdalne zerwą łączność, jeśli nowy klucz nie działa równolegle ze starym.
3. **Inwestycja w otoczenie agentów przed szybszym GPU.** Jeśli dekodowanie to kilkanaście procent czasu zadania, pieniądze powinny iść w gotowe sandboxy, cache prefiksów i izolację. Ryzyko: stale działające środowisko przechowuje stan, więc wymaga czyszczenia między klientami.
4. **Test zgodności wyniku przy każdej zmianie silnika inferencji.** Kompresja aktywacji, zmienna precyzja i różnice w oknie uwagi psują jakość po cichu. Porównanie logitów i budżet jakości powinny blokować wdrożenie tak samo jak testy wydajności. Ryzyko: dłuższy cykl wydań.
5. **Umowy na moc z ceną powiązaną z rynkiem.** GPU tanieją co miesiąc, a energia i miedź są kontraktowane na lata. Krótsze okresy najmu i klauzula indeksacji ograniczają stratę. Ryzyko: dostawca z drogim długiem może odmówić albo podnieść cenę bazową.

## Trend tygodnia

Przełom roku przesuwa uwagę z pojedynczych luk na miejsca, w których zbiega się zaufanie. ZeroTier, GitHub Actions, Datadog i trzy narzędzia dla MSP to różne firmy, ale ten sam wzorzec: atakujący celuje w warstwę, która steruje cudzą infrastrukturą. Podobnie było w laboratoriach AI, gdzie Google stracił kod przez środowisko testowe, a Anthropic zamyka teraz najważniejsze obciążenia w osobnych klastrach. Równolegle kryptografia przestała być planem na następną dekadę, bo pierwsza data odcięcia przypada na 23 lutego. W inferencji widać dojrzewanie: najciekawsze prace nie przyspieszają już kernela, tylko usuwają straty wokół niego, w sieci, cache i narzędziach agenta. Ubocznym skutkiem jest coraz więcej miejsc, w których jakość może spaść bez żadnego błędu w logach. Finanse pozostają podzielone: dług oparty na umowie z Metą kosztuje ok. 7,4%, a własne obligacje CoreWeave mają ponad 900 pb marży. Ceny najmu GPU kończą rok spadkiem we wszystkich generacjach, choć zobowiązania na energię podpisuje się na 20 lat. Ta różnica horyzontów, kilka lat życia sprzętu wobec dwóch dekad zasilania, będzie głównym ryzykiem infrastruktury AI w 2027 r.

## To obserwować

- **Raport GitHuba o Actions:** zakres, czas istnienia luki i odpowiedź, czy ktoś ją wykorzystał.
- **ZeroTier:** potwierdzenie lub wykluczenie kradzieży kluczy kontrolerów.
- **Ornn B300:** zejście poniżej 9 USD za godzinę, także w zestawieniu z nowymi stawkami AWS od 7.01.
- **Oracle Saline, rozprawa 5.01:** utrzymanie lub cofnięcie zamrożenia ulgi.
- **Ustawa eksportowa USA od 2.01:** pierwsze przepisy wykonawcze i odpowiedź Chin.
