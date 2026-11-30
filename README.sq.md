# Belot fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.3 · **Përditësimi i fundit:** 22 nëntor 2026

**Statusi:** i qëndrueshëm; rishikimi i 27.10.2026 u zbatua (shih CHANGELOG.md); loja e unifikuar lokale me shumë lojtarë është **e planifikuar**, ende e pazbatuar · **Offline:** i plotë (pa kërkesa rrjeti)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një atlas dhe një lojë kundër një IA lokale: belot-i rumun dhe të afërmit e tij (belote, contrée, bela, klaverjas, jass), në një skedar të vetëm HTML, offline.

**Aplikacioni live:** https://chiuta.github.io/Belot-fara-frontiere/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

Një atlas i familjes belote/bela/klaverjas/jass dhe një lojë: ju dhe një partner IA kundër dy kundërshtarëve IA, në një tavolinë me 4 lojtarë. Prioriteti 1 është belot-i rumun (32 letra, atuja zgjidhet në dy raunde, njoftimet, detyrimi për të ndjekur bojën / atunë / mbitejkalimin me atu, capot, loja deri në 501/1001). Variantet e tjera funksionojnë në të njëjtin motor të parametrizuar. Gjithçka është një `index.html` i vetëm (~200 KB), pa varësi, pa shkronja ose imazhe të jashtme, pa llogari, pa telemetri. Letrat vizatohen me CSS.

## Veçoritë

Të verifikuara në kod dhe në teste:

- **7 variante të luajtshme** (tabela më poshtë) në një motor të parametrizuar (liçitimi, detyrimet, pikëzimi, njoftimet e konfigurueshme) dhe **5 zëra vetëm në atlas**.
- **Belot-i rumun**: vlerat e atusë J 20, 9 14, A 11, 10 10, K 4, Q 3, 8/7 = 0; jo-atu A 11, 10 10, K 4, Q 3, J 2; atuja në dy raunde pas letrës së kthyer (shpërndarësi mund të detyrohet në raundin 2, opsional); njoftimet terță 20 / cincizeci 50 / sută 100 / careu (J 200, 9 150, A-10-K-Q 100) / belot 20; dora e fundit +10 (gjithsej 162); capot +90; rregulli „la jumătate"/rënies i dokumentuar në fletë; objektivi 501 ose 1001.
- **Detyrimet** për të ndjekur bojën, për të hedhur atu dhe për të mbitejkaluar me atu (përveç kur partneri fiton, aty ku rregulli i variantit e lejon); letrat e palejuara errësohen dhe përpjekja për t'i luajtur tregon arsyen.
- **Njoftimet** zbulohen automatikisht (kërkim shteruës i ndarjes më të mirë në sekuenca dhe katërshe), konkurrim midis ekipeve (barazim = anulim në RO — opsionalisht rotacion —, rotacion në të tjerat), ekipi pa asnjë dorë humbet njoftimet (belot-i mbetet).
- **IA me 3 nivele reale**: 0 e rastësishme e ligjshme; 1 heuristike (vlerësimi i atusë nga dora përmes simulimeve, numërimi i atusë, loja me partnerin); 2 kërkim PIMC (simulime Monte Carlo mbi „botë" të pajtueshme me atë që ka parë). IA **nuk ka akses te duart e fshehura** (merr vetëm pamjen e lojtarit); përjashtim: opsioni i qartë „Modaliteti i të mësuarit", i cili **ju tregon** duart — IA prapë nuk i përdor.
  **Kontrolluar me simulim** (`tests/niveluri-sim.test.mjs`, rregullat rumune, 240 dorë për çift, vendet të alternuara, rezultatet e 27.10.2026): niveli 2 mundi nivelin 0 me 171–67 (z = 6,7), niveli 1 mundi nivelin 0 me 163–74 (z = 5,8); niveli 2 mundi nivelin 1 me 139–100 (diferenca mesatare +22 pikë/dorë, z = 2,5, thuajse në kufirin e rëndësisë — hendeku midis 1 dhe 2 është real, por i vogël).
- **Belot (K+Q e atusë)**: në belot-in rumun njoftohet vetëm me letrën e dytë (IA nuk nxjerr asnjë përfundim nga letra e parë); në variantet e tjera, me të parën, si te Pagat.
- **Ndihmë** (H): IA e nivelit 2 sugjeron një letër ose një liçitim.
- **Fleta e rezultateve**: pas dorës së dytë, dritarja e rezultatit shfaq tabelën e të gjitha dorëve të ndeshjes (pikët e shtuara → totali), në 8 gjuhë.
- **Përzierja** me `crypto.getRandomValues` dhe kampionim me refuzim; **farë opsionale** (mulberry32) për shpërndarje të riprodhueshme.
- Një **Atlas** i kërkueshëm dhe i filtrueshëm (e luajtshme/vetëm atlas, familja), me fletë: rregullat, dallimet rajonale, ⚠ përafrimet, burimet.
- **Ndërfaqe në 8 gjuhë** (RO/EN/FR/IT/ES/PT/DE/HU), me zbulim automatik dhe përzgjedhës. Tekstet e gjata (fletët e atlasit, seksioni Rreth) janë të plota në rumanisht dhe anglisht; në FR/IT/ES/PT/DE/HU shfaqet versioni anglisht me një shënim të përmbajtur „tekst në anglisht".
- **Qasshmëria**: plotësisht e luajtshme me tastierë (shigjetat + Enter/Space, H për ndihmë), `aria-live` për gjendjen e lojës, fokus i dukshëm, objektiva prekjeje prej të paktën 44 px, `prefers-reduced-motion`, një modalitet ngjyrash të dallueshme për daltonizmin (♦ blu, ♣ jeshile), pa lëvizje horizontale në 390 px.
- Statistikat lokale (ndeshje të luajtura/fituara) dhe preferencat (gjuha, niveli, ngjyrat) në `localStorage`, në blloqe `try/catch`; aplikacioni funksionon edhe pa to.

## Variantet

| Emri | I luajtshëm? | ⚠ Përafrimet |
|---|---|---|
| Belot-i rumun | po | ⚠ Nuk ka libër zyrtar rregullash: „la jumătate"/rënia është zgjedhje e autorit (një rënie ⇒ kundërshtarët marrin gjithçka, belot-i mbetet; barazim = mbajti). Pa „bile" (pika të sakta), pa këmbimin e 7-shit, pa bizon. Letra e kthyer shkon gjithmonë te ai që zgjedh atunë. Njoftimet (terță/cincizeci/sută/careu) vetëm me letrën e parë; belot-i njoftohet vetëm me letrën e dytë. Dy pika të diskutueshme midis burimeve janë opsione te „Konfigurimi i ndeshjes": mbitejkalimi i detyrueshëm me atu edhe mbi partnerin (belot.md) kundrejt përjashtimit (Pagat; parazgjedhja: përjashtim) dhe njoftimet e barabarta anulohen (belot.md; parazgjedhja) kundrejt të parit në rotacion (Pagat). |
| Belote klasike (Francë) | po | ⚠ Barazimi 81–81 nuk zbaton „litige"; pikët mbahen të sakta. |
| Belote contrée (Coinche) | po | ⚠ Njoftimet e sekuencave/katërsheve janë të çaktivizuara si parazgjedhje (opsionale, me rregullat e belote klasike); pa „sans atout/tout atout"; capot i rënë 500 (zgjedhje). |
| Bela (Kroaci/Serbi) | po | ⚠ Vetëm loja bazë me 6 letra për 4 lojtarë; pa „otvorena bela"; pika të sakta në vend të fletës rajonale të rezultateve. |
| Klaverjas Amsterdams | po | ⚠ Liçitim i thjeshtuar (i pari që nuk kalon zgjedh atunë, i fundit detyrohet); pa „verzaakt", pa pikëzim turneu. |
| Klaverjas Rotterdams | po | ⚠ Të njëjtat përafrime si te Amsterdams. |
| Jass (Schieber, Zvicër) | po | ⚠ Letra franceze në vend të letrave zvicerane; shumëzuesit e bojës (♠ ♦ ×2) dhe objektivi 1500 të zgjedhur e të dokumentuar; weis i thjeshtuar (vetëm një ekip pikëzon weis-et e tij; katërshja prej 100 mund sekuencën prej 100 dhe një barazim i plotë zgjidhet me rotacion — e pakonfirmuar në burim); une-ufe me 6 = 0 dhe Ace = 11 (në tavolina të tjera: 6 = 11, Ace = 0); pa Differenzler/Coiffeur. |
| Belot-i bullgar | vetëm atlas | ⚠ Kontratat „pa atu"/„gjithçka atu" nuk janë në motor. |
| Belot për dy / për tre | vetëm atlas | ⚠ Motori është ndërtuar mbi 4 lojtarë në partneritet. |
| Baloot | vetëm atlas | ⚠ I pazbatuar. |
| Clobyosh / Klabberjass | vetëm atlas | ⚠ I pazbatuar. |
| Coiffeur (Jass) | vetëm atlas | ⚠ Nuk ka tabelë kontratash. |

## Udhëzues përdorimi

1. Hapni `index.html` (ose faqen Live). Te skeda **Atlas** lexoni fletët e varianteve; ⚠ shënon përafrimet.
2. Shtypni **▶ Luaj** në një fletë ose shkoni te skeda **Luaj** dhe zgjidhni variantin te „Konfigurimi i ndeshjes" (objektivi, niveli i IA, njoftimet, fara, modaliteti i të mësuarit, ngjyrat e dallueshme).
3. Shpërndarësi ndryshon me radhë. Gjatë liçitimit, paneli i sipërm ju tregon zgjedhjet: „Marr" ose „Kaloj" (raundi 1), pastaj një bojë ose „Kaloj" (raundi 2); te Contrée zgjidhni bojën dhe vlerën, pastaj mund të dyfishoni/ridyfishoni; te Jass zgjidhni atunë, obe-abe, une-ufe ose „Schieben".
4. Gjatë lojës, letrat e arta janë të ligjshmet, ato të errësuarat janë të ndaluarat. Klikoni, ose shigjetat dhe Enter/Space për të luajtur. Nëse keni njoftime, shënoni „Njofto" para letrës së parë.
5. Shtypni **Ndihmë (H)** për këshillën e IA së fortë.
6. Në fund të dorës shfaqet tabela e pikëve; **Dora tjetër** vazhdon, dhe kur arrihet objektivi ndeshja përfundon. **Ndeshje e re** rivendos.
7. Gjuha ndryshohet nga përzgjedhësi lart djathtas; mbahet mend në shfletues.

## Privatësia dhe rrjeti

- Pa rrjet: nuk ka `fetch`, `XMLHttpRequest`, `WebSocket` ose burim të jashtëm; CSP `default-src 'none'` pa `connect-src`; skriptet ekzekutohen vetëm mbi bazën e hash-eve sha256 të llogaritura gjatë ndërtimit; `style-src 'unsafe-inline'` është i nevojshëm për stilet brenda faqes.
- Pa telemetri, pa llogari, pa cookie. `localStorage` ruan vetëm gjuhën, nivelin e IA, ngjyrat e dallueshme, variantin dhe statistikat lokale.
- Të vetmet lidhje të jashtme janë ato në qoshen e faqes (Buy Me a Coffee), me `rel="noopener"`; hapen vetëm me klikim.

## Kufizime dhe paralajmërime

- Belot-i nuk ka një libër të vetëm rregullash: rregullat e zgjedhura këtu janë të dokumentuara në çdo fletë; në tavolinat në Rumani ndryshojnë (bile, „la jumătate", bizon, këmbimi i 7-shit).
- Rregullat u kontrolluan nëpërmjet faqeve publike (Pagat, belot.md, belot.bg, Wikipedia) të lexuara përmes përmbledhjeve automatike, jo nga libra rregullash të shtypur; nuancat rajonale mund të jenë përmbledhur gabim. Termi „24" për capot nuk u verifikua dot në një burim dhe nuk përdoret.
- IA është e ndershme (nuk i sheh letrat e fshehura) por nuk është ekspert: niveli 2 është një lojtar i mirë tavoline; në liçitim përdor simulime të shkurtra; i modelon kundërshtarët me heuristikën e vet, kështu që mund të preferojë të presë aty ku një njeri do t'i tërhiqte atutë.
- Nuk është lojë fati me bast: pa para, çmime ose llogari.
- Licenca MIT (shih më poshtë).

## Burimet

- Pagat.com: Belote, Coinche, Contrée, Bela, Belot, Klaverjassen, Schieber, Baloot — `https://www.pagat.com/jass/belote.html`, `/coinche.html`, `/contree.html`, `/bela.html`, `/belot.html`, `/klaverjassen.html`, `/schieber.html`, `/baloot.html`
- Belot.md: https://belot.md/reguli_new.php
- belot.bg: https://belot.bg/en/rules-belot/
- Wikipedia: https://ro.wikipedia.org/wiki/Belot · https://en.wikipedia.org/wiki/Belot · https://fr.wikipedia.org/wiki/Belote_contr%C3%A9e · https://hr.wikipedia.org/wiki/Belot · https://en.wikipedia.org/wiki/Klaverjas
- regles-du-jeu.net: https://www.regles-du-jeu.net/comment-compter-les-points-a-la-belote/

Dallimet rajonale të shënuara në aplikacion: belot.md përdor bile dhe rregullat bizon/këmbimi i 7-shit; Pagat e vendos kontratën belote mbi 81 dhe e trajton 81–81 si „litige"; capot-i i rënë te contrée është 500 ose 410 në varësi të burimit.

## Ekzekutimi lokal

Shkarkoni `index.html` dhe hapeni në shfletues; funksionon plotësisht pa internet. Pa server, pa instalim.

## Historia / Ditari i ndryshimeve

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking

### 1.2.3 — 2026-10-22

përmirësime për celular dhe qasshmëri: tekst të paktën 12 px dhe objektiva prekjeje të paktën 24 px. etiketa teknike tani i rendit të 8 gjuhët e ndërfaqes; fokus i dukshëm tastiere në çdo kontroll.

### 1.1.0 — 2026-10-14
- Kopje rezervë dhe etiketim i të dhënave (fff-kit).

### 1.0.0 — 12 tetor 2026
- Versioni dhe data e përditësimit të fundit shfaqen në aplikacion (në fund të faqes).

### 11.10.2026 (përditësimi i tretë) — 11 tetor 2026
- Fleta e rezultateve të ndeshjes në dritaren e rezultatit (pikët e shtuara dhe totali për çdo dorë), në 7 gjuhë.
- Koka e tabelës së rezultatit të dorës kishte një kolonë bosh (e shënuar nga axe kur dritarja është e hapur); tani ka një etiketë (të fshehur vizualisht).
- Hapësirë e lirë poshtë përmbajtjes, që widget-i i fiksuar „Mbështetje" të mos mund t'i mbulojë më butonat e fundit; CSP: `connect-src 'none'`.

### 11.10.2026 (përditësimi i dytë) — 11 tetor 2026
- Etiketat e shkurtra në kartat e atlasit (p.sh. „4 lojtarë", „32 letra", „atu në 2 raunde", „liçitim") shfaqeshin në rumanisht në çdo gjuhë; tani janë përkthyer në 7 gjuhët e ndërfaqes, dhe kërkimi në atlas i gjen edhe në gjuhën e zgjedhur.
- Celular (≤620 px): skedat (Atlas, Luaj, Rreth) hyjnë në një rresht të vetëm, kreu zë më pak vend.

### 11.10.2026 — 11 tetor 2026
- Qasshmëria: tituj të nivelit 2 (të fshehur vizualisht) për çdo skedë, blloku „Mbështetje" si rajon i etiketuar (aside); kontrolli axe pa shkelje në të dyja madhësitë.

## Licenca

MIT — shih skedarin `LICENSE`.

## Autori

Alexio — Alexandru-Ionuț Chiuță, alexio@trom.tf

## Përmbledhje

Belot fără frontiere është një atlas dhe lojë e familjes belote në një skedar të vetëm, offline: Belot-i rumun (prioritet), Belote-i klasik francez, Belote contrée, Bela, Klaverjas (Amsterdam dhe Rotterdam) dhe Jass (Schieber) luhen kundër një IA që nuk i sheh kurrë duart e fshehura; pesë të afërm të tjerë janë vetëm në atlas. Çdo përafrim shënohet me ⚠. Ndërfaqe në 8 gjuhë (tekste të gjata vetëm në rumanisht dhe anglisht), e luajtshme me tastierë, opsion për daltonizmin, pa rrjet, pa telemetri, pa llogari. Licenca: e padeklaruar (vendim i autorit).
