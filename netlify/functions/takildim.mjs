// POST /api/takildim
// Rehberin bir adımında takılan gencin sorusunu, o adıma göre cevaplar.
// Girdi:  { teshis: { esya, ariza }, rehberBaslik, adim: { no, toplam, metin, uyari, gorsel },
//           soru, gecmis?: [{ soru, cevap }], foto?: { base64, mimeType } }
// Çıktı:  { cevap, uyari, yardimOner }  (docs/SOZLESMELER.md 9. bölüm)
import { yapayZekayaSor, YapayZekaHatasi } from '../lib/yapayZeka.mjs'
import { adimGorseliGetir } from '../lib/ifixit.mjs'
import { sinirAsildiMi, SINIR_MESAJI } from '../lib/istekSiniri.mjs'

const EN_FAZLA_SORU = 5 // bir adımda
const IZINLI_BICIMLER = ['image/jpeg', 'image/png', 'image/webp']
const EN_BUYUK_FOTO = 3_000_000 // base64 karakter

const SISTEM = `Sen Türkiye'de insanlara (elektronikten mobilyaya, musluktan giysiye) tamir öğreten, sabırlı ve dikkatli bir ustasın.
Genç, adım adım bir tamir rehberini uyguluyor ve bir adımda takıldı. Sana teşhis, o adımın metni,
varsa adımın fotoğrafı ve gencin sorusu gelir. Bazen genç kendi çektiği fotoğrafı da ekler.

KURALLAR
- Sadece BU adıma ve bu tamire göre cevap ver. Gence "sen" diye hitap et; "evlat", "yavrum", "delikanlı" gibi hitaplar kullanma. Samimi, cesaret verici ve saygılı ol. Sade Türkçe, en fazla 4-5 kısa cümle.
- Somut ol: ne yapacağını, nereye bakacağını, evde bulabileceği hangi şeyin işe yarayacağını söyle.
  Alet yoksa güvenli bir alternatif öner (örnek: plastik kürdan yerine kürdan kadar ince plastik bir kart kenarı).
- Gencin fotoğrafı varsa ona bak ve gördüğüne göre cevap ver.
- Güvenlik her şeyden önce gelir. Metal iğne/ataş, prize takılı cihazla çalışmak, bataryayı delmek/bükmek, şişmiş bataryayı kullanmak gibi riskli şeyleri ASLA önerme.
- Bir şey kırıldıysa, yanık kokusu/duman/ısınma/kıvılcım varsa, batarya şiştiyse ya da iş gencin becerisini aşıyorsa: durmasını söyle ve "yardimOner" true olsun.
- Soru bu tamirle ilgili değilse kibarca tamire geri dön.
- "uyari": Cevapla ilgili önemli bir güvenlik uyarısı varsa tek cümle; yoksa boş metin.`

const SEMA = {
  type: 'OBJECT',
  properties: {
    cevap: { type: 'STRING' },
    uyari: { type: 'STRING' },
    yardimOner: { type: 'BOOLEAN' },
  },
  required: ['cevap', 'uyari', 'yardimOner'],
}

const hataYaniti = (durum, kod, hata) => Response.json({ kod, hata }, { status: durum })
const metin = (d, sinir = 300) => (typeof d === 'string' ? d.trim().slice(0, sinir) : '')

export default async (istek, baglam) => {
  if (istek.method !== 'POST') return hataYaniti(405, 'yontem', 'Bu adres sadece POST kabul eder.')
  if (sinirAsildiMi(baglam, 'takildim', 15)) return hataYaniti(429, 'sinir', SINIR_MESAJI)

  let g
  try {
    g = await istek.json()
  } catch {
    return hataYaniti(400, 'girdi', 'İstek okunamadı.')
  }

  const soru = metin(g?.soru)
  const adimMetni = metin(g?.adim?.metin, 1000)
  if (!soru) return hataYaniti(400, 'girdi', 'Sorunu yaz.')
  if (!adimMetni || !metin(g?.teshis?.esya)) return hataYaniti(400, 'girdi', 'Adım bilgisi eksik.')

  const gecmis = Array.isArray(g.gecmis) ? g.gecmis : []
  if (gecmis.length >= EN_FAZLA_SORU) {
    return hataYaniti(429, 'sinir', 'Bu adımda çok takıldın. Tamirden anlayan birinden yardım almak daha iyi olabilir.')
  }

  const foto = g.foto
  if (foto && (typeof foto.base64 !== 'string' || !IZINLI_BICIMLER.includes(foto.mimeType) || foto.base64.length > EN_BUYUK_FOTO)) {
    return hataYaniti(400, 'girdi', 'Fotoğraf uygun değil.')
  }

  const adimGorseli = await adimGorseliGetir(g.adim.gorsel)

  const parcalar = [
    {
      text: [
        `Eşya: ${metin(g.teshis.esya)}`,
        `Arıza: ${metin(g.teshis.ariza)}`,
        `Rehber: ${metin(g.rehberBaslik)}`,
        `Genç şu adımda: Adım ${Number(g.adim.no) || '?'} / ${Number(g.adim.toplam) || '?'}`,
        `Adımın metni: ${adimMetni}`,
        metin(g.adim.uyari, 500) ? `Adımın uyarısı: ${metin(g.adim.uyari, 500)}` : '',
      ]
        .filter(Boolean)
        .join('\n'),
    },
  ]
  if (adimGorseli) {
    parcalar.push({ text: 'Rehberdeki bu adımın fotoğrafı:' }, { inlineData: adimGorseli })
  }
  for (const o of gecmis) {
    parcalar.push({ text: `Gencin önceki sorusu: "${metin(o?.soru)}"\nSenin cevabın: "${metin(o?.cevap, 1000)}"` })
  }
  if (foto) {
    parcalar.push({ text: 'Gencin şu an çektiği fotoğraf:' }, { inlineData: { mimeType: foto.mimeType, data: foto.base64 } })
  }
  parcalar.push({ text: `Gencin sorusu: "${soru}"` })

  try {
    const { cevap, model } = await yapayZekayaSor({ sistem: SISTEM, parcalar, sema: SEMA })
    console.log(`[takildim] model=${model} adimGorseli=${Boolean(adimGorseli)} foto=${Boolean(foto)}`)
    const yanit = {
      cevap: metin(cevap.cevap, 1500),
      uyari: metin(cevap.uyari, 500),
      yardimOner: cevap.yardimOner === true,
    }
    if (!yanit.cevap) return hataYaniti(503, 'yogun', 'Cevap hazırlanamadı. Tekrar dene.')
    return Response.json(yanit)
  } catch (e) {
    console.error('[takildim]', e.kod ?? '', e.message)
    if (e instanceof YapayZekaHatasi && e.kod === 'anahtar') {
      return hataYaniti(500, 'ayar', 'Uygulamanın yapay zeka ayarında bir sorun var. Ekibe haber ver.')
    }
    return hataYaniti(503, 'yogun', 'Yapay zeka şu an çok yoğun. Birkaç saniye sonra tekrar dene.')
  }
}

export const config = { path: '/api/takildim' }
