# G-20 Görev Raporu: Arızalı Eşya Veri Seti Denetimi ve Düzenlemesi

> **Görev:** G-20 — Demo Eşyaları ve AI Teşhis Test Veri Seti
> **Sorumlu:** Muhammed · **Teslim Hedefi:** Yiğit (G-07 Fotoğrafla Teşhis ve G-08 Teşhis Soruları testleri)
> **Tarih:** 12 Aralık 2026

---

## 1. Mevcut Çalışmanın Analizi (Önceki Durum)

Mevcut `demo-esyalari/` klasöründe 8 eşyaya karşılık gelen **9 görsel** ve bir özet tablo (`DEMO-ESYALARI.md`) bulunuyordu. Yapılan piksel ve meta veri incelemesinde şu bulgular tespit edildi:

1. **Korunan Doğru Görseller (6 Eşya / 7 Fotoğraf):**
   - `01a-telefon-sarj-girisi-genel.jpg` ve `01b-telefon-sarj-girisi-isikli-tozlu.jpg` (aynı eşyanın 2 aşamalı teşhis çifti — tekrar değil, karanlık vs. fenerli karşılaştırma çifti olduğu doğrulandı ve korundu).
   - `02-soyulmus-kulaklik-kablosu.jpg`, `04-bisiklet-patlak-lastik.jpg`, `05-hasarli-sarj-adaptoru.jpg`, `06-telefon-catlak-ekran.jpg`, `07-sismis-lityum-batarya.jpg` gerçek fiziksel hasar gösterdiği için silinmeden ilgili arıza kategorisi klasörlerine taşındı.
2. **Önceki Çalışmada Tespit Edilen Eksikler:**
   - **Sayı eksiği:** Toplam 8 örnek vardı ve bunların yalnızca 6 tanesi görselden doğrudan anlaşılır fiziksel hasar gösteriyordu (hedef: en az 10 farklı arızalı eşya).
   - **Görsel–teşhis uyumsuzluğu (Kriter 6 & 8):** `03-kablosuz-kulaklik.jpg` hiçbir fiziksel arıza göstermeyen sağlam ürün fotoğrafıydı; `08-elektrikli-scooter-teker.jpg` ise iç kapağı açılmış ancak sargılarında gözle kesin arıza seçilemeyen bir motordu.
   - **Eksik alanlar (Kriter 4 & 5):** Önceki `DEMO-ESYALARI.md` dosyasında her fotoğrafın birebir kaynak sayfası URL'si, doğrudan görsel bağlantısı, "görselde gözlemlenen hasar" ile "muhtemel arıza" ayrımı ve her eşyaya özel 2–3 teşhis sorusu standart formatta yer almıyordu.

---

## 2. Tekrarlanan, Arızayı Göstermeyen veya Belirsiz Görsellerin Tespiti (Kriter 6 & 8)

Dosyalar gereksiz yere silinmemiş; tespit edilen 2 görsel aktif arıza veri setinden çıkarılarak `99-ayristirilan-mevcut-gorseller/` altına alınmıştır:

| Eski Dosya | Yeni Konum | Tespit Nedeni | Yapılan İşlem |
|---|---|---|---|
| `03-kablosuz-kulaklik.jpg` | `99-ayristirilan-mevcut-gorseller/03-kablosuz-kulaklik-arizasiz-gorunum.jpg` | **Arızayı göstermeyen görsel:** Şarj kutusu ve kulaklıklar dıştan tamamen sağlam ve temiz. | Aktif setten çıkarıldı; yerine gerçek kirli hoparlör ızgarası fotoğrafı (`02-airpods-kirli-hoparlor-izgarasi.jpg`) eklendi. Mevcut dosya negatif kontrol testi için korundu. |
| `08-elektrikli-scooter-teker.jpg` | `99-ayristirilan-mevcut-gorseller/08-elektrikli-scooter-sokulu-motor-belirsiz.jpg` | **Görselden kesin arıza anlaşılamayan görsel:** Göbek motorunun yan kapağı açık olsa da sargılarda yanık veya kopukluk fotoğraftan kesin doğrulanamıyor. | Kesin teşhis gibi yazılmaması (Kriter 8) için aktif setten ayrıştırıldı; AI'ın belirsizlik/uydurmama testi için korundu. |
| `01a` ve `01b` çifti | `01-port-ve-izgara-tikanikligi/` | **Tekrar kontrolü:** Aynı soketin ışıksız (`01a`) ve fenerli (`01b`) iki farklı karesi. | Birebir kopya değildir (25.124 B vs. 29.773 B); G-08'deki *"yakından fenerli fotoğraf çek"* adımını test ettiği için ikisi birlikte korundu. |

---

## 3. Düzenlenmiş Kategori Yapısı ve Yeni Eklenen Örnekler

Aktif veri seti **5 farklı arıza kategorisinde toplam 13 farklı arızalı eşya örneğine (14 fotoğraf)** çıkarılmıştır:

1. **`01-port-ve-izgara-tikanikligi/`** (2 eşya, 3 fotoğraf): Telefon şarj soketi toz tıkanıklığı (`01a`, `01b`), AirPods 3 kirli hoparlör ızgarası (`02` — *yeni*).
2. **`02-kablo-ve-konnektor-hasari/`** (4 eşya, 4 fotoğraf): Soyulmuş 3.5mm kulaklık jakı (`03`), yırtılmış Lenovo 20V adaptör boğazı (`04`), ucu kopmuş USB-C kablo (`05` — *yeni*), saçaklanmış MacBook şarj kablosu (`06` — *yeni*).
3. **`03-ekran-ve-mekanik-govde-hasari/`** (2 eşya, 2 fotoğraf): Çatlak telefon ekranı (`07`), yerinden çıkmış laptop klavye tuşu (`08` — *yeni*).
4. **`04-batarya-ve-elektriksel-guvenlik/`** (3 eşya, 3 fotoğraf): Şişmiş lityum batarya (`09`), içi yanmış/isli USB duvar adaptörü (`10` — *yeni*), erimiş ve ark izli 220V elektrik fişi (`11` — *yeni*).
5. **`05-ulasim-lastik-ve-aktarma-hasari/`** (2 eşya, 2 fotoğraf): Patlak bisiklet lastiği (`12`), aşırı paslanmış bisiklet zinciri ve ruble (`13` — *yeni*).

---

## 4. Kaynak Doğrulama ve Kaynağı Doğrulanamayan Görseller (Kriter 4 & 7)

Tüm görsellerin kaynak sayfaları ve doğrudan görsel bağlantıları **Wikimedia Commons `imageinfo` API** ve **iFixit `v2.0/guides` API** üzerinden birebir sorgulanarak doğrulanmıştır.

### Kaynağı Doğrulanamayan Görseller Listesi
- **Tespit edilen kaynağı doğrulanamayan görsel sayısı: `0` (Yok).**
- Klasördeki 16 görselin tamamının (14 aktif + 2 ayrıştırılan) hem kaynak web sayfası hem doğrudan CDN/dosya bağlantısı hem de yazar/lisans kaydı doğrulanmış ve [DEMO-ESYALARI.md](./DEMO-ESYALARI.md) içinde her örneğin altına işlenmiştir.

---

## 5. Telif ve Kullanım Koşulları Değerlendirmesi (Kriter 9)

| Kaynak Platform | İlgili Dosyalar | Lisans Türü | Hackathon ve Uygulama Kullanım Koşulu |
|---|---|---|---|
| **iFixit Guides** | `01a`, `01b`, `02`, `03`, `08` | **CC BY-NC-SA 3.0** | **Kaynak gösterimi (attribution) zorunlu**, yalnızca **ticari olmayan (Non-Commercial)** kullanıma açık, türev içerikler aynı lisansla paylaşılmalı (`PLAN.md 7.4` ile tam uyumlu). |
| **Wikimedia Commons** | `04`, `07`, `11`, `12`, `13`, `Ayrıştırılan B` | **CC BY-SA 4.0 / 3.0** | Yazar ve lisans adı belirtilerek paylaşılabilir; görsel üzerinde değişiklik yapılırsa aynı lisans korunmalı. |
| **Wikimedia Commons** | `05`, `06` | **CC BY 4.0 / 2.0** | Yazar adı (Eavesdropper6735, Tony Webster) ve lisans bağlantısı belirtilerek serbestçe kullanılabilir. |
| **Wikimedia Commons** | `09`, `10`, `Ayrıştırılan A` | **CC0 1.0 / Public Domain** | Kamu malı; telif kısıtlaması olmaksızın test ve sunumda kullanılabilir. |

> **Önemli Uyarı:** iFixit görselleri `NC` (Ticari Olmayan) koşulu taşıdığı için hackathon prototipi, akademik/öğrenci sunumu ve test veri seti kapsamında tamamen uygundur; yarışma sonrasında ticari bir ürüne dönüştürülürse bu görseller ekip tarafından çekilen özgün fotoğraflarla değiştirilmelidir.

---

## 6. Kriter Bazlı Durum Özeti (Tamamlananlar ve Eksik/Kısıtlı Kalanlar)

### Tamamlanan Kriterler
- **[x] Kriter 1 (En az 10 farklı arızalı eşya):** 13 farklı doğrulanmış arızalı eşya örneği hazırlandı.
- **[x] Kriter 2 (Farklı arıza kategorileri):** Tıkanıklık, kablo/konnektör, ekran/mekanik gövde, batarya/elektrik güvenliği ve ulaşım/aktarma olmak üzere 5 ayrı kategoriye ayrıldı.
- **[x] Kriter 3 (Gerçek arıza fotoğrafı):** Aktif 13 örneğin tamamında gerçek kullanıcı/tamir fotoğrafları kullanıldı ve piksel düzeyinde görsel doğrulaması yapıldı.
- **[x] Kriter 4 (Kaynak sayfası ve doğrudan görsel bağlantısı):** 16 görselin tamamı için hem kaynak sayfası hem doğrudan görsel URL'si eklendi.
- **[x] Kriter 5 (Zorunlu açıklama alanları):** Eşya adı, kategori, gözlemlenen hasar, muhtemel arıza, 2–3 teşhis sorusu ve AI test amacı tüm örnekler için yazıldı.
- **[x] Kriter 6 (Tekrarlanan / arızayı göstermeyen görsellerin tespiti):** `03-kablosuz-kulaklik.jpg` (arızasız ürün görseli) ve `08-elektrikli-scooter-teker.jpg` (görselden kesinleşmeyen sökülü motor) tespit edilip `99-ayristirilan-mevcut-gorseller/` klasörüne ayrıldı; `01a`–`01b` ikilisinin kopya değil 2 aşamalı test çifti olduğu doğrulandı.
- **[x] Kriter 7 (Kaynağı doğrulanamayan görsellerin işaretlenmesi):** API üzerinden tüm kaynaklar doğrulandı (doğrulanamayan görsel: 0) ve raporda ayrı başlık altında kayıt altına alındı.
- **[x] Kriter 8 (Görselden kesin anlaşılamayan arızaları kesin teşhis gibi yazmama):** Her örnekte *"Görselde Gözlemlenen Hasar"* ile *"Muhtemel Arıza"* ayrıldı; iç devre, dokunmatik panel veya iç tel kopukluğu gibi yalnız fotoğraftan bilinemeyecek alt olasılıklar açıkça sınırlandırıldı.
- **[x] Kriter 9 (Telif ve kullanım koşulları):** Her görselin lisansı ve yazar atfı çıkarıldı; iFixit `CC BY-NC-SA` ticari olmama şartı rapora eklendi.

### Eksik veya Kısıtlı Kalan Noktalar
- **[!] Elektrikli scooter kategorisinde dıştan net kırık/patlak fotoğrafı:** Mevcut scooter görseli (`08`) yalnızca iç motor sargılarını gösterdiği ve arızası gözle kesin seçilemediği için `99-ayristirilan-mevcut-gorseller/` klasörüne alındı; ulaşım kategorisi şu an 2 gerçek bisiklet arızası (`12` patlak lastik, `13` paslı zincir) ile temsil ediliyor. Scooter için ayrıca dıştan görünür kırık/patlak görseli istenirse fiziksel çekimle eklenebilir.
- **[!] Fiziksel sahne eşyası (Canlı sunum kamerası için):** Tüm görseller internet üzerinden açık lisanslı gerçek fotoğraflardan derlendiği için Yiğit'in G-07/G-08 yazılım testlerini eksiksiz karşılar; ancak jüri karşısındaki canlı demoda telefon kamerasını gerçek bir eşyaya doğrultmak için sunum masasında ekipten 1 gerçek telefon ve 1 yıpranmış kablo bulundurulması önerilir.
- **[!] Git dalına aktarım:** Ana depoda (`main`) henüz ilk kurulum commit'i (`G-01`) bulunmadığı ve kod/diğer üye çalışmalarına müdahale edilmemesi kuralı gereği dosyalar yalnızca yerel `demo-esyalari/` klasöründe düzenlendi, git commit/push yapılmadı.
