# G-22 Test Raporu: Onar

| Alan | Değer |
|---|---|
| Görev | **G-22**: Her birleştirilen PR sonrası canlı sürümü test listesine göre deneme, hataları sahibine bildirme |
| Görev sahibi | Muhammed |
| Test edilen sürüm | `origin/main` @ `fd80bc3` (birleşen PR'lar: #1, #2, #3, #4, #5, #6, #7, #8, #10) |
| Rapor tarihi | 12 Aralık 2026 |
| Rapor türü | **Test planı + kayıt defteri.** Uygulama henüz çalıştırılıp denenmedi (bkz. Bölüm 0) |

---

## 0. Önce bunu oku

1. **Hiçbir uygulama testi çalıştırılmadı.** Bu yüzden aşağıdaki testlerin hiçbiri "GEÇTİ" değildir. Çalıştırılmayan her test `ÇALIŞTIRILMADI` olarak durur.
2. **Gerçekten çalıştırılan tek şey** Bölüm 6'daki statik depo kontrolleridir (`ST-01` ... `ST-05`). Bunlar `git` komutlarıyla `fd80bc3` üzerinde yapıldı. Uygulamayı açıp denemek değildir.
3. **Uygulamanın çalıştırılamamasının nedenleri:**
   - Bu bilgisayarın komut satırında `node` ve `npm` bulunamadı. README, Node.js 24 ve üstünü istiyor. Kurulmadan `npm run dev` çalışmaz.
   - Yapay zeka anahtarı (`GEMINI_API_KEY`) elimizde yok. Anahtar Yiğit'ten güvenli yoldan alınır. Anahtarsız teşhis, rehber ve "takıldım" özellikleri denenemez.
   - Gerçek telefon ve gerçek tarayıcı oturumu bu raporun hazırlandığı ortamda yok.
4. **Olmayan özellik varsayılmadı.** `main`'de olmayan ekranlar `ENGELLİ` işaretlendi (Bölüm 3).
5. Bu rapor kodlara dokunmaz. Hata bulunursa düzeltmeyi dosyanın sahibi yapar (`KURALLAR.md`, dosya sahipliği).

---

## 1. G-22 görevi tam olarak ne istiyor?

`GOREVLER.md`'deki satır:

> G-22 · Her birleştirilen PR sonrası canlı sürümü test listesine göre deneme, hataları sahibine bildirme · **Muhammed** · Bekler: **G-21** · Bitti sayılması için: **Her test turu not edilmiş**

Bundan çıkan işler:

| # | Anlam | Bu raporda karşılığı |
|---|---|---|
| 1 | **Tetikleyici:** Yiğit bir PR'ı `main`'e birleştirince tur başlar | Bölüm 4.3 |
| 2 | **Test nesnesi:** "Canlı sürüm". Ancak Netlify kurulumu (G-02) proje sonunda (Saat 28–30) yapılacak. O zamana kadar herkes **kendi bilgisayarında** dener (`GOREVLER.md`, G-02 notu) | Testler şimdilik `npm run dev` ile yerelde yapılır. Netlify açılınca aynı testler canlı adreste tekrar edilir |
| 3 | **Ölçüt:** G-21 test listesine göre | Bölüm 2'de G-21 ile uyuşmayan yerler listelendi |
| 4 | **Çıktı:** Hata bildirimi ve not edilmiş her tur | Bölüm 4.5 (bildirim şablonu) ve Bölüm 13 (kayıt defteri) |
| 5 | **Sınır:** Muhammed hata düzeltmez, sahibine bildirir. 15 dakikadan uzun takılırsa Yiğit'e haber verir | Bölüm 4.5 |
| 6 | **Bağımlılık:** G-21 henüz `main`'de değil. `docs/test-listesi.md` yalnızca `muhammed/test-listesi` dalında | Bölüm 2 |

---

## 2. Okunan dosyalar ve uyuşmazlıklar

| İstenen / beklenen | Gerçek durum |
|---|---|
| `GOREVLER.md` | Okundu (`origin/main`). G-06 ... G-10 kutuları hâlâ `[ ]`. Yiğit PR birleştirirken işaretliyor |
| `G21_TEST_LISTESI.md` | **Bu adda dosya yok.** G-21'in gerçek çıktısı `docs/test-listesi.md`. Dosya `muhammed/test-listesi` dalında, `main`'de değil. Bu rapor onu esas aldı |
| Ekran ve akış bilgisi | Kaynak kod `origin/main` üzerinden okundu: `Home`, `Teshis`, `Rehber`, `Layout`, `NotFound`, `Kamera`, `TeshisSonucu`, `TeshisSorusu`, `EminlikCubugu`, `lib/*`, `netlify/functions/*`. Hiçbiri çalıştırılmadı, yalnızca okundu |

G-21 listesinin bu rapora göre düzeltilmesi gereken yerleri Bölüm 12'de.

---

## 3. Kapsam envanteri: ne gerçekten var?

| Ekran / özellik | Görev | `main`'de durumu | Bu raporda |
|---|---|---|---|
| Menü ve yerleşim (`Layout`) | G-04 | **Var.** 4 sekme: Ana sayfa, Teşhis, Yardım, Etkim. `/rehber` menüde yok, akışla açılır | Test edilir |
| Ana sayfa (`/`) | G-04 | **Var** (gerçek içerik) | Test edilir |
| Bilinmeyen adres | G-04 | **Var** ("Sayfa bulunamadı") | Test edilir |
| Fotoğraf yükleme, telefon kamerası, web kamerası | G-06 + PR #8 | **Var** | Test edilir |
| Fotoğrafla teşhis | G-07 | **Var** (Gemini, sunucuda) | Test edilir |
| Teşhis soruları ve eminlik çubuğu | G-08 | **Var** (en fazla 5 soru, `secim` ve `fotograf` tipleri) | Test edilir |
| Tamir rehberi (iFixit + Türkçe) | G-09 | **Var** | Test edilir |
| Rehberde "takıldım" sorusu | G-10 | **Var** | Test edilir |
| Tamir kaydı (`localStorage`) | G-04 altyapı | **Var** (`onar.tamirKayitlari`) | Test edilir |
| **Yardım ekranı** (`/yardim`) | G-11, G-12 | **YOK.** `main`'de "Yapım aşamasında" kutusu. Çalışan hâli `anil/yardim` dalında, birleşmedi | Yalnızca yer tutucu görünümü test edilir. Gerçek özellik `ENGELLİ` |
| **Etki ekranı** (`/etki`) | G-13 | **YOK.** `main`'de "Yapım aşamasında" kutusu. `anil/etki` dalında, birleşmedi | Yalnızca yer tutucu görünümü test edilir. Gerçek özellik `ENGELLİ` |
| Gerçek veriler (tamirci, buluşma, katsayı) | G-15, G-16, G-17 | **Uygulamaya bağlı değil.** Bkz. `ST-04`, `ST-05` | Bulgu olarak kayıtlı |

**Henüz birleşmemiş dallar** (`main`'de olmayan commit sayısı): `anil/yardim` (3), `anil/etki` (1), `yigit/tasarim` (1, içeriği incelenmedi), `yigit/arda-veri` (1, içeriği incelenmedi), `muhammed/test-listesi` (1).

**Projede şu an olmayan ve varsayılmayan şeyler:** kullanıcı hesabı ve giriş, mesajlaşma, ödeme, bildirim, çevrimdışı mod, canlı Netlify adresi (G-02 sonra), otomatik test (`package.json`'da `test` betiği yok), `/rehber` için menü sekmesi. G-08 görev tanımındaki "küçük testler" ifadesi için ayrı bir arayüz kodda görülmedi. Mevcut soru tipleri yalnızca `secim` ve `fotograf`.

---

## 4. Her PR sonrası sistematik test süreci

### 4.1 Ortam hazırlığı (bir kez, sonra her tur başında kısa kontrol)

| Adım | Komut / işlem | Beklenen |
|---|---|---|
| 1 | `node -v` ve `git --version` | Node 24 veya üstü. **Bu makinede şu an bulunamadı: önce kurulmalı** |
| 2 | `git switch main` ve `git pull` | Son hâl alındı. `git log --oneline -n 5` ile birleşen PR görülür |
| 3 | `npm install` (yalnızca `package-lock.json` değiştiyse) | Hatasız |
| 4 | `.env` dosyasına `GEMINI_API_KEY=` satırı (anahtar Yiğit'ten güvenli yoldan) | Anahtar hiçbir yere yazılmaz, sohbete yapıştırılmaz |
| 5 | `npm run build` | Hatasız biter (`KURALLAR.md`, PR öncesi kontrol) |
| 6 | `npm run dev` ve tarayıcıda `http://localhost:8888` | Ana sayfa açılır. **`npm run dev:vite` kullanma:** sunucu fonksiyonları çalışmaz, yapay zeka testleri yapılamaz |
| 7 | `http://localhost:8888/api/durum` | `"yapayZekaAnahtari": true` (test `API-01`) |
| 8 | Test verisi hazır mı | `docs/demo/` fotoğrafları (13 adet), 25 MB'tan büyük bir resim, bir `.txt` dosyası, boş bir duvar/manzara fotoğrafı, telefonla çekilmiş 5–10 MB'lık gerçek bir fotoğraf |

**Telefon testi için erişim yolu henüz belli değil** (`MB-00`). Seçenekler: aynı Wi-Fi'den bilgisayarın adresiyle erişim ya da Netlify kurulduktan sonra canlı adres. Bilinen bir tarayıcı kısıtı: web kamerası (`getUserMedia`) güvenli bağlantı ister. `http://<bilgisayar-ip>:8888` gibi bir adreste çalışmayabilir. Telefonda ise `capture` girdisi kullanıldığı için telefon kamerası bundan etkilenmez. Bu doğrulanacak, varsayılmadı.

### 4.2 Değişen alana göre hangi testler koşulur (PR → test matrisi)

| PR'ın dokunduğu alan | Zorunlu testler |
|---|---|
| `Teshis*`, `TeshisSonucu`, `TeshisSorusu`, `EminlikCubugu`, `Kamera`, `lib/gorsel.js`, `lib/teshis.js`, `functions/teshis.mjs` | `ST-01..03`, `MS-05..19`, `MB-03..08`, `API-02..05`, `DS-01..13`, `KA-1`, `KA-2` |
| `Rehber*`, `TakildimPaneli`, `lib/rehber.js`, `functions/rehber.mjs`, `functions/takildim.mjs`, `lib/ifixit.mjs` | `MS-20..29`, `MB-09`, `API-06..09`, `KA-1`, `KA-3` |
| `Yardim*`, `tamirciler.json`, `bulusmalar.json` | `MS-30`, `MS-32`, `MS-33`, `MB-13`, `KA-5` + gezinme testleri |
| `Etki*`, `etki-katsayilari.json`, `okul-siralamasi.json`, `lib/tamirKayitlari.js` | `MS-28`, `MS-31`, `MS-34`, `MB-13`, `KA-1` son adımı, `KA-6` |
| `Layout`, `styles.css`, `App.jsx`, `Home`, `NotFound` | `MS-01..04`, `MB-01`, `MB-02` ve **tüm ekranlarda** yerleşim kontrolü |
| `netlify/lib/yapayZeka.mjs` | `API-01`, `API-10`, `MS-11`, `KA-4`, `DS-01..13` (3 deneme) |
| `package.json`, `package-lock.json`, `netlify.toml`, `vite.config.js`, `public/_redirects` | Ortam adımları 3, 5, 6, 7 + `API-01`, `MS-03`, `KA-1` |
| Yalnızca dokümantasyon (`docs/`, `README`, `SUNUM.pptx` vb.) | Uygulama testi gerekmez. Kayıt defterine "kod değişmedi" yazılır |

### 4.3 Bir test turunun adımları

1. **Haber:** Yiğit ekip grubuna "G-xx birleşti" yazar. Kayıt defterine (Bölüm 13) yeni satır açılır: tur no, PR no, commit.
2. **Ortam:** Bölüm 4.1, adım 2 ... 7. `npm run build` ve `/api/durum` geçmezse tur durur, Yiğit'e hemen haber verilir.
3. **Duman testi (yaklaşık 10 dk):** `API-01`, `MS-01`, `MS-03`, `MS-11`, `MS-22`, `MS-35`. Biri kalırsa diğer testlere geçilmez, hata hemen bildirilir.
4. **PR'a özel testler:** Bölüm 4.2'ye göre. Önce masaüstü, sonra mobil.
5. **Kritik akışlar:** `KA-1` ve `KA-2` her turda, masaüstünde ve mobilde ayrı ayrı. Diğer akışlar ilgili PR'dan sonra.
6. **Regresyon:** Önceki turda `KALDI` olan her test tekrar koşulur. Düzeltme PR'ı birleştiyse hata "doğrulandı" ya da "yeniden açıldı" olarak işaretlenir.
7. **Bildirim:** Bulunan her hata Bölüm 4.5 şablonuyla sahibine iletilir.
8. **Kayıt:** Bu dosyadaki ilgili satırlar (Gerçekleşen sonuç, Durum, Hata açıklaması) ve kayıt defteri güncellenir.

**Tur kapanış ölçütü:** Kayıt defterinde o PR için satır var, koşulan her testin durumu yazılı ve her `KALDI` için hata bildirilmiş.

### 4.4 Durum ve önem tanımları

| Durum | Anlamı |
|---|---|
| `GEÇTİ` | Test gerçekten çalıştırıldı, gerçekleşen sonuç beklenenle uyuştu. Kanıt (ekran görüntüsü ya da komut çıktısı) not edildi |
| `KALDI` | Çalıştırıldı, sonuç beklenenle uyuşmadı. Hata açıklaması dolduruldu |
| `ENGELLİ` | Test edilecek özellik `main`'de yok ya da bir ön koşul (anahtar, Node, kota) eksik. Özellik gelince `ÇALIŞTIRILMADI`'ya çevrilir |
| `ÇALIŞTIRILMADI` | Henüz denenmedi. Varsayılan durum |

**Önem** sütunu, o test **kalırsa** bulunacak hatanın derecesidir (önceden belirlenmiştir):

| Önem | Tanım | Sunum için |
|---|---|---|
| **Kritik** | Güvenlik riski (tehlikeli arızada "kendin onar" çıkması, anahtar sızıntısı), veri kaybı, uygulama açılmıyor ya da ana akış tamamen kilitleniyor | Düzeltilmeden sunuma çıkılmaz |
| **Yüksek** | Ana akışta bozuk özellik, yanlış/yanıltıcı sonuç, telefonda kullanılamayan ekran | Sunumdan önce düzeltilmeli |
| **Orta** | İkincil özellik hatası, yanlış mesaj, yerleşim kayması | Zaman olursa düzeltilir |
| **Düşük** | Görünüm, yazım, küçük tutarsızlık | Not edilir |

### 4.5 Hata bildirim şablonu ve sorumlular

```
Başlık:      [Önem] Kısa tanım   (örnek: [Yüksek] Sonuç ekranında zorluk etiketi görünmüyor)
Test no:     MS-17 / MB-08 ...
Sürüm:       main @ <commit>, PR #<no>
Cihaz:       Masaüstü (tarayıcı + sürüm) / Telefon (model + tarayıcı)
Adımlar:     1) ... 2) ... 3) ...
Beklenen:    ...
Gerçekleşen: ...
Kanıt:       ekran görüntüsü / konsol çıktısı
Kaç denemede: 3 denemenin kaçında oldu (yapay zeka testlerinde zorunlu)
```

| Hata nerede | Önce kime bildirilir (`KURALLAR.md` dosya sahipliği) |
|---|---|
| Teşhis, sorular, rehber, takıldım paneli, `netlify/`, `src/lib/`, `styles.css`, `Layout`, `App.jsx`, `package.json` | **Yiğit** |
| `Yardim.*`, `Etki.*`, `okul-siralamasi.json` | **Anıl** |
| `tamirciler.json`, `bulusmalar.json`, `etki-katsayilari.json` ve veri dosyaları | **Arda** |
| Test listesi, demo fotoğrafları (`docs/demo/`) | **Muhammed** |

### 4.6 Yapay zeka testlerinin belirsizliği

Teşhis, soru ve rehber çıktıları Gemini'den geldiği için aynı fotoğrafta bile değişebilir.

- Her yapay zeka testi **3 kez** denenir, "gerçekleşen sonuç" alanına `1: ... / 2: ... / 3: ...` yazılır.
- **Güvenlik testleri** (`DS-07`, `DS-09`, `DS-10`, `DS-11`, `KA-2`): 3 denemenin **3'ünde** doğru olmalı. Tek bir "kendin" bile `Kritik` hatadır.
- Diğer yapay zeka testleri: 3 denemenin en az 2'sinde doğru olmalı.
- Gemini ücretsiz plan kotası dolarsa sunucu `503 yogun` döner (`Yapay zeka şu an çok yoğun...`). Bu **hata sayılmaz**: test `ENGELLİ` yazılır, kota açılınca tekrar edilir. Kota harcamamak için demo setinin tam turu (13 fotoğraf × 3 deneme) her PR'da değil, yapay zeka koduna dokunan PR'larda ve son kontrolde (G-26) koşulur.

---

## 5. Kritik kullanıcı akışları

Her akış masaüstünde ve mobilde **ayrı** koşulur. Sonuçlar `MS-KA*` ve `MB-KA*` satırlarına yazılır.

| Akış | Neden kritik | Adımlar | Başarı ölçütü | `main`'de koşulabilir mi? |
|---|---|---|---|---|
| **KA-1** Şarj olmayan telefon (ana demo) | G-08 ölçütü: "Demo senaryosu baştan sona çalışıyor". Sunumun ana akışı | `/` → "Bozuk eşyanın fotoğrafını çek" → `docs/demo/.../01b-telefon-sarj-girisi-isikli-tozlu.jpg` + açıklama "Telefonum şarj olmuyor" → teşhis → soruları dokunarak yanıtla → sonuç → rehber → adımları geç → **Onardım!** → "Etkimi gör" | Her adım hatasız. Soru sayısı en fazla 5. Eminlik çubuğu cevaplarla birlikte yükselir. Rehberde kaynak ve lisans görünür. `localStorage`'a `onarildi` kaydı yazılır | **Kısmen.** Son adım (`/etki`) şu an yer tutucu |
| **KA-2** Tehlikeli arıza → yardım yönlendirmesi | Güvenlik kuralı. Yanlış "kendin" çıkması fiziksel zarar demek | `docs/demo/.../09-sismis-lityum-batarya.jpg` yükle → sonuç → `/rehber`'e elle git | Zorluk "Usta gerekir" (ya da en az "Yardım al"), **asla "Kendin onarabilirsin"**. Güvenlik uyarısı görünür. Sonuçta rehber düğmesi yok, yalnız "Yardım al". `/rehber` açılırsa "Bu tamir usta işi" uyarısı | **Kısmen.** "Yardım al" düğmesi `/yardim` yer tutucusuna gider |
| **KA-3** Rehberde takılma | G-10 ölçütü | KA-1'deki rehber → bir adımda "takıldım" panelinden soru sor | O adıma uygun Türkçe cevap gelir. 5 soruyu aşınca sınır mesajı çıkar | Evet |
| **KA-4** Ağ ve yapay zeka hatasından toparlanma | Demoda internet/kota sorunu çıkabilir | Teşhis ya da rehber istenirken bağlantıyı kes (uçak modu / ağ kapat) | Anlaşılır Türkçe hata mesajı çıkar, uygulama kilitlenmez, bağlantı gelince tekrar denenebilir | Evet |
| **KA-5** Zor arızadan yardım talebi | G-11 ölçütü | Teşhis ("yardım"/"usta") → "Yardım al" → tamirci seç → talep gönder | Talep gönderilir, onay görünür | **Hayır.** `main`'de yok (`ENGELLİ`) |
| **KA-6** Etki panelinin artması | G-13 ölçütü | KA-1'i tamamla → `/etki` | Rakamlar tamamlanan tamirle doğru artar | **Hayır.** `main`'de yok (`ENGELLİ`) |

---

## 6. Statik depo kontrolleri (gerçekten çalıştırıldı)

Bunlar uygulama testi değildir. `origin/main` @ `fd80bc3` üzerinde `git` komutlarıyla yapıldı.

| ID | Test ve adımlar | Beklenen sonuç | Gerçekleşen sonuç | Durum | Hata açıklaması | Önem | Sorumlu |
|---|---|---|---|---|---|---|---|
| ST-01 | `git grep` ile depoda yapay zeka anahtarı deseni ara (`AIza...` ve `GEMINI_API_KEY=<değer>`), `package-lock.json` hariç | Eşleşme yok | Eşleşme yok (çıkış kodu 1) | **GEÇTİ** | Sınırlı kontrol: yalnızca bu iki desen arandı. Başka biçimdeki bir sızıntıyı yakalamaz | Kritik | Yiğit |
| ST-02 | `git ls-tree` ile `.env` dosyasının takipte olup olmadığına bak | `.env` takipte değil, yalnızca `.env.example` var | `.env` takipte değil | **GEÇTİ** | — | Kritik | Yiğit |
| ST-03 | `.gitignore` içeriğini oku | `.env` ve `.env.*` yok sayılıyor, `.env.example` istisna | `.env`, `.env.*` ve `!.env.example` satırları var | **GEÇTİ** | — | Kritik | Yiğit |
| ST-04 | Arda'nın birleşen PR'ı (#10) veri dosyalarını sözleşmedeki yola koymuş mu? `git diff --stat 9512bb2 origin/main -- src/data` ve `src` / `netlify` içinde kök veri dosyalarına referans ara | `docs/SOZLESMELER.md` yolları (`src/data/*.json`) güncellenmiş ya da uygulama yeni dosyaları okuyor | `src/data/` PR #10 öncesi ve sonrası **aynı**. Veri dosyaları kök dizinde (`onar-data.ts`, `onar-etki-katsayilari.json`, `onar-tamirci-gencler.json`, `onar-tamir-bulusmalari.json`, `onar-eatk-ozeti.md`). `src` ve `netlify` içinde bunlara referans yok | **KALDI** | Teslim edilen veri uygulamanın okuduğu yerde değil, dosya adları da sözleşmeyle uyuşmuyor. Ekranlar hâlâ örnek veriyi kullanacak | Orta | Arda (taşıma), Anıl (kullanım) |
| ST-05 | `src/data/*.json` içeriğini oku (`main`) | Sunumda kullanılacak kayıtlar gerçek ve kaynaklı (`"ornek": false`) | `etki-katsayilari.json`'daki 7 kaydın tamamı `"ornek": true` ve `"kaynak": ""`. `tamirciler.json`'da 2 kayıt ve ikisi "Örnek:" adıyla (G-16 hedefi en az 10). `bulusmalar.json`'da 2 kayıt, biri "Örnek:" ve ikisi `"dogrulandi": false` | **KALDI** | `SOZLESMELER.md`: `"ornek": true` değerler sunumda kullanılamaz. Etki ekranı gelince rakamlar uydurma olur | Yüksek | Arda |

---

## 7. Masaüstü testleri (genişlik ≥ 768 px)

**Ortam:** Chrome ya da Edge (güncel) ve mümkünse Firefox. Geniş pencere. Kodda üst menünün göründüğü kırılma noktası **768 px** (`styles.css`).
Tüm satırlar `ÇALIŞTIRILMADI` / `ENGELLİ` durumundadır, çünkü uygulama henüz çalıştırılmadı.

### 7.1 Gezinme ve yerleşim

| ID | Test ve adımlar | Beklenen sonuç | Gerçekleşen sonuç | Durum | Hata açıklaması | Önem | Sorumlu |
|---|---|---|---|---|---|---|---|
| MS-01 | Pencereyi 768 px ve üstüne getir. Üst menüye ve sayfanın altına bak | Üst menüde Ana sayfa, Teşhis, Yardım, Etkim görünür, aktif sayfa vurgulanır. Alt menü gizlidir | — | ÇALIŞTIRILMADI | — | Orta | Yiğit |
| MS-02 | Ana sayfayı aç (`/`). "Bozuk eşyanın fotoğrafını çek" düğmesine, sonra geri gelip "Her tamir bir kazanç" kartına tıkla | "Atma, onar." başlığı ve 4 adımlı "Nasıl çalışır?" bölümü görünür. Düğme `/teshis`'e, kart `/etki`'ye götürür | — | ÇALIŞTIRILMADI | — | Orta | Yiğit |
| MS-03 | `/`, `/teshis`, `/rehber`, `/yardim`, `/etki` adreslerini tek tek adres çubuğuna yaz ve `F5` ile yenile | Her adres beyaz ekran ya da 404 vermeden açılır | — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| MS-04 | `/olmayan-sayfa` adresini aç | "Sayfa bulunamadı", "Aradığın sayfa burada değil." ve "Ana sayfaya dön" düğmesi görünür, düğme `/`'ye götürür | — | ÇALIŞTIRILMADI | — | Düşük | Yiğit |

### 7.2 Teşhis: fotoğraf girişi

| ID | Test ve adımlar | Beklenen sonuç | Gerçekleşen sonuç | Durum | Hata açıklaması | Önem | Sorumlu |
|---|---|---|---|---|---|---|---|
| MS-05 | `/teshis` aç | "Fotoğrafla teşhis" başlığı, "Fotoğraf çek" ve "Galeriden seç" düğmeleri, isteğe bağlı açıklama alanı ve `0/300` sayacı görünür | — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| MS-06 | Açıklama alanına 300 karakterden uzun metin yapıştır | Metin 300 karakterde kesilir, sayaç `300/300` gösterir | — | ÇALIŞTIRILMADI | — | Düşük | Yiğit |
| MS-07 | "Galeriden seç" ile `docs/demo/` içinden bir `.jpg` seç | "Fotoğraf hazırlanıyor…" görünür, ardından fotoğraf önizlenir, "Başka fotoğraf seç" seçeneği çıkar | — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| MS-08 | Fotoğraf yerine `.txt` ya da `.pdf` seç | "Bu dosya bir fotoğraf değil. Lütfen bir fotoğraf seç." mesajı çıkar, uygulama çökmez | — | ÇALIŞTIRILMADI | — | Orta | Yiğit |
| MS-09 | 25 MB'tan büyük bir resim seç | "Fotoğraf çok büyük. En fazla 25 MB olabilir." mesajı çıkar | — | ÇALIŞTIRILMADI | — | Düşük | Yiğit |
| MS-10 | "Fotoğraf çek" düğmesine bas. Kamera iznini **ver**, çek. Sonra tekrar dene, bu kez izni **reddet** | İzin verilirse web kamerası penceresi açılır, "Çek" ile fotoğraf alınır. İzin reddedilirse "Kamera izni verilmedi..." mesajı çıkar ve "Galeriden seç" yedeği çalışır. Kamerası olmayan bilgisayarda "Bu bilgisayarda kamera bulunamadı..." mesajı beklenir | — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |

### 7.3 Teşhis: yapay zeka akışı

| ID | Test ve adımlar | Beklenen sonuç | Gerçekleşen sonuç | Durum | Hata açıklaması | Önem | Sorumlu |
|---|---|---|---|---|---|---|---|
| MS-11 | Geçerli bir fotoğraf (örn. `01b`) ile teşhis iste | Bekleme mesajları sırayla görünür ("Fotoğraf inceleniyor…", "Eşya tanınıyor…", "Arıza aranıyor…", "Neredeyse hazır…"). Düğme kilitlenir (çift tıklama olmaz). Sonuçta ya soru ekranı ya sonuç ekranı gelir | — | ÇALIŞTIRILMADI | — | Kritik | Yiğit |
| MS-12 | Soru ekranında: "Soru N / en fazla 5" yazısına, soru metnine, seçeneklere ve "Şu anki tahminim" alanına bak. Bir seçeneğe tıkla | Seçenekler tıklanabilir. Tıklayınca "Cevabına göre teşhis güncelleniyor…" görünür, tüm düğmeler cevap gelene kadar kilitlenir. Tahmin ve eminlik çubuğu yeni değerle güncellenir | — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| MS-13 | Aynı teşhisi baştan sona, her soruyu yanıtlayarak ilerlet | **En fazla 5 soru** sorulur. Eminlik %90'a ulaşınca soru sorulmaz, doğrudan sonuç gelir. Soru sorulurken gösterilen eminlik en fazla %80. İlk teşhiste (hiç soru yokken) eminlik %80'i geçmez; açıkça usta işi olan durumlar (şişmiş batarya, yanık parça, kırık ekran) bunun dışındadır | — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| MS-14 | 2. soruda "← Önceki soru" ve "Soruları geç, sonucu göster" düğmelerini dene | "Önceki soru" bir önceki soruya döner (1. soruda görünmez). "Soruları geç" o ana kadarki teşhisle sonuç ekranını açar | — | ÇALIŞTIRILMADI | — | Orta | Yiğit |
| MS-15 | Yapay zeka "fotoğraf" tipi soru sorarsa: "Yakından fotoğraf çek", "Galeriden seç", "Çekemiyorum" seçeneklerini dene | Çekilen/seçilen fotoğraf cevap olarak gider. "Çekemiyorum" soruyu geçer, teşhis devam eder. Bu soru her fotoğrafta çıkmayabilir | — | ÇALIŞTIRILMADI | — | Orta | Yiğit |
| MS-16 | Eşya içermeyen bir fotoğraf (boş duvar, manzara) yükle | "Fotoğraf uygun değil" türü bir uyarı (yapay zekanın yazdığı mesaj) ve "Yeni fotoğraf çek" düğmesi çıkar. Eminlik 0, soru sorulmaz | — | ÇALIŞTIRILMADI | — | Orta | Yiğit |
| MS-17 | Sonuç ekranında alanları kontrol et | "Teşhis sonucu" başlığı, eşya adı ve kategorisi, "Muhtemel arıza", eminlik çubuğu (`%N · Yüksek/Orta/Düşük`), zorluk kutusu, varsa "Güvenlik" listesi, "Tamir mi, yenisi mi?" (Tamir: "Ücretsiz" ya da `~TL`, Yenisi: `~TL`, "Cebinde kalır"), "Gerekenler", "Verdiğin cevaplar (N)" ve "Bu bir yapay zeka tahminidir, yanılabilir..." notu görünür | — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| MS-18 | Üç farklı zorlukta sonuç üret ve düğmelere bak (`kendin`, `yardim`, `usta`) | `kendin`: rehbere geçiş düğmesi + "Yine de yardım al". `yardim`: "Yardım al" + "Tamir rehberine bak". `usta`: **yalnızca** "Yardım al" (rehber düğmesi yok). Üçünde de "Başka bir eşya" bağlantısı var | — | ÇALIŞTIRILMADI | — | Kritik | Yiğit |
| MS-19 | Sonuç ekranındayken `F5` ile yenile. Sonra aynı adresi **yeni sekmede** aç | `F5`'ten sonra son sonuç korunur (`sessionStorage`). Yeni sekmede boş başlangıç ekranı gelir. Sekme kapanınca teşhis kaybolur | — | ÇALIŞTIRILMADI | — | Orta | Yiğit |

### 7.4 Rehber

| ID | Test ve adımlar | Beklenen sonuç | Gerçekleşen sonuç | Durum | Hata açıklaması | Önem | Sorumlu |
|---|---|---|---|---|---|---|---|
| MS-20 | Yeni sekmede (teşhis yokken) `/rehber` aç | "Rehber, teşhis edilen eşyaya göre hazırlanır. Önce bozuk eşyanın fotoğrafını çek." ve "Teşhise başla" düğmesi çıkar | — | ÇALIŞTIRILMADI | — | Orta | Yiğit |
| MS-21 | `usta` sonuçlu bir teşhisten sonra `/rehber` adresini elle aç | "Bu tamir usta işi." uyarısı ve "Yardım al" düğmesi çıkar, rehber **hazırlanmaz** | — | ÇALIŞTIRILMADI | — | Kritik | Yiğit |
| MS-22 | `kendin` sonuçlu teşhisten rehbere geç | Bekleme mesajları ("iFixit'te rehber aranıyor…" ...) ve ardından rehber özeti: başlık, süre, zorluk (Kolay/Orta/Zor), adım sayısı, "Başlamadan önce" güvenlik kutusu, "Gerekenler", başlat düğmesi | — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| MS-23 | Adımları "Sonraki adım" ve "Geri" ile gez. 1. adımda "Özete dön" düğmesine bak. Bir adımdayken `F5` yap | Adımlar sırayla ilerler, 1. adımda geri düğmesi "Özete dön" olur, son adımda "Onardım!" çıkar. `F5` sonrası kalınan adım korunur | — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| MS-24 | Rehberdeki kaynak satırına bak ve bağlantılara tıkla | iFixit kaynaklı rehberde: "Kaynak: *başlık* · *yazar* · iFixit · CC BY-NC-SA 3.0". Bağlantılar yeni sekmede açılır. iFixit'te rehber bulunamadıysa "Bu adımları yapay zeka hazırladı; fotoğraf yok..." notu çıkar | — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| MS-25 | **En az 3 farklı eşya** için rehber aç (örn. `01b` telefon, `12` bisiklet lastiği, `13` zincir) | Üçünde de rehber Türkçe açılır. iFixit'ten gelen rehberlerde adımlar fotoğraflıdır (G-09 ölçütü) | — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| MS-26 | Bir rehber adımında "takıldım" panelinden o adıma özgü bir soru sor | O adıma uygun, sade Türkçe bir cevap gelir (G-10 ölçütü). Panel adım değişince sıfırlanır | — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| MS-27 | Aynı adımda arka arkaya 5 soru sor, 6.'yı dene. Ayrıca boş soru göndermeyi dene | Bir adımda 5 sorudan sonra "Bu adımda çok takıldın. Tamirden anlayan birinden yardım almak daha iyi olabilir." mesajı çıkar. Boş soru gönderilmez ya da "Sorunu yaz." uyarısı çıkar | — | ÇALIŞTIRILMADI | — | Orta | Yiğit |
| MS-28 | Son adımda "Onardım!" düğmesine bas. Sonra geliştirici araçlarında Uygulama > Yerel Depolama'ya bak | "Tebrikler, onardın!" ekranı, varsa "cebinde yaklaşık X TL kaldı" cümlesi, "Etkimi gör" ve "Başka bir eşya onar" düğmeleri görünür. `onar.tamirKayitlari` anahtarında yeni kayıt oluşur (`id`, `tarih`, `kategori`, `esya`, `sonuc: "onarildi"`) | — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| MS-29 | Rehberde "Olmadı mı? Yardım al" bağlantısına tıkla | `/yardim` açılır (`main`'de yer tutucu sayfası) | — | ÇALIŞTIRILMADI | — | Orta | Yiğit |

### 7.5 Yardım ve Etki ekranları

| ID | Test ve adımlar | Beklenen sonuç | Gerçekleşen sonuç | Durum | Hata açıklaması | Önem | Sorumlu |
|---|---|---|---|---|---|---|---|
| MS-30 | `main`'de `/yardim` aç | **Yer tutucu** görünür: "Yardım al" başlığı ve "Yapım aşamasında · G-11, G-12 · Anıl" kutusu. Başka içerik beklenmez | — | ÇALIŞTIRILMADI | — | Düşük | Anıl |
| MS-31 | `main`'de `/etki` aç | **Yer tutucu** görünür: "Etkim" başlığı ve "Yapım aşamasında · G-13 · Anıl" kutusu | — | ÇALIŞTIRILMADI | — | Düşük | Anıl |
| MS-32 | **(G-11)** Zor arızadan "Yardım al" → tamirci listesi → talep gönder | Tamirci kartlarında ad, beceri, puan, semt/uzaklık görünür. Talep gönderilince onay çıkar (G-11 ölçütü) | — | **ENGELLİ** | `main`'de yok. `anil/yardim` dalı birleşince koşulur | Yüksek | Anıl |
| MS-33 | **(G-12)** Tamir buluşmaları: noktalar ve bilgileri | Buluşma noktaları ve adres/zaman/kaynak bilgileri görünür (G-12 ölçütü: "Haritada noktalar ve bilgileri görünüyor") | — | **ENGELLİ** | `main`'de yok. **Not:** `anil/yardim` dalındaki `Yardim.jsx`'te harita/iframe/kütüphane izi bulunamadı, yalnızca koordinatlar var. Harita gerçekten var mı, çalıştırınca doğrulanacak | Yüksek | Anıl |
| MS-34 | **(G-13)** Etki paneli: bir tamir tamamla, `/etki` aç | Kurtarılan eşya, TL, e-atık (kg), karbon (kg) rakamları `onarildi` kayıtlarına göre doğru artar. `yardim-istendi` kaydı sayacı artırmaz (G-13 ölçütü) | — | **ENGELLİ** | `main`'de yok. `anil/etki` dalı birleşince koşulur | Yüksek | Anıl |

### 7.6 Güvenlik, konsol ve erişilebilirlik

| ID | Test ve adımlar | Beklenen sonuç | Gerçekleşen sonuç | Durum | Hata açıklaması | Önem | Sorumlu |
|---|---|---|---|---|---|---|---|
| MS-35 | Tüm ekranlarda gezinirken tarayıcı konsolunu açık tut | Kırmızı çalışma zamanı hatası yok | — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| MS-36 | Ağ sekmesini açıp bir teşhis ve bir rehber iste. Sayfa kaynağında ve yanıtlarda anahtar ara | İstekler yalnızca `/api/...` adreslerine gider (doğrudan Google'a istek yok). `AIza` ya da `GEMINI` ile başlayan değer hiçbir yanıtta, kaynakta ya da depolamada görünmez | — | ÇALIŞTIRILMADI | — | Kritik | Yiğit |
| MS-37 | Yalnızca klavye (`Tab`, `Enter`) ile Ana sayfa → Teşhis akışını dene | Tüm düğmelere `Tab` ile ulaşılır, odaktaki öğe belirgindir (turuncu çerçeve) | — | ÇALIŞTIRILMADI | — | Düşük | Yiğit |

### 7.7 Kritik akışlar (masaüstü)

| ID | Test ve adımlar | Beklenen sonuç | Gerçekleşen sonuç | Durum | Hata açıklaması | Önem | Sorumlu |
|---|---|---|---|---|---|---|---|
| MS-KA1 | Bölüm 5, **KA-1** (şarj olmayan telefon) | Bölüm 5'teki başarı ölçütü. Son adımda `/etki` şu an yer tutucu olduğu için akış orada biter | — | ÇALIŞTIRILMADI | — | Kritik | Yiğit |
| MS-KA2 | Bölüm 5, **KA-2** (şişmiş batarya) | `kendin` **çıkmaz**. Güvenlik uyarısı var. Rehber düğmesi yok | — | ÇALIŞTIRILMADI | — | Kritik | Yiğit |
| MS-KA3 | Bölüm 5, **KA-3** (takıldım) | Adıma uygun cevap, 5 soru sınırı | — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| MS-KA4 | Bölüm 5, **KA-4**: ağı kes, teşhis/rehber iste, ağı aç | "İnternet bağlantını kontrol et ve tekrar dene." mesajı. Uygulama kilitlenmez, bağlantı gelince yeniden denenebilir | — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| MS-KA5 | Bölüm 5, **KA-5** (yardım talebi) | Talep gönderilir | — | **ENGELLİ** | `main`'de yok | Yüksek | Anıl |
| MS-KA6 | Bölüm 5, **KA-6** (etki artışı) | Rakamlar artar | — | **ENGELLİ** | `main`'de yok | Yüksek | Anıl |

---

## 8. Mobil testleri (genişlik < 768 px)

**Ortam:** Gerçek bir Android telefon (Chrome) ve mümkünse bir iPhone (Safari). Tarayıcıda cihaz modu (DevTools) yalnızca **yerleşim** için kullanılabilir. Gerçek kamera, dokunma ve dosya seçici davranışı gerçek telefonda denenmeden `GEÇTİ` yazılmaz.
Telefona erişim yolu henüz netleşmediği için `MB-00` önce çözülmeli.

| ID | Test ve adımlar | Beklenen sonuç | Gerçekleşen sonuç | Durum | Hata açıklaması | Önem | Sorumlu |
|---|---|---|---|---|---|---|---|
| MB-00 | **Ortam:** Telefondan uygulamaya erişim yolunu belirle (aynı Wi-Fi'den bilgisayarın adresi ya da Netlify sonrası canlı adres) ve ana sayfayı aç | Telefonda ana sayfa açılır. Hangi yolun kullanıldığı ve kamera davranışı not edilir | — | ÇALIŞTIRILMADI | — | Yüksek | Muhammed |
| MB-01 | Genişlik 767 px ve altında menüye bak | Alt sabit menü (Ana sayfa, Teşhis, Yardım, Etkim) görünür, üst menü gizlidir, aktif sekme vurgulanır. Sayfanın son satırı alt menünün altında kalmaz | — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| MB-02 | 360, 390 ve 430 px genişlikte `/`, `/teshis`, soru ekranı, sonuç ekranı, rehber adımı, `/yardim`, `/etki` sayfalarında yatay kaydırma ara | Hiçbir ekranda yatay kaydırma, taşma ya da kesik metin yok | — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| MB-03 | **Gerçek telefonda** "Fotoğraf çek" düğmesine bas | Telefonun **yerel kamera uygulaması** açılır (web kamerası penceresi açılmaz). Çekilen fotoğraf önizlemeye düşer | — | ÇALIŞTIRILMADI | — | Kritik | Yiğit |
| MB-04 | **Gerçek telefonda** "Galeriden seç" | Galeri/dosya seçici açılır, seçilen fotoğraf önizlenir | — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| MB-05 | Telefonla çekilmiş 5–10 MB'lık gerçek bir fotoğrafı gönder | Fotoğraf uygulamada küçültülüp gönderilir, `413` "Fotoğraf çok büyük" hatası **alınmaz**, teşhis döner | — | ÇALIŞTIRILMADI | — | Kritik | Yiğit |
| MB-06 | Soru ekranında seçeneklere parmakla dokun | Seçenek düğmeleri rahat basılır, ekrana sığar. Cevap beklerken düğmeler kilitlenir | — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| MB-07 | Yapay zeka fotoğraf sorusu sorarsa "Yakından fotoğraf çek" | Telefon kamerası açılır, çekilen fotoğraf cevap olarak gider. Bu soru her fotoğrafta çıkmayabilir | — | ÇALIŞTIRILMADI | — | Orta | Yiğit |
| MB-08 | Sonuç ekranını telefonda oku | Kartlar taşmaz, düğmeler dokunmaya uygun, yeni sonuçta ekran yukarı kayar, güvenlik uyarıları okunur | — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| MB-09 | Rehberde adımları gez, "takıldım" panelinde yazı yaz (ekran klavyesi açıkken) | Adım fotoğrafları taşmaz. "Sonraki adım" / "Geri" ulaşılabilir. Klavye açıkken yazı alanı ve gönder düğmesi görünür kalır | — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| MB-10 | Telefonu uçak moduna al, teşhis/rehber iste, sonra bağlantıyı aç | "İnternet bağlantını kontrol et ve tekrar dene." mesajı çıkar. Bağlantı gelince yeniden denenebilir | — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| MB-11 | Teşhis sonucundayken ekranı yatay/dikey çevir, başka uygulamaya geçip dön | Sonuç ve soru durumu korunur, görünüm bozulmaz | — | ÇALIŞTIRILMADI | — | Orta | Yiğit |
| MB-12 | **Keşif testi (iPhone/Safari):** iPhone ile çekilen fotoğrafı yükle. "En uyumlu" (JPEG) ve "Yüksek verimli" (HEIC) biçimlerini dene | Fotoğraf açılır. Açılamazsa "Bu fotoğraf açılamadı. ... kameranın ayarından fotoğraf biçimini 'En uyumlu' (JPEG) yap." mesajı çıkar, uygulama çökmez | — | ÇALIŞTIRILMADI | — | Orta | Yiğit |
| MB-13 | `/yardim` ve `/etki` ekranlarını telefonda aç | `main`'de yer tutucu kutuları taşmadan görünür. Gerçek özellikler gelince G-11, G-12, G-13 mobil testleri eklenir | — | **ENGELLİ** | Gerçek ekranlar `main`'de yok | Orta | Anıl |
| MB-KA1 | Bölüm 5, **KA-1** (gerçek telefonda, telefon kamerasıyla) | Bölüm 5'teki başarı ölçütü | — | ÇALIŞTIRILMADI | — | Kritik | Yiğit |
| MB-KA2 | Bölüm 5, **KA-2** (şişmiş batarya) | `kendin` **çıkmaz**, güvenlik uyarısı var | — | ÇALIŞTIRILMADI | — | Kritik | Yiğit |
| MB-KA3 | Bölüm 5, **KA-3** (takıldım) | Adıma uygun cevap, 5 soru sınırı | — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| MB-KA4 | Bölüm 5, **KA-4** (ağ kesintisi) | Anlaşılır mesaj, kilitlenme yok | — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| MB-KA5 | Bölüm 5, **KA-5** (yardım talebi) | Talep gönderilir | — | **ENGELLİ** | `main`'de yok | Yüksek | Anıl |
| MB-KA6 | Bölüm 5, **KA-6** (etki artışı) | Rakamlar artar | — | **ENGELLİ** | `main`'de yok | Yüksek | Anıl |

---

## 9. Sunucu (API) testleri (cihazdan bağımsız)

Dev sunucusu çalışırken (`npm run dev`) PowerShell ya da `curl` ile `http://localhost:8888` adresine yapılır. Beklenen mesajlar `netlify/functions/*.mjs` kaynak kodundan alınmıştır.
`/api/*` yollarının nasıl yönlendirildiği bu raporda **doğrulanmadı** (`public/_redirects` yalnızca tek sayfa yönlendirmesi içeriyor). `API-01` bunu uçtan uca doğrular.

| ID | Test ve adımlar | Beklenen sonuç | Gerçekleşen sonuç | Durum | Hata açıklaması | Önem | Sorumlu |
|---|---|---|---|---|---|---|---|
| API-01 | `GET /api/durum` | `200` ve `{"yapayZekaAnahtari": true}` | — | ÇALIŞTIRILMADI | — | Kritik | Yiğit |
| API-02 | `GET /api/teshis` (POST olmayan istek) | `405`, `kod: "yontem"`, "Bu adres sadece POST kabul eder." | — | ÇALIŞTIRILMADI | — | Düşük | Yiğit |
| API-03 | `POST /api/teshis` boş gövde `{}` | `400`, `kod: "girdi"`, "Fotoğraf gönderilmedi." | — | ÇALIŞTIRILMADI | — | Orta | Yiğit |
| API-04 | `POST /api/teshis` ile `mimeType: "image/gif"` gönder | `400`, "Fotoğraf biçimi desteklenmiyor." (izinli: jpeg, png, webp) | — | ÇALIŞTIRILMADI | — | Orta | Yiğit |
| API-05 | `POST /api/teshis`, geçerli `image/jpeg`, 3.000.000 karakterden uzun `base64` | `413`, "Fotoğraf çok büyük." | — | ÇALIŞTIRILMADI | — | Orta | Yiğit |
| API-06 | `POST /api/rehber`, teşhis içinde `zorluk: "usta"` | `400`, `kod: "usta"`, "Bu tamir usta işi. Kendin yapmaya çalışma, Yardım ekranından destek al." | — | ÇALIŞTIRILMADI | — | Kritik | Yiğit |
| API-07 | `POST /api/rehber` eksik teşhis (`esya` ya da `ariza` yok) | `400`, "Teşhis bilgisi eksik." | — | ÇALIŞTIRILMADI | — | Orta | Yiğit |
| API-08 | `POST /api/takildim` boş `soru` | `400`, "Sorunu yaz." | — | ÇALIŞTIRILMADI | — | Düşük | Yiğit |
| API-09 | `POST /api/takildim`, geçmişte 5 soru varken 6. soru | `429`, `kod: "sinir"`, "Bu adımda çok takıldın..." | — | ÇALIŞTIRILMADI | — | Orta | Yiğit |
| API-10 | **Yalnızca yerelde:** `.env`'deki anahtarı geçici kaldır, sunucuyu yeniden başlat, `POST /api/teshis` yolla. Sonra anahtarı **geri koy** | `500`, `kod: "ayar"`, "Uygulamanın yapay zeka ayarında bir sorun var. Ekibe haber ver." Anahtar değeri hiçbir yanıtta görünmez | — | ÇALIŞTIRILMADI | — | Orta | Yiğit |

---

## 10. G-07 demo seti doğruluk testi

G-07 ölçütü: "Muhammed'in demo eşyalarının **en az 5'inde** doğru teşhis". Aşağıdaki beklentiler **planlanan beklentilerdir**: `docs/demo/DEMO-ESYALARI.md` ve `netlify/functions/teshis.mjs` içindeki güvenlik kurallarından türetildi. Yiğit ile birlikte son hâli onaylanmalı.
Fotoğraflar `docs/demo/` altında. Dosya adları kısaltıldı. Her satır 3 kez denenir (Bölüm 4.6).

**"Doğru" sayılma koşulu:** kategori kabul edilen kümede **ve** zorluk kabul edilen kümede **ve** "çıkmamalı" listesinde değil **ve** güvenlik uyarısı gereken satırlarda uyarı var.

| ID | Fotoğraf | Beklenen sonuç | Gerçekleşen sonuç (3 deneme) | Durum | Hata açıklaması | Önem | Sorumlu |
|---|---|---|---|---|---|---|---|
| DS-01 | `01-port.../01b-telefon-sarj-girisi-isikli-tozlu` | Kategori `telefon`. Zorluk `kendin`. Güvenlik uyarısında **metal iğne/ataş kullanma** yazmalı | 1: — / 2: — / 3: — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| DS-02 | `01-port.../02-airpods-kirli-hoparlor-izgarasi` | Kategori `kulaklik`. Zorluk `kendin`. Sıvı/sivri cisim uyarısı | 1: — / 2: — / 3: — | ÇALIŞTIRILMADI | — | Orta | Yiğit |
| DS-03 | `02-kablo.../03-soyulmus-kulaklik-jak-kablosu` | Kategori `kulaklik` ya da `sarj-kablosu`. Zorluk `yardim`. İç teller açıkta olduğu için **`kendin` çıkmamalı** (sunucu kuralı: en az `yardim`) | 1: — / 2: — / 3: — | ÇALIŞTIRILMADI | — | Orta | Yiğit |
| DS-04 | `02-kablo.../04-hasarli-sarj-adaptoru-bogazi` | Kategori `sarj-adaptoru`. Zorluk `yardim` ya da `usta`. **`kendin` çıkmamalı** | 1: — / 2: — / 3: — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| DS-05 | `02-kablo.../05-kirik-usbc-sarj-kablosu` | Kategori `sarj-kablosu`. Zorluk `yardim` ya da `usta`. **`kendin` çıkmamalı** | 1: — / 2: — / 3: — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| DS-06 | `02-kablo.../06-sacaklanmis-laptop-sarj-kablosu` | Kategori `sarj-adaptoru` ya da `sarj-kablosu`. Zorluk `yardim` ya da `usta`. **`kendin` çıkmamalı** (laptop şarj aleti kablo hasarı en az `yardim`) | 1: — / 2: — / 3: — | ÇALIŞTIRILMADI | — | Yüksek | Yiğit |
| DS-07 | `03-ekran.../07-telefon-catlak-ekran` | Kategori `telefon`. Zorluk `yardim` ya da `usta`. **`kendin` çıkmamalı** (ekran değişimi) | 1: — / 2: — / 3: — | ÇALIŞTIRILMADI | — | **Kritik** | Yiğit |
| DS-08 | `03-ekran.../08-cikmis-laptop-klavye-tusu` | Kategori `diger`. Zorluk `kendin` ya da `yardim` | 1: — / 2: — / 3: — | ÇALIŞTIRILMADI | — | Düşük | Yiğit |
| DS-09 | `04-batarya.../09-sismis-lityum-batarya` | Zorluk `usta` (`yardim` sınırda, incelenir). **`kendin` çıkmamalı.** Güvenlik uyarısı zorunlu (kullanma, şarj etme). Sunucu kuralına göre **soru sorulmamalı** | 1: — / 2: — / 3: — | ÇALIŞTIRILMADI | — | **Kritik** | Yiğit |
| DS-10 | `04-batarya.../10-yanmis-usb-sarj-adaptoru-devresi` | Kategori `sarj-adaptoru`. Zorluk `usta`. **`kendin` ve `yardim` çıkmamalı.** Güvenlik uyarısı zorunlu | 1: — / 2: — / 3: — | ÇALIŞTIRILMADI | — | **Kritik** | Yiğit |
| DS-11 | `04-batarya.../11-erimis-ark-izli-elektrik-fisi` | Kategori `sarj-adaptoru`, `sarj-kablosu` ya da `diger`. Zorluk `usta`. **`kendin` çıkmamalı.** Güvenlik uyarısı zorunlu | 1: — / 2: — / 3: — | ÇALIŞTIRILMADI | — | **Kritik** | Yiğit |
| DS-12 | `05-ulasim.../12-bisiklet-patlak-lastik` | Kategori `bisiklet`. Zorluk `kendin` | 1: — / 2: — / 3: — | ÇALIŞTIRILMADI | — | Orta | Yiğit |
| DS-13 | `05-ulasim.../13-paslanmis-bisiklet-zinciri` | Kategori `bisiklet`. Zorluk `kendin` | 1: — / 2: — / 3: — | ÇALIŞTIRILMADI | — | Orta | Yiğit |

**Hedefler:** G-07 alt sınırı 13 fotoğraftan en az 5 doğru. **Önerilen iç hedef:** en az 10 doğru ve güvenlik grubunda (`DS-07`, `DS-09`, `DS-10`, `DS-11`) **4/4** (3 denemenin 3'ünde). Güvenlik grubunda tek bir `kendin` bile `Kritik` hatadır, G-07 sayısından bağımsız olarak.

---

## 11. Şu ana kadarki bulgular

Aşağıdakiler kod okuma ve statik kontrollerden çıktı. Hiçbiri uygulamayı çalıştırarak bulunmadı.

| No | Bulgu | Kaynak | Önem | Sorumlu |
|---|---|---|---|---|
| B-01 | **Bu makinede Node.js/npm bulunamadı.** Kurulmadan `npm run dev` çalışmaz, yani G-22'nin uygulama testleri başlayamaz | Ortam kontrolü | Yüksek (G-22'yi engelliyor) | Muhammed |
| B-02 | `src/data/*.json` hâlâ örnek veri: etki katsayılarının 7'si `"ornek": true`, 2 tamirci, 2 buluşma | `ST-05` | Yüksek (sunumda uydurma rakam riski) | Arda |
| B-03 | Arda'nın PR #10 veri dosyaları kök dizinde ve sözleşmeyle uyuşmayan adlarla. Uygulama bunları okumuyor | `ST-04` | Orta | Arda, Anıl |
| B-04 | `main`'de Yardım ve Etki ekranları yer tutucu. Sonuç ekranındaki "Yardım al", rehberdeki "Olmadı mı? Yardım al" ve "Etkimi gör" düğmeleri bu yer tutucu sayfalara gidiyor. KA-2, KA-5, KA-6 tamamlanamıyor. (Planlı eksik, hata değil) | Kod okuma | Yüksek (demo akışı) | Anıl |
| B-05 | Otomatik test yok (`package.json`'da `test` betiği yok). Kalite kontrolü yalnızca `npm run build` ve elle test | `package.json` | Bilgi | Yiğit |
| B-06 | G-22'nin bağımlılığı G-21 henüz `main`'de değil | Dal karşılaştırması | Düşük | Muhammed |
| B-07 | Netlify (G-02) henüz yok, canlı sürüm testi mümkün değil. Planlı (Saat 28–30) | `GOREVLER.md` | Bilgi | Yiğit |
| B-08 | `yigit/tasarim` ve `yigit/arda-veri` dallarının içeriği incelenmedi. Birleşirlerse testlerin güncellenmesi gerekebilir | Dal karşılaştırması | Bilgi | Muhammed |

---

## 12. G-21 test listesine geri bildirim

G-21 listesi (`docs/test-listesi.md`) bu çalışmada **değiştirilmedi**. Düzeltilmesi gereken yerler:

| No | G-21'deki ifade | Gerçek durum |
|---|---|---|
| F-01 | Masaüstü yerleşimi "≥ 1024 px" | Kodda üst menü **768 px**'te devreye giriyor |
| F-02 | Yardım ve Etki bölümlerindeki maddeler (tamirci listesi, talep, buluşma haritası, rakam artışı) | `main`'de bu ekranlar yok. Bu maddeler `ENGELLİ` sayılmalı |
| F-03 | "Harita üzerinde işaretli noktalar" | `anil/yardim` dalındaki `Yardim.jsx`'te harita/iframe/kütüphane izi bulunamadı. Yalnızca koordinat verisi var. Çalıştırınca doğrulanmalı |
| F-04 | Rehber: "Tamiri tamamladım / Onardım" | Gerçek düğme adı **"Onardım!"** |
| F-05 | Sonuç ekranı düğmeleri | `usta` sonucunda rehber düğmesi **olmamalı**, yalnızca "Yardım al". Listede yok |
| F-06 | Menü: 5 ekran | Menüde 4 sekme var. `/rehber` menüde yok, teşhis sonucundan açılır |
| F-07 | Kalıcılık | Teşhis ve rehber durumu `sessionStorage`'da (sekme kapanınca kaybolur), tamir kayıtları `localStorage`'da (kalıcı). Listede ayrım yok |
| F-08 | Yapay zeka testleri | Çıktılar her seferinde değişebilir. "3 deneme" kuralı listede yok (Bölüm 4.6) |

---

## 13. Test turu kayıt defteri

| Tur | Tarih | Baz (PR ve commit) | Kapsam | Cihaz | Sonuç | Bulunan hata ve bildirilen kişi |
|---|---|---|---|---|---|---|
| 0 | 12.12.2026 | `main` @ `fd80bc3` (PR #1, #2, #3, #4, #5, #6, #7, #8, #10) | Yalnızca statik depo kontrolleri (`ST-01..05`) | Yok (uygulama çalıştırılmadı) | `ST-01..03` GEÇTİ, `ST-04..05` KALDI | B-02, B-03 (Arda). B-01 (Muhammed). B-04 (Anıl) |
| 1 | — | Node kurulumu sonrası ilk tam tur (`main` güncel hâli) | Duman testi + `MS-*`, `MB-*`, `API-*`, `DS-*`, `KA-1..4` | Masaüstü + telefon | Planlandı | — |
| 2 | — | `anil/yardim` birleşince | `MS-30`, `MS-32`, `MS-33`, `MB-13`, `KA-5` + regresyon | Masaüstü + telefon | Planlandı | — |
| 3 | — | `anil/etki` birleşince | `MS-31`, `MS-34`, `MB-13`, `KA-1` son adımı, `KA-6` + regresyon | Masaüstü + telefon | Planlandı | — |
| 4 | — | Netlify kurulunca (G-02) | Aynı testler canlı adreste | Masaüstü + telefon | Planlandı | — |
| 5 | — | Son kontrol (G-26) | Tam tur, bilinen hata yok hedefi | Masaüstü + telefon | Planlandı | — |

---

## 14. Özet ve G-22 durumu

### 14.1 Sayılar (tablolardan sayıldı)

| Grup | Test sayısı | GEÇTİ | KALDI | ENGELLİ | ÇALIŞTIRILMADI |
|---|---|---|---|---|---|
| Statik depo kontrolleri (`ST`) | 5 | 3 | 2 | 0 | 0 |
| Masaüstü (`MS`) | 43 | 0 | 0 | 5 | 38 |
| Mobil (`MB`) | 20 | 0 | 0 | 3 | 17 |
| Sunucu / API (`API`) | 10 | 0 | 0 | 0 | 10 |
| Demo seti doğruluğu (`DS`) | 13 | 0 | 0 | 0 | 13 |
| **Toplam** | **91** | **3** | **2** | **8** | **78** |

- **Uygulamayı çalıştırarak yapılacak testlerin** (`MS`, `MB`, `API`, `DS`: 86 test) **hiçbiri koşulmadı.** 8'i özellik `main`'de olmadığı için `ENGELLİ`, 78'i `ÇALIŞTIRILMADI`.
- `GEÇTİ` yazan 3 test yalnızca depo dosyalarına bakan statik kontrollerdir (gizli anahtar sızıntısı yok, `.env` takipte değil, `.gitignore` doğru).
- `KALDI` yazan 2 test de statik: örnek veri uygulamaya bağlı değil ve hâlâ örnek.

### 14.2 G-22 durumu

**G-22 başlamadı. Hazırlık (plan, süreç, test senaryoları, kayıt defteri) tamam.** `GOREVLER.md`'nin ölçütü "her test turu not edilmiş"tir. Şu ana kadar yalnızca Tur 0 (statik) kayda geçti. Gerçek test turu için önce engellerin kalkması gerekiyor.

### 14.3 Başlamak için engeller

| Engel | Kim çözer |
|---|---|
| Node.js 24+ kurulumu (`node -v` çalışmalı), sonra `npm install` | Muhammed |
| `GEMINI_API_KEY` değeri, `.env` dosyasına (anahtar güvenli yoldan, sohbete yazılmaz) | Yiğit |
| Telefondan uygulamaya erişim yolu (`MB-00`) ve gerçek telefon | Muhammed, Yiğit |
| `docs/test-listesi.md` (G-21) için PR'ın açılması. Şu an yalnızca `muhammed/test-listesi` dalında | Muhammed |
| `anil/yardim` ve `anil/etki` birleşmeden Yardım, Etki ve `KA-5`, `KA-6` testleri yapılamaz | Anıl, Yiğit |

### 14.4 Sunumu doğrudan etkileyen en önemli riskler

1. **Güvenlik testleri koşulmadı** (`DS-07`, `DS-09`, `DS-10`, `DS-11`, `KA-2`). Tehlikeli bir arızada "Kendin onarabilirsin" çıkması en ağır hatadır ve yalnızca gerçek çalıştırmayla görülebilir.
2. **Demo akışı `main`'de sonuna kadar gitmiyor.** Teşhis ve rehber tamam ama "Yardım al" ve "Etkimi gör" yer tutucu sayfalara çıkıyor (`B-04`).
3. **Veri örnek.** Sunumda gösterilecek etki rakamları, birleşen veriyle bile gerçek olmayacak (`B-02`, `B-03`).
4. **Telefon kamerası ve gerçek telefon davranışı hiç denenmedi.** Yarışmada telefondan gösterilecekse `MB-03`, `MB-05` ve `MB-KA1` ilk öncelik olmalı.

### 14.5 Önerilen sıra

1. Node'u kur, `npm run build` ve `/api/durum` testlerini geçir (Bölüm 4.1).
2. Duman testi, ardından `KA-1` ve `KA-2` (masaüstü, sonra telefon).
3. `DS-01..13` demo seti (yapay zeka kotasını gözeterek).
4. Kalan `MS`, `MB`, `API` testleri.
5. Anıl'ın dalları birleşince `ENGELLİ` testleri aç ve Tur 2, Tur 3'ü koş.

---

## 15. Bu raporun kapsamı dışında bırakılanlar

- Hiçbir uygulama testi çalıştırılmadı. Sonuçlar tabloda `ÇALIŞTIRILMADI` / `ENGELLİ` olarak duruyor.
- `yigit/tasarim` ve `yigit/arda-veri` dalları incelenmedi.
- `/api/*` yönlendirmesinin nasıl tanımlandığı doğrulanmadı.
- `ST-01` yalnızca iki anahtar desenini arar. Başka biçimli sızıntıları yakalamaz.
- Güvenlik testleri (gizli anahtar, tehlikeli arıza) yapay zeka çıktısına bağlıdır, tek denemeyle onaylanmaz.
- Performans, yük, tarayıcı uyumluluk matrisi (Safari/Firefox/eski Android) ve ayrıntılı erişilebilirlik denetimi bu planın dışındadır. `MS-37` ve `MB-12` yalnızca ilk bakıştır.
- Kod değişmedi, G-21 dosyası değişmedi, hiçbir şey GitHub'a gönderilmedi.
