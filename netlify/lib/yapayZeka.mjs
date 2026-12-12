// Yapay zeka servisine (Google Gemini) bağlanan TEK yer.
// Başka bir servise geçmek gerekirse sadece bu dosya değişir.
//
// - Anahtar sadece sunucuda, ortam değişkeninden okunur.
// - Ücretsiz planda her modelin AYRI ve küçük bir günlük hakkı var (örnek: gemini-3.5-flash günde 20 istek).
//   Bu yüzden sırayla birkaç model denenir: biri dolmuş, yoğun ya da yavaşsa sıradakine geçilir.
// - Günlük hakkı dolan model, hak yenilenene kadar hiç denenmez (zaman kaybı olmasın).
// - Netlify fonksiyon sınırı 60 sn; genç uzun beklemesin diye toplam süre 20 sn ile sınırlı.

const VARSAYILAN_MODELLER = [
  'gemini-3.5-flash',
  'gemini-3-flash-preview',
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
  'gemini-flash-lite-latest',
]
const TOPLAM_SURE_MS = 20000
const MODEL_BASINA_SURE_MS = 10000
const GECICI_HATALAR = new Set([429, 500, 502, 503, 504])

// Günlük hakkı dolan modeller: model adı -> tekrar denenebileceği zaman (ms)
const dolanModeller = new Map()

export class YapayZekaHatasi extends Error {
  constructor(kod, mesaj) {
    super(mesaj)
    this.kod = kod // 'anahtar' | 'yogun' | 'gecersiz-cevap' | 'genel'
  }
}

function modelListesi() {
  const secilen = process.env.GEMINI_MODEL?.trim()
  const liste = secilen ? [secilen, ...VARSAYILAN_MODELLER.filter((m) => m !== secilen)] : VARSAYILAN_MODELLER
  const simdi = Date.now()
  const uygun = liste.filter((m) => !(dolanModeller.get(m) > simdi))
  return uygun.length ? uygun : liste
}

// 429 cevabında "şu kadar sonra tekrar dene" süresi 1 dakikadan uzunsa model günlük hakkını bitirmiştir.
function hakDolduysaKaydet(model, govde) {
  const saniye = Number(govde.match(/"retryDelay":\s*"(\d+)/)?.[1])
  if (saniye > 60) dolanModeller.set(model, Date.now() + saniye * 1000)
}

/**
 * Yapay zekaya sorar ve şemaya uygun JSON cevabı döndürür.
 * @param {object} p
 * @param {string} p.sistem   Yapay zekanın rolü ve kuralları
 * @param {Array}  p.parcalar Gemini "parts" dizisi: { text } ya da { inlineData: { mimeType, data } }
 * @param {object} p.sema     Cevabın şeması (Gemini responseSchema biçimi)
 */
export async function yapayZekayaSor({ sistem, parcalar, sema }) {
  const anahtar = process.env.GEMINI_API_KEY?.trim()
  if (!anahtar) throw new YapayZekaHatasi('anahtar', 'Yapay zeka anahtarı tanımlı değil.')

  const bitis = Date.now() + TOPLAM_SURE_MS
  let sonHata = null

  for (const model of modelListesi()) {
    const kalan = bitis - Date.now()
    if (kalan < 1500) break

    try {
      const yanit = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: 'POST',
          headers: { 'x-goog-api-key': anahtar, 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(Math.min(MODEL_BASINA_SURE_MS, kalan)),
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: sistem }] },
            contents: [{ role: 'user', parts: parcalar }],
            generationConfig: {
              responseMimeType: 'application/json',
              responseSchema: sema,
              temperature: 0.2,
              thinkingConfig: { thinkingLevel: 'minimal' },
            },
          }),
        },
      )

      if (!yanit.ok) {
        const govde = await yanit.text()
        if ((yanit.status === 400 || yanit.status === 403) && /API[_ ]key|API_KEY_INVALID|PERMISSION_DENIED/i.test(govde)) {
          throw new YapayZekaHatasi('anahtar', 'Yapay zeka anahtarı geçersiz.')
        }
        if (yanit.status === 429) hakDolduysaKaydet(model, govde)
        console.warn(`[yapayZeka] ${model}: ${yanit.status}`)
        sonHata = new YapayZekaHatasi(GECICI_HATALAR.has(yanit.status) ? 'yogun' : 'genel', `${model}: ${yanit.status}`)
        continue
      }

      const veri = await yanit.json()
      const metin = veri.candidates?.[0]?.content?.parts
        ?.filter((p) => !p.thought)
        .map((p) => p.text ?? '')
        .join('')
      if (!metin) {
        sonHata = new YapayZekaHatasi('gecersiz-cevap', `${model}: boş cevap`)
        continue
      }
      try {
        return { cevap: JSON.parse(metin), model }
      } catch {
        sonHata = new YapayZekaHatasi('gecersiz-cevap', `${model}: JSON okunamadı`)
        continue
      }
    } catch (e) {
      if (e instanceof YapayZekaHatasi && e.kod === 'anahtar') throw e
      // Süre aşımı ya da bağlantı hatası: sıradaki modeli dene
      console.warn(`[yapayZeka] ${model}: ${e.name === 'TimeoutError' ? 'süre aşıldı' : e.message}`)
      sonHata = new YapayZekaHatasi('yogun', `${model}: ${e.name === 'TimeoutError' ? 'süre aşıldı' : e.message}`)
    }
  }

  throw sonHata ?? new YapayZekaHatasi('yogun', 'Yapay zeka şu an cevap veremedi.')
}
