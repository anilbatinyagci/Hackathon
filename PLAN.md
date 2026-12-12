# Hackathon Proje Planı

> Tema: Yapay Zeka ile Sürdürülebilir Gelecek Tasarlamak
> Süre: 36 saat · Teslim: GitHub deposu ve canlı sunum
> Son güncelleme: 12 Aralık 2026

## 1. Güncel durum

- **Fikir kesinleşti: Tamir.** Sadece bu proje üzerinde çalışılıyor. Ayrıntılı planı 7. bölümde.
- **Görev dağılımı GOREVLER.md dosyasında.** Her görevin sahibi, dalı ve "bitti" ölçütü orada.
- Kampüs Patileri ve Etkinlik İzi elendi. 4. bölüm sadece kayıt amacıyla duruyor.
- **Kod yazmaya Yiğit'in onayıyla başlanacak.** O zamana kadar sadece md dosyaları hazırlanıyor.
- **Kodlamaya başlamadan önce gerekenler** 5. bölümde.

## 2. Ekip

| Kişi | Rol |
|---|---|
| **Yiğit** | Proje yöneticisi. Netlify kurulumunu kendi hesabıyla yapar. Taslağı hazırlar, görevleri dağıtır, her PR'ın son kontrolünü yapar ve main'e birleştirir. |
| **Anıl** | GitHub deposunun sahibi. Depo ayarları, Netlify'ın depoya erişim onayı, uygulamanın ekranları (yardım eşleştirme, tamir buluşmaları, etki paneli). |
| **Arda** | Araştırma ve veri: anket, elektronik atık ve karbon kaynakları, örnek tamirci profilleri, tamir buluşmaları, mentor notları. |
| **Muhammed** | Tasarım, test ve sunum: demo eşyaları, test listesi, slaytlar, yedek demo videosu. |

Yiğit ayrıca uygulamanın yapay zeka çekirdeğini (teşhis, teşhis soruları, tamir rehberi) Claude ile yazar. Ayrıntılı görevler GOREVLER.md'de.

**İlke:** Fikir kesinleşince yapılacak her iş, dört kişiden birine **adıyla** atanır. Bir sorun çıktığında kimin işinde olduğu hemen bilinir, sorun daha hızlı bulunur.

## 3. Çalışma düzeni

### Dal modeli: GitHub Flow (sade feature branching)

- **main** her zaman çalışan, sunuma hazır hâlde durur. Kimse doğrudan main'e kod göndermez.
- Her görev için main'den kısa ömürlü bir dal açılır. Dal adı sahibini ve görevi belli eder: `isim/gorev`. Örnek: `arda/fotograf-teshis`.
- Herkes kendi bilgisayarında çalışır. İş bitince PR açar.
- **Yiğit** her PR'ı kontrol eder, main'e birleştirir ve dalı siler.
- Daha ağır modeller (GitFlow, ayrı develop ve release dalları) 36 saat için gereksiz, kullanılmayacak.

### Yayın: Netlify

- Kod yazmak ve denemek için yayın servisi gerekmez; herkes kendi bilgisayarında çalışır.
- **Netlify proje bittiğinde kurulacak** (Saat 28–30 civarı). O zamana kadar Yiğit, PR'ları birleştirmeden önce kendi bilgisayarında çalıştırıp dener.
- PR main'e birleşince son hâl otomatik olarak canlıya çıkar.

### Kurulumda kontrol edilecekler

1. **main'i korumak:** GitHub'ın ücretsiz planında gizli depolarda "PR olmadan main'e kod gönderilemez" kuralı konamayabilir. Konamazsa kurala ekipçe uyulur ya da depo açık (Public) yapılır.
2. **Netlify ücretsiz planı:** Gizli depolarda ekip dışı kişilerin gönderdiği kodun yayımlanması kısıtlı olabilir. Kurulumda kontrol edilecek. Gerekirse depo açık yapılır ya da yayım sadece main'e birleştirilen kodla yapılır.

## 4. Fikir seçimi (kayıt)

Bu bölüm, seçimin nasıl yapıldığını göstermek için duruyor. **Seçilen fikir: Tamir.**

### Tamir (seçildi)

Gençlerin bozulan eşyalarını fotoğrafla teşhis edip tamir ettiren, gerekirse onları tamirden anlayan başka gençlerle eşleştiren uygulama. **Ayrıntılı planı hazır, 7. bölümde.**

- Güçlü yanları: Yapay zeka entegrasyonu, teknik sağlamlık, demo. iFixit bağlantısı denendi, çalışıyor.
- Zayıf yanı: iFixit FixBot benzer bir teşhis aracı. Bizi ondan ayıran şey teşhis soruları ve gençleri birbiriyle eşleştirmek.

### Kampüs Patileri

Gençlerin kampüs ve mahalle hayvanlarına bakımını düzenleyen ağ.

- Yapay zeka fotoğraftan hayvanı tanır ve profilini tutar. Sağlık belirtilerini fark edip önceliklendirir (acil / takip et). Besleme noktalarında gönüllüler arasında nöbet sırası kurar.
- Güçlü yanları: Jüriye duygusal etkisi en yüksek fikir. Özgün ve Türkiye'ye özgü.
- Riskleri: Konu siyasi olarak hassas, sunum sadece bakım, sağlık ve birlikte yaşam üzerine kurulmalı. Yapay zeka tek renkli hayvanlarda aynı hayvanı tanırken yanılabilir.

### Etkinlik İzi

Öğrenci kulüplerinin etkinliklerinin atık ve karbon izini ölçüp azaltan araç.

- Kulüp etkinlik planını düz yazıyla girer. Yapay zeka karbon ve atık izini hesaplar, hem çevreye hem bütçeye daha az yük getiren alternatifler önerir. Etkinlik sonrası fotoğraflardan gerçek atığı tahmin eder, kulüplere "yeşil etkinlik" puanı verir.
- Güçlü yanları: Sürdürülebilir etkiyi en somut rakamlarla gösteren fikir. Bütçe tasarrufu kulüpler için gerçek bir kullanma sebebi. Hatasız çalıştırması kolay.
- Riskleri: Duygusal etkisi düşük. Karbon hesapları için güvenilir kaynak gerekiyor.

### Karşılaştırma

| Ölçüt | Tamir | Kampüs Patileri | Etkinlik İzi |
|---|---|---|---|
| Temaya uygunluk ve sürdürülebilir etki | Güçlü | Güçlü | **Çok güçlü** |
| Yapay zeka entegrasyonu | **Çok güçlü** | **Çok güçlü** | Güçlü |
| Teknik yeterlilik ve hatasız çalışma | **Çok güçlü** | Orta | **Çok güçlü** |
| Özgünlük | Orta | **Çok güçlü** | Güçlü |
| Sunum ve jüriye etkisi | Güçlü | **Çok güçlü** | Güçlü |

### Elenen fikirler

- **Emanet** (dönem sonu eşya ve tecrübe devri): Rafa kaldırıldı. Ayrıntılı planı ESKI-FIKIR-EMANET.md dosyasında.
- **Değerlendirilip seçilmeyenler:** Buluşma planlayıcı, parasız sosyal hayat, kıyafet takası, küslük rehberi, ortak buzdolabı, hediye baskısı, üçüncü mekan, mikro gönüllülük, Sıcak Masa (kışın ortak ısınma), Trend Ömrü, Yol Arkadaşı, Söz Hakkı, Tabak (yemekhane israfı).
- **Herkesin seçeceği için baştan elenen konular:** Yalnızlık, sosyal medya bağımlılığı, ruh sağlığı, siber zorbalık, kariyer kaygısı, ekran süresi.

## 5. Kodlamaya başlamadan önce gerekenler

- [ ] Fikrin kesinleşmesi (gerekirse mentorlere danışılarak)
- [ ] Yiğit'in taslağı bitirip "tamam bitti" demesi
- [ ] Görevlerin dört kişiye adıyla dağıtılması
- [x] **Yapay zeka anahtarı:** Google Gemini ücretsiz planından alındı (Yiğit). Kod, yapay zeka servisi tek bir ayarla değiştirilebilecek şekilde yazılacak; organizatörlerden kredi gelirse başka servise geçilebilir. Anahtar hiçbir dosyaya ya da sohbete yazılmaz.
- [ ] **Netlify kurulumu:** Proje bittiğinde yapılacak (Yiğit'in hesabı, Anıl'ın erişim onayı)
- [ ] Herkesin depoya erişimi (Anıl, Yiğit, Arda, Muhammed) ve bilgisayarında Node.js ile Git'in kurulu olması
- [ ] 3. bölümdeki iki kurulum kontrolü

## 6. Mentorlere ilk sorulacaklar

1. Bu konuyu ya da benzerini seçen başka takım var mı?
2. Jüri "sürdürülebilir etki" derken çevresel etkiye mi, sosyal etkiye mi daha çok önem veriyor?
3. Tamir, Kampüs Patileri ve Etkinlik İzi arasında sizce hangisi daha güçlü? Neden?

Fikre özel ayrıntılı mentor soruları seçilen fikrin planında yer alır. Tamir için olanlar 7. bölümün sonunda.

---

## 7. Seçilen fikrin ayrıntılı planı: Tamir

> Çalışma adı: **Onar** (sunumdan önce kesinleştirilecek)

### 7.1 Tek cümlede proje

Bozulan eşyasını atmak üzere olan genç, fotoğrafını çeker. Yapay zeka arızayı teşhis eder ve kolaysa adım adım tamir ettirir. Zorsa onu yakınındaki, tamirden anlayan başka bir gençle ya da bir tamir buluşmasıyla eşleştirir. Her tamir kişinin etki paneline para, elektronik atık ve karbon tasarrufu olarak işlenir.

**Ana mesaj:** "Tamir eden kuşak 40 yaşın üstünde. Biz tamiri gençlerin sosyal hayatına taşıyoruz."

### 7.2 Sorun

- Gençler kulaklık, şarj kablosu, telefon, bisiklet ve scooter bozulunca tamiri düşünmeden yenisini alıyor.
- Tamir kafeler var (Kadıköy Repair Café, Bursa Nilüfer Tamirhane, TEDU RepairTEDU), ama katılanların çoğu 40 yaş üstü. Gençlere ulaşamıyorlar.
- Var olan yapay zeka tamir araçları (iFixit FixBot vb.) sadece rehber veriyor. İnsanları bir araya getirmiyor, Türkçe ve gençlere özel değiller.

### 7.3 Kapsam

#### Mutlaka olacaklar (kusursuz çalışmalı)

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

#### Zaman kalırsa

- Sesli rehber (eller meşgulken adımları sesli okuma)
- Rozetler ve "tamirci ol" yolu (tamir ettikçe başkasına yardım edebilen seviyeye çıkma)
- Telefona uygulama olarak yükleme

#### Yapmayacaklarımız

- Gerçek ödeme
- Tam bir mesajlaşma sistemi
- Mağazalardan indirilen telefon uygulaması (telefonda açılan web uygulaması yeterli)

### 7.4 Teknik yapı (öneri, kesinleşecek)

- **Uygulama:** Telefonda ve bilgisayarda çalışan web uygulaması
- **Yapay zeka:** Google Gemini (ücretsiz plan), görüntü tanıyabilen model (teşhis ve rehber için). Servis tek ayarla değiştirilebilir olacak.
- **Tamir rehberleri:** Tek bir markaya bağlı değil. iFixit'in herkese açık arayüzünden, eşyanın markası ve modeli ne olursa olsun otomatik çekilir (örnek: tek bir telefon modeli için 48 rehber var), yapay zeka Türkçeye çevirir. Lisans CC BY-NC-SA: her rehberde iFixit'e kaynak bağlantısı verilir. Üreticilerin resmî tamir kılavuzları varsa bağlantı verilir. Sızdırılmış devre şemaları kesinlikle kullanılmaz.
- **Odak eşyalar:** Gençlerin en çok kullandığı eşya türleri: telefon, kablosuz kulaklık, şarj kablosu ve adaptörü, bisiklet ve elektrikli scooter. Hangi marka ve modellerin öne çıkacağı ankete ve araştırmaya göre belirlenecek.
- **Güvenlik:** Batarya ve ekran değişimi "yardım al" seviyesinde gösterilir (lityum batarya yangın riski). Bazı üreticilerin onaysız parça takılınca uyarı verebileceği belirtilir.
- **Veri:** Örnek tamirci profilleri, tamir buluşmaları ve etki hesabı için kategori bazında ortalama değerler
- **Yayın:** Netlify, sunumda telefon ve bilgisayardan açılacak
- **Kod:** Ekibin GitHub deposu, 3. bölümdeki çalışma düzeniyle

### 7.5 Görev dağılımı

Ayrıntılı görev listesi, sahipleri ve "bitti" ölçütleri **GOREVLER.md** dosyasında.

### 7.6 Zaman planı (36 saat)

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

> Fikir seçimi ilk saatleri kullandığı için bu takvim, kodlamaya başlanan andan itibaren yeniden hesaplanacak.

### 7.7 Mentor soruları (tamir fikri için)

#### İlk saatler: fikir

1. Gençlerin tamir kültüründen kopması sizce gerçek bir sorun mu, yoksa bizim varsayımımız mı?
2. Türkiye'de gençlerin elektronik atığı ya da tamir alışkanlıklarıyla ilgili bildiğiniz bir veri ya da kurum var mı?
3. Sizce en güçlü özelliğimiz hangisi: teşhis mi, gençleri eşleştirmek mi, etki paneli mi? Hangisine ağırlık verelim?

#### Geliştirme sırasında: teknik

4. Yapay zekanın yanlış teşhis koyma riskini nasıl yönetmeliyiz? Kullanıcıyı nasıl uyaralım?
5. Elektrikli ya da bataryalı eşyalarda güvenlik için hangi sınırları koymalıyız?
6. Önlenen elektronik atığı ve karbonu hesaplarken hangi kaynağa dayanmamızı önerirsiniz?
7. Tamirci gençlerin güvenilirliğini nasıl sağlarız (puanlama, okul doğrulaması vb.)?
8. Bu uygulama yarışmadan sonra nasıl ayakta kalır? Belediyeler, üniversiteler ya da markalarla iş birliği mantıklı mı?

#### Son saatler: sunum

9. Demomuzu izlediniz, ilk 30 saniyede ne anlattığımız net mi?
10. Jüri hangi soruyu sorarsa zorlanırız?
11. Sunumda neyi çıkarmalıyız, neyi daha çok öne çıkarmalıyız?

## 8. Mentor notları

Her görüşmede kimin ne dediğini buraya yazın. Sunumda "mentor önerisiyle şunu geliştirdik" demek güçlü bir izlenim bırakır.

- (Görüşmeler buraya yazılacak)
