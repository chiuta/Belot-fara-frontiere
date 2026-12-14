# Belot fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı; 2026-10-27 incelemesi uygulandı (bkz. CHANGELOG.md); birleşik yerel çok oyunculu mod **planlanmıştır**, henüz uygulanmamıştır · **Çevrimdışı:** tam (ağ isteği yok)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Yerel bir yapay zekâya karşı bir atlas ve oyun: Romen belotu ve akrabaları (belote, contrée, bela, klaverjas, jass), tek bir HTML dosyasında, çevrimdışı.

**Canlı uygulama:** https://chiuta.github.io/Belot-fara-frontiere/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

Belote/bela/klaverjas/jass ailesinin bir atlası ve bir oyun: siz ve yapay zekâ ortağınız, 4 kişilik bir masada iki yapay zekâ rakibe karşı. Birinci öncelik Romen belotudur (32 kart, koz iki turda seçilir, ilanlar, renge uyma / koz atma / üstüne koz atma zorunluluğu, capot, 501/1001'e kadar oynama). Diğer varyantlar aynı parametreli motor üzerinde çalışır. Her şey tek bir `index.html` içindedir (~200 KB); bağımlılık, harici yazı tipi veya görsel, hesap ve telemetri yoktur. Kartlar CSS ile çizilmiştir.

## Özellikler

Kodda ve testlerde doğrulanmıştır:

- Parametreli bir motor üzerinde **7 oynanabilir varyant** (aşağıdaki tablo; ihale, zorunluluklar, puanlama, yapılandırılabilir ilanlar) ve **yalnızca atlasta yer alan 5 giriş**.
- **Romen belotu**: koz değerleri J 20, 9 14, A 11, 10 10, K 4, Q 3, 8/7 = 0; koz olmayanlar A 11, 10 10, K 4, Q 3, J 2; açılan karttan sonra iki turda koz (dağıtıcı 2. turda zorlanabilir, isteğe bağlı); ilanlar terță 20 / cincizeci 50 / sută 100 / careu (J 200, 9 150, A-10-K-Q 100) / belot 20; son el +10 (toplam 162); capot +90; "la jumătate"/düşme kuralı kartta belgelenmiştir; hedef 501 veya 1001.
- Renge, koza ve üstüne koz atmaya **zorunluluklar** (varyantın kuralı izin veriyorsa kazanan ortak hariç); yasal olmayan kartlar soluk gösterilir ve oynamaya çalışmak nedenini gösterir.
- **İlanlar** otomatik olarak saptanır (diziler ve dörtlüler halinde en iyi bölünme için kapsamlı arama), takımlar arasında yarışma (eşitlik = RO'da iptal — isteğe bağlı olarak dönüşüm —, diğerlerinde dönüşüm), el almayan takım ilanlarını kaybeder (belot kalır).
- **3 gerçek düzeyli yapay zekâ**: 0 rastgele yasal; 1 sezgisel (simülasyonlarla elden kozu tahmin etme, koz sayma, ortakla oyun); 2 PIMC araması (görülenlerle uyumlu "dünyalar" üzerinde Monte Carlo simülasyonları). Yapay zekâ **gizli ellere erişemez** (yalnızca oyuncunun görünümünü alır); istisna: ellerinizi **size gösteren** açık "Öğrenme modu" seçeneği — yapay zekâ yine de bunları kullanmaz.
  **Simülasyonla denetlendi** (`tests/niveluri-sim.test.mjs`, Romen kuralları, eşleşme başına 240 el, oturma yerleri dönüşümlü, 2026-10-27 sonuçları): düzey 2, düzey 0'ı 171–67 yener (z = 6,7), düzey 1, düzey 0'ı 163–74 yener (z = 5,8); düzey 2, düzey 1'i 139–100 yener (ortalama fark el başına +22 puan, z = 2,5, anlamlılığın tam sınırında — 1 ile 2 arasındaki fark gerçek ama küçüktür).
- **Belot (kozun K+Q'su)**: Romen belotunda yalnızca ikinci kartta ilan edilir (yapay zekâ ilk karttan hiçbir şey çıkarmaz); diğer varyantlarda Pagat'taki gibi ilk kartta.
- **İpucu** (H): düzey 2 yapay zekâ bir kart veya bir ihale önerir.
- **Puan çizelgesi**: ikinci elden sonra sonuç penceresi, maçın tüm ellerinin tablosunu (eklenen puanlar → toplam) 8 dilde gösterir.
- `crypto.getRandomValues` ve ret örneklemesiyle **karıştırma**; tekrarlanabilir dağıtımlar için **isteğe bağlı tohum** (mulberry32).
- Aranabilir, süzülebilir bir **Atlas** (oynanabilir/yalnızca atlas, aile); kartlarda: kurallar, bölgesel farklar, ⚠ yaklaşımlar, kaynaklar.
- **8 dilde arayüz** (RO/EN/FR/IT/ES/PT/DE/HU), otomatik algılama ve bir seçici ile. Uzun metinler (atlas kartları, Hakkında bölümü) Romence ve İngilizcede tamdır; FR/IT/ES/PT/DE/HU dillerinde İngilizce sürüm, ağırbaşlı bir "metin İngilizcedir" notuyla gösterilir.
- **Erişilebilirlik**: tamamen klavyeyle oynanabilir (oklar + Enter/Boşluk, ipucu için H), oyun durumu için `aria-live`, görünür odak, en az 44 px dokunma hedefleri, `prefers-reduced-motion`, renk körlüğü için ayırt edici renkler modu (♦ mavi, ♣ yeşil), 390 px'te yatay kaydırma yok.
- Yerel istatistikler (oynanan/kazanılan maçlar) ve tercihler (dil, düzey, renkler) `localStorage` içinde, `try/catch` bloklarında; uygulama bunlar olmadan da çalışır.

## Varyantlar

| Ad | Oynanabilir mi? | ⚠ Yaklaşımlar |
|---|---|---|
| Romen belotu | evet | ⚠ Resmî bir kural kitabı yoktur: "la jumătate"/düşme yazarın tercihidir (düşme ⇒ rakipler her şeyi alır, belot kalır; eşitlik = tuttu). "Bile" (tam puanlar), 7 değişimi ve bizon yoktur. Açılan kart her zaman kozu seçene gider. İlanlar (terță/cincizeci/sută/careu) yalnızca ilk kartta; belot yalnızca ikinci kartta ilan edilir. Kaynaklar arasında tartışmalı iki nokta "Maç ayarı" içinde seçenek olarak sunulmuştur: ortağın üstüne de zorunlu koz atma (belot.md) veya muaf (Pagat; varsayılan muaf) ve eşit ilanların iptali (belot.md; varsayılan) veya dönüşümde ilk olan (Pagat). |
| Klasik belote (Fransa) | evet | ⚠ 81–81 eşitliğinde "litige" uygulanmaz; puanlar tam olarak tutulur. |
| Belote contrée (Coinche) | evet | ⚠ Dizi/dörtlü ilanları varsayılan olarak devre dışıdır (isteğe bağlı, klasik belote kurallarıyla); "sans atout/tout atout" yoktur; düşen capot 500 (tercih). |
| Bela (Hırvatistan/Sırbistan) | evet | ⚠ Yalnızca 4 oyuncuyla 6 kartlı temel oyun; "otvorena bela" yok; bölgesel puan çizelgesi yerine tam puanlar. |
| Klaverjas Amsterdams | evet | ⚠ Basitleştirilmiş ihale (pas demeyen ilk kişi kozu seçer, sonuncu zorunludur); "verzaakt" yok, turnuva puanlaması yok. |
| Klaverjas Rotterdams | evet | ⚠ Amsterdams ile aynı yaklaşımlar. |
| Jass (Schieber, İsviçre) | evet | ⚠ İsviçre kartları yerine Fransız kartları; takım çarpanları (♠ ♦ ×2) ve 1500 hedefi seçilmiş ve belgelenmiştir; basitleştirilmiş weis (yalnızca bir takım weis puanı alır; 100'lük dörtlü 100'lük diziyi yener ve tam eşitlik dönüşümle çözülür — bir kaynakta doğrulanmamıştır); 6 = 0 ve As = 11 olan une-ufe (diğer masalarda: 6 = 11, As = 0); Differenzler/Coiffeur yok. |
| Bulgar belotu | yalnızca atlas | ⚠ "Koz yok"/"tümü koz" sözleşmeleri motorda yoktur. |
| İki / üç kişilik belot | yalnızca atlas | ⚠ Motor, ortaklık halinde 4 oyuncu üzerine kuruludur. |
| Baloot | yalnızca atlas | ⚠ Uygulanmamıştır. |
| Clobyosh / Klabberjass | yalnızca atlas | ⚠ Uygulanmamıştır. |
| Coiffeur (Jass) | yalnızca atlas | ⚠ Sözleşme tablosu yoktur. |

## Kullanım kılavuzu

1. `index.html` dosyasını (veya Canlı sayfayı) açın. **Atlas** sekmesinde varyant kartlarını okursunuz; ⚠ yaklaşımları işaretler.
2. Bir karttaki **▶ Oyna** düğmesine basın veya **Oyna** sekmesine gidip "Maç ayarı" içinde varyantı seçin (hedef, yapay zekâ düzeyi, ilanlar, tohum, öğrenme modu, ayırt edici renkler).
3. Dağıtıcı sırayla değişir. İhalede üst panel seçenekleri gösterir: "Al" veya "Pas" (1. tur), ardından bir takım veya "Pas" (2. tur); Contrée'de takımı ve değeri seçersiniz, sonra kontra/rekontra yapabilirsiniz; Jass'ta koz, obe-abe, une-ufe veya "Schieben" seçersiniz.
4. Oyunda altın renkli kartlar yasal, soluk olanlar yasaktır. Oynamak için tıklayın veya oklar ve Enter/Boşluk kullanın. İlanlarınız varsa ilk karttan önce "İlan et" kutusunu işaretleyin.
5. Güçlü yapay zekâdan tavsiye için **İpucu (H)** düğmesine basın.
6. El sonunda puan tablosu görünür; **Sonraki el** devam ettirir, hedefe ulaşılınca maç biter. **Yeni maç** sıfırlar.
7. Dil, sağ üstteki seçiciden değiştirilir; tarayıcıda hatırlanır.

## Gizlilik ve ağ

- Ağ yok: `fetch`, `XMLHttpRequest`, `WebSocket` veya harici kaynak yoktur; `connect-src` olmadan CSP `default-src 'none'`; betikler yalnızca derleme sırasında hesaplanan sha256 karmalarına göre çalışır; sayfa içi stiller için `style-src 'unsafe-inline'` gereklidir.
- Telemetri, hesap, çerez yok. `localStorage` yalnızca dili, yapay zekâ düzeyini, ayırt edici renkleri, varyantı ve yerel istatistikleri saklar.
- Tek harici bağlantılar sayfanın köşesindekilerdir (Buy Me a Coffee), `rel="noopener"` ile; yalnızca tıklayınca açılırlar.

## Sınırlar ve uyarılar

- Belotun tek bir kural kitabı yoktur: burada seçilen kurallar her kartta belgelenmiştir; Romanya'daki masalarda farklılık gösterirler (bile, "la jumătate", bizon, 7 değişimi).
- Kurallar, basılı kural kitaplarından değil, otomatik özetlerle okunan herkese açık sayfalar (Pagat, belot.md, belot.bg, Vikipedi) üzerinden denetlenmiştir; bölgesel ayrıntılar yanlış özetlenmiş olabilir. Capot için "24" terimi bir kaynakta doğrulanamamıştır ve kullanılmamıştır.
- Yapay zekâ dürüsttür (gizli kartları görmez) ama uzman değildir: düzey 2 iyi bir masa oyuncusudur; ihalede kısa simülasyonlar kullanır; rakipleri kendi sezgiseliyle modeller, bu yüzden bir insanın kozları çekeceği yerde beklemeyi tercih edebilir.
- Bahisli bir şans oyunu değildir: para, ödül veya hesap yoktur.
- MIT Lisansı (aşağıya bakın).

## Kaynaklar

- Pagat.com: Belote, Coinche, Contrée, Bela, Belot, Klaverjassen, Schieber, Baloot — `https://www.pagat.com/jass/belote.html`, `/coinche.html`, `/contree.html`, `/bela.html`, `/belot.html`, `/klaverjassen.html`, `/schieber.html`, `/baloot.html`
- Belot.md: https://belot.md/reguli_new.php
- belot.bg: https://belot.bg/en/rules-belot/
- Vikipedi: https://ro.wikipedia.org/wiki/Belot · https://en.wikipedia.org/wiki/Belot · https://fr.wikipedia.org/wiki/Belote_contr%C3%A9e · https://hr.wikipedia.org/wiki/Belot · https://en.wikipedia.org/wiki/Klaverjas
- regles-du-jeu.net: https://www.regles-du-jeu.net/comment-compter-les-points-a-la-belote/

Uygulamada belirtilen bölgesel farklar: belot.md bile ile bizon/7 değişimi kurallarını kullanır; Pagat belote sözleşmesini 81'in üzerinde belirler ve 81–81'i "litige" sayar; contrée'de düşen capot kaynağa göre 500 veya 410'dur.

## Yerel çalıştırma

`index.html` dosyasını indirin ve tarayıcıda açın; internet olmadan tamamen çalışır. Sunucu yok, kurulum yok.

## Geçmiş / Changelog

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: dokunma hedefleri ve en küçük metin boyutu

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama hırsızlığına (clickjacking) karşı koruma

### 1.2.3 — 2026-10-22

mobil ve erişilebilirlik iyileştirmesi: en az 12 px metin ve en az 24 px dokunma hedefleri. teknik etiket artık 8 arayüz dilinin hepsini listeler; her denetimde görünür klavye odağı.

### 1.1.0 — 2026-10-14
- Yedekleme ve veri etiketleme (fff-kit).

### 1.0.0 — 12 Ekim 2026
- Sürüm ve son güncelleme tarihi uygulamada gösterilir (alt bilgi).

### 11.10.2026 (üçüncü güncelleme) — 11 Ekim 2026
- Sonuç penceresinde maç puan çizelgesi (her el için eklenen puanlar ve toplam), 7 dilde.
- El sonucu tablosunun boş bir sütun başlığı vardı (pencere açıkken axe tarafından işaretlendi); artık (görsel olarak gizli) bir etiketi var.
- İçeriğin altında boş alan, böylece sabit "Destek" parçacığı son düğmeleri artık örtemez; CSP: `connect-src 'none'`.

### 11.10.2026 (ikinci güncelleme) — 11 Ekim 2026
- Atlas kartlarındaki kısa etiketler (ör. "4 oyuncu", "32 kart", "2 turda koz", "ihale") her dilde Romence görüntüleniyordu; artık 7 arayüz diline çevrilmiştir ve atlas araması bunları seçilen dilde de bulur.
- Mobil (≤620 px): sekmeler (Atlas, Oyna, Hakkında) tek satıra sığar, başlık daha az yer kaplar.

### 11.10.2026 — 11 Ekim 2026
- Erişilebilirlik: her sekme için 2. düzey başlıklar (görsel olarak gizli), "Destek" bloğu etiketli bir bölge (aside) olarak; her iki boyutta da ihlalsiz axe denetimi.

## Lisans

MIT — `LICENSE` dosyasına bakın.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, alexio@trom.tf

## Özet

Belot fără frontiere, belote ailesinin tek dosyalı, çevrimdışı bir atlası ve oyunudur: Romen Belotu (öncelikli), klasik Fransız Belote, Belote contrée, Bela, Klaverjas (Amsterdams ve Rotterdams) ve Jass (Schieber), gizli elleri asla görmeyen bir yapay zekâya karşı oynanabilir; beş akraba daha yalnızca atlastadır. Her yaklaşım ⚠ ile işaretlenmiştir. 8 dilde arayüz (uzun metinler yalnızca Romence ve İngilizce), klavyeyle oynanabilir, renk körlüğü seçeneği, ağ yok, telemetri yok, hesap yok. Lisans: bildirilmemiş (yazarın kararı).
