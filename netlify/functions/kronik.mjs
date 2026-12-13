// POST /api/kronik
// Girdi:  { marka, model, esya?, kategori?, ariza?, aciklama? }
// Çıktı:  { cihaz, arizalar: [{ baslik, belirti, soruSayisi, kaynaklar: [{ baslik, url }] }], uyusan, kaynakSayisi }
//
// Teşhis edilen marka/modelin bilinen (kronik) arızalarını anında internetten tarar:
// açık tamir topluluğundaki gerçek kullanıcı sorularını çeker, yapay zekaya tekrar eden
// arızaları Türkçe özetletir ve gencin arızasının bunlardan biriyle uyuşup uyuşmadığını sorar.
import { yapayZekayaSor, YapayZekaHatasi } from '../lib/yapayZeka.mjs'
import { sinirAsildiMi, SINIR_MESAJI } from '../lib/istekSiniri.mjs'

const ARAMA_ADRESI = 'https://www.ifixit.com/api/2.0/search/'
const ARAMA_SURESI_MS = 6000
const EN_FAZLA_SORU = 24
const EN_FAZLA_ARIZA = 4

// Aynı model tekrar sorulursa (sıcak fonksiyonda) internete yeniden gidilmez
const onbellek = new Map()
const ONBELLEK_SURESI_MS = 6 * 60 * 60 * 1000

const TURKCE_HARF = /[çğıöşüÇĞİÖŞÜ]/
const metin = (d) => (typeof d === 'string' ? d.trim() : '')
const hataYaniti = (durum, kod, hata) => Response.json({ kod, hata }, { status: durum })

const SISTEM = `Sen deneyimli bir tamir ustasısın. Sana bir cihazın marka/modeli ve tamir topluluğunda bu cihaz (ya da aynı seri) hakkında gerçek kullanıcıların sorduğu numaralı sorular verilir.

GÖREV: Soruları arıza türüne göre gruplara ayır.
- Bir arıza anlatan HER soruyu bir gruba koy (örnek: "aniden kapandı, açılmıyor", "ekran karardı", "şarj olmuyor", "menteşe kırıldı", "yeşil ekran").
- Aynı arızayı anlatan sorular aynı gruba girer. Tek soruluk grup da olur.
- Arıza anlatmayan soruları (nasıl sıfırlanır, parça nereden alınır, güncelleme gelmiyor gibi) ve başka türde cihaza ait soruları (kulaklık aranırken hoparlör, radyo gibi) hiçbir gruba koyma.
- Her grup için:
  - "baslik": 2-6 kelimelik sade Türkçe arıza adı (örnek: "Aniden kapanıp açılmama", "Şarjda kırmızı ışık yanıp sönüyor").
  - "belirti": Gencin fark edeceği belirtiyi anlatan tek kısa Türkçe cümle.
  - "sorular": Bu gruptaki soruların numaraları.
- "uyusan": Gencin arızası ya da açıklaması gruplardan biriyle aynı arızaysa o grubun sırası (0'dan başlar), değilse -1.
- Bütün metinlerde Türkçe harfleri (ç, ğ, ı, İ, ö, ş, ü) doğru kullan.`

const SEMA = {
  type: 'OBJECT',
  properties: {
    arizalar: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          baslik: { type: 'STRING', description: 'Türkçe arıza adı; ç, ğ, ı, ö, ş, ü harfleriyle (örnek: "Şarj olmama sorunu")' },
          belirti: { type: 'STRING', description: 'Türkçe tek cümle; ç, ğ, ı, ö, ş, ü harfleriyle' },
          sorular: { type: 'ARRAY', items: { type: 'INTEGER' } },
        },
        required: ['baslik', 'belirti', 'sorular'],
      },
    },
    uyusan: { type: 'INTEGER' },
  },
  required: ['arizalar', 'uyusan'],
}

async function soruAra(sorgu) {
  try {
    const yanit = await fetch(`${ARAMA_ADRESI}${encodeURIComponent(sorgu)}?filter=question&limit=20`, {
      signal: AbortSignal.timeout(ARAMA_SURESI_MS),
      headers: { Accept: 'application/json' },
    })
    if (!yanit.ok) return []
    const veri = await yanit.json()
    return (veri.results ?? [])
      .filter((r) => r.title && r.url)
      .map((r) => ({ baslik: r.title.trim(), url: r.url, ozet: metin(r.raw_text ?? r.text).replace(/\s+/g, ' ').slice(0, 220) }))
  } catch {
    return [] // internet ya da servis sorunu: kronik bilgi olmadan devam edilir
  }
}

/**
 * Arama motoru her kelimeyi aradığı için marka bazen sonucu daraltır ("Apple AirPods" 2 sonuç, "AirPods" 20 sonuç).
 * Bu yüzden model tek başına, marka + model ve marka + seri adı birlikte aranır, sonuçlar birleştirilir.
 */
async function sorulariTopla(marka, model) {
  const yalinModel = model.toLowerCase().startsWith(marka.toLowerCase()) ? model.slice(marka.length).trim() : model
  const sorgular = [
    ...new Set([`${marka} ${yalinModel}`.trim(), yalinModel, `${marka} ${yalinModel.split(/\s+/)[0]}`.trim()].filter((q) => q.length >= 3)),
  ]
  const sonuclar = await Promise.all(sorgular.map(soruAra))
  const gorulen = new Set()
  return sonuclar
    .flat()
    .filter((s) => !gorulen.has(s.url) && gorulen.add(s.url))
    .slice(0, EN_FAZLA_SORU)
}

export default async (istek, baglam) => {
  if (istek.method !== 'POST') return hataYaniti(405, 'yontem', 'Bu adres sadece POST kabul eder.')
  if (sinirAsildiMi(baglam, 'kronik', 10)) return hataYaniti(429, 'sinir', SINIR_MESAJI)

  let girdi
  try {
    girdi = await istek.json()
  } catch {
    return hataYaniti(400, 'girdi', 'İstek okunamadı.')
  }

  const marka = metin(girdi?.marka).slice(0, 60)
  const model = metin(girdi?.model).slice(0, 80)
  if (!marka || /^bilinmiyor$/i.test(marka)) return hataYaniti(400, 'girdi', 'Marka gönderilmedi.')

  const cihaz = [marka, model].filter(Boolean).join(' ')
  const ariza = metin(girdi?.ariza).slice(0, 300)
  const aciklama = metin(girdi?.aciklama).slice(0, 300)
  const anahtar = `${cihaz.toLowerCase()}|${ariza}|${aciklama}`
  const kayit = onbellek.get(anahtar)
  if (kayit && kayit.zaman > Date.now() - ONBELLEK_SURESI_MS) return Response.json(kayit.sonuc)

  const sorular = await sorulariTopla(marka, model)
  const bos = { cihaz, arizalar: [], uyusan: -1, kaynakSayisi: sorular.length }
  if (sorular.length === 0) return Response.json(bos)

  const liste = sorular.map((s, i) => `${i}. ${s.baslik}${s.ozet ? ` — ${s.ozet}` : ''}`).join('\n')
  const parcalar = [
    {
      text:
        `Cihaz: ${cihaz}${girdi?.esya ? ` (${metin(girdi.esya).slice(0, 60)})` : ''}\n` +
        `Gencin arızası (teşhis): ${ariza || 'belirtilmedi'}\n` +
        `Gencin açıklaması: ${aciklama || 'yok'}\n\n` +
        `Tamir topluluğundaki sorular:\n${liste}`,
    },
  ]

  try {
    let { cevap, model: yzModel } = await yapayZekayaSor({ sistem: SISTEM, parcalar, sema: SEMA })
    // Küçük modeller bazen Türkçe harfleri atlıyor ("cizirti"): hiç Türkçe harf yoksa bir kez daha sorulur
    const yazi = (cevap.arizalar ?? []).map((a) => `${a?.baslik ?? ''} ${a?.belirti ?? ''}`).join(' ')
    if (yazi.length > 20 && !TURKCE_HARF.test(yazi)) {
      try {
        const ikinci = await yapayZekayaSor({ sistem: SISTEM, parcalar, sema: SEMA })
        const yazi2 = (ikinci.cevap.arizalar ?? []).map((a) => `${a?.baslik ?? ''} ${a?.belirti ?? ''}`).join(' ')
        if (TURKCE_HARF.test(yazi2)) ({ cevap, model: yzModel } = ikinci)
      } catch {
        // ikinci deneme olmazsa ilk cevap kullanılır
      }
    }
    const hamUyusan = Number.isInteger(cevap.uyusan) ? cevap.uyusan : -1
    const adaylar = (Array.isArray(cevap.arizalar) ? cevap.arizalar : [])
      .map((a, sira) => ({
        sira,
        baslik: metin(a?.baslik),
        belirti: metin(a?.belirti),
        soruSayisi: new Set((a?.sorular ?? []).filter((n) => Number.isInteger(n) && sorular[n])).size,
        kaynaklar: [...new Set((a?.sorular ?? []).filter((n) => Number.isInteger(n) && sorular[n]))]
          .slice(0, 3)
          .map((n) => ({ baslik: sorular[n].baslik, url: sorular[n].url })),
      }))
      .filter((a) => a.baslik && a.kaynaklar.length > 0) // kaynağı olmayan madde gösterilmez
      // En çok soruda geçen (en kronik) arıza önce gelir
      .sort((x, y) => y.soruSayisi - x.soruSayisi)
      .slice(0, EN_FAZLA_ARIZA)
    const uyusan = adaylar.findIndex((a) => a.sira === hamUyusan)
    const arizalar = adaylar.map(({ sira, ...a }) => a) // soruSayisi ekranda "N kişi sordu" diye gösterilir
    const sonuc = { cihaz, arizalar, uyusan, kaynakSayisi: sorular.length }
    onbellek.set(anahtar, { zaman: Date.now(), sonuc })
    console.log(`[kronik] model=${yzModel} soru=${sorular.length} ariza=${arizalar.length} uyusan=${uyusan}`)
    return Response.json(sonuc)
  } catch (e) {
    console.error('[kronik]', e.kod ?? '', e.message)
    if (e instanceof YapayZekaHatasi && e.kod === 'anahtar') {
      return hataYaniti(500, 'ayar', 'Uygulamanın yapay zeka ayarında bir sorun var. Ekibe haber ver.')
    }
    return hataYaniti(503, 'yogun', 'Kronik arızalar şu an taranamadı.')
  }
}

export const config = { path: '/api/kronik' }
