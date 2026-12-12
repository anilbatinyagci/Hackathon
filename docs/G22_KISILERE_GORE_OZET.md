# G-22 Test Raporu — Kişilere Göre Kısa Özet

> **Dayanak:** [G22_TEST_RAPORU.md](./G22_TEST_RAPORU.md) (`origin/main` @ `fd80bc3` incelemesi)
> **Genel Durum:** Toplam **91** test maddesinden yalnızca **5** statik depo kontrolü çalıştırıldı (**3 `GEÇTİ`**, **2 `KALDI`**). Uygulama henüz ayağa kaldırılamadığı için **86** canlı testin **78'i `ÇALIŞTIRILMADI`**, **8'i `ENGELLİ`** (özellikler `main`'de henüz yok) durumdadır.

---

## Muhammed
- Bilgisayara **Node.js 24+** kur (`node -v` çalışmalı), ardından `npm install` ve `npm run dev` ile uygulamayı çalıştır.
- `muhammed/test-listesi` dalındaki G-21 için PR aç / Yiğit'e bildir.
- Telefondan test erişim yolunu (`MB-00`: aynı Wi-Fi veya Netlify) belirle.
- Uygulama açılınca ilk olarak **güvenlik (`KA-2`: şişmiş batarya)** ve **ana demo (`KA-1`: tozlu şarj girişi)** akışlarını masaüstü ve telefonda test et.

## Yiğit
- `.env` için **`GEMINI_API_KEY`** anahtarını güvenli yoldan ekiple paylaş.
- Açık dalları (`anil/yardim`, `anil/etki`, `muhammed/test-listesi` vb.) kontrol edip `main`'e birleştir.
- Teşhis, sorular, rehber, takıldım paneli ve `/api/*` sunucu uçlarında çıkacak hataların sahibi.

## Anıl
- `main`'de `/yardim` ve `/etki` ekranları şu an *"Yapım aşamasında"* yer tutucusu; **`anil/yardim`** ve **`anil/etki`** dallarının `main`'e birleşmesiyle `ENGELLİ` duran **8 test** açılacak.
- `Yardim` ve `Etki` ekranlarındaki hatalar ile Arda'nın yeni veri dosyalarının ekrana bağlanmasının sahibi.

## Arda *(Statik kontrolde `KALDI` çıkan 2 bulgu)*
- **ST-04:** PR #10 ile gelen veri dosyaları (`onar-etki-katsayilari.json`, `onar-tamirci-gencler.json`, `onar-tamir-bulusmalari.json`, `onar-data.ts`) kök dizinde ve sözleşme dışı isimde; uygulama bunları okumuyor.
- **ST-05:** Uygulamanın okuduğu `src/data/*.json` dosyaları hâlâ `"ornek": true` ve 2 örnek kayıt içeriyor; sunum öncesi gerçek ve kaynaklı verilerle güncellenmeli.
