# Belot fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Poslední aktualizace:** 2026-11-22

**Stav:** stabilní; revize z 27. 10. 2026 zapracována (viz CHANGELOG.md); sjednocený lokální multiplayer je **plánovaný**, zatím neimplementovaný · **Offline:** úplně (žádné síťové požadavky)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas a hra proti lokální umělé inteligenci: rumunský belot a jeho příbuzní (belote, contrée, bela, klaverjas, jass) v jediném souboru HTML, offline.

**Živá aplikace:** https://chiuta.github.io/Belot-fara-frontiere/

![Snímek obrazovky](screenshot.en.png)

## Co to je

Atlas rodiny belote/bela/klaverjas/jass a hra: vy a partner s umělou inteligencí proti dvěma soupeřům s umělou inteligencí, u stolu o 4 hráčích. Prioritou číslo 1 je rumunský belot (32 karet, trumf se volí ve dvou kolech, ohlášky, povinnost přiznat barvu / trumfovat / přetrumfovat, capot, hra do 501/1001). Ostatní varianty běží na stejném parametrizovaném enginu. Všechno je jediný soubor `index.html` (~200 KB), bez závislostí, bez externích písem nebo obrázků, bez účtu, bez telemetrie. Karty jsou nakresleny v CSS.

## Funkce

Ověřeno v kódu a v testech:

- **7 hratelných variant** (tabulka níže) na parametrizovaném enginu (licitace, povinnosti, bodování, konfigurovatelné ohlášky) a **5 položek pouze v atlasu**.
- **Rumunský belot**: hodnoty trumfů J 20, 9 14, A 11, 10 10, K 4, Q 3, 8/7 = 0; netrumfové A 11, 10 10, K 4, Q 3, J 2; trumf ve dvou kolech po odkryté kartě (rozdávajícího lze ve 2. kole přinutit, volitelné); ohlášky terță 20 / cincizeci 50 / sută 100 / careu (J 200, 9 150, A-10-K-Q 100) / belot 20; poslední štych +10 (celkem 162); capot +90; pravidlo „la jumătate“/pád zdokumentováno na listu; cíl 501 nebo 1001.
- **Povinnosti** přiznat barvu, trumfovat a přetrumfovat (kromě případu, kdy bere partner, pokud to pravidlo varianty dovoluje); nepovolené karty jsou ztlumené a pokus zahrát je ukáže důvod.
- **Ohlášky** zjišťované automaticky (vyčerpávající hledání nejlepšího rozdělení na postupky a čtveřice), souboj mezi týmy (remíza = zrušení v RO — volitelně rotace —, rotace v ostatních), tým bez štychů ztrácí ohlášky (belot zůstává).
- **Umělá inteligence se 3 skutečnými úrovněmi**: 0 náhodný legální tah; 1 heuristika (odhad trumfu z ruky simulacemi, počítání trumfů, hra s partnerem); 2 vyhledávání PIMC (simulace Monte Carlo na „světech“ slučitelných s tím, co viděla). Umělá inteligence **nemá přístup ke skrytým rukám** (dostává jen pohled hráče); výjimka: výslovná volba „Režim učení“, která **vám ukáže** ruce — umělá inteligence je přesto nepoužívá.
  **Ověřeno simulací** (`tests/niveluri-sim.test.mjs`, rumunská pravidla, 240 rozdání na dvojici, střídaná místa, výsledky z 27. 10. 2026): úroveň 2 poráží úroveň 0 výsledkem 171–67 (z = 6,7), úroveň 1 poráží úroveň 0 výsledkem 163–74 (z = 5,8); úroveň 2 poráží úroveň 1 výsledkem 139–100 (průměrný rozdíl +22 bodů/rozdání, z = 2,5, těsně na hranici významnosti — rozdíl mezi 1 a 2 je skutečný, ale malý).
- **Belot (K+Q trumfu)**: v rumunském belotu se ohlašuje až u druhé karty (umělá inteligence z první karty nic nededukuje); v ostatních variantách u první, jako na Pagat.
- **Nápověda** (H): umělá inteligence úrovně 2 navrhne kartu nebo nabídku.
- **Zápisník skóre**: po druhém rozdání okno s výsledkem zobrazí tabulku všech rozdání zápasu (připočtené body → součet), v 8 jazycích.
- **Míchání** pomocí `crypto.getRandomValues` s rejection sampling; **volitelný seed** (mulberry32) pro reprodukovatelná rozdání.
- Prohledávatelný a filtrovatelný **Atlas** (hratelné/jen atlas, rodina) s listy: pravidla, regionální rozdíly, ⚠ aproximace, zdroje.
- **Rozhraní v 8 jazycích** (RO/EN/FR/IT/ES/PT/DE/HU) s automatickým rozpoznáním a výběrem. Dlouhé texty (listy atlasu, sekce O aplikaci) jsou úplné v rumunštině a angličtině; ve FR/IT/ES/PT/DE/HU se zobrazuje anglická verze s nenápadnou poznámkou „text v angličtině“.
- **Přístupnost**: plně hratelné klávesnicí (šipky + Enter/mezerník, H pro nápovědu), `aria-live` pro stav hry, viditelný fokus, dotykové plochy alespoň 44 px, `prefers-reduced-motion`, režim rozlišitelných barev pro barvoslepost (♦ modrá, ♣ zelená), žádné vodorovné posouvání při 390 px.
- Lokální statistiky (odehrané/vyhrané zápasy) a předvolby (jazyk, úroveň, barvy) v `localStorage`, v blocích `try/catch`; aplikace funguje i bez nich.

## Varianty

| Název | Hratelná? | ⚠ Aproximace |
|---|---|---|
| Rumunský belot | ano | ⚠ Neexistuje oficiální pravidla: „la jumătate“/pád je volba autora (pád ⇒ soupeři berou vše, belot zůstává; remíza = udrželo se). Žádné „bile“ (přesné body), žádná výměna sedmičky, žádný bizon. Odkrytá karta jde vždy tomu, kdo volí trumf. Ohlášky (terță/cincizeci/sută/careu) jen u první karty; belot se ohlašuje až u druhé karty. Dva body sporné mezi zdroji jsou volbami v „Nastavení zápasu“: povinné trumfování i přes partnera (belot.md) vs. výjimka (Pagat; ve výchozím stavu výjimka) a stejné ohlášky se ruší (belot.md; výchozí) vs. první v rotaci (Pagat). |
| Klasická belote (Francie) | ano | ⚠ Remíza 81–81 neuplatňuje „litige“; body se drží přesné. |
| Belote contrée (Coinche) | ano | ⚠ Ohlášky postupek/čtveřic jsou ve výchozím stavu vypnuté (volitelné, s pravidly klasické belote); žádné „sans atout/tout atout“; padlý capot 500 (volba). |
| Bela (Chorvatsko/Srbsko) | ano | ⚠ Pouze základní hra se 6 kartami pro 4 hráče; žádná „otvorena bela“; přesné body místo regionálního zápisníku. |
| Klaverjas Amsterdams | ano | ⚠ Zjednodušená licitace (první, kdo nepasuje, volí trumf, poslední je nucen); žádné „verzaakt“, žádné turnajové bodování. |
| Klaverjas Rotterdams | ano | ⚠ Stejné aproximace jako Amsterdams. |
| Jass (Schieber, Švýcarsko) | ano | ⚠ Francouzské karty místo švýcarských; násobitele barev (♠ ♦ ×2) a cíl 1500 zvoleny a zdokumentovány; zjednodušené weis (body za weis získává jen jeden tým; čtveřice za 100 poráží postupku za 100 a úplná remíza se řeší rotací — nepotvrzeno ve zdroji); une-ufe se 6 = 0 a Esem = 11 (jiné tabulky: 6 = 11, Eso = 0); žádné Differenzler/Coiffeur. |
| Bulharský belot | jen atlas | ⚠ Kontrakty „bez trumfu“/„všechno trumf“ nejsou v enginu. |
| Belot pro dva / pro tři | jen atlas | ⚠ Engine je postaven na 4 hráčích v partnerství. |
| Baloot | jen atlas | ⚠ Neimplementováno. |
| Clobyosh / Klabberjass | jen atlas | ⚠ Neimplementováno. |
| Coiffeur (Jass) | jen atlas | ⚠ Nemá tabulku kontraktů. |

## Uživatelská příručka

1. Otevřete `index.html` (nebo stránku Live). Na kartě **Atlas** čtete listy variant; ⚠ označuje aproximace.
2. Stiskněte **▶ Hrát** na listu nebo přejděte na kartu **Hrát** a v „Nastavení zápasu“ vyberte variantu (cíl, úroveň umělé inteligence, ohlášky, seed, režim učení, rozlišitelné barvy).
3. Rozdávající se střídá. Při licitaci vám horní panel ukazuje možnosti: „Vzít“ nebo „Pasovat“ (1. kolo), poté barva nebo „Pasovat“ (2. kolo); u Contrée volíte barvu a hodnotu, poté můžete kontrovat/rekontrovat; u Jass volíte trumf, obe-abe, une-ufe nebo „Schieben“.
4. Ve hře jsou zlaté karty legální, ztlumené jsou zakázané. Klikněte, nebo šipkami a Enter/mezerníkem zahrajte. Pokud máte ohlášky, před první kartou zaškrtněte „Ohlásit“.
5. Stiskněte **Nápověda (H)** pro radu od silné umělé inteligence.
6. Na konci rozdání se zobrazí tabulka bodů; **Další rozdání** pokračuje a když je dosaženo cíle, zápas končí. **Nový zápas** vše vynuluje.
7. Jazyk se mění výběrem vpravo nahoře; prohlížeč si ho pamatuje.

## Soukromí a síť

- Žádná síť: neexistuje `fetch`, `XMLHttpRequest`, `WebSocket` ani externí zdroj; CSP `default-src 'none'` bez `connect-src`; skripty se spouštějí pouze na základě hashů sha256 vypočtených při sestavení; `style-src 'unsafe-inline'` je nutné pro styly přímo na stránce.
- Žádná telemetrie, žádný účet, žádné cookies. `localStorage` uchovává jen jazyk, úroveň umělé inteligence, rozlišitelné barvy, variantu a lokální statistiky.
- Jediné externí odkazy jsou ty v rohu stránky (Buy Me a Coffee), s `rel="noopener"`; otevřou se jen po kliknutí.

## Omezení a upozornění

- Belot nemá jednotná pravidla: zde zvolená pravidla jsou zdokumentována na každém listu; u stolů v Rumunsku se liší (bile, „la jumătate“, bizon, výměna sedmičky).
- Pravidla byla ověřena přes veřejné stránky (Pagat, belot.md, belot.bg, Wikipedie) čtené prostřednictvím automatických souhrnů, nikoli z tištěných pravidel; regionální nuance mohou být shrnuty nesprávně. Výraz „24“ pro capot se nepodařilo ověřit ve zdroji a nepoužívá se.
- Umělá inteligence je poctivá (nevidí skryté karty), ale není expert: úroveň 2 je dobrý stolní hráč; při licitaci používá krátké simulace; soupeře modeluje vlastní heuristikou, takže může upřednostnit čekání tam, kde by člověk vytáhl trumfy.
- Není to hazardní hra o sázku: žádné peníze, ceny ani účty.
- Licence MIT (viz níže).

## Zdroje

- Pagat.com: Belote, Coinche, Contrée, Bela, Belot, Klaverjassen, Schieber, Baloot — `https://www.pagat.com/jass/belote.html`, `/coinche.html`, `/contree.html`, `/bela.html`, `/belot.html`, `/klaverjassen.html`, `/schieber.html`, `/baloot.html`
- Belot.md: https://belot.md/reguli_new.php
- belot.bg: https://belot.bg/en/rules-belot/
- Wikipedie: https://ro.wikipedia.org/wiki/Belot · https://en.wikipedia.org/wiki/Belot · https://fr.wikipedia.org/wiki/Belote_contr%C3%A9e · https://hr.wikipedia.org/wiki/Belot · https://en.wikipedia.org/wiki/Klaverjas
- regles-du-jeu.net: https://www.regles-du-jeu.net/comment-compter-les-points-a-la-belote/

Regionální rozdíly zaznamenané v aplikaci: belot.md používá bile a pravidla bizon/výměna sedmičky; Pagat stanovuje kontrakt belote nad 81 a remízu 81–81 považuje za „litige“; padlý capot u contrée je 500 nebo 410 podle zdroje.

## Lokální spuštění

Stáhněte `index.html` a otevřete ho v prohlížeči; funguje úplně bez internetu. Žádný server, žádná instalace.

## Historie / Changelog

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimální velikost textu

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu

### 1.2.3 — 2026-10-22

doladění pro mobily a přístupnost: text alespoň 12 px a dotykové plochy alespoň 24 px. technický štítek nyní uvádí všech 8 jazyků rozhraní; viditelný fokus klávesnice na každém ovládacím prvku.

### 1.1.0 — 2026-10-14
- Záloha a označování dat (fff-kit).

### 1.0.0 — 12. října 2026
- Verze a datum poslední aktualizace se zobrazují v aplikaci (patička).

### 11.10.2026 (třetí aktualizace) — 11. října 2026
- Zápisník skóre zápasu v okně s výsledkem (připočtené body a součet za každé rozdání), v 7 jazycích.
- Tabulka výsledku rozdání měla prázdnou hlavičku sloupce (nahlášeno nástrojem axe při otevřeném okně); nyní má (vizuálně skrytý) popisek.
- Volné místo pod obsahem, aby pevný widget „Podpora“ už nemohl zakrývat poslední tlačítka; CSP: `connect-src 'none'`.

### 11.10.2026 (druhá aktualizace) — 11. října 2026
- Krátké štítky na kartách atlasu (např. „4 hráči“, „32 karet“, „trumf ve 2 kolech“, „licitace“) se ve všech jazycích zobrazovaly rumunsky; nyní jsou přeloženy do 7 jazyků rozhraní a vyhledávání v atlasu je najde i ve zvoleném jazyce.
- Mobil (≤620 px): karty (Atlas, Hrát, O aplikaci) se vejdou do jednoho řádku, hlavička zabírá méně místa.

### 11.10.2026 — 11. října 2026
- Přístupnost: nadpisy úrovně 2 (vizuálně skryté) pro každou kartu, blok „Podpora“ jako označená oblast (aside); kontrola axe bez porušení při obou velikostech.

## Licence

MIT — viz soubor `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță, alexio@trom.tf

## Shrnutí

Belot fără frontiere je atlas a hra rodiny belote v jediném souboru, offline: rumunský belot (priorita), klasická francouzská belote, belote contrée, bela, klaverjas (Amsterdam a Rotterdam) a jass (Schieber) jsou hratelné proti umělé inteligenci, která nikdy nevidí skryté ruce; dalších pět příbuzných je pouze v atlasu. Každá aproximace je označena ⚠. Rozhraní v 8 jazycích (dlouhé texty jen v rumunštině a angličtině), hratelné klávesnicí, možnost pro barvoslepé, žádná síť, žádná telemetrie, žádný účet. Licence: nedeklarována (rozhodnutí autora).
