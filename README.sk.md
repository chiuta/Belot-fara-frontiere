# Belot fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná; revízia z 27. 10. 2026 zapracovaná (pozri CHANGELOG.md); zjednotený lokálny multiplayer je **plánovaný**, zatiaľ neimplementovaný · **Offline:** úplne (žiadne sieťové požiadavky)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas a hra proti lokálnej umelej inteligencii: rumunský belot a jeho príbuzní (belote, contrée, bela, klaverjas, jass) v jedinom súbore HTML, offline.

**Živá aplikácia:** https://chiuta.github.io/Belot-fara-frontiere/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

Atlas rodiny belote/bela/klaverjas/jass a hra: vy a partner s umelou inteligenciou proti dvom súperom s umelou inteligenciou, za stolom so 4 hráčmi. Prioritou číslo 1 je rumunský belot (32 kariet, tromf sa volí v dvoch kolách, ohlášky, povinnosť priznať farbu / tromfovať / pretromfovať, capot, hra do 501/1001). Ostatné varianty bežia na tom istom parametrizovanom engine. Všetko je jediný súbor `index.html` (~200 KB), bez závislostí, bez externých písiem alebo obrázkov, bez účtu, bez telemetrie. Karty sú nakreslené v CSS.

## Funkcie

Overené v kóde a v testoch:

- **7 hrateľných variantov** (tabuľka nižšie) na parametrizovanom engine (licitácia, povinnosti, bodovanie, konfigurovateľné ohlášky) a **5 položiek len v atlase**.
- **Rumunský belot**: hodnoty tromfov J 20, 9 14, A 11, 10 10, K 4, Q 3, 8/7 = 0; netromfové A 11, 10 10, K 4, Q 3, J 2; tromf v dvoch kolách po odkrytej karte (rozdávajúceho možno v 2. kole prinútiť, voliteľné); ohlášky terță 20 / cincizeci 50 / sută 100 / careu (J 200, 9 150, A-10-K-Q 100) / belot 20; posledný štich +10 (spolu 162); capot +90; pravidlo „la jumătate“/pád zdokumentované na liste; cieľ 501 alebo 1001.
- **Povinnosti** priznať farbu, tromfovať a pretromfovať (okrem prípadu, keď berie partner, ak to pravidlo variantu dovoľuje); nepovolené karty sú stlmené a pokus zahrať ich ukáže dôvod.
- **Ohlášky** zisťované automaticky (vyčerpávajúce hľadanie najlepšieho rozdelenia na postupky a štvorice), súboj medzi tímami (remíza = zrušenie v RO — voliteľne rotácia —, rotácia v ostatných), tím bez štichov stráca ohlášky (belot zostáva).
- **Umelá inteligencia s 3 skutočnými úrovňami**: 0 náhodný legálny ťah; 1 heuristika (odhad tromfu z ruky simuláciami, počítanie tromfov, hra s partnerom); 2 vyhľadávanie PIMC (simulácie Monte Carlo na „svetoch“ zlučiteľných s tým, čo videla). Umelá inteligencia **nemá prístup ku skrytým rukám** (dostáva iba pohľad hráča); výnimka: explicitná možnosť „Režim učenia“, ktorá **vám ukáže** ruky — umelá inteligencia ich aj tak nepoužíva.
  **Overené simuláciou** (`tests/niveluri-sim.test.mjs`, rumunské pravidlá, 240 rozdaní na dvojicu, striedané miesta, výsledky z 27. 10. 2026): úroveň 2 poráža úroveň 0 výsledkom 171–67 (z = 6,7), úroveň 1 poráža úroveň 0 výsledkom 163–74 (z = 5,8); úroveň 2 poráža úroveň 1 výsledkom 139–100 (priemerný rozdiel +22 bodov/rozdanie, z = 2,5, tesne na hranici významnosti — rozdiel medzi 1 a 2 je skutočný, ale malý).
- **Belot (K+Q tromfu)**: v rumunskom belote sa ohlasuje až pri druhej karte (umelá inteligencia z prvej karty nič nededukuje); v ostatných variantoch pri prvej, ako na Pagat.
- **Nápoveda** (H): umelá inteligencia úrovne 2 navrhne kartu alebo ponuku.
- **Zápisnica**: po druhom rozdaní okno s výsledkom zobrazí tabuľku všetkých rozdaní zápasu (pripočítané body → súčet), v 8 jazykoch.
- **Miešanie** pomocou `crypto.getRandomValues` s rejection sampling; **voliteľný seed** (mulberry32) pre reprodukovateľné rozdania.
- Prehľadávateľný a filtrovateľný **Atlas** (hrateľné/len atlas, rodina) s listami: pravidlá, regionálne rozdiely, ⚠ aproximácie, zdroje.
- **Rozhranie v 8 jazykoch** (RO/EN/FR/IT/ES/PT/DE/HU) s automatickým rozpoznaním a výberom. Dlhé texty (listy atlasu, sekcia O aplikácii) sú úplné v rumunčine a angličtine; vo FR/IT/ES/PT/DE/HU sa zobrazuje anglická verzia s nenápadnou poznámkou „text v angličtine“.
- **Prístupnosť**: plne hrateľné klávesnicou (šípky + Enter/medzerník, H pre nápovedu), `aria-live` pre stav hry, viditeľný fokus, dotykové plochy aspoň 44 px, `prefers-reduced-motion`, režim odlíšených farieb pre farbosleposť (♦ modrá, ♣ zelená), žiadne horizontálne posúvanie pri 390 px.
- Lokálne štatistiky (odohrané/vyhrané zápasy) a preferencie (jazyk, úroveň, farby) v `localStorage`, v blokoch `try/catch`; aplikácia funguje aj bez nich.

## Varianty

| Názov | Hrateľný? | ⚠ Aproximácie |
|---|---|---|
| Rumunský belot | áno | ⚠ Neexistuje oficiálna pravidlová príručka: „la jumătate“/pád je voľba autora (pád ⇒ súperi berú všetko, belot zostáva; remíza = udržal sa). Žiadne „bile“ (presné body), žiadna výmena siedmičky, žiadny bizon. Odkrytá karta ide vždy tomu, kto volí tromf. Ohlášky (terță/cincizeci/sută/careu) len pri prvej karte; belot sa ohlasuje až pri druhej karte. Dva body sporné medzi zdrojmi sú možnosťami v „Nastavení zápasu“: povinné tromfovanie aj cez partnera (belot.md) vs. výnimka (Pagat; predvolene výnimka) a rovnaké ohlášky sa rušia (belot.md; predvolene) vs. prvý v rotácii (Pagat). |
| Klasická belote (Francúzsko) | áno | ⚠ Remíza 81–81 neuplatňuje „litige“; body sa držia presne. |
| Belote contrée (Coinche) | áno | ⚠ Ohlášky postupiek/štvoríc sú predvolene vypnuté (voliteľné, s pravidlami klasickej belote); žiadne „sans atout/tout atout“; padnutý capot 500 (voľba). |
| Bela (Chorvátsko/Srbsko) | áno | ⚠ Len základná hra so 6 kartami pre 4 hráčov; žiadna „otvorena bela“; presné body namiesto regionálnej zápisnice. |
| Klaverjas Amsterdams | áno | ⚠ Zjednodušená licitácia (prvý, kto nepasuje, volí tromf, posledný je nútený); žiadne „verzaakt“, žiadne turnajové bodovanie. |
| Klaverjas Rotterdams | áno | ⚠ Rovnaké aproximácie ako Amsterdams. |
| Jass (Schieber, Švajčiarsko) | áno | ⚠ Francúzske karty namiesto švajčiarskych; násobiteľy farieb (♠ ♦ ×2) a cieľ 1500 zvolené a zdokumentované; zjednodušené weis (body za weis získava iba jeden tím; štvorica za 100 poráža postupku za 100 a úplná remíza sa rieši rotáciou — nepotvrdené v zdroji); une-ufe so 6 = 0 a Eso = 11 (iné tabuľky: 6 = 11, Eso = 0); žiadne Differenzler/Coiffeur. |
| Bulharský belot | len atlas | ⚠ Kontrakty „bez tromfu“/„všetko tromf“ nie sú v engine. |
| Belot pre dvoch / pre troch | len atlas | ⚠ Engine je postavený na 4 hráčoch v partnerstve. |
| Baloot | len atlas | ⚠ Neimplementované. |
| Clobyosh / Klabberjass | len atlas | ⚠ Neimplementované. |
| Coiffeur (Jass) | len atlas | ⚠ Nemá tabuľku kontraktov. |

## Používateľská príručka

1. Otvorte `index.html` (alebo stránku Live). Na karte **Atlas** si čítate listy variantov; ⚠ označuje aproximácie.
2. Stlačte **▶ Hrať** na liste alebo prejdite na kartu **Hrať** a v „Nastavení zápasu“ vyberte variant (cieľ, úroveň umelej inteligencie, ohlášky, seed, režim učenia, odlíšené farby).
3. Rozdávajúci sa strieda. Pri licitácii vám horný panel ukazuje možnosti: „Vziať“ alebo „Pasovať“ (1. kolo), potom farba alebo „Pasovať“ (2. kolo); pri Contrée volíte farbu a hodnotu, potom môžete kontrovať/rekontrovať; pri Jass volíte tromf, obe-abe, une-ufe alebo „Schieben“.
4. V hre sú zlaté karty legálne, stlmené sú zakázané. Kliknite alebo šípkami a Enter/medzerníkom zahrajte. Ak máte ohlášky, pred prvou kartou zaškrtnite „Ohlásiť“.
5. Stlačte **Nápoveda (H)** pre radu od silnej umelej inteligencie.
6. Na konci rozdania sa zobrazí tabuľka bodov; **Ďalšie rozdanie** pokračuje a keď sa dosiahne cieľ, zápas sa skončí. **Nový zápas** všetko resetuje.
7. Jazyk sa mení výberom vpravo hore; prehliadač si ho pamätá.

## Súkromie a sieť

- Žiadna sieť: neexistuje `fetch`, `XMLHttpRequest`, `WebSocket` ani externý zdroj; CSP `default-src 'none'` bez `connect-src`; skripty sa spúšťajú iba na základe hashov sha256 vypočítaných pri zostavení; `style-src 'unsafe-inline'` je potrebné pre štýly priamo na stránke.
- Žiadna telemetria, žiadny účet, žiadne cookies. `localStorage` uchováva iba jazyk, úroveň umelej inteligencie, odlíšené farby, variant a lokálne štatistiky.
- Jediné externé odkazy sú tie v rohu stránky (Buy Me a Coffee), s `rel="noopener"`; otvoria sa len po kliknutí.

## Limity a upozornenia

- Belot nemá jednotnú pravidlovú príručku: tu zvolené pravidlá sú zdokumentované na každom liste; pri stoloch v Rumunsku sa líšia (bile, „la jumătate“, bizon, výmena siedmičky).
- Pravidlá boli overené cez verejné stránky (Pagat, belot.md, belot.bg, Wikipedia) čítané prostredníctvom automatických súhrnov, nie z tlačených príručiek; regionálne nuansy môžu byť zhrnuté nesprávne. Výraz „24“ pre capot sa nepodarilo overiť v žiadnom zdroji a nepoužíva sa.
- Umelá inteligencia je čestná (nevidí skryté karty), ale nie je expert: úroveň 2 je dobrý stolový hráč; pri licitácii používa krátke simulácie; súperov modeluje vlastnou heuristikou, takže môže uprednostniť čakanie tam, kde by človek vyťahoval tromfy.
- Nie je to hazardná hra o stávku: žiadne peniaze, ceny ani účty.
- Licencia MIT (pozri nižšie).

## Zdroje

- Pagat.com: Belote, Coinche, Contrée, Bela, Belot, Klaverjassen, Schieber, Baloot — `https://www.pagat.com/jass/belote.html`, `/coinche.html`, `/contree.html`, `/bela.html`, `/belot.html`, `/klaverjassen.html`, `/schieber.html`, `/baloot.html`
- Belot.md: https://belot.md/reguli_new.php
- belot.bg: https://belot.bg/en/rules-belot/
- Wikipedia: https://ro.wikipedia.org/wiki/Belot · https://en.wikipedia.org/wiki/Belot · https://fr.wikipedia.org/wiki/Belote_contr%C3%A9e · https://hr.wikipedia.org/wiki/Belot · https://en.wikipedia.org/wiki/Klaverjas
- regles-du-jeu.net: https://www.regles-du-jeu.net/comment-compter-les-points-a-la-belote/

Regionálne rozdiely zaznamenané v aplikácii: belot.md používa bile a pravidlá bizon/výmena siedmičky; Pagat stanovuje kontrakt belote nad 81 a remízu 81–81 považuje za „litige“; padnutý capot pri contrée je 500 alebo 410 podľa zdroja.

## Lokálne spustenie

Stiahnite `index.html` a otvorte ho v prehliadači; funguje úplne bez internetu. Žiadny server, žiadna inštalácia.

## História / Changelog

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu

### 1.2.3 — 2026-10-22

dopilovanie pre mobily a prístupnosť: text aspoň 12 px a dotykové plochy aspoň 24 px. technický štítok teraz uvádza všetkých 8 jazykov rozhrania; viditeľný fokus klávesnice na každom ovládacom prvku.

### 1.1.0 — 2026-10-14
- Záloha a označovanie údajov (fff-kit).

### 1.0.0 — 12. október 2026
- Verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (päta).

### 11.10.2026 (tretia aktualizácia) — 11. október 2026
- Zápisnica zápasu v okne s výsledkom (pripočítané body a súčet za každé rozdanie), v 7 jazykoch.
- Tabuľka výsledku rozdania mala prázdnu hlavičku stĺpca (nahlásené nástrojom axe pri otvorenom okne); teraz má (vizuálne skrytý) popisok.
- Voľné miesto pod obsahom, aby pevný widget „Podpora“ už nemohol zakrývať posledné tlačidlá; CSP: `connect-src 'none'`.

### 11.10.2026 (druhá aktualizácia) — 11. október 2026
- Krátke štítky na kartách atlasu (napr. „4 hráči“, „32 kariet“, „tromf v 2 kolách“, „licitácia“) sa vo všetkých jazykoch zobrazovali po rumunsky; teraz sú preložené do 7 jazykov rozhrania a vyhľadávanie v atlase ich nájde aj vo zvolenom jazyku.
- Mobil (≤620 px): karty (Atlas, Hrať, O aplikácii) sa zmestia do jedného riadka, hlavička zaberá menej miesta.

### 11.10.2026 — 11. október 2026
- Prístupnosť: nadpisy úrovne 2 (vizuálne skryté) pre každú kartu, blok „Podpora“ ako označená oblasť (aside); kontrola axe bez porušení pri oboch veľkostiach.

## Licencia

MIT — pozri súbor `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță, alexio@trom.tf

## Zhrnutie

Belot fără frontiere je atlas a hra rodiny belote v jedinom súbore, offline: rumunský belot (priorita), klasická francúzska belote, belote contrée, bela, klaverjas (Amsterdam a Rotterdam) a jass (Schieber) sú hrateľné proti umelej inteligencii, ktorá nikdy nevidí skryté ruky; ďalších päť príbuzných je len v atlase. Každá aproximácia je označená ⚠. Rozhranie v 8 jazykoch (dlhé texty len v rumunčine a angličtine), hrateľné klávesnicou, možnosť pre farboslepých, žiadna sieť, žiadna telemetria, žiadny účet. Licencia: nedeklarovaná (rozhodnutie autora).
