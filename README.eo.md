# Belot fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.3 · **Lasta ĝisdatigo:** 22 novembro 2026

**Stato:** stabila; la revizio de 2026-10-27 aplikita (vidu CHANGELOG.md); unuigita loka multludanta reĝimo estas **planata**, ankoraŭ ne realigita · **Senrete:** kompleta (neniuj retaj petoj)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlaso kaj ludo kontraŭ loka artefarita inteligento: la rumana belot kaj ĝiaj parencoj (belote, contrée, bela, klaverjas, jass), en unu sola HTML-dosiero, senrete.

**Vivanta apo:** https://chiuta.github.io/Belot-fara-frontiere/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

Atlaso de la familio belote/bela/klaverjas/jass kaj ludo: vi kaj AI-partnero kontraŭ du AI-kontraŭuloj, ĉe tablo de 4 ludantoj. Prioritato 1 estas la rumana belot (32 kartoj, atuto elektata en du rondoj, anoncoj, devo sekvi koloron / atuti / superatuti, capot, ludo ĝis 501/1001). La aliaj variantoj funkcias per la sama parametrigita motoro. Ĉio estas unu sola `index.html` (~200 KB), sen dependecoj, sen eksteraj tiparoj aŭ bildoj, sen konto, sen telemetrio. La kartoj estas desegnataj per CSS.

## Funkcioj

Kontrolitaj en la kodo kaj en testoj:

- **7 ludeblaj variantoj** (tabelo sube) per parametrigita motoro (oferto, devoj, poentado, agordeblaj anoncoj) kaj **5 nur-atlasaj enskriboj**.
- **Rumana belot**: valoroj de atuto J 20, 9 14, A 11, 10 10, K 4, Q 3, 8/7 = 0; ne-atuto A 11, 10 10, K 4, Q 3, J 2; atuto en du rondoj post la renversita karto (la disdonanto povas esti devigata en rondo 2, laŭvole); anoncoj terță 20 / cincizeci 50 / sută 100 / careu (J 200, 9 150, A-10-K-Q 100) / belot 20; lasta levo +10 (entute 162); capot +90; la regulo „la jumătate"/falo dokumentita sur la folio; celo 501 aŭ 1001.
- **Devoj** sekvi koloron, atuti kaj superatuti (krom por gajna partnero, kie la regulo de la varianto permesas); malpermesataj kartoj estas malheligitaj, kaj provo ludi ilin montras la kialon.
- **Anoncoj** detektataj aŭtomate (elĉerpa serĉo de la plej bona dividado en sinsekvojn kaj kvaropojn), konkuro inter teamoj (egaleco = nuligo en RO — laŭvole rotacio —, rotacio en la aliaj), la teamo sen levoj perdas la anoncojn (la belot restas).
- **AI kun 3 realaj niveloj**: 0 hazarda leĝa movo; 1 heŭristika (taksado de la atuto el la mano per simuladoj, kalkulo de atutoj, ludo kun la partnero); 2 PIMC-serĉo (Monte-Carlo-simuladoj sur „mondoj" kongruaj kun tio, kion ĝi vidis). La AI **ne havas aliron al la kaŝitaj manoj** (ĝi ricevas nur la vidon de la ludanto); escepto: la eksplicita elekto „Lerna reĝimo", kiu **montras al vi** la manojn — la AI tamen ne uzas ilin.
  **Kontrolita per simulado** (`tests/niveluri-sim.test.mjs`, rumanaj reguloj, 240 manoj por paro, sidlokoj alternataj, rezultoj de 2026-10-27): nivelo 2 venkas nivelon 0 per 171–67 (z = 6,7), nivelo 1 venkas nivelon 0 per 163–74 (z = 5,8); nivelo 2 venkas nivelon 1 per 139–100 (averaĝa marĝeno +22 poentoj/mano, z = 2,5, apenaŭ ĉe la rando de signifo — la diferenco inter 1 kaj 2 estas reala, sed malgranda).
- **Belot (K+Q de atuto)**: en la rumana belot ĝi estas anoncata nur ĉe la dua karto (la AI nenion konkludas el la unua karto); en la aliaj variantoj, ĉe la unua, kiel ĉe Pagat.
- **Konsileto** (H): la AI de nivelo 2 sugestas karton aŭ oferton.
- **Poentfolio**: post la dua mano, la rezulta fenestro montras la tabelon de ĉiuj manoj de la matĉo (aldonitaj poentoj → sumo), en 8 lingvoj.
- **Miksado** per `crypto.getRandomValues` kaj specimenado kun malakcepto; **laŭvola semo** (mulberry32) por reprodukteblaj disdonoj.
- Serĉebla, filtrebla **Atlaso** (ludebla/nur-atlasa, familio), kun folioj: reguloj, regionaj diferencoj, ⚠ proksimumoj, fontoj.
- **Interfaco en 8 lingvoj** (RO/EN/FR/IT/ES/PT/DE/HU), kun aŭtomata detekto kaj elektilo. La longaj tekstoj (la atlasaj folioj, la sekcio Pri) estas kompletaj en la rumana kaj angla; en FR/IT/ES/PT/DE/HU la angla versio estas montrata kun diskreta noto „teksto en la angla".
- **Alirebleco**: plene ludebla per klavaro (sagoj + Enter/Space, H por konsileto), `aria-live` por la stato de la ludo, videbla fokuso, tuŝceloj de almenaŭ 44 px, `prefers-reduced-motion`, reĝimo de distingaj koloroj por kolorblindeco (♦ blua, ♣ verda), neniu horizontala rulumado ĉe 390 px.
- Lokaj statistikoj (ludataj/gajnitaj matĉoj) kaj preferoj (lingvo, nivelo, koloroj) en `localStorage`, en `try/catch`-blokoj; la apo funkcias ankaŭ sen ili.

## Variantoj

| Nomo | Ĉu ludebla? | ⚠ Proksimumoj |
|---|---|---|
| Rumana belot | jes | ⚠ Ne ekzistas oficiala regullibro: „la jumătate"/falo estas elekto de la aŭtoro (falo ⇒ la kontraŭuloj prenas ĉion, la belot restas; egaleco = tenis). Neniuj „bile" (precizaj poentoj), neniu interŝanĝo de 7, neniu bizon. La renversita karto ĉiam iras al tiu, kiu elektas la atuton. Anoncoj (terță/cincizeci/sută/careu) nur ĉe la unua karto; la belot estas anoncata nur ĉe la dua karto. Du punktoj disputataj inter fontoj estas opcioj en „Agordo de matĉo": deviga superatuto ankaŭ super la partnero (belot.md) kontraŭ escepto (Pagat; implicite escepto) kaj egalaj anoncoj nuliĝas (belot.md; implicite) kontraŭ la unua en rotacio (Pagat). |
| Klasika belote (Francio) | jes | ⚠ La egaleco 81–81 ne aplikas „litige"; la poentoj estas konservataj precizaj. |
| Belote contrée (Coinche) | jes | ⚠ Anoncoj de sinsekvoj/kvaropoj estas implicite malŝaltitaj (laŭvole, kun la reguloj de klasika belote); neniu „sans atout/tout atout"; falinta capot 500 (elekto). |
| Bela (Kroatio/Serbio) | jes | ⚠ Nur la baza ludo kun 6 kartoj por 4 ludantoj; neniu „otvorena bela"; precizaj poentoj anstataŭ la regiona poentfolio. |
| Klaverjas Amsterdams | jes | ⚠ Simpligita oferto (la unua, kiu ne pasas, elektas la atuton, la lasta estas devigata); neniu „verzaakt", neniu turnira poentado. |
| Klaverjas Rotterdams | jes | ⚠ La samaj proksimumoj kiel ĉe Amsterdams. |
| Jass (Schieber, Svisio) | jes | ⚠ Francaj kartoj anstataŭ svisaj kartoj; koloraj multiplikatoj (♠ ♦ ×2) kaj celo 1500 elektitaj kaj dokumentitaj; simpligita weis (nur unu teamo poentas siajn weis; la kvaropo de 100 venkas la sinsekvon de 100 kaj plena egaleco decidiĝas per rotacio — nekonfirmita en fonto); une-ufe kun 6 = 0 kaj Ace = 11 (ĉe aliaj tabloj: 6 = 11, Ace = 0); neniu Differenzler/Coiffeur. |
| Bulgara belot | nur atlaso | ⚠ La kontraktoj „sen atuto"/„ĉio atuto" ne estas en la motoro. |
| Belot por du / por tri | nur atlaso | ⚠ La motoro estas konstruita sur 4 ludantoj en partnereco. |
| Baloot | nur atlaso | ⚠ Ne realigita. |
| Clobyosh / Klabberjass | nur atlaso | ⚠ Ne realigita. |
| Coiffeur (Jass) | nur atlaso | ⚠ Ĝi ne havas kontraktotabelon. |

## Uzgvidilo

1. Malfermu `index.html` (aŭ la Vivantan paĝon). En la langeto **Atlaso** vi legas la foliojn de variantoj; ⚠ markas la proksimumojn.
2. Premu **▶ Ludi** sur folio aŭ iru al la langeto **Ludi** kaj elektu la varianton en „Agordo de matĉo" (celo, AI-nivelo, anoncoj, semo, lerna reĝimo, distingaj koloroj).
3. La disdonanto rotacias. Dum la oferto, la supra panelo montras al vi la elektojn: „Preni" aŭ „Pasi" (rondo 1), poste koloro aŭ „Pasi" (rondo 2); ĉe Contrée vi elektas la koloron kaj la valoron, poste vi povas duobligi/reduobligi; ĉe Jass vi elektas atuton, obe-abe, une-ufe aŭ „Schieben".
4. Dum la ludo, la oraj kartoj estas leĝaj, la malheligitaj estas malpermesataj. Alklaku, aŭ sagoj kaj Enter/Space por ludi. Se vi havas anoncojn, markobutonu „Anonci" antaŭ la unua karto.
5. Premu **Konsileto (H)** por konsilo de la forta AI.
6. Je la fino de la mano aperas la tabelo de poentoj; **Sekva mano** daŭrigas, kaj kiam la celo estas atingita la matĉo finiĝas. **Nova matĉo** restarigas.
7. La lingvo estas ŝanĝata per la elektilo supre dekstre; ĝi estas memorata en la retumilo.

## Privateco kaj reto

- Neniu reto: ekzistas neniu `fetch`, `XMLHttpRequest`, `WebSocket` aŭ ekstera rimedo; CSP `default-src 'none'` sen `connect-src`; skriptoj ruliĝas nur surbaze de la sha256-haketoj kalkulitaj dum konstruo; `style-src 'unsafe-inline'` estas necesa por la stiloj en la paĝo.
- Neniu telemetrio, neniu konto, neniuj kuketoj. `localStorage` konservas nur la lingvon, la AI-nivelon, la distingajn kolorojn, la varianton kaj la lokajn statistikojn.
- La solaj eksteraj ligiloj estas tiuj en la angulo de la paĝo (Buy Me a Coffee), kun `rel="noopener"`; ili malfermiĝas nur per alklako.

## Limoj kaj avertoj

- Belot ne havas unu solan regullibron: la ĉi tie elektitaj reguloj estas dokumentitaj sur ĉiu folio; ĉe tabloj en Rumanio ili diferencas (bile, „la jumătate", bizon, la interŝanĝo de 7).
- La reguloj estis kontrolitaj per publikaj paĝoj (Pagat, belot.md, belot.bg, Vikipedio) legitaj per aŭtomataj resumoj, ne el presitaj regullibroj; regionaj nuancoj povas esti malĝuste resumitaj. La termino „24" por capot ne povis esti kontrolita en fonto kaj ne estas uzata.
- La AI estas honesta (ĝi ne vidas la kaŝitajn kartojn) sed ne estas spertulo: nivelo 2 estas bona tablludanto; en la oferto ĝi uzas mallongajn simuladojn; ĝi modeligas la kontraŭulojn per sia propra heŭristiko, do ĝi povas preferi atendi, kie homo eltirus la atutojn.
- Ĝi ne estas hazardludo kun veto: neniu mono, premioj aŭ kontoj.
- Permesilo MIT (vidu sube).

## Fontoj

- Pagat.com: Belote, Coinche, Contrée, Bela, Belot, Klaverjassen, Schieber, Baloot — `https://www.pagat.com/jass/belote.html`, `/coinche.html`, `/contree.html`, `/bela.html`, `/belot.html`, `/klaverjassen.html`, `/schieber.html`, `/baloot.html`
- Belot.md: https://belot.md/reguli_new.php
- belot.bg: https://belot.bg/en/rules-belot/
- Vikipedio: https://ro.wikipedia.org/wiki/Belot · https://en.wikipedia.org/wiki/Belot · https://fr.wikipedia.org/wiki/Belote_contr%C3%A9e · https://hr.wikipedia.org/wiki/Belot · https://en.wikipedia.org/wiki/Klaverjas
- regles-du-jeu.net: https://www.regles-du-jeu.net/comment-compter-les-points-a-la-belote/

Regionaj diferencoj notitaj en la apo: belot.md uzas bile kaj la regulojn de bizon/interŝanĝo de 7; Pagat starigas la kontrakton belote super 81 kaj traktas 81–81 kiel „litige"; la falinta capot ĉe contrée estas 500 aŭ 410 laŭ la fonto.

## Loka rulado

Elŝutu `index.html` kaj malfermu ĝin en la retumilo; ĝi tute funkcias sen interreto. Neniu servilo, neniu instalo.

## Historio / Ŝanĝoprotokolo

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grandeco

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking

### 1.2.3 — 2026-10-22

poluro por poŝaparatoj kaj alirebleco: teksto almenaŭ 12 px kaj tuŝceloj almenaŭ 24 px. la teknika etikedo nun listigas ĉiujn 8 interfacajn lingvojn; videbla klavara fokuso sur ĉiu kontrolilo.

### 1.1.0 — 2026-10-14
- Savkopio kaj etikedado de datenoj (fff-kit).

### 1.0.0 — 12 oktobro 2026
- La versio kaj la dato de la lasta ĝisdatigo estas montrataj en la apo (piedlinio).

### 11.10.2026 (tria ĝisdatigo) — 11 oktobro 2026
- La poentfolio de la matĉo en la rezulta fenestro (aldonitaj poentoj kaj sumo por ĉiu mano), en 7 lingvoj.
- La kaplinio de la tabelo de manrezulto havis malplenan kolumnon (raportita de axe kiam la fenestro estas malfermita); ĝi nun havas (vide kaŝitan) etikedon.
- Libera spaco sub la enhavo, por ke la fiksita vidaĵo „Subteno" ne plu povu kovri la lastajn butonojn; CSP: `connect-src 'none'`.

### 11.10.2026 (dua ĝisdatigo) — 11 oktobro 2026
- La mallongaj etikedoj sur la atlasaj kartoj (ekz. „4 ludantoj", „32 kartoj", „atuto en 2 rondoj", „oferto") estis montrataj en la rumana en ĉiu lingvo; ili nun estas tradukitaj en la 7 interfacajn lingvojn, kaj la atlasa serĉo trovas ilin ankaŭ en la elektita lingvo.
- Poŝtelefone (≤620 px): la langetoj (Atlaso, Ludi, Pri) kuntenas en unu vico, la kaplinio okupas malpli da spaco.

### 11.10.2026 — 11 oktobro 2026
- Alirebleco: titoloj de nivelo 2 (vide kaŝitaj) por ĉiu langeto, la bloko „Subteno" kiel etikedita regiono (aside); axe-kontrolo sen malobservoj ĉe ambaŭ grandecoj.

## Permesilo

MIT — vidu la dosieron `LICENSE`.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, alexio@trom.tf

## Resumo

Belot fără frontiere estas unudosiera, senreta atlaso kaj ludo de la belote-familio: rumana Belot (prioritato), klasika franca Belote, Belote contrée, Bela, Klaverjas (Amsterdamo kaj Roterdamo) kaj Jass (Schieber) estas ludeblaj kontraŭ AI, kiu neniam vidas kaŝitajn manojn; kvin pliaj parencoj estas nur-atlasaj. Ĉiu proksimumo estas markita per ⚠. UI en 8 lingvoj (longaj tekstoj nur en la rumana kaj angla), ludebla per klavaro, opcio por kolorblindeco, neniu reto, neniu telemetrio, neniu konto. Permesilo: nedeklarita (decido de la aŭtoro).
