# Proje Planı: Gençler İçin Yapay Zeka Destekli Tamir Uygulaması

> Çalışma adı: **Onar** (sunumdan önce kesinleştirilecek)
> Tema: Yapay Zeka ile Sürdürülebilir Gelecek Tasarlamak

## 1. Tek cümlede proje

Bozulan eşyasını atmak üzere olan genç, fotoğrafını çeker. Yapay zeka arızayı teşhis eder ve kolaysa adım adım tamir ettirir. Zorsa onu yakınındaki, tamirden anlayan başka bir gençle ya da bir tamir buluşmasıyla eşleştirir. Her tamir kişinin etki paneline para, elektronik atık ve karbon tasarrufu olarak işlenir.

**Ana mesaj:** "Tamir eden kuşak 40 yaşın üstünde. Biz tamiri gençlerin sosyal hayatına taşıyoruz."

## 2. Sorun

- Gençler kulaklık, şarj kablosu, telefon, bisiklet ve scooter bozulunca tamiri düşünmeden yenisini alıyor.
- Tamir kafeler var (Kadıköy Repair Café, Bursa Nilüfer Tamirhane, TEDU RepairTEDU), ama katılanların çoğu 40 yaş üstü. Gençlere ulaşamıyorlar.
- Var olan yapay zeka tamir araçları (iFixit FixBot vb.) sadece rehber veriyor. İnsanları bir araya getirmiyor, Türkçe ve gençlere özel değiller.

## 3. Kapsam

### Mutlaka olacaklar (kusursuz çalışmalı)

1. **Fotoğrafla teşhis**
   - Fotoğraf çek ya da yükle, istersen kısa bir açıklama yaz ("sol kulaklık ses vermiyor").
   - **Teşhis soruları:** Yapay zeka, bir tamirci gibi arızayı netleştirmek için gence kısa sorular sorar.
     - En fazla 3-5 soru. Yapay zeka emin olduğu anda sormayı bırakır.
     - Sorular hazır seçeneklerle gelir ("Evet / Hayır / Bilmiyorum"), genç yazı yazmak zorunda kalmaz.
     - Her soru bir önceki cevaba göre seçilir.
     - Gerektiğinde küçük testler ister: "Başka bir kabloyla dener misin?", "Şarj girişinin yakından fotoğrafını çeker misin?"
     - Ekranda artan bir **teşhis eminliği çubuğu** görünür (%30 → %90).
   - Yapay zeka şunları döndürür: eşyanın ne olduğu, muhtemel arıza, zorluk seviyesi (kendin yapabilirsin / yardım al / usta gerekir), gereken malzeme, tahmini tamir maliyeti ve yenisinin fiyatıyla karşılaştırma.
   - **Demo senaryosu:** Telefon şarj olmuyor → şarj simgesi çıkmıyor → başka kabloyla da olmuyor → şarj girişinin fotoğrafında toz görünüyor → "Girişin tıkanmış, plastik kürdanla şöyle temizle, metal bir şey kullanma." Telefon atılmadan 2 dakikada kurtarılır.
2. **Adım adım tamir rehberi**
   - Kolay arızalarda sade Türkçe adımlar ve güvenlik uyarıları.
   - Bir adımda takılırsa yapay zekaya soru sorabilme.
3. **Yardım eşleştirme**
   - Zor arızada yakındaki "tamirci gençler" listelenir: becerileri, puanı, uzaklığı.
   - Tamir buluşmaları haritası: gerçek tamir kafeler ve kampüs buluşmaları.
   - Yardım talebi gönderme (basit akış, gerçek mesajlaşma sistemi yok).
4. **Etki paneli**
   - Kurtarılan eşya sayısı, tasarruf edilen para, önlenen elektronik atık (kg) ve karbon salımı (kg).
   - Okul ve şehir sıralaması.

### Zaman kalırsa

- Sesli rehber (eller meşgulken adımları sesli okuma)
- Rozetler ve "tamirci ol" yolu (tamir ettikçe başkasına yardım edebilen seviyeye çıkma)
- Telefona uygulama olarak yükleme

### Yapmayacaklarımız

- Gerçek ödeme
- Tam bir mesajlaşma sistemi
- Mağazalardan indirilen telefon uygulaması (telefonda açılan web uygulaması yeterli)

## 4. Teknik yapı (öneri, kesinleşecek)

- **Uygulama:** Telefonda ve bilgisayarda çalışan web uygulaması
- **Yapay zeka:** Görüntü tanıyabilen bir yapay zeka modeli (teşhis ve rehber için)
- **Tamir rehberleri:** Tek bir markaya bağlı değil. iFixit'in herkese açık arayüzünden, eşyanın markası ve modeli ne olursa olsun otomatik çekilir (örnek: tek bir telefon modeli için 48 rehber var), yapay zeka Türkçeye çevirir. Lisans CC BY-NC-SA: her rehberde iFixit'e kaynak bağlantısı verilir. Üreticilerin resmî tamir kılavuzları varsa bağlantı verilir. Sızdırılmış devre şemaları kesinlikle kullanılmaz.
- **Odak eşyalar:** Gençlerin en çok kullandığı eşya türleri: telefon, kablosuz kulaklık, şarj kablosu ve adaptörü, bisiklet ve elektrikli scooter. Hangi marka ve modellerin öne çıkacağı ankete ve araştırmaya göre belirlenecek.
- **Güvenlik:** Batarya ve ekran değişimi "yardım al" seviyesinde gösterilir (lityum batarya yangın riski). Bazı üreticilerin onaysız parça takılınca uyarı verebileceği belirtilir.
- **Veri:** Örnek tamirci profilleri, tamir buluşmaları ve etki hesabı için kategori bazında ortalama değerler
- **Yayın:** Canlı bir adres, sunumda telefon ve bilgisayardan açılacak
- **Kod:** Ekibin GitHub deposu, çalışan her aşama ayrı kayıt

## 5. İş bölümü

| Kişi | Görev |
|---|---|
| **1. Kişi (ana kod)** | Claude ile uygulamayı yazar, GitHub'a gönderir, canlıya alır. |
| **2. Kişi (tasarım ve test)** | Ekranları telefonda ve bilgisayarda dener, hataları bildirir. **Demo için gerçek bozuk eşyalar toplar** (kopuk kablo, bozuk kulaklık, patlak bisiklet lastiği vb.) ve fotoğraflarını çeker. |
| **3. Kişi (sunum)** | Slaytları, demo senaryosunu ve yedek demo videosunu hazırlar. Sunumu prova ettirir. |
| **4. Kişi (araştırma ve veri)** | Türkiye ve dünya elektronik atık verilerini kaynaklarıyla toplar. **Yarışmadaki gençlerle 5 soruluk hızlı bir anket yapar** ("Son bir yılda kaç eşyanı attın? Tamir etmeyi denedin mi?"). Örnek tamirci profillerini ve tamir buluşmalarını hazırlar. Jürinin soracağı sorulara cevap hazırlar. |

## 6. Zaman planı (36 saat)

| Saat | İş |
|---|---|
| 0–2 | Plan kesinleşir, mentorlerle ilk görüşme, uygulama iskeleti kurulur |
| 2–8 | Fotoğrafla teşhis ve tamir rehberi çalışır hâle gelir |
| 8–14 | Yardım eşleştirme ve etki paneli, ilk canlı sürüm |
| 14–16 | Mentorlere ara demo, geri bildirimleri not alma |
| 16–22 | **Uyku** (sırayla, en az 2 kişi aynı anda uyumasın) |
| 22–28 | Tasarım cilası, telefon ve bilgisayar testi, hata ayıklama |
| 28–30 | Zaman kalırsa ek özellikler |
| 30–36 | **Yeni özellik yok.** Sunum, demo provası, yedek video, son kontrol |

## 7. Mentor soruları

### İlk saatler: fikir

1. Bu konuyu ya da benzerini seçen başka takım var mı?
2. Jüri "sürdürülebilir etki" derken çevresel etkiye mi, sosyal etkiye mi daha çok önem veriyor?
3. Gençlerin tamir kültüründen kopması sizce gerçek bir sorun mu, yoksa bizim varsayımımız mı?
4. Türkiye'de gençlerin elektronik atığı ya da tamir alışkanlıklarıyla ilgili bildiğiniz bir veri ya da kurum var mı?
5. Sizce en güçlü özelliğimiz hangisi: teşhis mi, gençleri eşleştirmek mi, etki paneli mi? Hangisine ağırlık verelim?

### Geliştirme sırasında: teknik

6. Yapay zekanın yanlış teşhis koyma riskini nasıl yönetmeliyiz? Kullanıcıyı nasıl uyaralım?
7. Elektrikli ya da bataryalı eşyalarda güvenlik için hangi sınırları koymalıyız?
8. Önlenen elektronik atığı ve karbonu hesaplarken hangi kaynağa dayanmamızı önerirsiniz?
9. Tamirci gençlerin güvenilirliğini nasıl sağlarız (puanlama, okul doğrulaması vb.)?
10. Bu uygulama yarışmadan sonra nasıl ayakta kalır? Belediyeler, üniversiteler ya da markalarla iş birliği mantıklı mı?

### Son saatler: sunum

11. Demomuzu izlediniz, ilk 30 saniyede ne anlattığımız net mi?
12. Jüri hangi soruyu sorarsa zorlanırız?
13. Sunumda neyi çıkarmalıyız, neyi daha çok öne çıkarmalıyız?

**Not:** Her mentor görüşmesinde kimin ne dediğini buraya ya da ortak bir nota yazın. Sunumda "mentor önerisiyle şunu geliştirdik" demek güçlü bir izlenim bırakır.

## 8. Mentor notları

- (Görüşmeler buraya yazılacak)
