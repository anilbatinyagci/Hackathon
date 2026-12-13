# Onar · Atma, onar

Bozulan her şey için yapay zeka destekli tamir uygulaması: telefondan musluğa, dolaptan çamaşır makinesine. Bozulan eşyanın fotoğrafını çekersin, yapay zeka arızayı bulur. Kolaysa adım adım kendin onarırsın, zorsa yakındaki gönüllü tamircilere ya da en yakın ustaya yönlendirilirsin.

**Canlı site:** https://hackathon-xors.netlify.app

> Hackathon teması: Yapay Zeka ile Sürdürülebilir Gelecek Tasarlamak
> Ekip: Yiğit, Anıl, Arda, Muhammed

- Proje planı: [PLAN.md](PLAN.md)
- Görev dağılımı: [GOREVLER.md](GOREVLER.md)
- Ekip kuralları: [KURALLAR.md](KURALLAR.md)

## Bilgisayarda çalıştırma

### 1. Gerekenler

- **Node.js** (24 veya üstü): https://nodejs.org
- **Git**: https://git-scm.com

Kurulu mu diye bakmak için terminalde:

```
node -v
git --version
```

### 2. Projeyi indirme (sadece ilk seferde)

```
git clone https://github.com/anilbatinyagci/Hackathon.git
cd Hackathon
npm install
```

### 3. Gizli anahtar dosyası (sadece ilk seferde)

1. Proje klasöründeki `.env.example` dosyasının bir kopyasını oluştur ve adını `.env` yap.
2. `.env` dosyasını aç, `GEMINI_API_KEY=` satırının sonuna anahtarı yapıştır.
3. Anahtarı Yiğit'ten güvenli bir yoldan iste. **Anahtarı hiçbir yere yazma, `.env` dışında hiçbir dosyaya koyma.**

`.env` dosyası GitHub'a gönderilmez, bu otomatik ayarlı.

### 4. Çalıştırma

```
npm run dev
```

Tarayıcıda **http://localhost:8888** adresini aç.

- Sunucunun ve anahtarın çalıştığını görmek için: **http://localhost:8888/api/durum** adresi `"yapayZekaAnahtari": true` göstermeli.
- Durdurmak için terminalde `Ctrl + C`.

### 5. PR açmadan önce

```
npm run build
```

Hatasız bitmeli. Ayrıntılar [KURALLAR.md](KURALLAR.md) dosyasında.

## Klasör yapısı

| Klasör / dosya | Ne var |
|---|---|
| `src/pages/` | Ekranlar: ana sayfa, teşhis, rehber, yardım, etki |
| `src/components/` | Ortak parçalar: menü, ikonlar |
| `src/lib/api.js` | Tarayıcıdan sunucuya istek atma |
| `src/lib/tamirKayitlari.js` | Tamir kayıtlarını saklama ve okuma |
| `src/data/` | Tamirciler, tamir buluşmaları, etki katsayıları, okul sıralaması |
| `docs/SOZLESMELER.md` | Ekip arasında teslim edilen verilerin şekli |
| `src/styles.css` | Ortak tasarım kuralları ve renkler |
| `netlify/functions/` | Sunucu tarafı: her dosya bir `/api/...` adresi |
| `netlify/lib/yapayZeka.mjs` | Yapay zekaya bağlanan tek yer (model, süre sınırı, yedek model) |
| `netlify/lib/ifixit.mjs` | iFixit'te rehber arama ve okuma |
| `public/` | Logo ve yayın ayarları |

## Kullanılan kaynaklar

- Tamir rehberleri: [iFixit](https://www.ifixit.com), lisans [CC BY-NC-SA 3.0](https://www.ifixit.com/Info/Licensing). Her rehberde kaynak bağlantısı gösterilir.
- Yapay zeka: Google Gemini
