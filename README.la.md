# Belot fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.3.3 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis; recensio diei 2026-10-27 adhibita (vide CHANGELOG.md); ludus multiplex localis unitus **in consilio est**, nondum perfectus · **Sine rete:** plene (nullae petitiones retis)

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas et ludus contra intellegentiam artificialem localem: belot Romanicum eiusque cognata (belote, contrée, bela, klaverjas, jass), in uno tabulario HTML, sine rete.

**Applicatio viva:** https://chiuta.github.io/Belot-fara-frontiere/

![Imago screenshot](screenshot.en.png)

## Quid sit

Atlas familiae belote/bela/klaverjas/jass et ludus: tu et socius artificialis contra duos adversarios artificiales, ad mensam quattuor ludentium. Prima cura est belot Romanicum (32 chartae, triumphus duabus rotundis electus, denuntiationes, necessitas sequendi colorem / triumphandi / superandi triumphum, capot, ludus ad 501/1001). Ceterae varietates eodem motore parametris instructo aguntur. Totum est unum `index.html` (~200 KB), sine dependentiis, sine litteris vel imaginibus externis, sine ratione, sine telemetria. Chartae per CSS pinguntur.

## Facultates

In codice et in probationibus comprobatae:

- **7 varietates ludibiles** (tabula infra) in motore parametris instructo (licitatio, necessitates, computatio punctorum, denuntiationes configurabiles) et **5 introitus in atlante tantum**.
- **Belot Romanicum**: valores triumphi J 20, 9 14, A 11, 10 10, K 4, Q 3, 8/7 = 0; extra triumphum A 11, 10 10, K 4, Q 3, J 2; triumphus duabus rotundis post chartam detectam (distributor potest in secunda rotunda cogi, ad libitum); denuntiationes terță 20 / cincizeci 50 / sută 100 / careu (J 200, 9 150, A-10-K-Q 100) / belot 20; ultima vasa +10 (summa 162); capot +90; regula "la jumătate"/casus in pagina descripta; meta 501 vel 1001.
- **Necessitates** sequendi colorem, triumphandi et superandi triumphum (excepto socio vincente, ubi regula varietatis id permittit); chartae illicitae obscurantur, et si eas ludere temptas, causa ostenditur.
- **Denuntiationes** sponte detectae (inquisitio exhaustiva optimae divisionis in series et quaternas), certamen inter partes (par = abolitio in RO — optione per vicissitudinem —, vicissitudo in ceteris), pars sine vasis denuntiationes amittit (belot manet).
- **IA cum 3 gradibus veris**: 0 fortuitus licitus; 1 heuristicus (aestimatio triumphi ex manu per simulationes, computatio triumphorum, ludus cum socio); 2 inquisitio PIMC (simulationes Monte Carlo in "mundis" cum visis congruentibus). IA **ad manus occultas aditum non habet** (tantum conspectum ludentis accipit); exceptio: optio expressa "Modus discendi", quae manus **tibi ostendit** — IA tamen eis non utitur.
  **Simulatione comprobatum** (`tests/niveluri-sim.test.mjs`, regulae Romanicae, 240 manus per par, sedes alternatae, exitus diei 2026-10-27): gradus 2 vincit gradum 0 numeris 171–67 (z = 6.7), gradus 1 vincit gradum 0 numeris 163–74 (z = 5.8); gradus 2 vincit gradum 1 numeris 139–100 (margo medius +22 puncta/manum, z = 2.5, vix in limine significantiae — discrimen inter 1 et 2 verum est sed parvum).
- **Belot (K+Q triumphi)**: in belot Romanico denuntiatur tantum ad alteram chartam (IA nihil ex prima deducit); in ceteris varietatibus, ad primam, ut apud Pagat.
- **Monitum** (H): IA gradus 2 chartam vel licitationem suggerit.
- **Tabula punctorum**: post alteram manum, fenestra eventus tabulam omnium manuum certaminis ostendit (puncta addita → summa), in 8 linguis.
- **Miscitio** cum `crypto.getRandomValues` et electione per reiectionem; **semen optionale** (mulberry32) pro distributionibus repetibilibus.
- **Atlas** quaeribilis et filtrabilis (ludibile/atlas tantum, familia), cum paginis: regulae, differentiae regionales, ⚠ approximationes, fontes.
- **Interfacies in 8 linguis** (RO/EN/FR/IT/ES/PT/DE/HU), cum detectione automatica et selectore. Textus longi (paginae atlantis, sectio De hac applicatione) plene exstant Romanice et Anglice; in FR/IT/ES/PT/DE/HU versio Anglica monstratur cum nota discreta "textus Anglicus".
- **Accessibilitas**: plene per tabulam clavium ludibilis (sagittae + Enter/Space, H pro monito), `aria-live` pro statu ludi, focus visibilis, areae tactus saltem 44 px, `prefers-reduced-motion`, modus colorum distinctorum pro caecitate colorum (♦ caeruleus, ♣ viridis), nulla volutatio horizontalis ad 390 px.
- Statistica localis (certamina ludita/victa) et praeferentiae (lingua, gradus, colores) in `localStorage`, in truncis `try/catch`; applicatio etiam sine eis operatur.

## Varietates

| Nomen | Ludibile? | ⚠ Approximationes |
|---|---|---|
| Belot Romanicum | ita | ⚠ Nullus liber regularum officialis exstat: "la jumătate"/casus est electio auctoris (casus ⇒ adversarii omnia capiunt, belot manet; par = tenuit). Nullae "bile" (puncta exacta), nulla permutatio septenarii, nullus bizon. Charta detecta semper ei datur qui triumphum eligit. Denuntiationes (terță/cincizeci/sută/careu) tantum ad primam chartam; belot denuntiatur tantum ad alteram chartam. Duo puncta inter fontes disputata sunt optiones in "Institutione certaminis": triumphatio obligatoria etiam super socium (belot.md) vel exempta (Pagat; praedefinitum exemptum) et denuntiationes aequales abolitae (belot.md; praedefinitum) vel prima per vicissitudinem (Pagat). |
| Belote classica (Gallia) | ita | ⚠ Par 81–81 "litige" non adhibet; puncta exacta servantur. |
| Belote contrée (Coinche) | ita | ⚠ Denuntiationes serierum/quaternarum praedefinite exstinguuntur (optionales, cum regulis belote classicae); nullum "sans atout/tout atout"; capot lapsum 500 (electio). |
| Bela (Croatia/Serbia) | ita | ⚠ Tantum ludus basicus cum 6 chartis ad 4 ludentes; nulla "otvorena bela"; puncta exacta loco tabulae punctorum regionalis. |
| Klaverjas Amsterdams | ita | ⚠ Licitatio simplificata (primus qui non transit triumphum eligit, ultimus cogitur); nullum "verzaakt", nulla computatio torneamentorum. |
| Klaverjas Rotterdams | ita | ⚠ Eaedem approximationes ac Amsterdams. |
| Jass (Schieber, Helvetia) | ita | ⚠ Chartae Gallicae loco chartarum Helveticarum; multiplicatores colorum (♠ ♦ ×2) et meta 1500 electi et descripti; weis simplificati (una tantum pars weis suos numerat; quaterna centum punctorum seriem centum punctorum superat et par totale per vicissitudinem decernitur — in fonte non confirmatum); une-ufe cum 6 = 0 et Asso = 11 (aliae mensae: 6 = 11, Asso = 0); nullum Differenzler/Coiffeur. |
| Belot Bulgaricum | atlas tantum | ⚠ Contractus "sine triumpho"/"omnes triumphi" in motore non sunt. |
| Belot pro duobus / pro tribus | atlas tantum | ⚠ Motor in 4 ludentibus societate coniunctis aedificatus est. |
| Baloot | atlas tantum | ⚠ Non perfectum. |
| Clobyosh / Klabberjass | atlas tantum | ⚠ Non perfectum. |
| Coiffeur (Jass) | atlas tantum | ⚠ Tabulam contractuum non habet. |

## Manuductio usoris

1. Aperi `index.html` (vel paginam Live). In pagina **Atlas** paginas varietatum legis; ⚠ approximationes notat.
2. Preme **▶ Ludere** in pagina vel adi paginam **Ludere** et varietatem elige in "Institutione certaminis" (meta, gradus IA, denuntiationes, semen, modus discendi, colores distincti).
3. Distributor vicissim mutatur. In licitatione, tabula superior electiones tibi ostendit: "Capere" vel "Transire" (prima rotunda), deinde color vel "Transire" (secunda rotunda); ad Contrée colorem et valorem eligis, deinde duplicare/reduplicare potes; ad Jass triumphum, obe-abe, une-ufe vel "Schieben" eligis.
4. In ludo, chartae aureae licitae sunt, obscuratae vetitae. Preme, vel sagittis et Enter/Space ludere. Si denuntiationes habes, nota "Denuntiare" ante primam chartam.
5. Preme **Monitum (H)** pro consilio ab IA forti.
6. In fine manus tabula punctorum apparet; **Manus proxima** pergit, et cum meta attingitur, certamen finitur. **Novum certamen** omnia restituit.
7. Lingua ex selectore in dextro angulo superiore mutatur; in navigatro memoratur.

## Secretum et rete

- Nulla rete: nullum `fetch`, `XMLHttpRequest`, `WebSocket` nec resursus externus exstat; CSP `default-src 'none'` sine `connect-src`; scripta tantum ex hashibus sha256 in aedificatione computatis exsecutioni dantur; `style-src 'unsafe-inline'` necessarium est pro stilis in pagina.
- Nulla telemetria, nulla ratio, nulla crustula. `localStorage` tantum linguam, gradum IA, colores distinctos, varietatem et statistica localia servat.
- Soli nexus externi sunt illi in angulo paginae (Buy Me a Coffee), cum `rel="noopener"`; tantum ad clicum aperiuntur.

## Fines et monita

- Belot unum librum regularum non habet: regulae hic electae in unaque pagina describuntur; ad mensas in Romania differunt (bile, "la jumătate", bizon, permutatio septenarii).
- Regulae per paginas publicas (Pagat, belot.md, belot.bg, Wikipedia) per summaria automatica lectas comprobatae sunt, non ex libris impressis; nuntiae regionales male summari possunt. Terminus "24" pro capot in fonte comprobari non potuit et non adhibetur.
- IA proba est (chartas occultas non videt) sed non est perita: gradus 2 est bonus ludens ad mensam; in licitatione brevibus simulationibus utitur; adversarios sua heuristica modelat, itaque exspectare potest ubi homo triumphos extraheret.
- Non est ludus fortunae cum sponsione: nulla pecunia, nulla praemia, nullae rationes.
- Licentia MIT (vide infra).

## Fontes

- Pagat.com: Belote, Coinche, Contrée, Bela, Belot, Klaverjassen, Schieber, Baloot — `https://www.pagat.com/jass/belote.html`, `/coinche.html`, `/contree.html`, `/bela.html`, `/belot.html`, `/klaverjassen.html`, `/schieber.html`, `/baloot.html`
- Belot.md: https://belot.md/reguli_new.php
- belot.bg: https://belot.bg/en/rules-belot/
- Wikipedia: https://ro.wikipedia.org/wiki/Belot · https://en.wikipedia.org/wiki/Belot · https://fr.wikipedia.org/wiki/Belote_contr%C3%A9e · https://hr.wikipedia.org/wiki/Belot · https://en.wikipedia.org/wiki/Klaverjas
- regles-du-jeu.net: https://www.regles-du-jeu.net/comment-compter-les-points-a-la-belote/

Differentiae regionales in applicatione notatae: belot.md "bile" et regulas bizon/permutationis septenarii adhibet; Pagat contractum belote supra 81 ponit et 81–81 "litige" tractat; capot lapsum ad contrée est 500 vel 410 secundum fontem.

## Operatio localis

Descarga `index.html` et aperi in navigatro; plene sine interrete operatur. Nullus servus, nulla installatio.

## Historia / Changelog

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: areae tactus et magnitudo textus minima

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iterationum, tutela contra clickjacking

### 1.2.3 — 2026-10-22

perfectio mobilis et accessibilitatis: textus saltem 12 px et areae tactus saltem 24 px. titulus technicus nunc omnes 8 linguas interfaciei enumerat; focus clavium visibilis in omni instrumento.

### 1.1.0 — 2026-10-14
- Tutela (backup) et notatio datorum (fff-kit).

### 1.0.0 — 12 Octobris 2026
- Versio et dies ultimae renovationis in applicatione monstrantur (in pede paginae).

### 11.10.2026 (tertia renovatio) — 11 Octobris 2026
- Tabula punctorum certaminis in fenestra eventus (puncta addita et summa pro unaquaque manu), in 7 linguis.
- Tabula eventus manus caput columnae vacuum habebat (ab axe notatum cum fenestra aperta est); nunc titulum (visu occultum) habet.
- Spatium liberum sub contento, ut elementum fixum "Auxilium" ultima bottona iam tegere non possit; CSP: `connect-src 'none'`.

### 11.10.2026 (secunda renovatio) — 11 Octobris 2026
- Tituli breves in chartis atlantis (e.g. "4 ludentes", "32 chartae", "triumphus in 2 rotundis", "licitatio") in omni lingua Romanice monstrabantur; nunc in 7 linguas interfaciei translati sunt, et inquisitio atlantis eos etiam in lingua electa invenit.
- Mobile (≤620 px): tabulae (Atlas, Ludere, De applicatione) in una serie conveniunt, caput minus spatii occupat.

### 11.10.2026 — 11 Octobris 2026
- Accessibilitas: capita gradus 2 (visu occulta) pro unaquaque tabula, sectio "Auxilium" ut regio titulata (aside); comprobatio axe sine violationibus in utraque magnitudine.

## Licentia

MIT — vide tabularium `LICENSE`.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, alexio@trom.tf

## Summarium

Belot fără frontiere est atlas et ludus familiae belote in uno tabulario, sine rete: belot Romanicum (prima cura), belote classica Gallica, belote contrée, Bela, Klaverjas (Amsterdam et Rotterdam) et Jass (Schieber) contra IA ludi possunt quae manus occultas numquam videt; quinque alia cognata in atlante tantum sunt. Omnis approximatio per ⚠ notatur. Interfacies in 8 linguis (textus longi Romanice et Anglice tantum), per tabulam clavium ludibilis, optio pro caecitate colorum, nulla rete, nulla telemetria, nulla ratio. Licentia: non declarata (auctoris decisio).
