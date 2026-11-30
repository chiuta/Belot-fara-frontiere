# Belot fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.3.3 · **Ultimo nevipe:** 2026-11-22

**Stari:** stabilo; peravipen katar 2026-10-27 kerdo applikuimen (dikh CHANGELOG.md); jekh locali multiplayer **si planuimen**, ma na kerdo hari · **Offline:** sasto (bi nisave rrugenge kerimata)

Ćhibă le interfaceske: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh atlas thaj jekh khelipen pe jekh locali AI: o romanesko belot thaj leskere phralipen (belote, contrée, bela, klaverjas, jass), ando jekh HTML file, offline.

**Aplicația live:** https://chiuta.github.io/Belot-fara-frontiere/

![Screenshot](screenshot.en.png)

## So si

Jekh atlas le familiyako belote/bela/klaverjas/jass thaj jekh khelipen: tu thaj jekh AI partneri against duj AI protivnika, pe jekh astal le 4 khelutorendar. E 1. prioriteta si o romanesko belot (32 karti, o atuto cidel pe duj ture, announcements, o detoria te jas pala e sama / atuto / te marel pe atuto, capot, khelipen dži ko 501/1001). Le aver variante dźan pe o ista parametrizuimen motor. Sa si ando jekh `index.html` (~200 KB), bi dependențe, bi hramome ćhibă vaś imaginja andar avri, bi account, bi telemetria. E karti si ćidine ando CSS.

## Funkcie

Verificuime ando kod thaj ando teste:

- **7 variante save šaj kheles** (e tabla tale) pe jekh parametrizuimen motor (licitația, detoria, ćhidipen le punktenge, announcements save šaj ćhines) thaj **5 shute ando atlas kebăr**.
- **Romanesko belot**: o valori le atutoske J 20, 9 14, A 11, 10 10, K 4, Q 3, 8/7 = 0; avere sama A 11, 10 10, K 4, Q 3, J 2; atuto pe duj ture pala i karta kerdi pe sasto (o dealer šaj avel ćhindo ando 2. tur, opțional); announcements terță 20 / cincizeci 50 / sută 100 / careu (J 200, 9 150, A-10-K-Q 100) / belot 20; o pharuno trick +10 (sa 162); capot +90; o rig "la jumătate"/fall hramome pe i foaia; scopo 501 vai 1001.
- **Detoria** te jas pala e sama, atuto thaj te marel pe atuto (ćhin kana o partneri ćhalel, kana o rig le variantaki muklel); e karti save na si legale si tunjarde, thaj te probales te khelel len sikavel o sebepo.
- **Announcements** cidine korkoro (kheldo ćhindo dikhipen le pučhe šukar ćhinaduripen ando secvențe thaj štar-ke-jek), garipen maškar e ekipe (egal = anulipen ando RO — opțional rotația —, rotația ando avere), i ekipa bi tricks našalel e announcements (o belot ačhel).
- **AI le 3 čače nivelenca**: 0 random legali; 1 euristika (te dikhel o atuto andar o vast pale simulații, numarimen le atutengo, khelipen le partnerea); 2 PIMC rodipen (simulații Monte Carlo pe "lumi" so si pe lačhimata le so dikhla). O AI **naj leske rig ko garude vasta** (lel samo i dikhipen le khelutoresko); avri: i opțiuni "Ćhibă le sikaviba", savi **sikavel tuke** e vasta — o AI ni atunci na use len.
  **Verificuime prekal simulație** (`tests/niveluri-sim.test.mjs`, romanesko rig, 240 vasta pe zuvlo, e thana ćhirdine, rezultate katar 2026-10-27): o nivel 2 marel o nivel 0 171–67 (z = 6,7), o nivel 1 marel o nivel 0 163–74 (z = 5,8); o nivel 2 marel o nivel 1 139–100 (maškaripen +22 punkte/vast, z = 2,5, tano ko ćhinipen le semnificațiake — i diferența maškar 1 thaj 2 si čači, ama cini).
- **Belot (K+Q le atutosko)**: ando romanesko belot si phenimen numa ko dujto karti (o AI ni ćhinel khanči andar i angluni karti); ando aver variante, ko angluno, sar ando Pagat.
- **Sugestia** (H): o AI nivel 2 sugerisarel jekh karta vai jekh licitație.
- **Foaia le punktenge**: pala o dujto vast, o prozor le rezultatesko sikavel e tabla le sa vastenge le meciosko (punkte thaj ćhidine → total), ando 8 ćhibă.
- **Mešavipen** le `crypto.getRandomValues` thaj rejection sampling; **seed opțional** (mulberry32) vaś vasta save šaj te kerel pale.
- Jekh **Atlas** save šaj rodes thaj filtrues (khelimen/numa atlas, familia), le foile: rig, diferenți pe regiuni, ⚠ aproximări, izvora.
- **Interfața ando 8 ćhibă** (RO/EN/FR/IT/ES/PT/DE/HU), le automatiko dikhipen thaj jekh selectori. E ğinde lekhipena (e foile le atlasoske, e secția Despre) si sasti ando romanes thaj ando angliko; ando FR/IT/ES/PT/DE/HU si sikavdi e angliki versia le jekh cini nota "lekhipen ando angliko".
- **Accesibilitate**: sasto khelimen le klaviaturaha (strelle + Enter/Space, H vaś sugestia), `aria-live` vaś o stari le khelipnaski, dikhimen focus, ținte tactile le 44 px minimum, `prefers-reduced-motion`, jekh mod le disticte rangenge vaś o daltonism (♦ albastro, ♣ zeleno), bi orizontalo scroll ko 390 px.
- Locali statistika (meciuri khelde/zumavde) thaj preferințe (ćhib, nivel, rangi) ando `localStorage`, ando blocuri `try/catch`; i aplicația kerel buti vi bi lende.

## Variante

| Nav | Šaj khelel? | ⚠ Aproximări |
|---|---|---|
| Romanesko belot | va | ⚠ Naj oficialo carte le regulaki: "la jumătate"/fall si alegerea le autorosko (jekh fall ⇒ o protivnika len sa, o belot ačhel; egal = ačhilo). Naj "bile" (punkte exacte), naj schimb le 7, naj bizon. I karta kerdi pe sasto džal sempre ko kon alegel o atuto. Announcements (terță/cincizeci/sută/careu) numa ko angluni karti; o belot si phenimen numa ko dujto karti. Duj punkte vaś save e izvora na si jekhe si opțiuni ando "Setarea le meciosko": obligatorio atuto vi pe o partneri (belot.md) vs. scutime (Pagat; implicit scutime) thaj announcements egale anulime (belot.md; implicit) vs. o angluno ando rotație (Pagat). |
| Belote clasico (Francia) | va | ⚠ I egalitate 81–81 na applikuil "litige"; e punkte ačhen exacte. |
| Belote contrée (Coinche) | va | ⚠ E announcements le secvențenge/štar-ke-jek si desactivuime implicit (opțional, le regulenca le belote clasikonge); naj "sans atout/tout atout"; capot pherdo 500 (alegere). |
| Bela (Hrvatska/Srbia) | va | ⚠ Numa o bazno khelipen le 6 kartenca le 4 khelutorenca; naj "otvorena bela"; punkte exacte ando than le foaia regionali. |
| Klaverjas Amsterdams | va | ⚠ Simplificuime licitație (o angluno so na dela pas alegel o atuto, o paluno si dendo); naj "verzaakt", naj punctaj le turnirengo. |
| Klaverjas Rotterdams | va | ⚠ E ista aproximări sar ando Amsterdams. |
| Jass (Schieber, Elveția) | va | ⚠ Karti franceze ando than le elvețiengo; multiplicatora le sematenge (♠ ♦ ×2) thaj scopo 1500 alesime thaj hramome; weis simplificuime (numa jekh ekipa lel e punkte le weis; o štar-ke-jek le 100 marel e secvența le 100 thaj jekh egalitate sasti džal pe rotație — na si confirmuime ando izvor); une-ufe le 6 = 0 thaj Aso = 11 (ando avere astala: 6 = 11, Aso = 0); naj Differenzler/Coiffeur. |
| Belot bulgarsko | numa atlas | ⚠ E contracta "no trump"/"all trump" naj ando motor. |
| Belot vaś duj / vaś trin | numa atlas | ⚠ O motor si kerdo pe 4 khelutora ando partnerat. |
| Baloot | numa atlas | ⚠ Na kerdo. |
| Clobyosh / Klabberjass | numa atlas | ⚠ Na kerdo. |
| Coiffeur (Jass) | numa atlas | ⚠ Naj leske tabla le contractenge. |

## Ghid le użitorosko

1. Putar `index.html` (vai i pagina Live). Ando tab **Atlas** genes e foile le varianteng; ⚠ sikavel e aproximări.
2. Mar **▶ Khel** pe jekh foaia vai dža ko tab **Khel** thaj alege i varianta ando "Setarea le meciosko" (scopo, nivelo le AI, announcements, seed, mod le sikaviba, disticte rangi).
3. O dealer rotel. Ando licitație, o panou opral sikavel tuke e alegerea: "Lel" vai "Pas" (tur 1), pala kodia jekh sema vai "Pas" (tur 2); ando Contrée alegesa i sema thaj o valori, pala kodia šaj te dubleis/redubleis; ando Jass alegesa atuto, obe-abe, une-ufe vai "Schieben".
4. Ando khelipen, e somnakune karti si e legale, e tunjarde si zabranime. Mar pe len, vai strelle thaj Enter/Space te khelel. Te si tuke announcements, ćhin "Announce" angla i angluni karti.
5. Mar **Sugestia (H)** vaś jekh sfato katar o zuralo AI.
6. Ko agor le vastesko avel i tabla le punktenge; **Aver vast** džal majdur, thaj kana o scopo si ašundo o meci agorisarel. **Aver meci** keravel savoro pale.
7. I ćhib čhivel pe katar o selectori opral ko dešno; o browser phandel la ando godi.

## Privatnost thaj rrugi

- Naj rrugi: naj `fetch`, `XMLHttpRequest`, `WebSocket` vai resursa andar avri; CSP `default-src 'none'` bi `connect-src`; e scripte dźan numa pe e hash-a sha256 kalkulime ko build; `style-src 'unsafe-inline'` si trobuj vaś e stila andi pagina.
- Naj telemetria, naj account, naj cookies. `localStorage` rakhel numa i ćhib, o nivelo le AI, e disticte rangi, i varianta thaj i locali statistika.
- E korkoro linkura andar avri si kola andi kuća le paginaki (Buy Me a Coffee), le `rel="noopener"`; putren numa kana marel pe lende.

## Limite thaj avertismente

- O belot naj lesko jekh carte le regulaki: e regule alesime akaja si hramome pe sa foaia; ko astala ande Romania si diferite (bile, "la jumătate", bizon, o schimb le 7).
- E regule si verificuime prekal publike pagine (Pagat, belot.md, belot.bg, Wikipedia) genime prekal automatiko rezumata, na andar tipărime carte le regulenge; e regionale nuanse šaj te si rezumime nalačhes. O termen "24" vaś capot na šaj te verificuil ande jekh izvor thaj na si użitime.
- O AI si čačo (na dikhel e garude karti) ama naj ekspert: o nivel 2 si jekh lačho khelutori pe astal; ando licitație użitil cine simulații; modeluil e protivnikuren pe lesko korkoro euristika, vaj šaj te kamel te aćhel kaj jekh manuš si te cidel e atuturen.
- Naj jekh khelipen le baxtako pe pariba: naj love, premii vai accounturi.
- MIT licența (dikh tale).

## Izvora

- Pagat.com: Belote, Coinche, Contrée, Bela, Belot, Klaverjassen, Schieber, Baloot — `https://www.pagat.com/jass/belote.html`, `/coinche.html`, `/contree.html`, `/bela.html`, `/belot.html`, `/klaverjassen.html`, `/schieber.html`, `/baloot.html`
- Belot.md: https://belot.md/reguli_new.php
- belot.bg: https://belot.bg/en/rules-belot/
- Wikipedia: https://ro.wikipedia.org/wiki/Belot · https://en.wikipedia.org/wiki/Belot · https://fr.wikipedia.org/wiki/Belote_contr%C3%A9e · https://hr.wikipedia.org/wiki/Belot · https://en.wikipedia.org/wiki/Klaverjas
- regles-du-jeu.net: https://www.regles-du-jeu.net/comment-compter-les-points-a-la-belote/

Regionale diferenți hramome ando aplicația: belot.md użitil bile thaj e regule bizon/schimbo le 7; Pagat ćhivel o contracto belote opral 81 thaj dikhel 81–81 sar "litige"; o capot pherdo ando contrée si 500 vai 410 pe o izvor.

## Te džas locali

Ćhin `index.html` thaj putar les ando browser; kerel buti sasto bi internet. Bi server, bi instalipen.

## Istoria / Changelog

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: ținte tactile thaj minimo mărime le lekhipnaski

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iterații, protecția pe clickjacking

### 1.2.3 — 2026-10-22

polish vaś mobil thaj accesibilitate: lekhipen le 12 px minimum thaj ținte tactile le 24 px minimum. o tehnikano etiketa akana sikavel sa e 8 ćhibă le interfaceske; dikhimen keyboard focus pe sa control.

### 1.1.0 — 2026-10-14
- Backup thaj etiketarimen le datenge (fff-kit).

### 1.0.0 — 12 octombrie 2026
- I versia thaj i data le ultimo nevipnaski si sikavde ando aplicația (footer).

### 11.10.2026 (o trinto nevipen) — 11 octombrie 2026
- I foaia le punktenge le meciosko ando prozor le rezultatesko (punkte ćhidine thaj total vaś sa vast), ando 7 ćhibă.
- I tabla le rezultatesko le vastesko sas jekh zuzo header le kolonake (sikavdo katar axe kana o prozor si putardo); akana si les jekh label (dikhlo bi).
- Zuzo than tale le conținutosko, kaj o fixo widget "Suport" te na mai pokrel e paluni butoane; CSP: `connect-src 'none'`.

### 11.10.2026 (o dujto nevipen) — 11 octombrie 2026
- E cine etikete pe e kartele le atlasoske (p.ex. "4 khelutora", "32 karti", "atuto ando 2 ture", "licitație") sikade pe romanes ande sa ćhib; akana si ćhibardime ando 7 ćhibă le interfaceske, thaj o rodipen ando atlas arakhel len vi ando alesi ćhib.
- Mobil (≤620 px): e tabura (Atlas, Khel, Despre) ćhinen pe jekh rând, o header lel maj cino than.

### 11.10.2026 — 11 octombrie 2026
- Accesibilitate: titluri le nivel 2 (dikhime bi) vaś sa tab, o bloco "Suport" sar regiune etiketuime (aside); verificarimen axe bi încălcări ko duj mărimi.

## Licența

MIT — dikh e file `LICENSE`.

## Autori

Alexio — Alexandru-Ionuț Chiuță, alexio@trom.tf

## Rezumat

Belot fără frontiere si jekh atlas thaj khelipen ando jekh file, offline, le familiyako belote: o Belot romanesko (prioritate), o Belote clasico franceso, o Belote contrée, i Bela, o Klaverjas (Amsterdams thaj Rotterdams) thaj o Jass (Schieber) si khelimen against jekh AI so ni dikhel e garude vasta; pandž aver phrala si numa ando atlas. Sa aproximarea si sikavdi le ⚠. UI ando 8 ćhibă (ğinde lekhipena numa ando romanes thaj ando angliko), khelimen le klaviaturaha, opțiune vaś daltonism, bi rrugi, bi telemetria, bi account. Licența: na declarime (o autoroski decizia).
