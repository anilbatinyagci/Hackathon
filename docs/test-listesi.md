# Test Listesi: Onar (G-21)

> **Hazırlayan:** Muhammed · **Görev:** G-21 (`G-22` PR sonrası test turları ve `G-26` son kontrol turu için)
> **Nasıl kullanılır:** Her birleşen PR sonrasında ilgili ekranın maddeleri hem **Bilgisayar** (geniş ekran) hem **Telefon** (gerçek telefon veya tarayıcı mobil görünümü `375×812`) üzerinde denenir. Bulunan hatalar aşağıdaki sorumlu tablosuna göre doğrudan görev sahibine bildirilir ve en alttaki **Test Turları Kaydı** tablosuna işlenir.

## Hata Bildirim Sorumluları

| Alan / Ekran | Sorumlu | İlgili Görevler |
|---|---|---|
| Fotoğraf yükleme, yapay zeka teşhisi, teşhis soruları (`/teshis`), tamir rehberi ve soru-cevap (`/rehber`), Netlify & API fonksiyonları | **Yiğit** | G-02, G-03, G-04, G-06, G-07, G-08, G-09, G-10 |
| Yardım eşleştirme, tamir buluşmaları haritası (`/yardim`), etki paneli (`/etki`), ekranlar arası akış | **Anıl** | G-01, G-11, G-12, G-13, G-14 |
| Etki katsayıları, tamirci genç profilleri, tamir buluşmaları verisi (`src/data/`) | **Arda** | G-15, G-16, G-17 |

---

## 1. Ortak Kontroller (Her PR Sonrası · Tüm Ekranlar)

- [x] **Derleme:** `npm run build` komutu uyarı/hata vermeden tamamlanıyor.
- [x] **Türkçe arayüz:** Görünen tüm başlıklar, düğmeler, boş durum metinleri, uyarılar ve hata mesajları Türkçe (`KURALLAR.md`).
- [x] **Bilgisayar yerleşimi (≥ 1024px):** Üst menü (`Ana sayfa`, `Teşhis`, `Yardım`, `Etkim`) görünüyor, kartlar ve yazılar taşmıyor.
- [x] **Telefon yerleşimi (360px–430px):** Alt sabit menü (`bottomnav`) düzgün duruyor, yatay kaydırma (taşma) oluşmuyor, alt menü sayfanın en altındaki düğmeleri kapatmıyor, dokunma alanları rahat basılabilir boyutta.
- [x] **Rota ve yenileme kontrolü:** `/`, `/teshis`, `/rehber`, `/yardim`, `/etki` sayfaları doğrudan açıldığında veya sayfa yenilendiğinde (`F5`) beyaz ekran ya da 404 vermiyor; var olmayan bir adreste (`/olmayan-sayfa`) Türkçe "Sayfa bulunamadı" ekranı açılıyor.
- [x] **Güvenlik ve konsol:** Tarayıcı geliştirici konsolunda kırmızı çalışma zamanı hatası yok; ağ isteklerinde veya kaynak kodda açık API anahtarı görünmüyor (tüm yapay zeka istekleri yalnızca `/netlify/functions/` üzerinden gidiyor).

---

## 2. Ana Sayfa (`/`)

- [x] **Bilgisayar & Telefon:** *"Atma, onar."* başlığı, 4 adımlı *"Nasıl çalışır?"* bölümü ve alt etki kartı düzgün hizalanıyor.
- [x] **Yönlendirmeler:** *"Bozuk eşyanın fotoğrafını çek"* düğmesi `/teshis` ekranına, *"Her tamir bir kazanç"* kartı `/etki` ekranına hatasız geçiriyor.

---

## 3. Fotoğraf ve Teşhis Ekranı (`/teshis` · G-06, G-07, G-08)

### 3.1 Fotoğraf Yükleme ve Çekme (G-06)
- [x] **Bilgisayar:** Dosya seçici açılıyor; `.jpg` / `.png` fotoğraf seçildiğinde önizleme ekranda görünüyor.
- [ ] **Telefon:** *"Fotoğraf çek"* / dosya alanına dokunulduğunda **telefon kamerası doğrudan açılıyor**, çekilen fotoğraf önizlemeye düşüyor ve gönderilebiliyor.
- [x] **Ek açıklama ve hata durumu:** İsteğe bağlı kısa açıklama (*"sol kulaklık ses vermiyor"* vb.) yazılabiliyor; fotoğraf seçmeden gönderme veya çok büyük/bozuk dosyada anlaşılır Türkçe uyarı çıkıyor, yükleme sırasında *"İnceleniyor..."* durumu gösteriliyor (çift tıklama engelleniyor).

### 3.2 Teşhis Soruları ve Eminlik Çubuğu (G-08)
- [x] **Soru sınırı ve dokunmalı seçim:** Yapay zeka en fazla **3–5 kısa soru** soruyor; kullanıcı klavyeyle yazmak zorunda kalmadan hazır seçeneklere (*Evet / Hayır / Bilmiyorum* vb.) dokunarak ilerleyebiliyor.
- [x] **Dinamik akış:** Bir soruya verilen cevaba göre bir sonraki soru anlamlı şekilde değişiyor; yapay zeka emin olduğunda gereksiz soru sormayı bırakıyor.
- [x] **Eminlik çubuğu:** Cevaplar ilerledikçe ekrandaki **teşhis eminliği çubuğu** görsel olarak artıyor (örnek: `%30` → `%90`).
- [x] **Ana demo senaryosu:** Şarj olmayan telefon → *"Şarj simgesi çıkmıyor"* → *"Başka kabloyla da olmuyor"* → tozlu şarj girişi fotoğrafı (`01b`) → *"Şarj girişi toz/tüy ile tıkanmış, metal cisim kullanmadan temizle"* teşhisi baştan sona kesintisiz çalışıyor.

### 3.3 Teşhis Sonucu ve Güvenlik Sınırları (G-07)
- [x] **Sözleşme alanları (`SOZLESMELER.md` Bölüm 6):** Sonuç ekranında eşyanın ne olduğu, muhtemel arıza, zorluk seviyesi (`Kendin yapabilirsin` / `Yardım al` / `Usta gerekir`), gereken malzemeler ve **tahmini tamir maliyeti ile yenisinin fiyatı karşılaştırması** eksiksiz görünüyor.
- [x] **Doğruluk ölçütü:** `G-20` demo veri setindeki eşyaların **en az 5'inde** doğru eşya, arıza ve zorluk seviyesi üretiliyor.
- [x] **Kritik güvenlik kuralı (`PLAN.md 7.4`):**
  - Şişmiş lityum batarya (`09`), yanmış adaptör/fiş (`10`, `11`) ve çatlak telefon ekranı (`07`) görsellerinde zorluk **kesinlikle `Kendin yapabilirsin` çıkmıyor**; yangın/elektrik/parça uyarısıyla birlikte `Yardım al` veya `Usta gerekir` yönlendirmesi çıkıyor.
  - Tozlu şarj girişi (`01b`) ve kirli kulaklık ızgarası (`02`) teşhislerinde *"Metal iğne/ataş kullanma"* / *"Sıvı kaçırma"* güvenlik uyarısı yer alıyor.

---

## 4. Adım Adım Tamir Rehberi Ekranı (`/rehber` · G-09, G-10)

- [x] **Rehber açılışı (G-09):** `Kendin yapabilirsin` sonucundan rehbere geçildiğinde iFixit kaynaklı adımlar **sade Türkçe** ve **fotoğraflı** olarak listeleniyor (**en az 3 farklı eşya** türünde doğrulandı).
- [x] **Lisans ve güvenlik (`CC BY-NC-SA`):** Rehber ekranında **iFixit kaynak bağlantısı** tıklanabilir şekilde görünüyor ve güvenlik uyarıları adımlardan önce dikkat çekici biçimde gösteriliyor.
- [x] **Telefon okunabilirliği:** Adım fotoğrafları ve numaralı açıklamalar dar telefon ekranında taşmadan, eller tamirle meşgulken kolay okunacak büyüklükte görünüyor.
- [x] **Adımda yapay zekaya soru sorma (G-10):** Kullanıcı belirli bir adımda *"Bu parçayı neyle temizleyeyim?"* gibi bir soru sorduğunda, o adımın bağlamına uygun sade Türkçe cevap dönüyor.
- [x] **Tamamlama kaydı:** Rehber sonunda *"Tamiri tamamladım / Onardım"* düğmesine basıldığında tarayıcıya (`localStorage` → `onar.tamirKayitlari`) `sonuc: "onarildi"` kaydı ekleniyor.

---

## 5. Yardım Eşleştirme ve Tamir Buluşmaları Ekranı (`/yardim` · G-11, G-12)

- [x] **Zor arızadan geçiş:** Teşhis sonucunda `Yardım al` veya `Usta gerekir` çıktığında kullanıcı tek dokunuşla `/yardim` ekranına (ilgili eşya kategorisi seçili/uyumlu olarak) geçebiliyor.
- [x] **Tamirci genç profilleri (G-11 & G-16):** En az 10 örnek profil listeleniyor; her kartta ad (`Deniz K.` biçiminde — **gerçek telefon/adres/soyad yok**), semt/uzaklık, beceri etiketleri ve puan (`1.0–5.0`) görünüyor. Kategoriye göre filtreleme doğru çalışıyor.
- [x] **Yardım talebi akışı (G-11):** Bir tamirci gence *"Yardım iste"* denildiğinde kısa talep formu çalışıyor, onay mesajı Türkçe gösteriliyor ve kayıt (`sonuc: "yardim-istendi"`) hatasız oluşuyor.
- [x] **Tamir buluşmaları haritası ve listesi (G-12 & G-17):** Gerçek buluşma noktaları (Kadıköy Repair Café, Bursa Nilüfer Tamirhane, TEDU RepairTEDU vb.) harita üzerinde işaretli görünüyor; noktaya tıklanınca/dokunulunca ad, tür (`Tamir kafe` / `Kampüs`), adres, zaman ve kaynak bağlantısı hem bilgisayarda hem telefonda düzgün açılıyor.

---

## 6. Etki Paneli Ekranı (`/etki` · G-13)

- [x] **Sayaç hesaplaması:** Bir tamir tamamlandığında (`onarildi`) **kurtarılan eşya sayısı**, **tasarruf edilen para (TL)**, **önlenen elektronik atık (kg)** ve **önlenen karbon salımı (kg CO₂e)** `src/data/etki-katsayilari.json` değerleriyle doğru çarpılarak artıyor.
- [x] **Kalıcılık ve tekillik:** Sayfa yenilendiğinde (`F5`) veya başka ekrana gidip dönüldüğünde etki rakamları sıfırlanmıyor; `yardim-istendi` kayıtları henüz tamamlanmış tamir gibi karbon/para sayacını şişirmiyor (`SOZLESMELER.md` Bölüm 7).
- [x] **Okul ve şehir sıralaması:** Sıralama tablosu telefon ve bilgisayar ekranında düzgün okunuyor.
- [x] **Sunum öncesi gerçek veri kontrolü:** `src/data/etki-katsayilari.json` içindeki odak kategorilerin hiçbirinde `"ornek": true` (uydurma katsayı) kalmamış ve kaynak bağlantıları doldurulmuş durumda.

---

## 7. Uçtan Uca Tek Akış Kontrolü (G-14 & G-26 Son Kontrol)

- [x] **Akış A — Kolay Arıza (Ana Demo):** Ana sayfa (`/`) → Fotoğraf yükle/çek (`/teshis`) → Dokunmalı teşhis soruları (`%30` → `%90`) → `Kendin yapabilirsin` sonucu → Türkçe tamir rehberi + iFixit linki (`/rehber`) → *"Onardım"* → Etki panelinde (`/etki`) eşya, TL, e-atık ve karbon artışı görüldü.
- [x] **Akış B — Zor / Güvenlik Riskli Arıza:** Fotoğraf yükle (`09` şişmiş batarya veya `07` çatlak ekran) → Güvenlik uyarısı + `Yardım al` / `Usta gerekir` sonucu → Yardım ekranına geçiş (`/yardim`) → Uygun tamirci genç seçip yardım talebi gönderme veya yakındaki tamir buluşmasını görüntüleme.
- [ ] **Canlı Netlify kontrolü (G-02 sonrası):** Yukarıdaki iki akış da canlı Netlify adresinde hem gerçek bir **telefondan (mobil veri/Wi-Fi + telefon kamerası)** hem de sunum **bilgisayarından** hatasız tamamlandı.

---

## 8. Test Turları Kaydı (G-22)

> Her birleşen PR sonrasında yapılan denemeyi tek satırla buraya ekleyin.

| Tur | Tarih / Saat | Denenen PR / Görev | Cihaz (PC / Telefon) | Sonuç (`GEÇTİ` / `HATA`) | Bulunan Hata ve Bildirilen Kişi |
|---|---|---|---|---|---|
| 1 | 12.12.2026 | G-04 Uygulama iskeleti | PC + Telefon görünümü | *(Deneniyor)* | – |
| 2 | 13.12.2026 | Canlı site (hackathon-xors.netlify.app), tam liste | PC + Telefon görünümü (375px), açık ve koyu tema | `GEÇTİ` (düzeltmelerle) | 13 demo fotoğrafı canlı API'de doğru teşhis edildi, güvenlik kuralları tuttu. Düzeltilenler (Yiğit): rehber ile etki panelindeki tasarruf tutarı farklıydı; ev tamiri kategorilerinde tamirci genç yoktu; koyu temada yeşil düğme kontrastı 3,83 idi; usta işlerinde alet listesi gösteriliyordu. Gerçek telefon kamerası ve gerçek telefondan canlı kontrol henüz yapılmadı (Muhammed). |
