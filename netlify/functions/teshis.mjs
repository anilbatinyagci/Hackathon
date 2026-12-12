// POST /api/teshis
// Girdi:  { gorsel: { base64, mimeType }, aciklama? }
// Çıktı:  docs/SOZLESMELER.md 6. bölümdeki "Teşhis sonucu"
import { yapayZekayaSor, YapayZekaHatasi } from '../lib/yapayZeka.mjs'

const KATEGORILER = ['telefon', 'kulaklik', 'sarj-kablosu', 'sarj-adaptoru', 'bisiklet', 'scooter', 'diger']
const ZORLUKLAR = ['kendin', 'yardim', 'usta']
const IZINLI_BICIMLER = ['image/jpeg', 'image/png', 'image/webp']
const EN_BUYUK_GORSEL = 3_000_000 // base64 karakter (~2,2 MB)

const SISTEM = `Sen Türkiye'de gençlere yardım eden, deneyimli ve dikkatli bir tamir ustasısın.
Sana bozuk bir eşyanın fotoğrafı ve bazen gencin kısa açıklaması gelir. Görevin arızayı teşhis etmek.

KURALLAR
- Bütün metinleri sade, anlaşılır Türkçe yaz. Teknik terim kullanırsan kısaca açıkla.
- Fotoğrafta tamir edilebilecek bir eşya yoksa ya da fotoğraf çok bulanık/karanlıksa "fotografUygun" false olsun ve "uygunsuzlukMesaji" alanında gence ne yapması gerektiğini bir cümleyle söyle. Diğer alanları yine doldur ama "eminlik" 0 olsun.
- Görmediğin şeyi uydurma. Marka ya da model fotoğrafta net değilse "marka" için "Bilinmiyor", "model" için boş metin yaz.
- "kategori" şu kimliklerden biri olmalı: ${KATEGORILER.join(', ')}.
- "eminlik" 0 ile 100 arasında bir tam sayıdır (yüzde). Fotoğraf ve açıklama arızayı tek başına kesin göstermiyorsa 70'in altında tut.
- "zorluk":
  - "kendin": Sadece güvenli ve kolay işler. Örnek: şarj girişini plastik kürdanla temizlemek, kulaklık temas noktalarını temizlemek, yazılımsal sıfırlama, bisiklet lastiği yamamak, zincir takmak, fren ayarı.
  - "yardim": Biraz beceri ya da alet gerektiren işler. Örnek: lehim, telefon arka kapağını açmak, kablo ucunu değiştirmek.
  - "usta": Tehlikeli ya da uzmanlık gerektiren işler. Telefon ve scooter bataryası, telefon ekranı değişimi, şişmiş batarya, prize takılan cihazların (220 V) içini açmak, scooter elektroniği HER ZAMAN "usta" ya da en az "yardim" olmalı, ASLA "kendin" olmamalı.
- "guvenlikUyarilari": Bu iş için önemli güvenlik uyarılarını yaz. Batarya şişmişse kullanılmaması gerektiğini mutlaka yaz. Uyarı yoksa boş liste.
- "tahminiTamirMaliyetiTL" ve "yeniFiyatiTL": Türkiye'deki güncel yaklaşık fiyatlar, Türk lirası, tam sayı. Kendin yapılacak işte malzeme yoksa 0.
- "malzemeler": Tamir için gereken malzeme ve aletler, kısa adlarla.
- "rehberAramaTerimi": Bu tamir için iFixit sitesinde arama yapılacak kısa İngilizce terim. Örnek: "iPhone charging port cleaning", "bike tire puncture repair".`

const SEMA = {
  type: 'OBJECT',
  properties: {
    fotografUygun: { type: 'BOOLEAN' },
    uygunsuzlukMesaji: { type: 'STRING' },
    esya: { type: 'STRING' },
    kategori: { type: 'STRING', enum: KATEGORILER },
    marka: { type: 'STRING' },
    model: { type: 'STRING' },
    ariza: { type: 'STRING' },
    zorluk: { type: 'STRING', enum: ZORLUKLAR },
    eminlik: { type: 'INTEGER' },
    malzemeler: { type: 'ARRAY', items: { type: 'STRING' } },
    tahminiTamirMaliyetiTL: { type: 'INTEGER' },
    yeniFiyatiTL: { type: 'INTEGER' },
    guvenlikUyarilari: { type: 'ARRAY', items: { type: 'STRING' } },
    rehberAramaTerimi: { type: 'STRING' },
  },
  required: [
    'fotografUygun', 'esya', 'kategori', 'marka', 'ariza', 'zorluk', 'eminlik',
    'malzemeler', 'tahminiTamirMaliyetiTL', 'yeniFiyatiTL', 'guvenlikUyarilari', 'rehberAramaTerimi',
  ],
}

const hataYaniti = (durum, kod, hata) => Response.json({ kod, hata }, { status: durum })

const metin = (d, varsayilan = '') => (typeof d === 'string' ? d.trim() : varsayilan)
const sayi = (d) => (Number.isFinite(d) ? Math.max(0, Math.round(d)) : 0)
const liste = (d) => (Array.isArray(d) ? d.filter((x) => typeof x === 'string' && x.trim()).map((x) => x.trim()) : [])

// Yapay zekanın cevabını sözleşmeye uygun, güvenli bir şekle getirir.
function duzenle(c) {
  const fotografUygun = c.fotografUygun !== false
  return {
    fotografUygun,
    uygunsuzlukMesaji: fotografUygun ? '' : metin(c.uygunsuzlukMesaji, 'Eşyayı net gösteren yeni bir fotoğraf çek.'),
    esya: metin(c.esya, 'Bilinmeyen eşya'),
    kategori: KATEGORILER.includes(c.kategori) ? c.kategori : 'diger',
    marka: metin(c.marka, 'Bilinmiyor') || 'Bilinmiyor',
    model: metin(c.model) || null,
    ariza: metin(c.ariza),
    zorluk: ZORLUKLAR.includes(c.zorluk) ? c.zorluk : 'yardim',
    eminlik: fotografUygun ? Math.min(100, sayi(c.eminlik)) : 0,
    malzemeler: liste(c.malzemeler),
    tahminiTamirMaliyetiTL: sayi(c.tahminiTamirMaliyetiTL),
    yeniFiyatiTL: sayi(c.yeniFiyatiTL),
    guvenlikUyarilari: liste(c.guvenlikUyarilari),
    rehberAramaTerimi: metin(c.rehberAramaTerimi),
  }
}

export default async (istek) => {
  if (istek.method !== 'POST') return hataYaniti(405, 'yontem', 'Bu adres sadece POST kabul eder.')

  let girdi
  try {
    girdi = await istek.json()
  } catch {
    return hataYaniti(400, 'girdi', 'İstek okunamadı.')
  }

  const { gorsel, aciklama } = girdi ?? {}
  if (!gorsel || typeof gorsel.base64 !== 'string' || !gorsel.base64) {
    return hataYaniti(400, 'girdi', 'Fotoğraf gönderilmedi.')
  }
  if (!IZINLI_BICIMLER.includes(gorsel.mimeType)) {
    return hataYaniti(400, 'girdi', 'Fotoğraf biçimi desteklenmiyor.')
  }
  if (gorsel.base64.length > EN_BUYUK_GORSEL) {
    return hataYaniti(413, 'girdi', 'Fotoğraf çok büyük.')
  }

  const parcalar = [{ inlineData: { mimeType: gorsel.mimeType, data: gorsel.base64 } }]
  const not = metin(aciklama).slice(0, 300)
  parcalar.push({ text: not ? `Gencin açıklaması: "${not}"` : 'Genç açıklama yazmadı, sadece fotoğrafa bak.' })

  try {
    const { cevap, model } = await yapayZekayaSor({ sistem: SISTEM, parcalar, sema: SEMA })
    console.log(`[teshis] model=${model}`)
    return Response.json(duzenle(cevap))
  } catch (e) {
    console.error('[teshis]', e.kod ?? '', e.message)
    if (e instanceof YapayZekaHatasi && e.kod === 'anahtar') {
      return hataYaniti(500, 'ayar', 'Uygulamanın yapay zeka ayarında bir sorun var. Ekibe haber ver.')
    }
    return hataYaniti(503, 'yogun', 'Yapay zeka şu an çok yoğun. Birkaç saniye sonra tekrar dene.')
  }
}

export const config = { path: '/api/teshis' }
