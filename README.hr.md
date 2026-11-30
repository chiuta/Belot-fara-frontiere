# Belot fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Posljednje ažuriranje:** 2026-11-22

**Status:** stabilna; revizija od 27. 10. 2026. primijenjena (vidi CHANGELOG.md); objedinjeni lokalni multiplayer je **planiran**, još nije implementiran · **Offline:** potpuno (bez mrežnih zahtjeva)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas i igra protiv lokalne umjetne inteligencije: rumunjski belot i njegovi srodnici (belote, contrée, bela, klaverjas, jass), u jednoj HTML datoteci, offline.

**Aplikacija uživo:** https://chiuta.github.io/Belot-fara-frontiere/

![Snimka zaslona](screenshot.en.png)

## Što je to

Atlas obitelji belote/bela/klaverjas/jass i igra: vi i partner s umjetnom inteligencijom protiv dvaju protivnika s umjetnom inteligencijom, za stolom od 4 igrača. Prioritet 1 je rumunjski belot (32 karte, adut se bira u dva kruga, zvanja, obveza služenja boje / aduta / nadadutiranja, capot, igra do 501/1001). Ostale varijante rade na istom parametriziranom pokretaču. Sve je jedna datoteka `index.html` (~200 KB), bez ovisnosti, bez vanjskih fontova ili slika, bez računa, bez telemetrije. Karte su nacrtane u CSS-u.

## Značajke

Provjereno u kodu i u testovima:

- **7 igrivih varijanti** (tablica niže) na parametriziranom pokretaču (licitacija, obveze, bodovanje, podesiva zvanja) i **5 stavki samo u atlasu**.
- **Rumunjski belot**: vrijednosti aduta J 20, 9 14, A 11, 10 10, K 4, Q 3, 8/7 = 0; neaduti A 11, 10 10, K 4, Q 3, J 2; adut u dva kruga nakon otkrivene karte (djelitelj se u 2. krugu može prisiliti, neobavezno); zvanja terță 20 / cincizeci 50 / sută 100 / careu (J 200, 9 150, A-10-K-Q 100) / belot 20; zadnji štih +10 (ukupno 162); capot +90; pravilo „la jumătate“/pad dokumentirano na listu; cilj 501 ili 1001.
- **Obveze** služenja boje, aduta i nadadutiranja (osim kad uzima partner, ako to pravilo varijante dopušta); nedopuštene karte su zatamnjene, a pokušaj odigravanja pokazuje razlog.
- **Zvanja** otkrivena automatski (iscrpna pretraga najbolje podjele na nizove i četvorke), nadmetanje među timovima (izjednačenje = poništenje u RO — po želji rotacija —, rotacija u ostalima), tim bez štihova gubi zvanja (belot ostaje).
- **Umjetna inteligencija s 3 stvarne razine**: 0 nasumični dopušteni potez; 1 heuristika (procjena aduta iz ruke simulacijama, brojanje aduta, igra s partnerom); 2 pretraga PIMC (Monte Carlo simulacije na „svjetovima“ spojivima s onim što je vidjela). Umjetna inteligencija **nema pristup skrivenim rukama** (prima samo igračev pogled); iznimka: izričita opcija „Način učenja“, koja **vama prikazuje** ruke — umjetna inteligencija ih ipak ne koristi.
  **Provjereno simulacijom** (`tests/niveluri-sim.test.mjs`, rumunjska pravila, 240 podjela po paru, izmjenična mjesta, rezultati od 27. 10. 2026.): razina 2 pobjeđuje razinu 0 sa 171–67 (z = 6,7), razina 1 pobjeđuje razinu 0 sa 163–74 (z = 5,8); razina 2 pobjeđuje razinu 1 sa 139–100 (prosječna razlika +22 boda/podjela, z = 2,5, tek na rubu značajnosti — razlika između 1 i 2 je stvarna, ali mala).
- **Belot (K+Q aduta)**: u rumunjskom belotu zove se tek na drugoj karti (umjetna inteligencija ništa ne zaključuje iz prve karte); u ostalim varijantama na prvoj, kao na Pagatu.
- **Savjet** (H): umjetna inteligencija razine 2 predlaže kartu ili ponudu.
- **Zapisnik**: nakon druge podjele prozor s rezultatom prikazuje tablicu svih podjela meča (dodani bodovi → ukupno), na 8 jezika.
- **Miješanje** pomoću `crypto.getRandomValues` i rejection samplinga; **neobavezni seed** (mulberry32) za ponovljive podjele.
- **Atlas** s pretraživanjem i filtriranjem (igrivo/samo atlas, obitelj), s listovima: pravila, regionalne razlike, ⚠ aproksimacije, izvori.
- **Sučelje na 8 jezika** (RO/EN/FR/IT/ES/PT/DE/HU), s automatskim prepoznavanjem i izbornikom. Dugi tekstovi (listovi atlasa, odjeljak O aplikaciji) potpuni su na rumunjskom i engleskom; na FR/IT/ES/PT/DE/HU prikazuje se engleska verzija s diskretnom napomenom „tekst na engleskom“.
- **Pristupačnost**: potpuno igrivo tipkovnicom (strelice + Enter/razmaknica, H za savjet), `aria-live` za stanje igre, vidljiv fokus, dodirne površine od najmanje 44 px, `prefers-reduced-motion`, način razlučivih boja za daltonizam (♦ plavo, ♣ zeleno), bez vodoravnog pomicanja pri 390 px.
- Lokalna statistika (odigrani/dobiveni mečevi) i postavke (jezik, razina, boje) u `localStorage`, u blokovima `try/catch`; aplikacija radi i bez njih.

## Varijante

| Naziv | Igrivo? | ⚠ Aproksimacije |
|---|---|---|
| Rumunjski belot | da | ⚠ Ne postoji službeni pravilnik: „la jumătate“/pad je autorov izbor (pad ⇒ protivnici uzimaju sve, belot ostaje; izjednačenje = držalo je). Nema „bile“ (točni bodovi), nema zamjene sedmice, nema bizona. Otkrivena karta uvijek ide onome tko bira aduta. Zvanja (terță/cincizeci/sută/careu) samo na prvoj karti; belot se zove tek na drugoj karti. Dvije točke sporne među izvorima su opcije u „Postavljanju meča“: obvezno dutiranje i preko partnera (belot.md) naspram izuzeća (Pagat; zadano izuzeće) te jednaka zvanja koja se poništavaju (belot.md; zadano) naspram prvog u rotaciji (Pagat). |
| Klasična belote (Francuska) | da | ⚠ Izjednačenje 81–81 ne primjenjuje „litige“; bodovi se čuvaju točni. |
| Belote contrée (Coinche) | da | ⚠ Zvanja nizova/četvorki zadano su isključena (neobavezna, s pravilima klasične belote); nema „sans atout/tout atout“; pali capot 500 (izbor). |
| Bela (Hrvatska/Srbija) | da | ⚠ Samo osnovna igra sa 6 karata za 4 igrača; nema „otvorene bele“; točni bodovi umjesto regionalnog zapisnika. |
| Klaverjas Amsterdams | da | ⚠ Pojednostavljena licitacija (prvi koji ne pasira bira aduta, zadnji je prisiljen); nema „verzaakt“, nema turnirskog bodovanja. |
| Klaverjas Rotterdams | da | ⚠ Iste aproksimacije kao Amsterdams. |
| Jass (Schieber, Švicarska) | da | ⚠ Francuske karte umjesto švicarskih; množitelji boja (♠ ♦ ×2) i cilj 1500 odabrani i dokumentirani; pojednostavljeni weis (samo jedan tim boduje svoje weis; četvorka od 100 pobjeđuje niz od 100, a potpuno izjednačenje rješava se rotacijom — nepotvrđeno u izvoru); une-ufe sa 6 = 0 i Asom = 11 (druge tablice: 6 = 11, As = 0); nema Differenzler/Coiffeur. |
| Bugarski belot | samo atlas | ⚠ Ugovori „bez aduta“/„sve adut“ nisu u pokretaču. |
| Belot za dvoje / za troje | samo atlas | ⚠ Pokretač je izgrađen na 4 igrača u partnerstvu. |
| Baloot | samo atlas | ⚠ Nije implementirano. |
| Clobyosh / Klabberjass | samo atlas | ⚠ Nije implementirano. |
| Coiffeur (Jass) | samo atlas | ⚠ Nema tablicu ugovora. |

## Korisnički vodič

1. Otvorite `index.html` (ili stranicu Live). Na kartici **Atlas** čitate listove varijanti; ⚠ označava aproksimacije.
2. Pritisnite **▶ Igraj** na listu ili idite na karticu **Igra** i odaberite varijantu u „Postavljanju meča“ (cilj, razina umjetne inteligencije, zvanja, seed, način učenja, razlučive boje).
3. Djelitelj se izmjenjuje. U licitaciji vam gornja ploča pokazuje izbore: „Uzmi“ ili „Pas“ (1. krug), zatim boja ili „Pas“ (2. krug); kod Contréea birate boju i vrijednost, zatim možete dublirati/redublirati; kod Jassa birate aduta, obe-abe, une-ufe ili „Schieben“.
4. U igri su zlatne karte dopuštene, zatamnjene su zabranjene. Kliknite, ili strelicama i Enter/razmaknicom odigrajte. Ako imate zvanja, označite „Zovi“ prije prve karte.
5. Pritisnite **Savjet (H)** za savjet jake umjetne inteligencije.
6. Na kraju podjele pojavljuje se tablica bodova; **Sljedeća podjela** nastavlja, a kad se postigne cilj, meč završava. **Novi meč** sve vraća na početak.
7. Jezik se mijenja izbornikom gore desno; preglednik ga pamti.

## Privatnost i mreža

- Bez mreže: nema `fetch`, `XMLHttpRequest`, `WebSocket` ni vanjskog resursa; CSP `default-src 'none'` bez `connect-src`; skripte se izvršavaju samo na temelju sha256 hasheva izračunatih pri izgradnji; `style-src 'unsafe-inline'` potreban je za stilove unutar stranice.
- Bez telemetrije, bez računa, bez kolačića. `localStorage` čuva samo jezik, razinu umjetne inteligencije, razlučive boje, varijantu i lokalnu statistiku.
- Jedine vanjske poveznice su one u kutu stranice (Buy Me a Coffee), s `rel="noopener"`; otvaraju se samo na klik.

## Ograničenja i upozorenja

- Belot nema jedinstveni pravilnik: ovdje odabrana pravila dokumentirana su na svakom listu; za stolovima u Rumunjskoj razlikuju se (bile, „la jumătate“, bizon, zamjena sedmice).
- Pravila su provjerena putem javnih stranica (Pagat, belot.md, belot.bg, Wikipedija) čitanih preko automatskih sažetaka, a ne iz tiskanih pravilnika; regionalne nijanse mogu biti pogrešno sažete. Izraz „24“ za capot nije se mogao potvrditi u izvoru i ne koristi se.
- Umjetna inteligencija je poštena (ne vidi skrivene karte), ali nije stručnjak: razina 2 je dobar stolni igrač; u licitaciji koristi kratke simulacije; protivnike modelira vlastitom heuristikom pa može radije čekati tamo gdje bi čovjek izvukao aduta.
- Nije igra na sreću s ulogom: bez novca, nagrada ili računa.
- Licenca MIT (vidi niže).

## Izvori

- Pagat.com: Belote, Coinche, Contrée, Bela, Belot, Klaverjassen, Schieber, Baloot — `https://www.pagat.com/jass/belote.html`, `/coinche.html`, `/contree.html`, `/bela.html`, `/belot.html`, `/klaverjassen.html`, `/schieber.html`, `/baloot.html`
- Belot.md: https://belot.md/reguli_new.php
- belot.bg: https://belot.bg/en/rules-belot/
- Wikipedija: https://ro.wikipedia.org/wiki/Belot · https://en.wikipedia.org/wiki/Belot · https://fr.wikipedia.org/wiki/Belote_contr%C3%A9e · https://hr.wikipedia.org/wiki/Belot · https://en.wikipedia.org/wiki/Klaverjas
- regles-du-jeu.net: https://www.regles-du-jeu.net/comment-compter-les-points-a-la-belote/

Regionalne razlike zabilježene u aplikaciji: belot.md koristi bile i pravila bizona/zamjene sedmice; Pagat određuje ugovor belote iznad 81 i 81–81 smatra „litige“; pali capot kod contréea iznosi 500 ili 410 ovisno o izvoru.

## Lokalno pokretanje

Preuzmite `index.html` i otvorite ga u pregledniku; radi potpuno bez interneta. Bez poslužitelja, bez instalacije.

## Povijest / Changelog

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: dodirne površine i minimalna veličina teksta

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracija, zaštita od clickjackinga

### 1.2.3 — 2026-10-22

doradba za mobitele i pristupačnost: tekst od najmanje 12 px i dodirne površine od najmanje 24 px. tehnička oznaka sada navodi svih 8 jezika sučelja; vidljiv fokus tipkovnice na svakom kontrolnom elementu.

### 1.1.0 — 2026-10-14
- Sigurnosna kopija i označavanje podataka (fff-kit).

### 1.0.0 — 12. listopada 2026.
- Verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji (podnožje).

### 11.10.2026 (treće ažuriranje) — 11. listopada 2026.
- Zapisnik meča u prozoru s rezultatom (dodani bodovi i ukupno za svaku podjelu), na 7 jezika.
- Tablica rezultata podjele imala je prazno zaglavlje stupca (označio axe kad je prozor otvoren); sada ima (vizualno skrivenu) oznaku.
- Slobodan prostor ispod sadržaja, tako da fiksni widget „Podrška“ više ne može prekrivati zadnje gumbe; CSP: `connect-src 'none'`.

### 11.10.2026 (drugo ažuriranje) — 11. listopada 2026.
- Kratke oznake na karticama atlasa (npr. „4 igrača“, „32 karte“, „adut u 2 kruga“, „licitacija“) prikazivale su se na rumunjskom na svim jezicima; sada su prevedene na 7 jezika sučelja, a pretraga atlasa nalazi ih i na odabranom jeziku.
- Mobitel (≤620 px): kartice (Atlas, Igra, O aplikaciji) stanu u jedan red, zaglavlje zauzima manje mjesta.

### 11.10.2026 — 11. listopada 2026.
- Pristupačnost: naslovi razine 2 (vizualno skriveni) za svaku karticu, blok „Podrška“ kao označeno područje (aside); axe provjera bez povreda pri obje veličine.

## Licenca

MIT — vidi datoteku `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță, alexio@trom.tf

## Sažetak

Belot fără frontiere je atlas i igra obitelji belote u jednoj datoteci, offline: rumunjski belot (prioritet), klasična francuska belote, belote contrée, bela, klaverjas (Amsterdam i Rotterdam) i jass (Schieber) igrivi su protiv umjetne inteligencije koja nikad ne vidi skrivene ruke; pet daljnjih srodnika samo je u atlasu. Svaka je aproksimacija označena sa ⚠. Sučelje na 8 jezika (dugi tekstovi samo na rumunjskom i engleskom), igrivo tipkovnicom, opcija za daltonizam, bez mreže, bez telemetrije, bez računa. Licenca: nedeklarirana (autorova odluka).
