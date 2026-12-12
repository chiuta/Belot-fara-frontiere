# Jurnal de modificări

## 2.3.5 — 2026-12-13

Audit adversarial din 13 decembrie 2026.

- Reparație: scriptul principal al aplicației era blocat de propria politică CSP (hash-ul `sha256-…` rămăsese în urmă după relicențiere), deci pagina se încărca fără funcționalitate. Hash-urile au fost recalculate; verificat în Chrome la 320×640 și 1280×800, fără încălcări CSP și fără erori în consolă.
- SEO: `<link rel="canonical">`, Open Graph și Twitter Card completate (adresă, imagine, limbă), JSON-LD cu autor, licență și limbile interfeței, `<meta name="referrer">` unde lipsea, `robots.txt` și `sitemap.xml`. Blocul stă imediat după `<meta charset>`.

## 2.3.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.3.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.3.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.3.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.3.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.2.9 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.2.4 — 2026-11-08

- Fișa „Belot românesc”: 3 exemple concrete pentru situațiile disputate (partener care câștigă, anunțuri egale, la jumătate), RO/EN.

## 2.2.1 — 2026-11-03

Turneu și clasament Elo local (motor comun de jocuri), rezultate notate de mână

## 2.2.0 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.2.0 — 2026-10-27

### Implementat
- **Verificarea nivelurilor AI prin simulare** (rămasă „neimplementată” în 2.1.0): `tests/niveluri-sim.test.mjs` extrage motorul (`BELOT` + `BELOT_AI`) din fișier și joacă mâini complete în Node, fără browser, cu locurile alternate între echipe. Rezultate (reguli românești, 240 de mâini pe pereche, 2026-10-27): nivelul 2 bate nivelul 0 cu 171–67 (z = 6,74); nivelul 1 bate nivelul 0 cu 163–74 (z = 5,78); nivelul 2 bate nivelul 1 cu 139–100, marjă medie +22,3 puncte/mână (z = 2,52, p ≈ 0,012: pozitiv, dar de-abia la limita semnificației). Testul din depozit rulează implicit 60 de mâini pe pereche (~1 min) și cere z ≥ 2,58 doar pentru 1 vs 0 și 2 vs 0, iar pentru 2 vs 1 doar marjă pozitivă (cu 60 de mâini z = 0,77, sub prag, ceea ce spunem deschis).
- Constatare: **cele trei niveluri AI și statisticile locale (meciuri jucate/câștigate, `bff_stats`) există deja** în aplicație (meniul „Adversar AI”); nu s-a adăugat nimic duplicat. README (RO, EN) documentează rezultatele simulării.

### Neimplementat și de ce
- Belot de Ardeal: căutare web repetată (2026-10-27); nu am găsit nicio sursă verificabilă cu regulile; intrarea din atlas rămâne „reguli de confirmat”, fără reguli inventate.
- Statistici comune între jocuri / multiplayer local unificat: neschimbat (aplicații separate, cu stocare izolată).

## 2.1.0 — 2026-10-27 (anterior: v2.0.0)

Recenzie 2026-10-27.

### Implementat
- Explicația deciziilor AI: sugestia (💡) arată acum cartea aleasă, diferența medie de puncte pe mână, numărul de lumi simulate și alternativele (fără a schimba alegerea AI).
- Atlas: intrare «Belot de Ardeal (reguli de confirmat)», marcată ca atare, fără reguli inventate.
- Test nou `tests/explicatii-ai.test.mjs` (9 verificări).

### Neimplementat și de ce
- Regulile belotului de Ardeal: nu au fost verificate din surse web, deci nu au fost scrise; intrarea e doar un substituent «de confirmat».
- AI cu niveluri de dificultate: neimplementat în această rundă (necesită calibrare și teste dedicate pe motorul jocului).
- Statistici comune între jocuri: neimplementat (ar cere un spațiu de stocare partajat între aplicații separate, contrar izolării actuale).
- Mod multiplayer local unificat între jocuri: **planificat**, NU acum; jocurile rămân separate.
