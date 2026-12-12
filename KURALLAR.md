# Ekip Kuralları

Bu kurallar hem ekip üyeleri hem de kod yazarken kullanılan yapay zeka asistanları (Claude vb.) için geçerlidir. Asistana iş verirken bu dosyayı okumasını söyleyin.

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
7. **Bir görev bitince** GOREVLER.md'de kutusunu işaretle: `[x]`.

## Sorun çıkınca

1. Önce görevin sahibine sor (GOREVLER.md'de yazıyor).
2. 15 dakikadan uzun takıldıysan Yiğit'e haber ver. Tek başına saatlerce uğraşma.
