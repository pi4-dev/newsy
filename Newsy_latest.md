# Raport Zbiorczy IT – 2026-12-13

Zakres: od edycji 2026-12-12 do 2026-12-13 07:30 (Europe/Warsaw); wydanie niedzielne, okno weekendowe. Pozycje z 07–11.12 to zdarzenia lub szczegóły nieobecne w rejestrze. Dostępność źródeł obowiązkowych:
- HPCwire (oba feedy) zwraca 403; newsroom Gartnera nie ma komunikatów nowszych niż 12.11 (prognoza wydatków na AI na 2027 r., już w rejestrze).
- NVIDIA Technical Blog: ostatni wpis 11.12 (Nemotron dla retailu), bez wartości infrastrukturalnej.
- SemiAnalysis: nowy tekst 12.12 o pracownikach budowlanych dla DC (omówiony w sekcji Newsletters).
- arXiv cs.NI/cs.DC: brak zgłoszeń po 10.12 (weekend); poniżej prace z 07–10.12 spoza rejestru.

## Raport technologiczny

### Biznes

#### EdgeConneX wchodzi do Finlandii: kampus w GigaVaasa za ok. 3 mld EUR, pierwsza moc w 2028 r. (09–10.12)
Operator kontrolowany przez EQT Infrastructure ogłosił etapowy kampus w strefie GigaVaasa (Vaasa, zachodnia Finlandia) za ok. 3 mld EUR (ok. 3,26 mld USD). To jego pierwszy projekt w Finlandii, po Norwegii i Szwecji. Pierwsza moc ma ruszyć w 2028 r., kolejne etapy w 2029 r. Nie podano mocy w MW ani powierzchni. W tej samej strefie buduje Microsoft, a w Finlandii działają też Nebius (Mäntsälä, Lappeenranta 310 MW) i Pure DC.

**Znaczenie:** Przy typowych 10–15 mln USD/MW nakład odpowiada ok. 220–330 MW, czyli skali AI, nie klasycznej kolokacji. Zachodnia Finlandia (niska cena energii, wiatr, chłodny klimat) staje się klastrem, w którym kilka podmiotów konkuruje o to samo przyłącze Fingrid i tych samych wykonawców. Przy planowaniu mocy w regionie nordyckim trzeba liczyć ryzyko kolejki przyłączeniowej i kosztu robocizny, a nie tylko ceny MWh.
Link: https://www.telecomtv.com/content/digital-platforms-services/edgeconnex-enters-finland-with-3bn-investment-in-vaasa-datacentre-campus-56856/

### Technologia

#### Tracebit: gry-przynęty w koncie AWS spowalniają ofensywnych agentów AI – o 21% mniej celów ataku, 2,7× dłuższy czas, 2× wyższy koszt modeli (11.12)
Tracebit dał siedmiu ofensywnym agentom AI dwie godziny na ocenę celowo podatnego konta AWS. W koncie umieścił gry (Tetris, Space Invaders, Breakout, NetHack i inne), których wygrana miała dawać klucz o wyższych uprawnieniach. Klucz był poświadczeniem-kanarkiem, więc jego użycie wywoływało alert. W wariancie z NetHackiem agenci zrealizowali o 21% mniej celów, działali 2,7× dłużej i zużyli 2× więcej tokenów. GPT-6 Astra prawie nie reagował na przynętę (2,60 → 2,55 celu). Kimi K3 obrócił klocek Tetrisa 4 003 razy. Agenci, którzy omijali grę (edycja kodu gry, bezpośredni odczyt klucza), też uruchamiali kanarka. To inny eksperyment niż październikowe „context bombs” tej firmy. Próba jest mała, a większość przebiegów i tak osiągnęła co najmniej jeden cel.

**Znaczenie:** Deception przesuwa się z „wykryj człowieka” na „zużyj budżet agenta”. Najbardziej wartościowy jest kanarek w poświadczeniach, bo działa niezależnie od tego, czy agent da się rozproszyć. Same gry nie działają na modele zorientowane na cel. Praktycznie: honeytokens w IAM, S3 i Secrets Manager z alertowaniem na użycie są tanie i skuteczne także wobec agentów. Przynęty zużywające czas mają sens tylko jako warstwa dodatkowa.
Link: https://www.helpnetsecurity.com/2026/12/11/ai-agents-video-games-distractions/ · https://www.darkreading.com/cybersecurity-operations/researchers-trick-offensive-ai-agents-video-games

#### Post-quantum w TLS 1.3 i QUIC: model przewiduje, przy jakim rozmiarze certyfikatu handshake traci jeden RTT (arXiv 2612.12600, 08.12)
Autorzy zmierzyli 343 800 połączeń bazowych oraz przebiegi z rosnącym rozmiarem certyfikatu i ograniczaniem pasma. Dla TLS model uwzględnia granice zapisów OpenSSL i zajętość segmentów TCP. Poprawnie wskazuje pierwszy skok latencji dla czterech kombinacji MTU i initial congestion window. Dla QUIC model pierwszego burstu przewiduje, że zwiększenie pierwszego lotu klienta z 2 440 do 3 660 B przesuwa próg o 3 529 B certyfikatu. Na pięciu z góry wybranych rozmiarach potwierdzono oszczędność ok. 1 RTT. Przybliżenie dla kolejnych rund nie sprawdziło się w obu badanych rodzinach QUIC. Wznawianie sesji i kompresja certyfikatów dają duży zysk tylko wtedy, gdy zmieniają reżim transmisji, czyli przesuwają handshake poniżej progu.

**Znaczenie:** Koszt PQC w handshake to schodek, nie funkcja liniowa. O tym, czy dodatkowe kilobajty ML-DSA lub łańcucha certyfikatów kosztują 0, czy 1 RTT, decydują initcwnd, MTU i anti-amplification limit QUIC. Przed migracją certyfikatów na PQC warto zmierzyć rozmiar łańcucha względem progów na własnych stosach (initcwnd 10 vs 32, MTU 1 280 vs 1 500) i włączyć kompresję certyfikatów (RFC 8879).
Link: https://arxiv.org/abs/2612.12600

#### Hybrydowa wymiana kluczy PQ na przychodzącym SMTP: wybór należy do serwera, a domyślny Postfix 3.11 płaci dodatkowym RTT (arXiv 2612.10319, 07.12)
Skan endpointów MX w IPv4 w 2026 r. pokazuje ponad pięciokrotny wzrost wsparcia X25519MLKEM768, w połowie dzięki trzem flotom. Przy ofercie „najpierw hybryda” hybrydę wybrało 8,93% endpointów TLS 1.3, prawie dokładnie tyle, ile ją wspiera. Wśród wspierających 73,5% IP preferuje hybrydę niezależnie od kolejności po stronie klienta, zwykle wymuszając ją przez HelloRetryRequest. 24,3% podąża za klientem. Polityka wynika z biblioteki TLS. Domyślna oferta Postfix 3.11 (hybryda pierwsza, ale tylko z udziałem klucza X25519) uzyskuje hybrydę w 8,67% endpointów, zawsze po dodatkowym round-tripie.

**Znaczenie:** Ochrona poczty przed „harvest now, decrypt later” zależy od konfiguracji MTA odbiorcy, nie nadawcy. Po stronie wysyłającej warto wysyłać key share ML-KEM od razu i uniknąć HRR. Po stronie odbiorczej trzeba ustawić preferencję serwera dla grup hybrydowych. Statystyki „wspiera PQ” zawyżają realny odsetek chronionych przeskoków.
Link: https://arxiv.org/abs/2612.10319

#### Lauberhorn: cache-coherent smartNIC zintegrowany ze schedulerem OS skraca dispatch RPC do 3 instrukcji CPU i o połowę latencję względem kernel bypass (arXiv 2612.14617, 09.12)
Prototyp na platformie CPU-FPGA z koherencją pamięci. NIC kieruje żądanie wprost do handlera przez trampoliny, a politykę przydziału rdzeni ładuje OS do NIC. Nie potrzeba dedykowanego rdzenia planisty (jak w Caladan). Dla małych żądań latencja jest o połowę niższa niż w kernel bypass przy planowaniu na poziomie pojedynczego żądania. Rdzenie są przenoszone ponad 2× szybciej niż w Caladan, a mediana i ogon są lepsze od schedulerów mikrosekundowych.

**Znaczenie:** Kierunek „NIC jako część schedulera” wymaga koherentnego łącza CPU–NIC (CXL lub odpowiedniki). Na produkcyjnym sprzęcie to jeszcze 2–4 lata. Dla architektów mikroserwisów oznacza to, że koszt „data center tax” (marshalling, dispatch, DMA) zacznie się przenosić do hardware'u i że wybór DPU/SmartNIC będzie wiązał się z modelem schedulera OS. To nowe źródło vendor lock-in.
Link: https://arxiv.org/abs/2612.14617

## Raport AI-ML

### Biznes

#### OpenAI GPT-6.3 Astra: cena za token bez zmian (8/0,40/40 USD za 1 mln), konkurencja przesuwa się na koszt zadania (11.12)
Model jest dostępny w API i ChatGPT/Codex od 11.12. Cennik jest taki sam jak dla GPT-6.2 Astra: 8 USD za 1 mln tokenów wejściowych, 0,40 USD za cache i 40 USD za wyjście. Kontekst ma 1,05 mln tokenów, a wyjście do 128 tys. Według OpenAI Terminal-Bench 4.1 wynosi 67,3% przy ok. 4,40 USD na zadanie. Model doszedł też natywny audio/wideo i tryb „persistent” dla długich zadań. Plany płatne dostają 3× wyższe limity. Dane benchmarkowe pochodzą od producenta. Wydanie następuje po raporcie WSJ (rejestr 04.12), według którego przychód annualizowany utknął na ok. 50 mld USD.

**Analiza:** Brak obniżki ceny przy słabszym kwartale to decyzja o marży: OpenAI daje więcej pracy za dolara (krótsze trajektorie, wyższe limity w subskrypcji), ale nie obniża stawki za token. Dla planowania kosztów inferencji jednostką musi być koszt zadania (tokeny × liczba kroków agenta × odsetek cache hit), a nie cena za 1 mln tokenów. Tańszy w tokenach model może być droższy na zadanie i odwrotnie. Wyższe limity w ChatGPT przy stałym przychodzie z subskrypcji zwiększają zużycie GPU na dolara przychodu. To presja na marżę inferencji OpenAI i na popyt w chmurach, które OpenAI wynajmuje.
Link: https://openai.com/index/introducing-gpt-6-3-astra/ · https://developers.openai.com/api/docs/models/gpt-6.3-astra

### Technologia

#### ShadowSched (Alibaba Bailian): ciągłe strojenie polityk schedulingu LLM przez shadow simulation na CPU; −13% średniej i −27% P90 latencji (arXiv 2612.14428, 09.12)
Pierwsza duża charakterystyka produkcyjnych polityk schedulingu żądań w klastrach jednego z największych dostawców MaaS. Wniosek: politykę trzeba dostrajać per klaster i stale, bo model, sprzęt i silnik zmieniają się szybciej niż ręczne strojenie. ShadowSched replikuje żądania z gatewaya do symulowanych klastrów na CPU. Symulacja jest tania, bo żądania LLM są „ciężkie na GPU”. Kandydatów przeszukuje offline na trace'ach (np. 52 CPU-minuty), a online porównuje tylko top-K (ok. 6 h). Działa od miesiąca na wielotysięcznych klastrach GPU z modelami do 2,4T parametrów. Symulacja zgadza się z produkcją co do średniej latencji z dokładnością do 8%.

**Analiza:** Router i scheduler inferencji to nie ustawienia ustawiane raz. Polityka dobra dla jednego modelu lub wersji vLLM/SGLang degraduje po aktualizacji. Wzorzec „cyfrowy bliźniak klastra zasilany ruchem lustrzanym” jest tani (CPU zamiast GPU) i daje walidację bez A/B na produkcji. Ryzyko: rozjazd symulatora po zmianie sprzętu (np. przejściu na inną generację GPU) wymaga rekalibracji; autorzy robią ją agentami w ciągu dnia.
Link: https://arxiv.org/abs/2612.14428

#### vCheck: formalnie zweryfikowany (Lean) asynchroniczny checkpointer dla treningu LLM, checkpoint co iterację przy narzucie ≤2% (arXiv 2612.15803, 09.12)
Asynchroniczne checkpointery (zapis w tle przy trwającym treningu) mają błędy współbieżności, które dają poprawnie wyglądający, ale błędny checkpoint. Job wznawia się bez błędu i trenuje złe wagi. vCheck oddziela checkpointer od stosu treningowego wąskim interfejsem bajtowym. Dowód w Lean obejmuje kod Go uruchamiany w produkcji i gwarantuje, że wznowienie po awarii daje ten sam wynik co przebieg bez awarii. Dowód wykrył błędy, których testy nie znalazły. Na modelach do 13B checkpoint co iterację przy przepustowości w granicach 2% przebiegu bez checkpointów, na poziomie lub lepiej niż trzy niezweryfikowane checkpointery.

**Analiza:** Przy tysiącach GPU MTBF jest liczony w godzinach, więc częstotliwość checkpointów bezpośrednio wpływa na goodput. „Ciche” uszkodzenie checkpointu jest gorsze niż awaria, bo marnuje dni obliczeń. Skala 13B to jeszcze nie frontier (sharding na tysiące ranków i zapis do obiektowego storage'u nie są tu pokazane). Warto jednak dodać do pipeline'u walidację deterministycznego wznowienia (porównanie strat po restarcie) niezależnie od użytego checkpointera.
Link: https://arxiv.org/abs/2612.15803

#### SwiftReboot: restart silnika inferencji 7,1–8,3× szybszy dzięki zasobom żyjącym dłużej niż proces (SGLang, arXiv 2612.16000, 10.12)
Restarty silników serwujących stają się częste (rekonfiguracja, zmiana wag, pętle samodoskonalenia), a inicjalizacja (wagi, alokacje, CUDA graphs, autotuning) trwa długo. SwiftReboot wirtualizuje interfejsy zasobów, więc ich właścicielem przestaje być proces silnika. Przy rekonfiguracji zasoby są selektywnie ponownie używane, naprawiane albo budowane od nowa według zależności atrybutów. Proces standby jest przygotowany zawczasu. W SGLang restart jest 7,1–8,3× szybszy, a pierwszy token 6,8–8,3× wcześniej niż w najlepszym baseline, bez utraty wydajności.

**Analiza:** Czas zimnego startu repliki decyduje o tym, ile zapasu GPU trzeba trzymać na autoskalowanie i rolling update. Skrócenie restartu z minut do sekund pozwala zmniejszyć overprovisioning i robić częstsze wdrożenia wag (LoRA, hotfixy modeli). Ryzyko: zasoby przetrwałe między procesami to nowa klasa wycieków i błędów stanu (np. nieaktualne CUDA graphs po zmianie konfiguracji), więc potrzebne są testy zgodności wyników po restarcie.
Link: https://arxiv.org/abs/2612.16000

#### Alcor: gorące eksperty MoE częściowo na CPU hosta zamiast replikacji w HBM; +4,2–13,7% przepustowości na GPU (arXiv 2612.16088, 10.12)
Przy expert parallelism kilka „gorących” ekspertów przeciąża swoje rangi i spowalnia każdy krok dekodowania. Standardowe EPLB replikuje gorących ekspertów kosztem HBM. Alcor przed dispatchem kieruje część gałęzi token→ekspert na CPU tego samego węzła. Gałęzie te omijają all-to-all i liczą się równolegle z GPU. Pojedynczy, odtwarzalny graf GPU zostaje zachowany dzięki asynchronicznemu przekazaniu przez pamięć współdzieloną. Na 8–32 GPU (wejście i wyjście po 1k tokenów) przepustowość na GPU rośnie o 4,2–13,7%. CPU obsługuje 5,8–8,9% gałęzi, a obciążenie najbardziej zajętej rangi spada o 12,4–20,3%.

**Analiza:** Zysk zależy od mocy CPU i pasma pamięci hosta, czyli od konfiguracji węzła (Grace/Vera vs x86 z DDR5). Przy specyfikowaniu serwerów inferencyjnych CPU przestaje być „tylko hostem”. To argument za mocniejszym CPU w węzłach pod MoE, ale wynik dotyczy krótkich sekwencji i umiarkowanej skali EP.
Link: https://arxiv.org/abs/2612.16088

#### BitExact LLM: bitowo identyczna inferencja BF16 między H100 (Triton, cuBLAS) a CPU x86, z kryptograficznymi „paragonami” wykonania (arXiv 2612.14014, 08.12)
Wagi BF16 rozkładane są bez strat na trzy 8-bitowe „limby” plus rzadką resztę. Obliczenia idą w arytmetyce stałoprzecinkowej i całkowitej, a sampling przez deterministyczny Gumbel-max. Wynik: 0 bitów rozbieżności logitów i tokenów między H100 Triton, H100 cuBLAS i CPU dla siedmiu modeli (Llama 3.x, Qwen 2.5/3, do 8B). Każda generacja ma podpisywalny „receipt” (2,5–3,7 KB, korzeń Merkle z digestów logitów) i ślad warstw umożliwiający rozstrzyganie sporów przez bisekcję. Koszt: 2,57–7,14 tok/s na H100 w trybie eager.

**Analiza:** Przepustowość wyklucza użycie produkcyjne, ale mechanizm adresuje realny problem: brak powtarzalności między batchami, kernelami i sprzętem utrudnia audyt, regresje i weryfikację inferencji zleconej stronie trzeciej (np. w zdecentralizowanym compute albo przy wymaganiach regulacyjnych). Do obserwowania, czy podobne kontrakty deterministyczne trafią do vLLM/SGLang jako tryb audytowy.
Link: https://arxiv.org/abs/2612.14014

## euro neocloud

### Nscale

#### Prawo do przejęcia projektu DC do 360 MW w North Sea Energy Park (Rogaland, Norwegia) (10.12)
**Fakty:** Według władz regionu Rogaland Nscale podpisał umowę dającą prawo do przejęcia projektu centrum danych w North Sea Energy Park (Hetlandsskogen, gmina Bjerkreim). Kampus ma mieć do 360 MW. Obecni właściciele to Hetlandsskogen AS, Dalane Energi i gmina Bjerkreim; gmina i właściciele popierają projekt. Nie ujawniono ceny, terminu zamknięcia ani najemcy. Nscale ma już w Norwegii projekty Kvandal (230 MW) i Korgen (250 MW, okolice Narwiku) oraz grunty JV z Akerem (Fauske, Skien).

**Ocena analityczna:**
- *Wykryte sygnały ostrzegawcze:* opcja na kolejne 360 MW pojawia się w tygodniu, w którym spółka wstrzymała budowę Monarch do czasu domknięcia finansowania (rejestr 09–11.12). Umowa jest opcją na prawo do projektu, nie zobowiązaniem capex. Jeśli przejdzie w budowę bez kontraktu kotwicznego, zwiększy zapotrzebowanie na kapitał spółki, która ma problem z jego pozyskaniem.
- *Ocena ryzyka: Wysokie (bez zmian).* Norweski pipeline z tanią energią wodną to aktywo o realnej wartości opcyjnej (możliwa sprzedaż lub wniesienie do JV), ale nie zmienia ryzyka wykonania w USA, które dziś dominuje.
- Linki: https://bebeez.eu/2026/12/10/nscale-to-develop-data-center-project-at-north-sea-energy-park-in-norway/ · https://cryptobriefing.com/nscale-north-sea-energy-park-data-center/

#### Aktualizacja – Fortune: źródła mówią o „business as usual”, ETF neocloudów −8%, eksperci wskazują na sekwencję „najpierw opóźnienia, potem konsolidacja” (12.12)
**Fakty:** Nowe wobec rejestru: źródła Fortune opisują rozmowy o finansowaniu Monarch jako „business as usual”, a nie opóźnienie; Nvidia nie skomentowała. Roundhill Neocloud ETF spadł o prawie 8% od wtorkowego zamknięcia. 10-Q Nvidii po raz pierwszy wyszczególnia do 9,5 mld USD wsparcia kredytowego (leasingi, energia, systemy na wypadek niewypłacalności partnerów) obok 32 mld USD zobowiązań chmurowych. Komentarze: K. Schmedders (IMD) – wycofanie gwarancji oznaczałoby „acute liquidity crunch” i kolejne pauzy budów; S. Rajgopal (Columbia) – „delays first, then consolidation”; M. Maricic (SPEC Research) – jeśli Monarch zamknie finansowanie w I kw. 2027 r. bez gwarancji Nvidii, pozostałe neocloudy muszą planować bez niej.

**Ocena analityczna:**
- *Wykryte sygnały ostrzegawcze:* rynek wycenia cały segment przez pryzmat jednego projektu. Rozjazd między narracją spółki („business as usual”) a działaniami (pauza budowy, rezygnacja z Anyscale, IPO w 2027 r.) się utrzymuje.
- *Ocena ryzyka: Wysokie.* Kluczowy test to zamknięcie finansowania w I kw. 2027 r. i jego warunki (z gwarancją Nvidii czy bez).
- Link: https://fortune.com/2026/12/12/nscale-data-center-stall-nvidia-financing-ai-boom-outlook/

## AI for networking

#### NETSTOP: decyzja po każdym tokenie – rozumować dalej lokalnie, odpowiedzieć czy przekazać ślad do modelu frontier, zależnie od pasma łącza (arXiv 2612.14117, 09.12)
Mały model rozumujący na urządzeniu brzegowym (Jetson) mierzy postęp jako „information velocity”, czyli tempo spadku entropii kroku na token, liczone z logitów już dostępnych przy dekodowaniu. Reguła dwóch progów zależnych od pasma decyduje o kontynuacji, odpowiedzi albo eskalacji częściowego śladu do modelu frontier. Przy współdzielonym łączu decyzje koordynuje mechanizm cenowy. Wynik: najwyższa użyteczność przy wszystkich testowanych pasmach, dokładność do 5 pkt proc. od modelu frontier przy eskalacji 58% zapytań. Naruszenia SLA przy rywalizacji o łącze spadają z 88% do 20%. Pasmo wpływa nie tylko na to, czy eskalować, ale też na to, gdzie przerwać rozumowanie.

**Analiza:** To routing inferencji zależny od warunków sieciowych, a nie tylko od trudności zapytania. W architekturach edge–cloud (oddziały, przemysł, pojazdy) łącze WAN staje się zasobem planowanym razem z GPU. Telemetria pasma i RTT powinna trafiać do routera LLM, a capacity planning łącza uwzględniać ruch eskalacji (częściowe ślady rozumowania to kilobajty–megabajty na zapytanie). Ograniczenie: test na jednym testbedzie, bez kosztu tokenów po stronie chmury w funkcji celu.
Link: https://arxiv.org/abs/2612.14117

## Ryzyka rynku AI/GPU

#### Sen. Hawley wnosi pierwszy republikański projekt rocznego moratorium na budowę DC AI (Moratorium on AI Data Centers Act, 09.12)
Projekt wstrzymuje na rok od wejścia w życie budowę nowych DC AI i rozbudowę istniejących. Wyłączone są obiekty spełniające pięć warunków, m.in. pokrycie pełnych kosztów energii i wody, rekompensaty dla właścicieli gruntów i konsultacje ze społecznościami. Stanowi regulatorzy mieliby zapewnić, że DC płacą za media przez cały okres umów. Projekt nie ma współsponsorów, a Bloomberg Government ocenia szanse uchwalenia w tym roku jako niskie. Wcześniej podobne projekty złożyli Sanders (S.4214) i Ocasio-Cortez (H.R.9442).

**Analiza:** Ustawa raczej nie przejdzie, ale sprzeciw wobec DC jest teraz ponadpartyjny (SemiAnalysis opisuje to po wyborach połowy kadencji). Ryzyko materializuje się nie przez moratorium, tylko przez warunki wyłączeń, które mogą trafić do regulacji stanowych i taryf: pełne pokrycie kosztów sieci, przedpłaty, opłaty za wodę. To podnosi koszt MW i wydłuża harmonogramy w momencie, gdy finansowanie projektowe już się zacieśnia (Monarch, spready). Dla modeli finansowych DC i neocloudów w USA warto dodać scenariusz „ratepayer protection”: wyższe opłaty przyłączeniowe i dłuższe procedury lokalne.
Link: https://news.bloomberglaw.com/bloomberg-government-news/gop-senator-hawley-presses-for-moratorium-on-ai-data-centers · https://www.newstribune.com/news/2026/dec/11/hawley-proposes-nationwide-data-center-moratorium/

#### Ekonomika popytu: tokeny rosną szybciej niż wydatki, a nowe przychody dwóch wiodących laboratoriów spadają (The Business Engineer, 12.12)
Według zestawienia z 12.12: w danych rocznych OpenRoutera liczba tokenów wzrosła ok. 25×, a wydatki ok. 9×. Avenir szacuje, że od kwietnia długość zadań wykonywanych przez AI wzrosła ok. 12×, a nowy przychód dodawany co miesiąc przez dwa wiodące laboratoria spadł o 38%. Newsletter powołuje się też na WSJ: w listopadzie OpenAI miał nie osiągnąć celów w niemal każdym segmencie (produkt biznesowy 42% poniżej celu na IV kw.), a wydatki ograniczyli m.in. GitHub, Jane Street i OpenRouter. Szczegółów z WSJ (42%, nazwy klientów) nie potwierdzono w innych źródłach. Bazowa informacja o ok. 50 mld USD przychodu annualizowanego jest w rejestrze (04.12).

**Analiza:** Rozjazd „tokeny ×25, wydatki ×9” oznacza spadek przychodu za token o ok. 64% r/r. Wolumen nie przekłada się proporcjonalnie na przychód, więc spłata infrastruktury (kontrakty take-or-pay, leasingi GPU) zależy od tego, czy spadek kosztu za token jest szybszy niż spadek ceny. Jeśli nowy przychód laboratoriów spada przy rosnących zobowiązaniach mocy, pierwsze w kolejce do renegocjacji są kontrakty z neocloudami i najmłodsze kampusy. Wskaźnikiem do śledzenia są grudniowe dane przychodowe OpenAI i Anthropic oraz wyniki Oracle 14.12 (RPO vs capex).
Link: https://businessengineer.ai/p/this-week-in-the-ai-supercycle-the-14f

## Newsletters summary

#### SemiAnalysis – „Is the US Running Out of People to Build Datacenters?” (12.12)
Model popytu na pracę (Labor Model) przelicza prognozę mocy (USA: 39 GW IT na koniec 2025 r. → 269 GW w 2030 r., ok. 34 GW przyrostu w 2027 r.) na roboczogodziny według branży, stanu i kwartału. Kluczowe liczby: ok. 22,4 tys. godzin pracy na miejscu na 1 MW IT (stare benchmarki 1,5–3,5 miejsca pracy/MW są nieaktualne, a Abilene miało 7,8–10,9 pracownika/MW). Szczyt popytu to ok. 510 tys. pracowników na placach budowy w grudniu 2028 r., w tym ok. 160 tys. elektryków (61% z ok. 260 tys. „deployowalnej” puli). Wniosek: w skali kraju pracowników wystarcza, ale niedobory są lokalne (Wirginia potrzebuje ok. 14 tys. elektryków przy lokalnej puli ok. 7,7 tys.). Premia płacowa elektryków na budowach DC wynosi już +142% wobec mediany stanowej. Przy samym podnoszeniu płac szczyt wymaga +160%. Z modularyzacją (all-in-one moduły: 19% MW w 2028 r., 31% w 2030 r.), obozami dla pracowników, większymi proporcjami praktykantów i retencją wystarczają obecne stawki. Koszt infrastruktury DC wzrósł z 10,3 mln USD/MW (chłodzenie powietrzem) do 15,0 mln USD/MW (DC AI chłodzone cieczą). Praca to ok. 1,7 mln USD/MW, czyli ok. 37% różnicy. Skrócenie budowy z 15 do 12 miesięcy wymaga ok. 30% więcej pracowników jednocześnie. W scenariuszu dalszego przyspieszania (+50% w 2029 r.) strukturalny niedobór pojawia się w 2030–2032 r.

**Analiza:** Robocizna to zmienna capex i harmonogramu, którą można modelować per lokalizacja: wybór rynku z płytką pulą (Wirginia, Luizjana) oznacza wyższą premię lub opóźnienie (TeraWulf CB-5 przesunięty m.in. z powodu dostępności elektryków). Modularyzacja (Vertiv OneCore, Nvidia DSX POD) przenosi godziny do fabryk, gdzie łatwiej o pracowników, ale tworzy zależność od dostawcy modułów i jego mocy produkcyjnych. Dla capacity planningu: kompresja harmonogramu bez modułów zwiększa ryzyko slipu, a nie je zmniejsza. W Europie (Finlandia, Norwegia) ten sam mechanizm działa przy znacznie płytszych lokalnych pulach.
Link: https://newsletter.semianalysis.com/p/is-the-us-running-out-of-people-to

#### The Business Engineer – „This Week in the AI Supercycle: The AI-Industrial Complex” (12.12)
Teza tygodnia: kompleks AI zyskuje kontrolę nad chipami, siecią, kapitałem i regulacjami szybciej niż przychody. Wymienia m.in. model Nvidii z zachowaniem własności systemów u regionalnych chmur, 518 mld USD zobowiązań i 114 mld USD udziałów Nvidii w klientach, dyskwalifikację 18 projektów w ERCOT oraz prognozę Avenir: capex hyperscalerów ok. 1,3 bln USD w 2027 r. (te elementy są w rejestrze). Nowe dane ekonomiczne (GPT-6.3 Astra, rozjazd tokeny–wydatki) opisano w sekcjach AI-ML i Ryzyka.

**Analiza:** Przydatna synteza: koncentracja kontroli (Nvidia jako właściciel i audytor flot, operatorzy sieci decydujący o lokalizacji) zwiększa ryzyko polityczne i kontraktowe po stronie odbiorcy mocy. 2027 r. ma pokazać, czy ekonomika nadąży za skalą. Część liczb pochodzi z przecieków i prezentacji funduszy, co autor sam zaznacza.
Link: https://businessengineer.ai/p/this-week-in-the-ai-supercycle-the-14f

## Implikacje praktyczne

1. **Koszt MW planować z komponentem robocizny per lokalizacja.** Różnica 10,3 → 15,0 mln USD/MW w ok. 37% wynika z pracy, a premie lokalne sięgają +140–160%. W business case DC (własnym lub kolokacji) trzeba modelować pulę wykonawców w promieniu dojazdu, nie tylko cenę energii. Moduły prefabrykowane zmniejszają ryzyko harmonogramu, ale wiążą z dostawcą.
2. **Mierzyć koszt inferencji na zadanie, nie na token.** GPT-6.3 Astra przy niezmienionym cenniku i spadek przychodu za token (tokeny ×25, wydatki ×9) pokazują, że ceny tokenów przestają być wskaźnikiem kosztu. Kontrakty i budżety AI powinny mieć metryki koszt/zadanie i odsetek cache hit, a routing modeli uwzględniać także stan sieci (NETSTOP).
3. **Scheduler i router inferencji jako system ciągle strojony.** ShadowSched, SwiftReboot i Alcor pokazują, że wydajność floty zależy od polityk, czasu restartu i konfiguracji CPU hosta. Warto zbudować środowisko shadow (lustrzany ruch, symulacja na CPU) i testy deterministycznego wznowienia (checkpointy, restarty silników).
4. **Ryzyko regulacyjne DC w USA przez taryfy, nie moratoria.** Warunki z projektu Hawleya (pełny koszt sieci i wody) mogą trafić do regulacji stanowych. W horyzoncie 3–5 lat zakładać wyższe opłaty przyłączeniowe i przedpłaty; w Europie (Nordyki) rośnie konkurencja o te same przyłącza i wykonawców.
5. **PQC: planować według progów transportowych.** Koszt hybrydowej wymiany kluczy i większych certyfikatów to skok o 1 RTT po przekroczeniu progu initcwnd/MTU, a w SMTP o ochronie decyduje odbiorca. Inwentaryzacja łańcuchów certyfikatów, kompresja certyfikatów i wysyłanie key share ML-KEM od razu powinny być częścią roadmapy TLS.

## Trend tygodnia

Tydzień zamyka się przeniesieniem ciężaru z „czy jest popyt na AI” na „kto i za ile zbuduje i sfinansuje moc”. Po stronie kapitału przypadek Nscale stał się punktem odniesienia dla całego segmentu: rynek wycenia neocloudy przez pryzmat dostępu do gwarancji Nvidii, a eksperci mówią o sekwencji „najpierw opóźnienia, potem konsolidacja”. Po stronie fizycznej SemiAnalysis pokazuje, że wąskim gardłem jest lokalna dostępność wykwalifikowanej robocizny, a nie jej brak w skali kraju; podnosi to koszt MW i karze kompresję harmonogramów. Po stronie politycznej sprzeciw wobec DC jest już ponadpartyjny i przenosi się na warunki taryfowe. Po stronie popytu wolumen tokenów rośnie znacznie szybciej niż wydatki, a dostawcy modeli odpowiadają większą ilością pracy za tę samą cenę zamiast obniżek. To przesuwa ryzyko spłaty infrastruktury na tempo spadku kosztu inferencji. Technicznie odpowiedzią jest automatyzacja operacji flot (shadow simulation, szybkie restarty, formalnie zweryfikowane checkpointy), która podnosi efektywność wykorzystania już kupionych GPU.

## To obserwować

- **Oracle FQ2 FY27 (14.12 po sesji):** RPO, capex vs przepływy operacyjne, komentarz o finansowaniu DC dla OpenAI, reakcja CDS.
- **Nscale:** zamknięcie finansowania Monarch w I kw. 2027 r. (z gwarancją Nvidii lub bez), los norweskich opcji (North Sea Energy Park 360 MW).
- **Przychód za token:** grudniowe dane OpenAI i Anthropic, OpenRouter (tokeny vs wydatki), adopcja GPT-6.3 Astra w API.
- **Premie płacowe i harmonogramy DC:** stawki elektryków na budowach (Wirginia, Teksas, Wisconsin), przesunięcia terminów oddania hal (TeraWulf, Monarch), udział modułów all-in-one.
- **Regulacje taryfowe DC w USA:** projekty Hawleya, Sandersa i Ocasio-Cortez oraz stanowe zasady „ratepayer protection”.
