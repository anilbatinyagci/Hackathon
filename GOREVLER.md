# Görev Dağılımı: Onar (Bozulan Her Şey İçin Yapay Zeka Destekli Tamir)

> Proje planı: PLAN.md · Son güncelleme: 13 Aralık 2026
>
> **Canlı site:** https://hackathon-xors.netlify.app · Netlify Anıl'ın hesabında (Gemini anahtarı da Anıl'ın). Depo herkese açık: ücretsiz Netlify planı gizli depoda sadece Anıl'ın birleştirmelerini yayınlıyordu. main'e her birleştirme yaklaşık 20 saniyede canlıya çıkar, PR'lar için önizleme adresi oluşur.
>
> **Açık işler (13.12.2026 kontrolü):** G-06 ve G-26 gerçek telefon denemesi, G-23 slaytlar, G-24 konuşma metni ve prova, G-25 yedek video, G-28 genel prova. Ayrıca PLAN.md 8. bölümdeki mentor notları boş.
> Bu dağılım bir öneridir. Kimin hangi işi alacağını son olarak **Yiğit** belirler.

## Nasıl çalışıyoruz

- Her görevin **tek bir sahibi** var. Bir sorun çıkınca önce o kişiye gidilir.
- Her görev kendi dalında yapılır: `isim/gorev`. Örnek: `arda/etki-verileri`.
- İş bitince PR açılır. PR açıklamasına görev numarası yazılır (örnek: "G-07").
- **Yiğit** her PR'ı kontrol eder, kendi bilgisayarında çalıştırıp dener (Netlify proje sonunda kurulacak), main'e birleştirir.
- Bir görev başka bir görevi bekliyorsa "Bekler" sütununda yazılı. Beklenen iş bitmeden başlanmaz, ama hazırlık yapılabilir.
- Görev bitince bu dosyada kutusu işaretlenir: `[x]`.
- Saatler, kod yazmaya başlanan andan itibaren sayılır (Saat 0).

## Kim ne yapıyor (özet)

| Kişi | Ana sorumluluk |
|---|---|
| **Yiğit** | Proje yönetimi, PR kontrolleri, Netlify kurulumu, uygulamanın yapay zeka çekirdeği (Claude ile): fotoğrafla teşhis, teşhis soruları, tamir rehberi |
| **Anıl** | Depo ayarları, uygulamanın ekranları: yardım eşleştirme, tamir buluşmaları, etki paneli |
| **Arda** | Araştırma ve veri: anket, elektronik atık ve karbon kaynakları, örnek tamirci profilleri, tamir buluşmaları |
| **Muhammed** | Tasarım, test ve sunum: demo eşyaları, test listesi, slaytlar, yedek demo videosu |

## Görevler

### Kurulum (Saat 0–2)

| No | Görev | Sahip | Bekler | Bitti sayılması için |
|---|---|---|---|---|
| G-01 | [x] Depo ayarları: main'in korunması kontrol edilir (gizli depoda olmuyorsa ekip kuralı ya da depoyu açık yapma kararı). Herkesin erişimi doğrulanır. | Anıl | – | Dört kişi de depoya dal açıp PR açabiliyor |
| G-02 | [x] Depo, Yiğit'in Netlify hesabına bağlanır. Depo Anıl'ın olduğu için Netlify'ın depoya erişim isteğini **Anıl onaylar**. Ücretsiz planda başkalarının PR'ları yayımlanabiliyor ve PR önizleme adresi oluşuyor mu kontrol edilir. **Proje bittiğinde yapılacak** (Saat 28–30 civarı, son kontrolden önce). O zamana kadar herkes kendi bilgisayarında dener. | Yiğit (onay: Anıl) | G-01 | main canlı adreste açılıyor |
| G-03 | [x] Yapay zeka anahtarı: Google Gemini ücretsiz planından anahtar alınır (**alındı**). Organizatörlere yapay zeka kredisi soruldu: **kredi yok**, ücretsiz planla devam. Anahtar sadece Netlify ayarlarına ve gizli ayar dosyasına girilir. Hiçbir dosyaya, sohbete ya da PR'a yazılmaz. | Yiğit | G-02 (Netlify'a girmek için) | Anahtar Netlify'da tanımlı |
| G-04 | [x] Uygulama iskeleti: boş ama çalışan web uygulaması, ana sayfa, ekranlar arası geçiş, ortak tasarım kuralları | Yiğit | – | Boş uygulama bilgisayarda çalışıyor, telefon ve bilgisayar ekran boyutlarında düzgün görünüyor. |
| G-05 | [x] Ekip kuralları dosyası: kod yazarken uyulacak sade kurallar (gereksiz kütüphane yok, sadece isteneni yaz vb.) | Yiğit | – | Dosya depoda |

### Yapay zeka çekirdeği (Saat 2–10)

| No | Görev | Sahip | Bekler | Bitti sayılması için |
|---|---|---|---|---|
| G-06 | [ ] Fotoğraf yükleme ve çekme ekranı (telefon kamerası dahil) | Yiğit | G-04 | Telefonda kamerayla fotoğraf çekilip gönderilebiliyor |
| G-07 | [x] Fotoğrafla teşhis: eşya, muhtemel arıza, zorluk seviyesi, tahmini maliyet ve yenisiyle karşılaştırma | Yiğit | G-03, G-06 | Muhammed'in demo eşyalarının en az 5'inde doğru teşhis |
| G-08 | [x] Teşhis soruları: en fazla 3-5 soru, dokunmalı seçenekler, cevaba göre değişen sorular, küçük testler, eminlik çubuğu | Yiğit | G-07 | Demo senaryosu (şarj olmayan telefon) baştan sona çalışıyor |
| G-09 | [x] iFixit'ten rehber çekme ve sade Türkçe adım adım gösterme, kaynak bağlantısı, güvenlik uyarıları | Yiğit | G-07 | En az 3 farklı eşya için rehber Türkçe ve fotoğraflı açılıyor |
| G-10 | [x] Rehberde takılınca yapay zekaya soru sorabilme | Yiğit | G-09 | Bir adımda sorulan soruya o adıma uygun cevap geliyor |

### Uygulama ekranları (Saat 2–12)

| No | Görev | Sahip | Bekler | Bitti sayılması için |
|---|---|---|---|---|
| G-11 | [x] Yardım eşleştirme ekranı: yakındaki tamirci gençler (beceri, puan, uzaklık) ve yardım talebi gönderme | Anıl | G-04, G-16 | Zor arızadan bu ekrana geçilip talep gönderilebiliyor |
| G-12 | [x] Tamir buluşmaları haritası: gerçek tamir kafeler ve kampüs buluşmaları | Anıl | G-04, G-17 | Haritada noktalar ve bilgileri görünüyor |
| G-13 | [x] Etki paneli: kurtarılan eşya, tasarruf (TL), önlenen elektronik atık (kg), karbon (kg), okul sıralaması | Anıl | G-04, G-15 | Bir tamir tamamlanınca rakamlar doğru artıyor |
| G-14 | [x] Ekranların birbirine bağlanması: teşhis → rehber veya eşleştirme → etki paneli | Anıl | G-08, G-11, G-13 | Uygulama baştan sona tek akışta kullanılabiliyor |

### Araştırma ve veri (Saat 0–10)

| No | Görev | Sahip | Bekler | Bitti sayılması için |
|---|---|---|---|---|
| G-15 | [x] Etki katsayıları: eşya türü başına ortalama ağırlık, yenisinin fiyatı ve karbon değeri, her biri kaynaklı | Arda | – | Odak eşyaların hepsi için kaynaklı değer var, Anıl'a veri dosyası olarak teslim |
| G-16 | [x] Örnek tamirci genç profilleri (en az 10): ad, beceriler, puan, semt | Arda | – | Anıl'a veri dosyası olarak teslim |
| G-17 | [x] Gerçek tamir buluşmaları: Kadıköy Repair Café, Bursa Nilüfer Tamirhane, TEDU RepairTEDU ve bulunabilen diğerleri. Güncel olup olmadıkları kontrol edilir. | Arda | – | Adres, zaman ve kaynak bağlantısıyla liste teslim |
| G-18 | ~~Hızlı anket~~ **İPTAL (12.12.2026):** Küçük ve tek etkinlikten toplanan bir anket sunumda savunulamaz; etki rakamları kaynaklı verilerden (G-15, G-19) alınır | Arda | – | – |
| G-19 | [x] Türkiye ve dünya elektronik atık verileri, gençlerin tamir alışkanlıklarıyla ilgili kaynaklar | Arda | – | Kaynaklı kısa özet, Muhammed'e teslim |

### Tasarım, test ve sunum (Saat 0–36)

| No | Görev | Sahip | Bekler | Bitti sayılması için |
|---|---|---|---|---|
| G-20 | [x] Demo eşyaları: gerçek bozuk eşyalar toplanır (tozlu şarj girişli telefon, kopuk kablo, bozuk kulaklık, patlak bisiklet lastiği vb.), fotoğrafları çekilir | Muhammed | – | En az 6 eşya ve fotoğrafları Yiğit'e teslim (G-07 testi için) |
| G-21 | [x] Test listesi: her ekran için telefonda ve bilgisayarda yapılacak kontroller | Muhammed | – | Liste depoda |
| G-22 | [x] Her birleştirilen PR sonrası canlı sürümü test listesine göre deneme, hataları sahibine bildirme | Muhammed | G-21 | Her test turu not edilmiş |
| G-23 | [ ] Sunum slaytları: sorun, çözüm, yapay zekanın rolü, etki rakamları, FixBot'tan farkımız, gelecek planı | Muhammed | G-19 | Slaytlar Yiğit onaylı |
| G-24 | [ ] Demo senaryosu ve konuşma metni, jürinin sorabileceği sorulara cevaplar | Muhammed | G-23 | Ekip önünde en az 2 prova |
| G-25 | [ ] Yedek demo videosu (internet kesilirse diye) | Muhammed | G-14 | Video bilgisayarda ve telefonda hazır |

### Son kontrol (Saat 30–36, yeni özellik yok)

| No | Görev | Sahip | Bekler | Bitti sayılması için |
|---|---|---|---|---|
| G-26 | [ ] Tam test turu: baştan sona bütün akış, telefon ve bilgisayar | Muhammed | Hepsi | Bilinen hata yok |
| G-27 | [x] Depoyu teslime hazırlama: açıklama dosyası (README), kurulum adımları, ekip, kaynaklar ve iFixit lisans bilgisi. Gerekiyorsa depoyu açık yapma | Yiğit | Hepsi | Depo jüriye gösterilebilir durumda |
| G-28 | [ ] Genel prova ve son onay | Yiğit | Hepsi | Ekip sunuma hazır |

## Mentor görüşmeleri

- Mentorler masaya geldiğinde konuşmayı **Yiğit** yürütür. Yiğit yoksa sırayla Arda, Muhammed, Anıl.
- Sorular PLAN.md'nin 6. ve 7.7. bölümlerinde.
- Notları **Arda** tutar ve PLAN.md'nin "Mentor notları" bölümüne işler.

## Uyku sırası (Saat 16–22 civarı)

| Dönem | Uyuyanlar | Ayakta kalanlar |
|---|---|---|
| 1. yarı | Arda, Muhammed | Yiğit, Anıl |
| 2. yarı | Yiğit, Anıl | Arda, Muhammed |

Aynı anda en fazla iki kişi uyur.
