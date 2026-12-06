# Raport Zbiorczy IT – 2026-12-06

Zakres: od edycji 2026-12-05 (07:30 Europe/Warsaw) do 2026-12-06 07:30, z uzupełnieniem trzech faktów z 02–04.12, których nie ma w rejestrze. Pominięto fakty z edycji 29.11–05.12. To edycja weekendowa, więc wpisów jest mniej. Kanały HPCwire (oba feedy RSS) zwróciły 403, a feed SemiAnalysis jest nieaktualny (ostatni wpis z 09.2025), dlatego treści SemiAnalysis pochodzą ze źródeł wtórnych.

## Raport technologiczny

### Technologia

#### Chrome przestanie ufać kluczom CA ECDSA P-256 od 15.03.2027, z pełnoekranowym ostrzeżeniem (ogłoszenie 04.12)
Google ogłosiło na blogu bezpieczeństwa Chrome, że od 15.03.2027 przeglądarka przestanie ufać kluczom urzędów certyfikacji opartym na ECDSA P-256 (secp256r1). Reguła obejmuje każdy klucz CA w łańcuchu, także intermediates. Po tej dacie użytkownik zobaczy pełnoekranowe ostrzeżenie. Klucze serwera P-256 nie są objęte zakazem, ale Google zaleca ich wymianę i hybrydowe ML-KEM w TLS. CA z kluczami P-384 lub RSA (np. intermediates ECDSA Let’s Encrypt, które są P-384) nie są dotknięte. BleepingComputer wskazuje łańcuchy z kluczami CA P-256 u Google, Cloudflare, OpenAI, xAI, w API Anthropic i u FBI. Niezweryfikowane zestawienie z logów CT mówi o 64 CA P-256, a Google Trust Services WE1 miało podpisać ok. 3/4 certyfikatów P-256 wystawionych w listopadzie. Google zapowiada Merkle Tree Certificates u CA na początku 2027 r. Let’s Encrypt celuje w GA certyfikatów PQ na początku lutego (jedno źródło).

**Znaczenie:** To pierwszy twardy termin wynikający z advisory NSA (rejestr 03–05.12), ze skutkiem dla użytkownika końcowego. Ryzyko dotyczy mniej publicznych stron (CA wymienią intermediates), a bardziej miejsc z przypiętym łańcuchem: certificate pinning w aplikacjach mobilnych i IoT, mTLS z zaufaniem do konkretnego intermediate, appliance’y z wbudowanymi łańcuchami, prywatne PKI używane w Chrome zarządzanym. Działania: inwentaryzacja łańcuchów przez CT/skan (nie tylko liści), sprawdzenie, czy ACME na load balancerach i CDN nie wybiera automatycznie intermediate P-256, oraz test w Chrome Canary, gdy flaga trafi do kanału. Failure mode: wymiana certyfikatu liścia przy zostawieniu P-256 w łańcuchu nic nie daje. Druga pułapka to cache intermediate po stronie klienta.
Źródła: [BleepingComputer](https://bleepingcomputer.com/news/security/google-chrome-to-block-ecdsa-p-256-ca-certs-amid-cryptography-warnings), [Help Net Security](https://www.helpnetsecurity.com/?p=393209), [Let’s Encrypt – PQ certs](https://letsencrypt.org/2026/06/03/pq-certs)

### Biznes

#### INC Ransom twierdzi, że ukradł 650 GB danych inżynieryjnych Nvidii (BOM, CAD, design kits, 2019–2026); w zrzutach pojawia się Ingrasys (03.12)
INC Ransom dodał 03.12 nvidia.com do swojego serwisu wycieków. Grupa twierdzi, że ma ok. 650 GB danych z lat 2019–2026: dokumentację projektów, design kits, BOM, pliki CAD, materiały walidacyjne, umowy i korespondencję. Opublikowała 25 zrzutów, część z oznaczeniem „NVIDIA Confidential” i odwołaniami do dostawcy Ingrasys (Foxconn). Badacze sugerują, że może to być to samo archiwum, które w listopadzie wystawił gang The Gentlemen, tylko przepakowane. Nvidia nie skomentowała sprawy. Grupa dała 21 dni na odpowiedź.

**Znaczenie:** Prawdopodobnym wektorem jest łańcuch dostaw ODM, a nie sama Nvidia. To zbiega się z potwierdzonym włamaniem do Foxconnu (rejestr 05.12). Jeśli dane są autentyczne, dla operatorów DC liczy się przede wszystkim wyciek BOM i materiałów walidacyjnych szaf (NVL72/NVL144). To ułatwia podrabianie komponentów i ataki na firmware BMC/PSU, bo daje wiedzę o konkretnych wersjach. Działania: wymaganie od integratorów SBOM i HBOM z podpisami, weryfikacja firmware komponentów przy odbiorze szaf. Ocena wiarygodności: średnia (zrzuty są, autentyczności nikt niezależnie nie potwierdził).
Źródła: [Cybernews](https://cybernews.com/security/nvidia-confidential-data-stolen-inc-ransom/), [TechRadar](https://techradar.com/pro/security/nvidia-reportedly-hit-by-another-data-breach-but-its-bosses-apparently-arent-that-bothered)

## Raport AI-ML

### Biznes

#### Rynek wynajmu GPU się rozwarstwia: Musk – duże spójne bloki drożeją, poniżej ok. 5 000 GPU tanieją; SemiAnalysis – B300/GB300 −10% m/m w listopadzie (05.12)
Musk odpowiedział 05.12 na X na wpis SemiAnalysis. Napisał, że ceny wynajmu dużych, dobrze usieciowionych bloków rosną „znacząco”, a bloków poniżej ok. 5 000 GPU spadają. Dodał, że SpaceX „desperacko” chce wynająć moc do inferencji Groka, żeby niewynajęty Colossus 2 przeznaczyć na trening. SemiAnalysis podaje, że stawki kontraktowe B300/GB300 spadły w listopadzie o 10% m/m. Dla wielu kontraktów to pierwszy spadek. Firma tłumaczy go podażą, a nie słabszym popytem: przez większość 2026 r. kontrakty krótsze niż 3 lata praktycznie nie działały, bo nowa podaż szła do 5-letnich umów z labami i hyperscalerami. Na 2027 r. SemiAnalysis wskazuje nową podaż krótkoterminową: ponad 600 MW z programów AICP Nvidii, 3 GW, które SpaceX chce sprzedawać na rynku krótkoterminowym, i ok. 300 MW wcześniej wynajętych klientom z Chin, którzy po regule BIS potrzebują nowych najemców.

**Analiza:** Cena zależy od topologii, nie od samego GPU. Premię ma spójna domena NVLink/IB na tysiące GPU, potrzebna do treningu. Małe klastry konkurują z inferencją, gdzie sieć jest mniej krytyczna. Dla capacity planningu to argument za kontraktowaniem inferencji krótkoterminowo i na spocie w 2027 r. (spadki cen), a treningu wcześnie i z gwarancją topologii (rail-optimized fabric, jeden blok scheduler-owy). Ryzyko: ok. 300 MW zwolnionych przez najemców z Chin plus 3 GW SpaceX może obniżyć stawki szybciej, niż zakładają modele finansowe neocloudów z krótszymi kontraktami. Failure mode przy zakupie taniego „bloku” to rozproszone węzły bez gwarancji bisection bandwidth.
Źródła: [Investing.com](https://investing.com/news/stock-market-news/musk-says-large-ai-chip-rental-prices-are-rising-as-smallcluster-rates-fall-5069000), [Latent Space / AINews](https://latent.space/p/ainews-anthropic-joins-openai-and-mai-to-shows-its-pretraining-curve/)

### Technologia

#### Anthropic publikuje krzywą straty pretreningu od Claude 1 do trzech niewydanych modeli wewnętrznych; „większość modeli Claude z 2026 r. poniżej 1e26 FLOP” (04.12)
Jared Kaplan opublikował wykres straty pretreningu od Claude 1 do trzech niewydanych modeli wewnętrznych, po podobnych wykresach OpenAI i MAI. Opublikowano esej i wykresy, bez wag i kodu. Krzywe nie są porównywalne liczbowo z OpenAI, bo Anthropic liczy stratę na własnym zbiorze. Anthropic twierdzi, że strata to słaby wskaźnik tempa postępu: Sonnet 3.5, 3.6 i 3.7 miały niemal identyczną stratę pretreningu, a w indeksie ECI wyniki rosły 130 → 133 → 140, czyli zysk dał post-training. Firma podaje też, że większość modeli Claude wydanych w 2026 r., także frontierowych, trenowano poniżej 1e26 FLOP. Popiera objęcie regulacją modeli dużych deweloperów od 1e25 FLOP. Wartości ECI dla modeli wewnętrznych krążące w sieci są odczytami komentatorów, nie danymi Anthropic.

**Analiza:** Dla planowania mocy to sygnał, że koszt frontiera przesuwa się z jednego dużego pretreningu na post-training i RL, czyli na rollouty z dużym udziałem inferencji. Klastry treningowe muszą więc dobrze obsługiwać mieszankę generacji i treningu (dezagregacja, szybka wymiana wag, spójność logprobs). Stwierdzenie „<1e26 FLOP” wraz z przesunięciem pretreningu na styczeń (rejestr 02.12) oznacza, że progi regulacyjne oparte na FLOP mogą nie objąć najmocniejszych modeli. Wymagania compliance (SB 53, AI Act GPAI) mogą się więc przenieść na kryteria możliwości modelu, które trudniej audytować.
Źródła: [Latent Space / AINews](https://latent.space/p/ainews-anthropic-joins-openai-and-mai-to-shows-its-pretraining-curve/), [AlphaSignal](https://alphasignal.ai/news/anthropic-challenges-openai-s-loss-based-safety-cap-with-claude-training-data)

## euro neocloud

### Nebius

#### Pozew zbiorowy w New Jersey (Vineland): Nebius, Microsoft i DataOne pozwani za hałas z ok. 62 generatorów gazowych; NJDEP nałożył na DataOne ponad 1 mln USD kary (02–03.12)
**Fakty:** Około 02.12 trzech mieszkańców Vineland złożyło w sądzie federalnym (D.N.J.) pozew zbiorowy przeciw DataOne, Nebius i Microsoftowi. Zarzuty: nuisance, zaniedbanie, naruszenie lokalnych norm hałasu. Proponowana klasa liczy ponad 10 000 osób z Vineland i Millville (od 07.2025), sąd jej nie certyfikował. Kampus ma 106 akrów i halę 129 tys. ft², zasilaną przez ok. 62 generatory gazowe. Stanowy NJDEP uznał generatory za działające bez pozwoleń i nałożył na DataOne karę ok. 1,07 mln USD. DataOne twierdzi, że generatory są tymczasowe i zastąpią je ogniwa paliwowe. Nebius ma tu od 09.2025 pięcioletni kontrakt na dedykowaną moc GPU dla Microsoftu, dostarczaną w transzach. Według AINews dostawa mocy przesunęła się na 2Q27 (informacja niepotwierdzona źródłem pierwotnym).

**Ocena analityczna:**
- *Wykryte sygnały ostrzegawcze:* Site behind-the-meter bez pozwoleń środowiskowych to ryzyko nakazu ograniczenia pracy generatorów, które dziś są jedynym źródłem zasilania. Dochodzi poślizg transz, przy których Nebius rozpoznaje przychód z kontraktu Microsoft. To kolejny przypadek zależności od zewnętrznego dewelopera (rejestr 18.11). TrendForce (04.12) zakłada, że Nebius utrzyma capex 2027 na poziomie 2026 dzięki przedpłatom, co nie zgadza się z guidance spółki (40–45 mld USD w 2027 r. wobec ok. 27 mld USD w 2026 r.). Rozbieżność do wyjaśnienia.
- *Ocena ryzyka:* **Średnie.** Pozew cywilny sam nie zatrzyma site’u. Wymuszenie przejścia na ogniwa paliwowe (dostępność Bloom, rejestr 27.11–05.12) i ewentualne ograniczenia godzin pracy mogą jednak przesunąć przychody o kwartały w roku, w którym Nebius finansuje capex przedpłatami.
- Linki: [NJ Monitor](https://newjerseymonitor.com/2026/12/03/vineland-data-center-lawsuit/), [Philadelphia Inquirer](https://www.inquirer.com/south-jersey/dataone-microsoft-nebius-vineland-data-center-ai-lawsuit-20261202.html), [Tom’s Hardware](https://www.tomshardware.com/tech-industry/data-centers/microsoft-backed-ai-data-center-faces-multiple-complaints-from-community-issues-range-from-unpermitted-gas-turbines-to-illegal-construction-and-noise-pollution), [TrendForce](https://www.trendforce.com/presscenter/news/20261204-13338.html)

## AI for networking

#### AIOps-2026-Benchmark: 1,2 mld wierszy telemetrii i 737 etykiet awarii z 8-site’owego testbedu IPv6 (aktualizacja 02.12)
Na GitHubie opublikowano zbiór do detekcji, klasyfikacji i lokalizacji root cause awarii sieci. Testbed obejmuje 8 lokalizacji w Chinach (m.in. Uniwersytet Pekiński) i 72 urządzenia. Routing: OSPFv3 wewnątrz lokalizacji, eBGP IPv6 między nimi. Telemetria hostów, interfejsów, routingu i NetFlow z 32 routerów brzegowych i rdzeniowych. Dane pochodzą z trzech faz (08–10.2026): 72 archiwa, 16,2 GB skompresowane i 233,7 GB po rozpakowaniu. 737 etykiet (JSONL) ma przedział czasu, element źródłowy i kategorię: 34 pary kategorii i podkategorii w pięciu grupach (link, firewall, zasoby, routing, usługi).

**Analiza:** Brak publicznych, oznaczonych danych z sieci multi-domain to główna przeszkoda dla porównywalnej oceny modeli AIOps. Większość prac testuje się na danych zamkniętych lub syntetycznych. Ograniczenia: nie ma gNMI, syslogu ani SRv6, a sieć ma skalę laboratorium (72 urządzenia), więc wyniki nie przełożą się wprost na fabric DC z tysiącami przełączników i telemetrią streamingową w sekundach. Repozytorium nie podaje licencji ani instytucji, co blokuje użycie komercyjne. Praktyczne zastosowanie to benchmark wewnętrzny dla agentów RCA (np. porównanie LLM z regułami) przed testem na własnej telemetrii.
Źródło: [GitHub – AIOps-2026-Benchmark](https://github.com/RyanQT7/AIOps-2026-Benchmark)

## Ryzyka rynku AI/GPU

#### TrendForce tnie wzrost dostaw serwerów AI na 2027 r. z 36% do ok. 30%, a na 2028 r. zakłada ok. 10%; capex 9 największych CSP 2027 obniżony do ok. 1,46 bln USD (04.12)
TrendForce obniżył prognozę wzrostu dostaw serwerów AI w 2027 r. z 36% do ok. 30% r/r. Na 2028 r. zakłada ok. 10%, a powrót do stabilnego wzrostu w 2029 r. Dostawy akceleratorów GPU w 2027 r. mają wzrosnąć o ok. 30%. ASIC czterech największych CSP z USA mają wzrosnąć o 85% (Google pierwszy, AWS drugi), a czterech chińskich o ponad 66%. Przyczyny według TrendForce: reguły BIS (zakaz tranzytu przez kraje trzecie i leasingu mocy, najmocniej uderzają w neocloudy w Azji Wschodniej i Płd.-Wsch.), doniesienia o wstrzymaniu przez Nvidię dostaw serwerów do Azji Płd.-Wsch. do czasu zgód, ryzyko spowolnienia budowy DC po wyborach połówkowych (od 2028 r., możliwie od 2H27) oraz niedobory GPU, CPU i podłoży, przez które brakuje kompletnych zestawów do montażu. Capex 9 największych CSP na 2027 r. obniżono do ok. 1,46 bln USD (+55%), na 2028 r. prognoza to ok. 1,67 bln USD. Oracle ma mocniej ciąć capex, a Microsoft część wydatków przenosi na leasing mocy (opex). Mniejsze neocloudy bez finansowania są narażone na cięcia.

**Analiza:** To pierwsza duża firma analityczna, która w liczbach pokazuje wpływ reguły BIS z 19.11 i wstrzymanych dostaw do Azji na łańcuch ODM. Podwójny sygnał: popyt na rok 2027 jest wciąż wysoki (+30%), ale 2028 r. z +10% oznacza wyraźne spowolnienie po fazie budowy. Przejście Microsoftu na leasing przenosi ryzyko bilansowe na neocloudy i deweloperów. Lepiej wypadają ci, którzy mają kontrakty z hyperscalerami i przedpłaty, gorzej mniejsze podmioty. Przy ASIC +85% wobec GPU +30% maleje siła negocjacyjna Nvidii w 2027 r. To pośrednio obniża wartość odsprzedaży i zabezpieczeń starszych GPU w kredytach ABS.
Źródła: [TrendForce](https://www.trendforce.com/presscenter/news/20261204-13338.html), [456X Research](https://456xresearch.substack.com/p/openai-revenue-reportedly-trails)

#### Nowa podaż krótkoterminowa na 2027 r.: ponad 600 MW (AICP Nvidii) + 3 GW (SpaceX) + ok. 300 MW po najemcach z Chin – pierwsze spadki stawek B300/GB300 (05.12)
(Fakty w sekcji AI-ML.) Z perspektywy ryzyka: przez 2026 r. stawki trzymały się, bo krótkoterminowej podaży prawie nie było. Pojawienie się ok. 4 GW mocy z krótszymi kontraktami w 2027 r. obniży stawki spot i 1–2-letnie. To najbardziej zaszkodzi neocloudom finansującym GPU długiem z założeniem stałego przychodu na GPUh. Ryzyko to rozjazd między zapadalnością długu (5–6 lat) a krótszymi kontraktami najemców w segmencie poniżej 5 000 GPU. Wskaźnik do śledzenia: comiesięczne zmiany stawek B300/GB300 i H200 w danych SemiAnalysis i Ornn.
Źródło: [Investing.com](https://investing.com/news/stock-market-news/musk-says-large-ai-chip-rental-prices-are-rising-as-smallcluster-rates-fall-5069000)

## Newsletters summary

#### The Business Engineer – „This Week in the AI Supercycle: The Hidden Intelligence Frontier” (05.12)
Autor stawia tezę o „luce governance”. Laby publicznie przyznają, że mają coraz mocniejsze modele wewnętrzne (krzywe straty Anthropic i OpenAI z niewydanymi modelami), ale ich dostępność komercyjna przestaje być oczywista. Powstają dwa frontiery: komercyjny, na którym budują firmy, i wewnętrzny, na którym laby przyspieszają własne badania. Autor łączy to ze sporem o rozkład marż: Nvidia zyskuje na tanich, wymiennych modelach open-weight, a laby frontierowe na utrzymaniu przewagi i ograniczaniu dostępu. Ocenia, że Nvidia wchodzi w 2027 r. „ze związaną nogą” (sprawa Huanga) i że zachodni ekosystem open-weight urośnie mniej niż zakładano, w odróżnieniu od Chin.

**Analiza:** Dla architekta wniosek praktyczny: plan oparty na „następnym modelu frontierowym z API” jest mniej pewny niż rok temu. Modele mogą trafiać do klientów z opóźnieniem, w ograniczonej wersji lub tylko przez wybrane kanały (AWS AI Factories on-prem, rejestr 03–04.12). To argument za warstwą abstrakcji modelu (router, ewaluacje, możliwość zmiany dostawcy) i za utrzymaniem kompetencji w modelach open-weight, głównie chińskich, z ryzykiem regulacyjnym po stronie USA. Teza jest interpretacją autora, nie danymi.
Link: [businessengineer.ai](https://businessengineer.ai/p/this-week-in-the-ai-supercycle-the-f9f)

## Implikacje praktyczne

1. **Łańcuchy certyfikatów jako ryzyko wdrożeniowe na Q1 2027:** termin Chrome (15.03.2027) to pierwszy z serii terminów PQC. Warto zbudować automatyczną inwentaryzację łańcuchów (CT + skan wewnętrzny) i usunąć pinning do konkretnych intermediates w aplikacjach i mTLS. W horyzoncie 3–5 lat ta sama infrastruktura obsłuży przejście na MTC i certyfikaty ML-DSA, które mają inną wielkość i inne zachowanie w handshake.
2. **Kontraktowanie GPU według topologii, nie liczby kart:** rynek się rozwarstwia (duże bloki drożeją, małe tanieją), więc inferencję warto przesunąć na krótsze kontrakty i spot w 2027 r., a trening zabezpieczyć umowami z gwarancją domeny sieciowej (bisection, jeden fabric). Ryzyko: kontrakty wieloletnie podpisane dziś na małe klastry po cenach z 2026 r. mogą być wyraźnie powyżej rynku w 2027 r.
3. **Zasilanie behind-the-meter jako ryzyko regulacyjne:** przypadek Vineland pokazuje, że tymczasowe generatory gazowe bez pozwoleń mogą zatrzymać przychody. Due diligence lokalizacji kolokacyjnych dla AI powinno obejmować status pozwoleń emisyjnych i hałasowych oraz plan przejścia na zasilanie docelowe, nie tylko termin oddania mocy.
4. **Planowanie mocy pod post-training, nie pod pretrening:** jeśli frontier powstaje poniżej 1e26 FLOP, a zyski daje RL/post-training, w ciągu 3–5 lat klastry treningowe będą obciążeniem mieszanym (generacja + trening). Sieć, pamięć KV i harmonogram muszą obsługiwać szybkie przełączanie wag i duże ilości rolloutów.
5. **Łańcuch dostaw sprzętu jako powierzchnia ataku:** wycieki BOM i CAD od ODM (Foxconn, Ingrasys) zwiększają ryzyko podróbek i ataków na firmware. Warto wymagać HBOM/SBOM i weryfikacji firmware przy odbiorze szaf.

## Trend tygodnia

Tydzień przesunął uwagę z pytania, czy popyt na AI jest prawdziwy, na pytanie, kto poniesie ryzyko jego zmienności. Prognozy (TrendForce) nadal zakładają wysoki wzrost w 2027 r., ale z wyraźnym spowolnieniem w 2028 r. i z ASIC hyperscalerów rosnącymi szybciej niż GPU. Hyperscalerzy przenoszą część ryzyka na neocloudy i deweloperów przez leasing (Microsoft), a neocloudy na klientów przez przedpłaty (Nebius) i na rynek długu przez kredyty zabezpieczone kontraktami (CoreWeave). Jednocześnie rynek wynajmu GPU się rozwarstwia: premię ma topologia dużych bloków, a pojedyncze karty w małych klastrach zaczynają tanieć wraz z nową podażą na 2027 r. Pod spodem działa ryzyko regulacyjne na trzech poziomach: eksport (BIS), kryptografia (P-256, PQC) i lokalne pozwolenia energetyczne (Vineland). Na poziomie modeli laby ujawniają, że ich najlepsze modele są wewnętrzne, a frontier powstaje coraz mniejszym budżetem pretreningu. To osłabia regulację opartą na FLOP i utrudnia prognozowanie popytu na trening.

## To obserwować

1. **Comiesięczne stawki B300/GB300 i H200** (SemiAnalysis, Ornn) – czy spadek −10% m/m z listopada utrzyma się w grudniu i styczniu.
2. **Lista CA z kluczami P-256 w logach CT i komunikaty Google Trust Services, Sectigo i Amazon** o wymianie intermediates przed 15.03.2027.
3. **Sprawa Vineland:** decyzje NJDEP ws. generatorów, terminy transz Nebius dla Microsoftu i komentarz Nebius w raporcie za Q4.
4. **Kolejne rewizje TrendForce i Counterpoint** prognoz serwerów AI 2027–2028 oraz status wstrzymania dostaw Nvidii do Azji Płd.-Wsch.
5. **Reakcja Nvidii na roszczenia INC Ransom** (termin ok. 24.12) i ewentualne potwierdzenie przez Ingrasys/Foxconn.
