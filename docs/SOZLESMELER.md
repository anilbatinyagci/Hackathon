# Veri Sözleşmeleri

Bu dosya, ekip üyelerinin birbirine teslim ettiği verinin **şeklini** tanımlar. Herkes bu şekle uyarsa kimse kimseyi beklemeden çalışabilir.

Bir alanı değiştirmek, eklemek ya da silmek gerekiyorsa önce o veriyi kullanan kişiyle konuşun, sonra bu dosyayı güncelleyin.

---

## 1. Eşya kategorileri

Bütün dosyalarda eşya türü için **sadece** bu kimlikler kullanılır:

| Kimlik | Eşya |
|---|---|
| `telefon` | Cep telefonu |
| `bilgisayar` | Dizüstü/masaüstü bilgisayar, tablet, klavye, mouse, monitör, yazıcı, oyun konsolu |
| `kulaklik` | Kablolu ya da kablosuz kulaklık |
| `sarj-kablosu` | Şarj ve veri kablosu |
| `sarj-adaptoru` | Şarj adaptörü (priz başlığı) |
| `beyaz-esya` | Çamaşır/bulaşık makinesi, buzdolabı, fırın, ocak, klima |
| `ev-aleti` | Süpürge, ütü, su ısıtıcı, saç kurutma makinesi, televizyon gibi küçük ev aletleri |
| `tesisat` | Musluk, lavabo, gider, klozet, duş, su kaçağı, kombi ve petek |
| `elektrik` | Priz, elektrik düğmesi, sigorta, lamba, uzatma kablosu |
| `mobilya` | Dolap, masa, sandalye, yatak, raf, kapı, menteşe, kilit |
| `giyim` | Giysi, fermuar, düğme, ayakkabı, çanta, bavul |
| `bisiklet` | Bisiklet |
| `scooter` | Elektrikli scooter |
| `diger` | Listede olmayan her şey |

Yeni kategori eklenirse bu tabloya ve `src/data/etki-katsayilari.json` dosyasına aynı anda eklenir.

---

## 2. Tamirci gençler · `src/data/tamirciler.json`

**Hazırlayan:** Arda (G-16) · **Kullanan:** Anıl (G-11)

```json
{
  "id": "t1",
  "ad": "Deniz K.",
  "sehir": "İstanbul",
  "semt": "Kadıköy",
  "konum": { "lat": 40.9903, "lng": 29.0290 },
  "beceriler": ["telefon", "kulaklik"],
  "puan": 4.8,
  "tamirSayisi": 23,
  "hakkinda": "Elektronik öğrencisiyim, kulaklık ve şarj sorunlarında yardımcı olurum."
}
```

| Alan | Açıklama |
|---|---|
| `id` | Benzersiz kısa kimlik |
| `ad` | Ad ve soyadın baş harfi. **Gerçek kişi bilgisi kullanılmaz.** |
| `konum` | Semt merkezinin yaklaşık koordinatı. Uzaklık hesabı için. |
| `beceriler` | 1. bölümdeki kategori kimlikleri |
| `puan` | 1.0 ile 5.0 arası |

---

## 3. Tamir buluşmaları · `src/data/bulusmalar.json`

**Hazırlayan:** Arda (G-17) · **Kullanan:** Anıl (G-12)

```json
{
  "id": "b1",
  "ad": "Kadıköy Repair Café",
  "tur": "tamir-kafe",
  "sehir": "İstanbul",
  "adres": "Kadıköy Kent Konseyi",
  "konum": { "lat": 40.9905, "lng": 29.0270 },
  "zaman": "Her ayın ilk pazar günü 12.00–15.00",
  "kaynak": "https://www.birgun.net/makale/bozulan-esyalarin-gonullu-tamircileri-252844",
  "dogrulandi": false
}
```

| Alan | Açıklama |
|---|---|
| `tur` | `tamir-kafe` (gerçek tamir kafe) ya da `kampus` (kampüs buluşması) |
| `zaman` | Ekranda olduğu gibi gösterilecek metin |
| `kaynak` | Bilginin alındığı sayfa |
| `dogrulandi` | Bilginin güncel olduğu kontrol edildiyse `true` |

---

## 4. Etki katsayıları · `src/data/etki-katsayilari.json`

**Hazırlayan:** Arda (G-15) · **Kullanan:** Anıl (G-13)

Her kategori için bir kayıt:

```json
{
  "kategori": "kulaklik",
  "ortalamaAgirlikKg": 0.05,
  "yeniFiyatiTL": 1500,
  "uretimKarbonuKg": 5,
  "kaynak": "https://...",
  "ornek": false
}
```

| Alan | Açıklama |
|---|---|
| `ortalamaAgirlikKg` | Tamir edilince çöpe gitmeyen elektronik atık miktarı |
| `yeniFiyatiTL` | Yenisini almak yerine tamir edince cepte kalan yaklaşık para |
| `uretimKarbonuKg` | Yenisinin üretiminden kaynaklanan karbon salımı (kg CO₂e) |
| `ornek` | `true` ise değer **uydurma bir örnektir** ve sunumda kullanılamaz. Arda gerçek kaynakla doldurunca `false` yapar. |
| `kaynaklar` | İsteğe bağlı. Her değerin ayrı kaynağı: `{ "agirlik": "...", "fiyat": "...", "karbon": "..." }`. Jüriye "bu rakam nereden?" sorusunun cevabı. |

**Hesap yöntemi (12.12.2026):** Fiyatlar Türkiye'deki resmi mağaza ya da büyük satıcı fiyatıdır (KDV dahil). Karbon, **yenisinin üretiminden** kaynaklanan salımdır; kullanım ve taşıma dahil değildir. Kaynakta yalnızca toplam varsa üretim payı alınır, belirsizse düşük değer seçilir. `diger` için abartmamak adına en küçük eşyanın (şarj adaptörü) değerleri kullanılır.

---

## 5. Okul sıralaması · `src/data/okul-siralamasi.json`

**Hazırlayan ve kullanan:** Anıl (G-13) · Demo için örnek veri.

```json
{ "okul": "Örnek Üniversitesi", "sehir": "İstanbul", "tamirSayisi": 128 }
```

---

## 6. Teşhis sonucu

**Üreten:** Yiğit (G-07, G-08) · **Kullanan:** Yiğit (rehber), Anıl (G-14 akış)

Yapay zekanın teşhis cevabı her zaman bu şekle çevrilir:

```json
{
  "fotografUygun": true,
  "uygunsuzlukMesaji": "",
  "esya": "Kablosuz kulaklık",
  "kategori": "kulaklik",
  "bicim": "kulak-ici",
  "marka": "Bilinmiyor",
  "model": null,
  "ariza": "Sol kulaklığın şarj temas noktaları kirlenmiş",
  "zorluk": "kendin",
  "eminlik": 85,
  "malzemeler": ["Kuru kulak çubuğu", "İzopropil alkol"],
  "tahminiTamirMaliyetiTL": 0,
  "yeniFiyatiTL": 1500,
  "guvenlikUyarilari": ["Kulaklığı sıvıya batırma."],
  "rehberAramaTerimi": "earbud charging contacts cleaning",
  "sorular": [
    { "soru": "Şarj kutusuna koyunca ışık yanıyor mu?", "cevap": "Yanıyor ama sol kulaklık şarj olmuyor" }
  ]
}
```

| Alan | Açıklama |
|---|---|
| `fotografUygun` | `false` ise fotoğrafta tamir edilecek bir eşya seçilemedi; `uygunsuzlukMesaji` gence ne yapacağını söyler, diğer alanlar kullanılmaz |
| `kategori` | 1. bölümdeki kimliklerden biri |
| `bicim` | Eşyanın biçimi, 3D modeli seçer. `telefon`: `duz`, `katlanir` · `kulaklik`: `kulak-ici`, `kulak-ustu`, `kablolu` · `sarj-kablosu`: `usb-c`, `lightning`, `micro-usb` · `bisiklet`: `sehir`, `dag` · `bilgisayar`: `dizustu`, `klavye`, `mouse`, `monitor` · `beyaz-esya`: `camasir-makinesi`, `buzdolabi`, `bulasik-makinesi`, `firin` · `ev-aleti`: `su-isitici`, `supurge`, `utu`, `televizyon` · `tesisat`: `musluk`, `lavabo`, `klozet`, `kombi` · `elektrik`: `priz`, `ampul`, `lamba` · `mobilya`: `dolap`, `masa`, `sandalye`, `raf` · `giyim`: `ayakkabi`, `mont`, `canta`, `bavul`. Bu son yedi kategoride biçime uymayan eşya `baska` olur ve 3D model yerine fotoğraf gösterilir. `scooter`, `sarj-adaptoru` ve `diger` kategorilerinde `null` |
| `zorluk` | `kendin` (kendin onarabilirsin), `yardim` (yardım al), `usta` (usta gerekir) |
| `eminlik` | 0–100 arası teşhis eminliği |
| `rehberAramaTerimi` | iFixit'te rehber aramak için İngilizce terim |
| `sorular` | Teşhis sorularına gencin verdiği cevaplar (G-08). Soru sorulmadıysa boş liste |
| `elleGirildi` | `true` ise eşyanın kategori, marka ve modelini genç kendisi girdi (yapay zekanın tanıdığı eşya yanlıştı). Alan yoksa yapay zekanın tahmini genç tarafından onaylanmıştır |
| `kronik` | İsteğe bağlı. Marka biliniyorsa `/api/kronik` ile internetten taranan kronik arızalar: `{ cihaz, arizalar: [{ baslik, belirti, soruSayisi, kaynaklar: [{ baslik, url }] }], uyusan, kaynakSayisi }`. `uyusan` gencin arızasına benzeyen maddenin sırası, yoksa -1. Tarama bitmediyse ya da marka bilinmiyorsa alan yoktur |

`zorluk` değeri `yardim` ya da `usta` ise kullanıcı Yardım ekranına yönlendirilir.

**Son teşhisi okumak:** Rehber ve Yardım ekranları, gencin son teşhisini şöyle okur (yoksa `null` döner):

```js
import { sonTeshisiGetir } from '../lib/teshis.js'
const teshis = sonTeshisiGetir()
```

Ekranda kategori adı göstermek için: `import { kategoriAdi } from '../lib/kategoriler.js'`

Ekranda eşyanın adını göstermek için `esyaAdi(teshis)` kullanılır: marka ve model biliniyorsa "Xiaomi Redmi Watch 4", sadece marka biliniyorsa "Xiaomi akıllı saat", hiçbiri yoksa "Akıllı saat" döner. `esya` alanı her zaman genel addır (marka içermez).

```js
import { esyaAdi } from '../lib/teshis.js'
```

**Teşhis soruları (G-08, sadece teşhis ekranı kullanır):** `/api/teshis` her çağrıda yukarıdaki alanlara ek olarak `soru` döndürür. `soru` `null` ise teşhis bitmiştir. Değilse:

```json
{ "metin": "Kabloyu taktığında yuvaya tam oturuyor mu?", "tip": "secim", "secenekler": ["Tam oturuyor", "Dışarıda kalıyor", "Bilmiyorum"], "neden": "Yuvada toz olup olmadığını anlamak için." }
```

`tip` `fotograf` ise gençten yakın fotoğraf istenir (`secenekler` boş). Cevaplar bir sonraki istekte `gecmis: [{ soru, cevap, gorsel? }]` olarak gönderilir. En fazla 5 soru sorulur; eminlik %90'a ulaşınca sorular biter.

**Eşya onayı:** İlk teşhisten sonra gence "Eşyan bu mu?" diye sorulur. "Hayır" derse eşyayı elle girer ve sonraki bütün isteklerde `urun: { kategori, marka?, model?, esya? }` gönderilir. Sunucu bu bilgiyi kesin doğru kabul eder: cevaptaki `kategori`, `marka` ve `model` bu değerlerdir; arıza, fiyat ve sorular bu eşyaya göre verilir.

---

## 7. Tamir kaydı

**Yazan:** Yiğit (teşhis ve rehber sonunda) · **Okuyan:** Anıl (etki paneli)

Kayıtlar tarayıcıda saklanır. Yazmak ve okumak için **sadece** `src/lib/tamirKayitlari.js` içindeki fonksiyonlar kullanılır:

```js
import { tamirKaydet, tamirKayitlariniGetir } from '../lib/tamirKayitlari.js'
```

Bir kaydın şekli:

```json
{
  "id": "k-1734000000000",
  "tarih": "2026-12-12T18:30:00.000Z",
  "kategori": "kulaklik",
  "esya": "Kablosuz kulaklık",
  "sonuc": "onarildi"
}
```

| Alan | Açıklama |
|---|---|
| `sonuc` | `onarildi` (kendi onardı), `yardim-istendi` (yardım talebi gönderdi) |
| `tasarrufTL` | İsteğe bağlı. Teşhisteki yenisinin fiyatı eksi tamir maliyeti. Varsa etki paneli tasarrufu bundan alır, yoksa kategorinin yeni fiyatından. Böylece rehber sonundaki "cebinde kaldı" tutarı ile etki paneli aynı olur. |

Etki paneli; kurtarılan eşya sayısını, tasarrufu, önlenen atığı ve karbonu, `sonuc` değeri `onarildi` olan kayıtları **etki katsayılarıyla** çarparak hesaplar.

Rehberin son adımında genç **"Onardım!"** düğmesine basınca `sonuc: "onarildi"` kaydı yazılır (G-09). `yardim-istendi` kaydını Yardım ekranı yazar (G-11/G-14).

---

## 8. Tamir rehberi

**Üreten:** Yiğit (G-09) · **Kullanan:** Yiğit (rehber ekranı, G-10 "takıldım")

`POST /api/rehber` teşhis sonucunu (6. bölüm) alır, şunu döndürür. `zorluk` değeri `usta` olan teşhis için rehber verilmez (400, `kod: "usta"`).

```json
{
  "baslik": "iPhone Şarj Girişi Temizliği",
  "ozet": "Kablonun tam oturmasını engelleyen tozu güvenle temizleyeceğiz.",
  "sure": "10 dakika",
  "zorluk": "kolay",
  "aletler": ["Plastik kürdan", "Fener"],
  "guvenlik": ["Telefonu kapat.", "Metal iğne ya da ataş kullanma."],
  "adimlar": [
    { "metin": "Fenerle şarj girişinin içine bak.", "uyari": "", "gorsel": "https://guide-images.cdn.ifixit.com/..." }
  ],
  "kaynak": { "baslik": "How to Clean your iPhone's Lightning Port", "url": "https://www.ifixit.com/Guide/...", "yazar": "Alex Diaz-Kokaisl", "lisans": "CC BY-NC-SA 3.0" }
}
```

| Alan | Açıklama |
|---|---|
| `zorluk` | `kolay`, `orta`, `zor` |
| `adimlar[].gorsel` | iFixit adım fotoğrafı; yoksa `null` |
| `kaynak` | iFixit rehberi. **Ekranda mutlaka gösterilir** (lisans şartı). Uygun iFixit rehberi bulunamazsa `null`: adımları yapay zeka yazmıştır, fotoğraf yoktur |

---

## 9. Takıldım (rehberde soru)

**Üreten ve kullanan:** Yiğit (G-10)

`POST /api/takildim`: rehberin bir adımında takılan gencin sorusu. Yapay zeka adımın metnine ve fotoğrafına bakarak cevaplar.

Girdi: `{ teshis: { esya, ariza }, rehberBaslik, adim: { no, toplam, metin, uyari, gorsel }, soru, gecmis: [{ soru, cevap }], foto? }`. `foto` gencin çektiği fotoğraftır (`{ base64, mimeType }`), isteğe bağlı.

Çıktı:

```json
{ "cevap": "Plastik kürdan yoksa ince bir plastik kart kenarı da olur.", "uyari": "Metal iğne kullanma.", "yardimOner": false }
```

| Alan | Açıklama |
|---|---|
| `uyari` | Cevapla ilgili güvenlik uyarısı, yoksa boş |
| `yardimOner` | `true` ise genç durmalı; ekranda "Yardım al" düğmesi gösterilir (bir şey kırıldı, ısınma, yanık kokusu vb.) |

Bir adımda en fazla 5 soru sorulur; sonrasında `429` ve yardım önerisi döner.
