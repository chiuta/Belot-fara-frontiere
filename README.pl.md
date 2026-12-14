# Belot fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 22 listopada 2026

**Status:** stabilna; przegląd z 27.10.2026 uwzględniony (zob. CHANGELOG.md); ujednolicona lokalna gra wieloosobowa jest **planowana**, jeszcze niezaimplementowana · **Offline:** pełny (bez żądań sieciowych)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas i gra przeciwko lokalnej SI: rumuński belot i jego krewniacy (belote, contrée, bela, klaverjas, jass), w jednym pliku HTML, offline.

**Aplikacja online:** https://chiuta.github.io/Belot-fara-frontiere/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

Atlas rodziny belote/bela/klaverjas/jass oraz gra: ty i partner prowadzony przez SI przeciwko dwóm przeciwnikom prowadzonym przez SI, przy stole 4 graczy. Priorytetem 1 jest belot rumuński (32 karty, atu wybierane w dwóch rundach, zapowiedzi, obowiązek dokładania do koloru / atu / przebijania atu, capot, gra do 501/1001). Pozostałe warianty działają na tym samym sparametryzowanym silniku. Całość to jeden `index.html` (~200 KB), bez zależności, bez zewnętrznych czcionek i obrazów, bez konta, bez telemetrii. Karty są rysowane w CSS.

## Funkcje

Zweryfikowane w kodzie i w testach:

- **7 grywalnych wariantów** (tabela poniżej) na sparametryzowanym silniku (licytacja, obowiązki, punktacja, konfigurowalne zapowiedzi) oraz **5 pozycji tylko w atlasie**.
- **Belot rumuński**: wartości atu J 20, 9 14, A 11, 10 10, K 4, Q 3, 8/7 = 0; poza atu A 11, 10 10, K 4, Q 3, J 2; atu w dwóch rundach po odkrytej karcie (rozdający może zostać zmuszony w rundzie 2, opcjonalnie); zapowiedzi terță 20 / cincizeci 50 / sută 100 / careu (J 200, 9 150, A-10-K-Q 100) / belot 20; ostatnia lewa +10 (razem 162); capot +90; zasada „la jumătate"/upadku udokumentowana na karcie; cel 501 lub 1001.
- **Obowiązki** dokładania do koloru, dawania atu i przebijania atu (z wyjątkiem wygrywającego partnera, jeśli reguła wariantu na to pozwala); niedozwolone karty są przyciemnione, a próba ich zagrania pokazuje powód.
- **Zapowiedzi** wykrywane automatycznie (wyczerpujące przeszukiwanie najlepszego podziału na sekwencje i czwórki), rywalizacja między drużynami (remis = anulowanie w RO — opcjonalnie rotacja —, w pozostałych rotacja), drużyna bez lew traci zapowiedzi (belot zostaje).
- **SI na 3 rzeczywistych poziomach**: 0 losowy ruch legalny; 1 heurystyczny (szacowanie atu na podstawie ręki przez symulacje, liczenie atu, gra z partnerem); 2 przeszukiwanie PIMC (symulacje Monte Carlo na „światach" zgodnych z tym, co zobaczyła). SI **nie ma dostępu do ukrytych rąk** (otrzymuje tylko widok gracza); wyjątek: jawna opcja „Tryb nauki", która **pokazuje ci** ręce — SI i tak z nich nie korzysta.
  **Sprawdzone symulacją** (`tests/niveluri-sim.test.mjs`, reguły rumuńskie, 240 rozdań na parę, zmieniane miejsca, wyniki z 27.10.2026): poziom 2 pokonuje poziom 0 171–67 (z = 6,7), poziom 1 pokonuje poziom 0 163–74 (z = 5,8); poziom 2 pokonuje poziom 1 139–100 (średnia przewaga +22 punkty na rozdanie, z = 2,5, ledwie na granicy istotności — różnica między 1 a 2 jest realna, ale niewielka).
- **Belot (K+Q atu)**: w belocie rumuńskim zapowiada się go dopiero przy drugiej karcie (SI niczego nie wnioskuje z pierwszej karty); w pozostałych wariantach przy pierwszej, jak u Pagata.
- **Podpowiedź** (H): SI poziomu 2 sugeruje kartę lub licytację.
- **Karta wyników**: po drugim rozdaniu okno wyniku pokazuje tabelę wszystkich rozdań meczu (dodane punkty → suma), w 8 językach.
- **Tasowanie** za pomocą `crypto.getRandomValues` i próbkowania z odrzucaniem; **opcjonalne ziarno** (mulberry32) dla powtarzalnych rozdań.
- Przeszukiwalny, filtrowalny **Atlas** (grywalne/tylko w atlasie, rodzina), z kartami: zasady, różnice regionalne, ⚠ przybliżenia, źródła.
- **Interfejs w 8 językach** (RO/EN/FR/IT/ES/PT/DE/HU), z automatycznym wykrywaniem i selektorem. Długie teksty (karty atlasu, sekcja O programie) są kompletne po rumuńsku i angielsku; w FR/IT/ES/PT/DE/HU wyświetlana jest wersja angielska z dyskretną adnotacją „tekst po angielsku".
- **Dostępność**: pełna obsługa klawiaturą (strzałki + Enter/Spacja, H dla podpowiedzi), `aria-live` dla stanu gry, widoczny fokus, cele dotykowe co najmniej 44 px, `prefers-reduced-motion`, tryb wyraźnie odróżnialnych kolorów dla daltonistów (♦ niebieski, ♣ zielony), brak przewijania poziomego przy 390 px.
- Lokalne statystyki (mecze rozegrane/wygrane) i preferencje (język, poziom, kolory) w `localStorage`, w blokach `try/catch`; aplikacja działa także bez nich.

## Warianty

| Nazwa | Grywalny? | ⚠ Przybliżenia |
|---|---|---|
| Belot rumuński | tak | ⚠ Nie istnieje oficjalny regulamin: „la jumătate"/upadek to wybór autora (upadek ⇒ przeciwnicy biorą wszystko, belot zostaje; remis = utrzymał się). Brak „bile" (dokładne punkty), brak wymiany siódemki, brak bizona. Odkryta karta zawsze trafia do tego, kto wybiera atu. Zapowiedzi (terță/cincizeci/sută/careu) tylko przy pierwszej karcie; belot zapowiada się tylko przy drugiej karcie. Dwa punkty sporne między źródłami są opcjami w „Ustawieniach meczu": obowiązkowe przebijanie atu także nad partnerem (belot.md) vs. zwolnienie (Pagat; domyślnie zwolnienie) oraz równe zapowiedzi się anulują (belot.md; domyślnie) vs. pierwszeństwo w rotacji (Pagat). |
| Belote klasyczna (Francja) | tak | ⚠ Remis 81–81 nie stosuje „litige"; punkty są liczone dokładnie. |
| Belote contrée (Coinche) | tak | ⚠ Zapowiedzi sekwencji/czwórek są domyślnie wyłączone (opcjonalne, z zasadami belote klasycznej); brak „sans atout/tout atout"; capot upadły 500 (wybór). |
| Bela (Chorwacja/Serbia) | tak | ⚠ Tylko podstawowa gra z 6 kartami dla 4 graczy; brak „otvorena bela"; dokładne punkty zamiast regionalnej karty wyników. |
| Klaverjas Amsterdams | tak | ⚠ Uproszczona licytacja (pierwszy, kto nie spasuje, wybiera atu, ostatni jest zmuszony); brak „verzaakt", brak punktacji turniejowej. |
| Klaverjas Rotterdams | tak | ⚠ Te same przybliżenia co w Amsterdams. |
| Jass (Schieber, Szwajcaria) | tak | ⚠ Karty francuskie zamiast szwajcarskich; mnożniki kolorów (♠ ♦ ×2) i cel 1500 wybrane i udokumentowane; uproszczone weis (punktuje tylko jedna drużyna swoje weis; czwórka za 100 bije sekwencję za 100, a pełny remis rozstrzyga rotacja — niepotwierdzone w źródle); une-ufe z 6 = 0 i As = 11 (w innych stołach: 6 = 11, As = 0); brak Differenzler/Coiffeur. |
| Belot bułgarski | tylko atlas | ⚠ Kontraktów „bez atu"/„wszystko atu" nie ma w silniku. |
| Belot dla dwóch / dla trzech | tylko atlas | ⚠ Silnik jest zbudowany na 4 graczach w parach. |
| Baloot | tylko atlas | ⚠ Niezaimplementowany. |
| Clobyosh / Klabberjass | tylko atlas | ⚠ Niezaimplementowany. |
| Coiffeur (Jass) | tylko atlas | ⚠ Nie ma tabeli kontraktów. |

## Instrukcja użytkownika

1. Otwórz `index.html` (lub stronę Online). W zakładce **Atlas** czytasz karty wariantów; ⚠ oznacza przybliżenia.
2. Naciśnij **▶ Graj** na karcie albo przejdź do zakładki **Graj** i wybierz wariant w „Ustawieniach meczu" (cel, poziom SI, zapowiedzi, ziarno, tryb nauki, wyraźne kolory).
3. Rozdający się zmienia. W licytacji górny panel pokazuje ci wybory: „Biorę" lub „Pas" (runda 1), następnie kolor lub „Pas" (runda 2); w Contrée wybierasz kolor i wartość, potem możesz kontrować/rekontrować; w Jass wybierasz atu, obe-abe, une-ufe lub „Schieben".
4. W rozgrywce złote karty są dozwolone, przyciemnione są zabronione. Kliknij albo strzałki i Enter/Spacja, aby zagrać. Jeśli masz zapowiedzi, zaznacz „Zapowiadam" przed pierwszą kartą.
5. Naciśnij **Podpowiedź (H)**, aby otrzymać radę od silnej SI.
6. Na koniec rozdania pojawia się tabela punktów; **Następne rozdanie** kontynuuje, a po osiągnięciu celu mecz się kończy. **Nowy mecz** resetuje.
7. Język zmienia się selektorem w prawym górnym rogu; jest zapamiętywany w przeglądarce.

## Prywatność i sieć

- Brak sieci: nie ma `fetch`, `XMLHttpRequest`, `WebSocket` ani zasobów zewnętrznych; CSP `default-src 'none'` bez `connect-src`; skrypty uruchamiają się wyłącznie na podstawie skrótów sha256 obliczonych podczas budowania; `style-src 'unsafe-inline'` jest konieczne dla stylów na stronie.
- Brak telemetrii, konta i ciasteczek. `localStorage` przechowuje tylko język, poziom SI, wyraźne kolory, wariant i lokalne statystyki.
- Jedyne zewnętrzne odnośniki znajdują się w rogu strony (Buy Me a Coffee), z `rel="noopener"`; otwierają się tylko po kliknięciu.

## Ograniczenia i ostrzeżenia

- Belot nie ma jednego regulaminu: wybrane tu reguły są udokumentowane na każdej karcie; przy stołach w Rumunii różnią się (bile, „la jumătate", bizon, wymiana siódemki).
- Reguły sprawdzono na publicznych stronach (Pagat, belot.md, belot.bg, Wikipedia) czytanych za pomocą automatycznych streszczeń, nie z drukowanych regulaminów; niuanse regionalne mogły zostać źle streszczone. Termin „24" dla capotu nie mógł zostać zweryfikowany w źródle i nie jest używany.
- SI jest uczciwa (nie widzi ukrytych kart), ale nie jest ekspertem: poziom 2 to dobry gracz przy stole; w licytacji używa krótkich symulacji; modeluje przeciwników własną heurystyką, więc może woleć czekać tam, gdzie człowiek wyciągałby atu.
- To nie jest gra losowa o stawkę: bez pieniędzy, nagród i kont.
- Licencja MIT (zob. niżej).

## Źródła

- Pagat.com: Belote, Coinche, Contrée, Bela, Belot, Klaverjassen, Schieber, Baloot — `https://www.pagat.com/jass/belote.html`, `/coinche.html`, `/contree.html`, `/bela.html`, `/belot.html`, `/klaverjassen.html`, `/schieber.html`, `/baloot.html`
- Belot.md: https://belot.md/reguli_new.php
- belot.bg: https://belot.bg/en/rules-belot/
- Wikipedia: https://ro.wikipedia.org/wiki/Belot · https://en.wikipedia.org/wiki/Belot · https://fr.wikipedia.org/wiki/Belote_contr%C3%A9e · https://hr.wikipedia.org/wiki/Belot · https://en.wikipedia.org/wiki/Klaverjas
- regles-du-jeu.net: https://www.regles-du-jeu.net/comment-compter-les-points-a-la-belote/

Różnice regionalne odnotowane w aplikacji: belot.md stosuje bile oraz zasady bizona/wymiany siódemki; Pagat ustala kontrakt belote na ponad 81 i traktuje 81–81 jako „litige"; upadły capot w contrée wynosi 500 lub 410, zależnie od źródła.

## Uruchamianie lokalne

Pobierz `index.html` i otwórz w przeglądarce; działa w pełni bez internetu. Bez serwera, bez instalacji.

## Historia / Dziennik zmian

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem

### 1.2.3 — 2026-10-22

dopracowanie wersji mobilnej i dostępności: tekst co najmniej 12 px i cele dotykowe co najmniej 24 px. etykieta techniczna wymienia teraz wszystkie 8 języków interfejsu; widoczny fokus klawiatury na każdej kontrolce.

### 1.1.0 — 2026-10-14
- Kopia zapasowa i etykietowanie danych (fff-kit).

### 1.0.0 — 12 października 2026
- Wersja i data ostatniej aktualizacji są pokazywane w aplikacji (stopka).

### 11.10.2026 (trzecia aktualizacja) — 11 października 2026
- Karta wyników meczu w oknie wyniku (punkty dodane i suma dla każdego rozdania), w 7 językach.
- Nagłówek tabeli wyniku rozdania miał pustą kolumnę (zgłoszone przez axe przy otwartym oknie); ma teraz (wizualnie ukrytą) etykietę.
- Wolne miejsce pod treścią, aby przypięty widżet „Wsparcie" nie mógł już zasłaniać ostatnich przycisków; CSP: `connect-src 'none'`.

### 11.10.2026 (druga aktualizacja) — 11 października 2026
- Krótkie etykiety na kartach atlasu (np. „4 graczy", „32 karty", „atu w 2 rundach", „licytacja") były wyświetlane po rumuńsku w każdym języku; są teraz przetłumaczone na 7 języków interfejsu, a wyszukiwarka atlasu znajduje je także w wybranym języku.
- Mobilnie (≤620 px): zakładki (Atlas, Graj, O programie) mieszczą się w jednym rzędzie, nagłówek zajmuje mniej miejsca.

### 11.10.2026 — 11 października 2026
- Dostępność: nagłówki poziomu 2 (wizualnie ukryte) dla każdej zakładki, blok „Wsparcie" jako region z etykietą (aside); sprawdzenie axe bez naruszeń w obu rozmiarach.

## Licencja

MIT — zob. plik `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță, alexio@trom.tf

## Podsumowanie

Belot fără frontiere to jednoplikowy, offline'owy atlas i gra z rodziny belote: grywalne są belot rumuński (priorytet), klasyczna belote francuska, belote contrée, bela, klaverjas (Amsterdam i Rotterdam) oraz jass (Schieber) przeciwko SI, która nigdy nie widzi ukrytych rąk; pięciu dalszych krewniaków jest tylko w atlasie. Każde przybliżenie jest oznaczone ⚠. Interfejs w 8 językach (długie teksty tylko po rumuńsku i angielsku), obsługa klawiaturą, opcja dla daltonistów, bez sieci, bez telemetrii, bez konta. Licencja: niezadeklarowana (decyzja autora).
