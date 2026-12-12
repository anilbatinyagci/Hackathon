# Proje Planı: Emanet

> Dönem sonu eşya ve tecrübe devri
> Tema: Yapay Zeka ile Sürdürülebilir Gelecek Tasarlamak
> **Bu fikir rafa kaldırıldı.** Seçilen proje tamir uygulaması, ayrıntıları PLAN.md dosyasında.

## 1. Tek cümlede proje

Okuldan ya da yurttan ayrılan öğrenci odasının tek bir fotoğrafını çeker. Yapay zeka içindeki eşyaları tanıyıp ilana dönüştürür ve onları o şehre yeni gelecek öğrencilerin ihtiyaç listeleriyle eşleştirir. Ayrılan öğrenci eşyalarla birlikte tecrübesini de bırakır. Yeni gelen genç, şehirdeki ilk tanıdığını eşyayı teslim alırken edinir.

**Ana mesaj:** "Her haziran öğrencilerin eşyaları çöpe gidiyor, her eylül aynı eşyalar yeniden satın alınıyor. Emanet bu döngüyü kırıyor."

## 2. Sorun ve kanıtlar

- **Atık:** ABD'de bir öğrencinin yılda yaklaşık 290 kg atık ürettiği tahmin ediliyor (Boston Üniversitesi raporu, Dump and Run kaynaklı). Tek bir üniversitede dönem sonunda 130 tona varan eşya geride kalabiliyor (Villanova, 2025). Boston Üniversitesi 2024 baharında 113 ton eşyayı çöpten kurtarmış.
- **Türkiye:** Özel yurtlarda öğrencilerin bıraktığı eşyaların yurt yönetimleri için sorun olduğu haberlere yansımış (CNN Türk). **Türkiye verisi 4. kişi tarafından araştırılacak.**
- **Sosyal taraf:** Yeni şehre gelen öğrenci kimseyi tanımıyor; nereden alışveriş yapacağını, hangi semtin uygun olduğunu bilmiyor. Bu bilgi de ayrılan öğrenciyle birlikte şehirden gidiyor.

## 3. Var olanlar ve farkımız

| Var olan | Ne yapıyor | Eksiği |
|---|---|---|
| Vermont Üniversitesi "Move-Out to Move-In" | Ayrılanların eşyalarını toplayıp yeni gelenlere ücretsiz veriyor | Fiziksel bağış noktası, uygulama ya da yapay zeka yok |
| Yale "eşya sahiplenme" pilotu | Mobilyayı yeni gelen öğrencinin odasına aktarıyor | Tek okul, sadece mobilya |
| UniMarkit ve benzeri kampüs pazarları | Öğrenciler arası alım satım | Açık pazar, para odaklı, tecrübe devri yok |
| GradGoods, Summer Saver | Benzer fikirli öğrenci ve hackathon projeleri | Prototip aşamasında, yapay zeka yok |
| Dolap, Letgo vb. | Genel ikinci el satış | Öğrenciye, döneme, şehre özel değil |

**Bizi ayıran dört nokta:**
1. **Tek fotoğraftan toplu ilan:** Yapay zeka odadaki bütün eşyaları tanır, ilanları kendisi hazırlar.
2. **İhtiyaç listesiyle eşleştirme:** Yeni gelen öğrenciye kişisel bir ihtiyaç listesi çıkarılır ve emanetlerle otomatik eşleşir.
3. **Tecrübe devri:** Eşyayla birlikte bilgi de devredilir; yapay zeka bunları şehre ve okula özel bir başlangıç rehberine dönüştürür.
4. **Türkiye'ye özel:** KYK ve özel yurtlar, şehirler arası öğrenci göçü, yurt kuralları.

## 4. Kapsam

### Mutlaka olacaklar (kusursuz çalışmalı)

1. **Tek fotoğraftan toplu ilan (ayrılan öğrenci)**
   - Odanın ya da masanın fotoğrafı çekilir veya yüklenir.
   - Yapay zeka her eşyayı ayrı ayrı tanır: ad, kategori, tahmini durum (yeni gibi / iyi / kullanılmış), tahmini yeni fiyatı.
   - Her eşya için hazır bir ilan kartı çıkar. Öğrenci istemediklerini tek dokunuşla çıkarır, gerekirse düzeltir.
   - Yurtta yasak olabilecek eşyalar için uyarı verilir (yurt yönergelerine göre kontrol edilecek).
2. **İhtiyaç listesi ve eşleştirme (yeni gelen öğrenci)**
   - Öğrenci şehri, okulu, yurtta mı evde mi kalacağını ve bütçesini girer.
   - Yapay zeka kişisel bir ihtiyaç listesi çıkarır.
   - Listedeki her madde, aynı şehirdeki emanetlerle eşleştirilir. Ekranda "Listenin %70'i emanetle karşılandı, yaklaşık X TL tasarruf" gibi bir özet görünür.
3. **Tecrübe devri ve başlangıç rehberi**
   - Ayrılan öğrenci kısa notlar bırakır: "En uygun market şurası", "Kampüse en kolay şu otobüsle gidilir".
   - Yapay zeka bu notları şehre ve okula özel bir başlangıç rehberine dönüştürür.
   - Yeni gelen öğrenci rehbere soru sorabilir. Yapay zeka sadece öğrencilerin bıraktığı notlara dayanarak cevap verir, uydurmaz.
4. **Teslim buluşması**
   - Eşya talebi gönderilir, sahibi onaylar.
   - Buluşma için kampüs içinde kalabalık ve güvenli bir nokta önerilir.
   - Teslimden sonra iki öğrenci birbirinin "ilk tanıdığı" olarak bağlantıda kalabilir.
5. **Etki paneli**
   - Kurtarılan eşya sayısı, önlenen atık (kg), önlenen karbon salımı (kg) ve toplam tasarruf (TL).
   - Okul ve şehir sıralaması.

### Zaman kalırsa

- **Yaz emaneti:** Haziranda ayrılan eşyaların eylüle kadar bekletileceği okul ya da belediye depoları ile iş birliği fikri
- Bozuk eşyaların tamir edilebilirse tamire yönlendirilmesi
- Rozetler (örneğin "5 eşya devretti")
- Telefona uygulama olarak yükleme

### Yapmayacaklarımız

- Ödeme sistemi (devir ücretsiz)
- Gerçek kimlik ya da okul doğrulaması (sunumda nasıl yapılacağı anlatılır, demoda temsilî gösterilir)
- Tam bir mesajlaşma sistemi
- Mağazalardan indirilen telefon uygulaması (telefonda açılan web uygulaması yeterli)

## 5. Güvenlik ve güven

- Buluşmalar sadece kampüs içindeki kalabalık noktalarda önerilir.
- Giriş, okul e-posta adresiyle yapılacak şekilde tasarlanır (demoda temsilî).
- Kişisel bilgiler (telefon, adres) ilanlarda gösterilmez.
- Yapay zekanın eşya tanıması yanlış olabilir; öğrenci her ilanı yayımlamadan önce görür ve onaylar.

## 6. Teknik yapı (öneri, kesinleşecek)

- **Uygulama:** Telefonda ve bilgisayarda çalışan web uygulaması
- **Yapay zeka:** Görüntü tanıyabilen bir yapay zeka modeli (çoklu eşya tanıma, ihtiyaç listesi, rehber üretme ve soru cevaplama)
- **Veri:** Demo için örnek emanetler, örnek notlar ve iki-üç şehir için örnek rehber. Etki hesabı için eşya kategorisi başına ortalama ağırlık ve karbon değerleri (kaynaklı).
- **Yayın:** Canlı bir adres, sunumda telefon ve bilgisayardan açılacak
- **Kod:** Ekibin GitHub deposu, çalışan her aşama ayrı kayıt

## 7. İş bölümü

| Kişi | Görev |
|---|---|
| **1. Kişi (ana kod)** | Claude ile uygulamayı yazar, GitHub'a gönderir, canlıya alır. |
| **2. Kişi (tasarım ve test)** | Ekranları telefonda ve bilgisayarda dener, hataları bildirir. **Demo için gerçek bir masa ya da oda köşesi hazırlar** (lamba, kupa, kitap, askı, uzatma kablosu, tencere gibi 6-7 eşya) ve fotoğraflarını çeker. |
| **3. Kişi (sunum)** | Slaytları, demo senaryosunu ve yedek demo videosunu hazırlar. Sunumu prova ettirir. |
| **4. Kişi (araştırma ve veri)** | Türkiye verilerini kaynaklarıyla toplar (öğrenci sayıları, şehir değiştiren öğrenci sayısı, yurt kapasitesi). **Yarışmadaki gençlerle 5 soruluk hızlı bir anket yapar** ("Yurttan ayrılırken eşyalarını ne yaptın?", "İlk yıl eşyalara kaç TL harcadın?"). Eşya başına ağırlık ve karbon değerlerini kaynaklı bulur. Örnek notları ve rehber içeriğini hazırlar. Jürinin soracağı sorulara cevap hazırlar. |

## 8. Zaman planı (36 saat)

| Saat | İş |
|---|---|
| 0–2 | Plan kesinleşir, mentorlerle ilk görüşme, uygulama iskeleti kurulur |
| 2–8 | Tek fotoğraftan toplu ilan çalışır hâle gelir |
| 8–14 | İhtiyaç listesi, eşleştirme, tecrübe devri ve rehber; ilk canlı sürüm |
| 14–16 | Teslim buluşması ve etki paneli; mentorlere ara demo |
| 16–22 | **Uyku** (sırayla, en az 2 kişi aynı anda uyumasın) |
| 22–28 | Tasarım cilası, telefon ve bilgisayar testi, hata ayıklama |
| 28–30 | Zaman kalırsa ek özellikler |
| 30–36 | **Yeni özellik yok.** Sunum, demo provası, yedek video, son kontrol |

## 9. Demo senaryosu

1. **Ayrılan öğrenci:** Jüri önünde masadaki 6-7 eşyanın fotoğrafı çekilir. Saniyeler içinde her eşyanın ilan kartı oluşur. Öğrenci bir not bırakır: "Kampüse en kolay şu otobüsle gidilir."
2. **Yeni gelen öğrenci:** Başka bir şehirden gelen, yurtta kalacak bir öğrenci profili açılır. Yapay zeka ihtiyaç listesini çıkarır; az önce oluşan emanetler listede eşleşmiş görünür. "Listenin %X'i karşılandı, Y TL tasarruf."
3. **Rehber:** Yeni gelen öğrenci "Kampüse nasıl giderim?" diye sorar; cevap, ayrılan öğrencinin bıraktığı nottan gelir.
4. **Etki paneli:** Bu tek devirle önlenen atık ve karbon, ardından okulun toplam etkisi gösterilir.

## 10. Mentor soruları

### İlk saatler: fikir

1. Bu konuyu ya da benzerini seçen başka takım var mı?
2. Jüri "sürdürülebilir etki" derken çevresel etkiye mi, sosyal etkiye mi daha çok önem veriyor? Bizim projede ikisi de var, hangisini öne çıkaralım?
3. Dönem sonu eşya israfı ve yeni gelen öğrencinin uyum sorunu sizce gerçek ve yeterince büyük bir sorun mu?
4. Türkiye'de öğrenci göçü, yurtlar ya da kampüs atığıyla ilgili bildiğiniz bir veri ya da kurum var mı?
5. Sizce en güçlü özelliğimiz hangisi: tek fotoğraftan toplu ilan mı, ihtiyaç eşleştirme mi, tecrübe devri mi?

### Geliştirme sırasında: teknik

6. Yapay zekanın eşyayı yanlış tanıma riskini nasıl yönetmeliyiz?
7. Öğrencilerin bıraktığı notlardan rehber üretirken yanlış ya da eskimiş bilgiyi nasıl ayıklarız?
8. Önlenen atık ve karbonu hesaplarken hangi kaynağa dayanmamızı önerirsiniz?
9. Yüz yüze teslim buluşmalarında güveni nasıl sağlarız (okul e-postası, puanlama vb.)?
10. Haziranda ayrılan öğrenciyle eylülde gelen öğrenci arasındaki zaman farkını nasıl kapatırız? Okullar ya da belediyelerle depolama iş birliği mantıklı mı?
11. Bu uygulama yarışmadan sonra nasıl ayakta kalır? Üniversiteler, KYK ya da belediyelerle iş birliği gerçekçi mi?

### Son saatler: sunum

12. Demomuzu izlediniz, ilk 30 saniyede ne anlattığımız net mi?
13. Jüri hangi soruyu sorarsa zorlanırız?
14. Sunumda neyi çıkarmalıyız, neyi daha çok öne çıkarmalıyız?

**Not:** Her mentor görüşmesinde kimin ne dediğini aşağıya yazın. Sunumda "mentor önerisiyle şunu geliştirdik" demek güçlü bir izlenim bırakır.

## 11. Mentor notları

- (Görüşmeler buraya yazılacak)

## 12. Kaynaklar

- Vermont Üniversitesi Move-Out to Move-In: https://www.uvm.edu/health/move-out-move-program
- Yale eşya sahiplenme pilotu: https://sustainability.yale.edu/node/17606
- Boston Üniversitesi raporu (öğrenci başına atık tahmini): https://www.bu.edu/rccp/files/2025/05/EE538-Report.pdf
- Dönem sonu atığı üzerine haber: https://resource-recycling.com/recycling/2026/06/19/what-happens-to-college-move-out-waste/
- Villanova dönem sonu atığı: https://www.villanova.edu/villanova/fmo/recycling/whyrecycle/other-waste/Move.html
- Michigan Üniversitesi bağış rakamları: https://pba.umich.edu/?p=20616
- Kampüs pazarı UniMarkit: https://www.cbsnews.com/boston/news/boston-college-student-app-buy-sell-goods-campus
- GradGoods: https://github.com/joonhoswe/GradGoods
- Summer Saver: https://devpost.com/software/summer-saver
- Türkiye, yurtta bırakılan eşyalar: https://www.cnnturk.com/turkiye/son-dakika-ogrenciler-icralik-oldu-universitelilerin-bavul-problemi-1572444
