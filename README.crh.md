# Belot fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.3.3 · **Soñki yañartuv:** 2026-11-22

**Vaziyet:** sabit; 2026-10-27 teşkerüvi tatbiq etildi (bak CHANGELOG.md); birleşik yerli çoq oyunjılı rejim **planlaştırılğan**, ammo ele tatbiq etilmegen · **Oflayn:** tam (şebeke suvallerı yoq)

Interfeys tillerı: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Yerli bir yapay zekâğa qarşı atlas ve oyun: Rumıniya belotı ve onıñ aqrabaları (belote, contrée, bela, klaverjas, jass), bir HTML dosyasında, oflayn.

**Canlı ilova:** https://chiuta.github.io/Belot-fara-frontiere/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

Belote/bela/klaverjas/jass ailesiniñ atlası ve bir oyun: siz ve yapay zekâ şerikiñiz, 4 oyunjılı stolda eki yapay zekâ raqipke qarşı. 1-nci ög-ehemiyet Rumıniya belotıdır (32 kart, koz eki turda saylanır, ilânlar, renkke uyuv / koz atuv / koz ile ustüne atuv mecburiyeti, capot, 501/1001-ge qadar oyunalmaq). Diger variantlar aynı parametrli motor üzerinde çalışır. Hepsi bir `index.html` ičindedir (~200 KB); bağlılıq, haricî yazı çeşidi yaki resim, hesap ve telemetriya yoq. Kartlar CSS ile çizilgendir.

## Imkânlar

Kodda ve testlerde tasdıqlanğan:

- Parametrli bir motorda **7 oynalabilir variant** (aşağıdaki cedvel; ihale, mecburiyetler, esap yürsetüv, sazlanabilir ilânlar) ve **yalıñız atlasta 5 kirsetme**.
- **Rumıniya belotı**: koz qıymetleri J 20, 9 14, A 11, 10 10, K 4, Q 3, 8/7 = 0; koz olmağanlar A 11, 10 10, K 4, Q 3, J 2; açılğan kartıñ ardından eki turda koz (dağıtıcı 2-nci turda mecbur etilebilir, ihtiyariy); ilânlar terță 20 / cincizeci 50 / sută 100 / careu (J 200, 9 150, A-10-K-Q 100) / belot 20; soñki el +10 (cem'i 162); capot +90; "la jumătate"/tüşüv qaidesi varaqta belgilengen; maqsat 501 yaki 1001.
- Renkke, kozğa ve koz ile ustüne atuvğa **mecburiyetler** (variantnıñ qaidesi izin berse, yeñip kelgen şerik haricinde); qanunsız kartlar soluqlaştırılır ve olarnı oynamağa tırışuv sebebini köstere.
- **Ilânlar** özü tapılır (ketme-ket sıralar ve dörtlikler boyunca eñ yahşı bölünüvni tam qıdıruv), takımlar arasında beyge (barabarlıq = RO-da ilğa etüv — ihtiyariy olaraq cereyan —, digerlerinde cereyan), el almağan takım ilânlarını yoğaltır (belot qala).
- **3 aqiqiy derecelı yapay zekâ**: 0 tesadüfiy qanunlı; 1 evristika (simulyatsiyalar ile elden kozni tahmin etüv, koz sayuv, şerik ile oyun); 2 PIMC qıdıruvı (körülgenge uyğun "dünyalarda" Monte Karlo simulyatsiyaları). Yapay zekâ **gizli ellerge yetişe almay** (yalıñız oyunjınıñ körünişini ala); istisna: ellerni **size köstergen** aşikâr "Oquv rejimi" ihtiyariy ayarı — yapay zekâ yine de olarnı qullanmay.
  **Simulyatsiya ile teşkerilgen** (`tests/niveluri-sim.test.mjs`, Rumıniya qaideleri, her cüft içün 240 el, yerler almaştırılıp, 2026-10-27 netijeleri): 2-nci derece 0-ncı dereceni 171–67 yeñe (z = 6,7), 1-nci derece 0-ncı dereceni 163–74 yeñe (z = 5,8); 2-nci derece 1-nci dereceni 139–100 yeñe (orta fark el başına +22 puan, z = 2,5, ehemiyetliliknıñ tam sıñırında — 1 ve 2 arasındaki fark aqiqiy, ammo kiçik).
- **Belot (kozniñ K+Q)**: Rumıniya belotında yalıñız ekinci kartta ilân etile (yapay zekâ ilk kartından hiçbir şey çıqarmay); diger variantlarda ilk kartta, Pagat-taki kibi.
- **Ipucu** (H): 2-nci derece yapay zekâ bir kart yaki bir ihale teklif ete.
- **Puan cedveli**: ekinci elden soñra netije penceresi maçnıñ barlıq ellerinıñ cedvelini (kosterilgen puanlar → cem'i) 8 tilde köstere.
- `crypto.getRandomValues` ve ret etüv ornekleme ile **qarıştıruv**; tekrarlanabilir dağıtuvlar içün **ihtiyariy tohum** (mulberry32).
- Qıdırılabilir, süzgülenebilir **Atlas** (oynalabilir/yalıñız atlas, aile); varaqlarda: qaideler, mıntaqa farqları, ⚠ yaqınlaştırmalar, menbalar.
- **8 tilde interfeys** (RO/EN/FR/IT/ES/PT/DE/HU), özü añlav ve saylayıcı ile. Uzun metinler (atlas varaqları, Aqqında bölümi) Rumın ve Ingliz tillerinde tamdır; FR/IT/ES/PT/DE/HU tillerinde Ingliz versiyası mutedil "metin Ingliz tilindedir" notası ile köstere.
- **Erişilebilirlik**: klaviatura ile tamamen oynalabilir (oqlar + Enter/Boşluq, ipucu içün H), oyun vaziyeti içün `aria-live`, körünür fokus, eñ az 44 px tuş maqsatları, `prefers-reduced-motion`, renk körlüğü içün ayırıcı renkler rejimi (♦ mavı, ♣ yeşil), 390 px-te gorizontal sürüştirüv yoq.
- Yerli statistika (oynalğan/qazanılğan maçlar) ve tercihler (til, derece, renkler) `localStorage` ičinde, `try/catch` blokları ičinde; ilova olarsız da çalışa.

## Variantlar

| Ad | Oynalabilir mi? | ⚠ Yaqınlaştırmalar |
|---|---|---|
| Rumıniya belotı | evet | ⚠ Resmiy qaide kitabı yoq: "la jumătate"/tüşüv müelifniñ saylavıdır (tüşüv ⇒ raqipler hepsini ala, belot qala; barabarlıq = tuttı). "Bile" (aniq puanlar), 7 almaştıruvı ve bizon yoq. Açılğan kart daima kozni saylağanğa barır. Ilânlar (terță/cincizeci/sută/careu) yalıñız ilk kartta; belot yalıñız ekinci kartta ilân etile. Menbalar arasında munaqaşalı eki nokta "Maç sazlavı" ičinde ihtiyariy ayar olaraq berilgen: şerikniñ ustüne de mecburiy koz atuv (belot.md) yaki muaf (Pagat; berilgen muaf) ve teñ ilânlarnıñ ilğası (belot.md; berilgen) yaki cereyanda birinci (Pagat). |
| Klassik belote (Fransiya) | evet | ⚠ 81–81 barabarlığında "litige" tatbiq etilmey; puanlar aniq saqlana. |
| Belote contrée (Coinche) | evet | ⚠ Sıra/dörtlik ilânları berilgen olaraq ögmeklenmegen (ihtiyariy, klassik belote qaideleri ile); "sans atout/tout atout" yoq; tüşken capot 500 (saylav). |
| Bela (Hırvatistan/Sırbistan) | evet | ⚠ Yalıñız 4 oyunjı ile 6 kartlı esas oyun; "otvorena bela" yoq; mıntaqa puan cedveli yerine aniq puanlar. |
| Klaverjas Amsterdams | evet | ⚠ Yeñilleştirilgen ihale (pas demegen ilk kişi kozni saylay, soñkisi mecburdır); "verzaakt" yoq, turnir esaplavı yoq. |
| Klaverjas Rotterdams | evet | ⚠ Amsterdams ile aynı yaqınlaştırmalar. |
| Jass (Schieber, Isviçre) | evet | ⚠ Isviçre kartları yerine Fransız kartları; mast çarpanları (♠ ♦ ×2) ve 1500 maqsadı saylanğan ve belgilengen; yeñilleştirilgen weis (yalıñız bir takım weis puanını ala; 100-lik dörtlik 100-lik sıranı yeñe ve tam barabarlıq cereyan ile çözüle — menbada tasdıqlanmağan); 6 = 0 ve As = 11 olğan une-ufe (diger stollarda: 6 = 11, As = 0); Differenzler/Coiffeur yoq. |
| Bolgar belotı | yalıñız atlas | ⚠ "Kozsuz"/"hepsi koz" mukavelelerı motorda yoq. |
| Eki / üç kişilik belot | yalıñız atlas | ⚠ Motor şeriklikte 4 oyunjı üzerine qurulğandır. |
| Baloot | yalıñız atlas | ⚠ Tatbiq etilmegen. |
| Clobyosh / Klabberjass | yalıñız atlas | ⚠ Tatbiq etilmegen. |
| Coiffeur (Jass) | yalıñız atlas | ⚠ Mukavele cedveli yoq. |

## Qullanıcı rehberi

1. `index.html` dosyasını (yaki Canlı saifeni) açıñız. **Atlas** sekmesinde variant varaqlarını oqursıñız; ⚠ yaqınlaştırmalarnı işaretley.
2. Bir varaqtaki **▶ Oyna** tuşuna basıñız yaki **Oyna** sekmesine barıp "Maç sazlavı" ičinde variantnı saylañız (maqsat, yapay zekâ derecesi, ilânlar, tohum, oquv rejimi, ayırıcı renkler).
3. Dağıtıcı sıra ile almaşa. İhalede üst panel saylavlarnı köstere: "Al" yaki "Pas" (1-nci tur), soñra bir mast yaki "Pas" (2-nci tur); Contrée-de mastnı ve qıymetni saylaysıñız, soñra kontra/rekontra ete bilesiñiz; Jass-ta koz, obe-abe, une-ufe yaki "Schieben" saylaysıñız.
4. Oyunda altın renkli kartlar qanunlı, soluq olğanları yasaqtır. Oynamaq içün basıñız yaki oqlar ve Enter/Boşluqnı qullanıñız. Ilânlarıñız olsa, ilk kartından evel "İlân et" qutusını işaretleñiz.
5. Qaviy yapay zekâdan tavsiye içün **Ipucu (H)** tuşuna basıñız.
6. Elniñ soñunda puan cedveli peyda ola; **Soñraki el** devam ettire, maqsatqa yetilgende maç tamamlana. **Yañı maç** sıfırlay.
7. Til, sağ yuqarıdaki saylayıcıdan almaştırıla; brauzerde yadda qala.

## Mahfiylik ve şebeke

- Şebeke yoq: `fetch`, `XMLHttpRequest`, `WebSocket` yaki haricî resurs yoq; `connect-src` olmadan CSP `default-src 'none'`; skriptler yalıñız qurulış vaqtında esaplanğan sha256 xeşleri boyunca çalışa; saife ičindeki stiller içün `style-src 'unsafe-inline'` lâzimdir.
- Telemetriya, hesap, cookie yoq. `localStorage` yalıñız tilni, yapay zekâ derecesini, ayırıcı renklerni, variantnı ve yerli statistikanı saqlay.
- Yalıñız haricî bağlantılar saifeniñ bucağındakilerdir (Buy Me a Coffee), `rel="noopener"` ile; yalıñız basqanda açıla.

## Sıñırlar ve ihtarlar

- Belotnıñ yeganeviy qaide kitabı yoq: bu yerde saylanğan qaideler her varaqta belgilengen; Rumıniyadaki stollarda olar farqlana (bile, "la jumătate", bizon, 7 almaştıruvı).
- Qaideler, basılğan qaide kitaplarından degil, avtomatik hulâsalar ile oqulğan açıq saifeler (Pagat, belot.md, belot.bg, Vikipediya) vastasıyla teşkerilgen; mıntaqa nuansları yañlış hulâsalanğan ola bilir. Capot içün "24" termini bir menbada tasdıqlanamadı ve qullanılmay.
- Yapay zekâ dürüsttir (gizli kartlarnı körmey) ammo ekspert degil: 2-nci derece yahşı stol oyunjısıdır; ihalede qısqa simulyatsiyalarnı qullana; raqiplerni öz evristikası ile modelley, şuña körä insan kozlerni çekken yerde beklemekni tercih etebilir.
- Bu bahisli tesadüf oyunı degil: pul, mükâfat yaki hesap yoq.
- MIT Lisenziyası (aşağıya bakıñız).

## Menbalar

- Pagat.com: Belote, Coinche, Contrée, Bela, Belot, Klaverjassen, Schieber, Baloot — `https://www.pagat.com/jass/belote.html`, `/coinche.html`, `/contree.html`, `/bela.html`, `/belot.html`, `/klaverjassen.html`, `/schieber.html`, `/baloot.html`
- Belot.md: https://belot.md/reguli_new.php
- belot.bg: https://belot.bg/en/rules-belot/
- Vikipediya: https://ro.wikipedia.org/wiki/Belot · https://en.wikipedia.org/wiki/Belot · https://fr.wikipedia.org/wiki/Belote_contr%C3%A9e · https://hr.wikipedia.org/wiki/Belot · https://en.wikipedia.org/wiki/Klaverjas
- regles-du-jeu.net: https://www.regles-du-jeu.net/comment-compter-les-points-a-la-belote/

Ilovede qayd etilgen mıntaqa farqları: belot.md bile ve bizon/7 almaştıruvı qaidelerini qullana; Pagat belote mukavelesini 81-den yuqarı olaraq belgiley ve 81–81-ni "litige" saya; contrée-de tüşken capot menbağa köre 500 yaki 410-dır.

## Yerli çalıştıruv

`index.html` dosyasını indiriñiz ve brauzerde açıñız; internetsiz tamamen çalışa. Server yoq, quruv yoq.

## Tarih / Changelog

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: tuş maqsatları ve eñ kiçik metin ölçüsi

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 tekrarlav, clickjacking-ge qarşı qorçalav

### 1.2.3 — 2026-10-22

mobil ve erişilebilirlik cilâlavı: eñ az 12 px metin ve eñ az 24 px tuş maqsatları. teknik etiketa endi 8 interfeys tilniñ hepsini sanay; her idare ögesinde körünür klaviatura fokusı.

### 1.1.0 — 2026-10-14
- Zapas nusha ve malümat etiketlevi (fff-kit).

### 1.0.0 — 12 oktyabr 2026
- Versiya ve soñki yañartuv tarihı ilovede köstere (alt bilgi).

### 11.10.2026 (üçünci yañartuv) — 11 oktyabr 2026
- Netije penceresinde maçnıñ puan cedveli (her el içün kosterilgen puanlar ve cem'i), 7 tilde.
- El netijesi cedvelınıñ boş bir sütun başlığı bar edi (pencere açıq olğanda axe tarafından işaretlengen); endi (körünişce gizli) bir etiketası bar.
- Mazmun altında bos yer, tâki sabit "Destek" vidjeti soñki tuşlarnı artıq örtmesin; CSP: `connect-src 'none'`.

### 11.10.2026 (ekinci yañartuv) — 11 oktyabr 2026
- Atlas kartlarındaki qısqa etiketalar (meselâ "4 oyunjı", "32 kart", "2 turda koz", "ihale") her tilde Rumın tilinde körsetile edi; endi 7 interfeys tiline tercime etilgen ve atlas qıdıruvı olarnı saylanğan tilde de tapa.
- Mobil (≤620 px): sekmeler (Atlas, Oyna, Aqqında) bir satırğa sığa, başlıq daa az yer tuta.

### 11.10.2026 — 11 oktyabr 2026
- Erişilebilirlik: her sekme içün 2-nci seviye başlıqlar (körünişce gizli), "Destek" bloku etiketalı bölge (aside) olaraq; ekisi ölçüde de ihlalsiz axe teşkerüvi.

## Lisenziya

MIT — `LICENSE` dosyasına bakıñız.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, alexio@trom.tf

## Hulâsa

Belot fără frontiere — belote ailesiniñ bir dosyalı, oflayn atlası ve oyunıdır: Rumıniya Belotı (ög-ehemiyet), klassik Fransız Belote, Belote contrée, Bela, Klaverjas (Amsterdams ve Rotterdams) ve Jass (Schieber), gizli ellerni asla körmegen yapay zekâğa qarşı oynalabilir; beş aqraba daa yalıñız atlastadır. Her yaqınlaştırma ⚠ ile işaretlengen. 8 tilde interfeys (uzun metinler yalıñız Rumın ve Ingliz tillerinde), klaviatura ile oynalabilir, renk körlüğü saylavı, şebeke yoq, telemetriya yoq, hesap yoq. Lisenziya: bildirilmegen (müelifniñ qararı).
