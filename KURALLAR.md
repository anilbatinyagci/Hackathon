# Ekip Kuralları

Bu kurallar hem ekip üyeleri hem de kod yazarken kullanılan yapay zeka asistanları (Claude vb.) için geçerlidir. Asistana iş verirken bu dosyayı okumasını söyleyin.

## Dosya sahipliği

Herkes **sadece kendi dosyalarında** çalışır. Böylece dallar birbiriyle çakışmaz.

| Kişi | Dokunacağı dosyalar | Dalları (sırayla) |
|---|---|---|
| **Yiğit** | `src/pages/Teshis.jsx`, `src/pages/Rehber.jsx` (ve kendi `.css` dosyaları), `netlify/functions/`, `src/lib/` | `yigit/fotograf` (G-06) → `yigit/teshis` (G-07, G-08) → `yigit/rehber` (G-09, G-10) |
| **Anıl** | `src/pages/Yardim.jsx`, `src/pages/Etki.jsx` (ve kendi `.css` dosyaları), `src/data/okul-siralamasi.json` | `anil/yardim` (G-11, G-12) → `anil/etki` (G-13) → `anil/akis` (G-14) |
| **Arda** | `src/data/` (okul sıralaması hariç), `docs/arastirma.md` | `arda/veri` (G-15, G-16, G-17) → `arda/arastirma` (G-18, G-19) |
| **Muhammed** | `docs/test-listesi.md`, `docs/demo/` | `muhammed/test-listesi` (G-21) → `muhammed/demo` (G-20) |

### Ortak dosyalar

| Dosya | Kural |
|---|---|
| `src/App.jsx` | Bütün ekranlar zaten tanımlı. Değiştirmeye gerek yok. Gerekirse Yiğit'e sor. |
| `src/styles.css` | Sadece Yiğit değiştirir. Herkes kendi ekranının görünüm kodunu kendi dosyasına yazar (örnek: `src/pages/Yardim.css`, ekranın en üstünde `import './Yardim.css'`). |
| `GOREVLER.md` | Kutuları sadece Yiğit, PR'ı birleştirirken işaretler. |
| `package.json`, `package-lock.json` | Yeni paket eklemeden önce Yiğit'e sor. |
| `docs/SOZLESMELER.md` | Veri şekilleri. Değişiklik gerekiyorsa önce o veriyi kullanan kişiyle konuş. |

### Birbirini beklememek

Ekranlar, veri dosyalarındaki **örnek kayıtlarla** hemen yapılabilir. Gerçek veri aynı şekilde doldurulunca ekran kendiliğinden onu gösterir. Veri şekilleri `docs/SOZLESMELER.md` dosyasında.

## Kod yazarken

1. **Sadece isteneni yaz.** Görevde yazmayan özellik, ayar ya da "ileride lazım olur" diye eklenen kod yok.
2. **Önce elimizdekini kullan.** Yeni bir paket (kütüphane) eklemeden önce işin tarayıcının, React'in ya da Node.js'in kendi araçlarıyla yapılıp yapılamayacağına bak. Yeni paket gerekiyorsa PR açıklamasında nedenini yaz.
3. **Basit tut.** Bir fonksiyonla çözülen işe sınıf, fabrika ya da onlarca dosya kurma.
4. **Kendi alanında kal.** Başkasının görevine ait dosyayı değiştirmen gerekiyorsa önce o kişiye haber ver.
5. **Ekranda görünen her yazı Türkçe.** Düğmeler, hata mesajları, uyarılar dahil.
6. **Tasarım değerleri sabit.** Renk, boşluk ve köşe değerleri sadece `src/styles.css` başındaki değişkenlerden kullanılır. Sabit renk kodu yazılmaz.
7. **Telefonu unutma.** Her ekran hem telefonda (dar ekran) hem bilgisayarda denenir.

## Güvenlik

1. **Gizli anahtar asla GitHub'a gitmez.** Anahtar sadece `.env` dosyasında durur, o dosya da GitHub'a gönderilmez. Anahtar koda, PR'a, sohbete, WhatsApp grubuna yazılmaz.
2. **Yapay zeka istekleri sadece sunucuda yapılır.** Tarayıcıda çalışan kod (`src/` klasörü) yapay zekaya doğrudan bağlanmaz. Bütün yapay zeka istekleri `netlify/functions/` içindeki fonksiyonlardan geçer.
3. **Kişisel bilgi yok.** Örnek verilerde gerçek isim, telefon ya da adres kullanılmaz.

## Git ve PR

1. **main'e doğrudan kod gönderilmez.** Her görev kendi dalında yapılır.
2. **Dal adı:** `isim/gorev`. Örnek: `anil/etki-paneli`.
3. **Dal açmadan önce main'i güncelle:** `git switch main`, `git pull`, sonra `git switch -c isim/gorev`.
4. **PR başlığına görev numarasını yaz.** Örnek: "G-13 Etki paneli".
5. **PR açmadan önce kontrol et:**
   - `npm run build` hatasız bitiyor mu?
   - Ekranı telefonda ve bilgisayarda denedin mi?
   - Gizli anahtar ya da kişisel bilgi PR'a girmedi mi?
6. **Son kontrolü Yiğit yapar** ve main'e birleştirir.
7. **Küçük ve sık PR aç.** Bir dal birkaç saatten uzun yaşamasın.
8. **PR birleşince ekip grubuna yaz:** "G-xx birleşti". Herkes kendi dalına main'in son hâlini alsın:
   ```
   git switch main
   git pull
   git switch isim/gorev
   git merge main
   ```

## Sorun çıkınca

1. Önce görevin sahibine sor (GOREVLER.md'de yazıyor).
2. 15 dakikadan uzun takıldıysan Yiğit'e haber ver. Tek başına saatlerce uğraşma.
