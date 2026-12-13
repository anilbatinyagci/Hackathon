// POST /api/rehber
// Girdi:  Teşhis sonucu (docs/SOZLESMELER.md 6. bölüm)
// Çıktı:  Türkçe adım adım tamir rehberi (docs/SOZLESMELER.md 8. bölüm)
//
// iFixit'te uygun rehberleri bulur, yapay zeka en uygununu seçip sade Türkçeye çevirir.
// Uygun iFixit rehberi yoksa yapay zeka kısa ve güvenli adımları kendisi yazar (fotoğrafsız).
import { yapayZekayaSor, YapayZekaHatasi } from '../lib/yapayZeka.mjs'
import { rehberAdaylari, rehberMetni } from '../lib/ifixit.mjs'

const ZORLUKLAR = ['kolay', 'orta', 'zor']
const EN_FAZLA_ADIM = 15

const SISTEM = `Sen Türkiye'de insanlara (elektronikten mobilyaya, musluktan giysiye) tamir öğreten, sabırlı ve dikkatli bir ustasın.
Sana bir eşyanın teşhisi ve iFixit sitesinden bulunmuş İngilizce tamir rehberleri gelir.

GÖREVİN
1. Rehberlerden bu arızayı gidermeye EN UYGUN olanı seç ve numarasını "secilen" alanına yaz (1'den başlar).
   - Rehber başka bir işi anlatıyorsa (örneğin arıza temizlikle çözülecekken parça değiştirme ya da tamamen söküm anlatıyorsa) ya da başka bir cihaz için ise ve bu eşyaya uymuyorsa seçme.
   - Hiçbiri uygun değilse "secilen" 0 olsun ve adımları kendi bilginle yaz.
2. Seçtiğin rehberi sade, kısa ve anlaşılır Türkçeye çevir:
   - Gence "sen" diye hitap et. Her adım en fazla 2-3 kısa cümle olsun. Teknik terimleri kısaca açıkla.
   - Birebir çeviri yapma; anlamı koru, gereksiz ayrıntıyı at. Konuyla ilgisiz adımları atla. Birbirine çok benzeyen adımları birleştirebilirsin.
   - Her adımın "kaynakAdim" alanına, rehberdeki hangi adıma karşılık geldiğini yaz (fotoğrafı oradan alınacak). Kendi yazdığın adımlarda 0 yaz.
   - [DİKKAT] ile işaretli satırları adımın "uyari" alanına yaz. Uyarı yoksa boş metin.
   - En fazla ${EN_FAZLA_ADIM} adım.
3. "guvenlik": Başlamadan önce bilinmesi gereken en önemli 1-3 güvenlik kuralı.
   - Elektronik cihazlarda: cihazı kapatmak, şarjdan çıkarmak, metal iğne/ataş kullanmamak gibi.
   - Batarya, 220 V ya da şişmiş parça içeren işler gence anlatılmaz; böyle bir rehber seçme.
4. "aletler": Gerekli alet ve malzemeler, Türkçe ve kısa (örnek: "Plastik kürdan", "Lastik sökme levyesi").
5. "sure": Türkçe tahmini süre (örnek: "10 dakika"). "zorluk": kolay, orta ya da zor.
6. "baslik": Rehberin Türkçe kısa başlığı. Kaynak rehberin başlığını olduğu gibi kopyalama; başlığı kendin, Türkçe harflerle yeniden yaz. "ozet": Ne yapacağımızı anlatan tek cümle.
7. Bütün metinlerde Türkçe harfleri (ç, ğ, ı, İ, ö, ş, ü) mutlaka doğru kullan. Örnek: "Paslı Zincir Bakımı" doğru, "Pasli Zincir Bakimi" yanlış.`

const SEMA = {
  type: 'OBJECT',
  properties: {
    secilen: { type: 'INTEGER' },
    baslik: { type: 'STRING' },
    ozet: { type: 'STRING' },
    sure: { type: 'STRING' },
    zorluk: { type: 'STRING', enum: ZORLUKLAR },
    aletler: { type: 'ARRAY', items: { type: 'STRING' } },
    guvenlik: { type: 'ARRAY', items: { type: 'STRING' } },
    adimlar: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          kaynakAdim: { type: 'INTEGER' },
          metin: { type: 'STRING' },
          uyari: { type: 'STRING' },
        },
        required: ['kaynakAdim', 'metin', 'uyari'],
      },
    },
  },
  required: ['secilen', 'baslik', 'ozet', 'sure', 'zorluk', 'aletler', 'guvenlik', 'adimlar'],
  // Başlık özetten sonra yazılsın: İngilizce kaynaktan hemen sonra yazılınca Türkçe harfler kayboluyordu
  propertyOrdering: ['secilen', 'ozet', 'baslik', 'sure', 'zorluk', 'aletler', 'guvenlik', 'adimlar'],
}

const hataYaniti = (durum, kod, hata) => Response.json({ kod, hata }, { status: durum })
const metin = (d, sinir = 300) => (typeof d === 'string' ? d.trim().slice(0, sinir) : '')
const liste = (d) => (Array.isArray(d) ? d.filter((x) => typeof x === 'string' && x.trim()).map((x) => x.trim()) : [])

function duzenle(c, adaylar) {
  const secilen = Number.isInteger(c.secilen) ? adaylar[c.secilen - 1] : undefined
  const adimlar = (Array.isArray(c.adimlar) ? c.adimlar : [])
    .filter((a) => metin(a?.metin, 1000))
    .slice(0, EN_FAZLA_ADIM)
    .map((a) => ({
      metin: metin(a.metin, 1000),
      uyari: metin(a.uyari, 500).replace(/^\[(DİKKAT|NOT)\]\s*/i, ''),
      gorsel: secilen?.adimlar.find((s) => s.no === a.kaynakAdim)?.gorsel ?? null,
    }))

  return {
    baslik: metin(c.baslik) || 'Tamir rehberi',
    ozet: metin(c.ozet, 500),
    sure: metin(c.sure, 50),
    zorluk: ZORLUKLAR.includes(c.zorluk) ? c.zorluk : 'orta',
    aletler: liste(c.aletler),
    guvenlik: liste(c.guvenlik),
    adimlar,
    kaynak: secilen
      ? { baslik: secilen.baslik, url: secilen.url, yazar: secilen.yazar, lisans: 'CC BY-NC-SA 3.0' }
      : null,
  }
}

export default async (istek) => {
  if (istek.method !== 'POST') return hataYaniti(405, 'yontem', 'Bu adres sadece POST kabul eder.')

  let t
  try {
    t = await istek.json()
  } catch {
    return hataYaniti(400, 'girdi', 'İstek okunamadı.')
  }
  if (!t || !metin(t.ariza) || !metin(t.esya)) return hataYaniti(400, 'girdi', 'Teşhis bilgisi eksik.')
  if (t.zorluk === 'usta') {
    return hataYaniti(400, 'usta', 'Bu tamir usta işi. Kendin yapmaya çalışma, Yardım ekranından destek al.')
  }

  const terim = metin(t.rehberAramaTerimi, 100) || metin(t.esya, 100)
  let adaylar = []
  try {
    adaylar = await rehberAdaylari(terim)
  } catch (e) {
    console.warn('[rehber] iFixit:', e.message) // iFixit'e ulaşılamazsa yapay zeka rehberi yazar
  }

  const sorular = Array.isArray(t.sorular)
    ? t.sorular.slice(0, 5).map((s) => `- ${metin(s?.soru)} → ${metin(s?.cevap, 100)}`).join('\n')
    : ''
  const teshisMetni = [
    `Eşya: ${metin(t.esya)}${t.marka && t.marka !== 'Bilinmiyor' ? ` (${metin(t.marka)} ${metin(t.model)})` : ''}`,
    `Arıza: ${metin(t.ariza)}`,
    `Zorluk: ${metin(t.zorluk, 20)}`,
    liste(t.malzemeler).length ? `Gerekenler: ${liste(t.malzemeler).join(', ')}` : '',
    sorular ? `Gencin cevapları:\n${sorular}` : '',
  ]
    .filter(Boolean)
    .join('\n')

  const parcalar = [
    { text: `TEŞHİS\n${teshisMetni}` },
    {
      text: adaylar.length
        ? `iFixit REHBERLERİ\n\n${adaylar.map((r, i) => rehberMetni(r, i + 1)).join('\n')}`
        : 'iFixit rehberi bulunamadı. "secilen" 0 olsun, adımları kendin yaz.',
    },
  ]

  try {
    const { cevap, model } = await yapayZekayaSor({ sistem: SISTEM, parcalar, sema: SEMA })
    const rehber = duzenle(cevap, adaylar)
    console.log(`[rehber] model=${model} aday=${adaylar.length} secilen=${rehber.kaynak?.baslik ?? 'yok'}`)
    if (rehber.adimlar.length === 0) return hataYaniti(503, 'yogun', 'Rehber hazırlanamadı. Birkaç saniye sonra tekrar dene.')
    return Response.json(rehber)
  } catch (e) {
    console.error('[rehber]', e.kod ?? '', e.message)
    if (e instanceof YapayZekaHatasi && e.kod === 'anahtar') {
      return hataYaniti(500, 'ayar', 'Uygulamanın yapay zeka ayarında bir sorun var. Ekibe haber ver.')
    }
    return hataYaniti(503, 'yogun', 'Yapay zeka şu an çok yoğun. Birkaç saniye sonra tekrar dene.')
  }
}

// IP başına dakikada en fazla 10 rehber isteği (Netlify uygular, aşan 429 alır)
export const config = {
  path: '/api/rehber',
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ['ip', 'domain'] },
}
