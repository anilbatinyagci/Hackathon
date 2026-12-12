// Yapay zeka servisine (Google Gemini) bağlanan TEK yer.
// Başka bir servise geçmek gerekirse sadece bu dosya değişir.
//
// - Anahtar sadece sunucuda, ortam değişkeninden okunur.
// - Netlify fonksiyonları yaklaşık 10 saniyede kesildiği için toplam süre sınırlı.
// - Ana model yoğun ya da yavaşsa sıradaki modele geçilir.

const VARSAYILAN_MODELLER = ['gemini-3.5-flash', 'gemini-3.5-flash-lite']
const TOPLAM_SURE_MS = 9000
const MODEL_BASINA_SURE_MS = 6000
const GECICI_HATALAR = new Set([429, 500, 502, 503, 504])

export class YapayZekaHatasi extends Error {
  constructor(kod, mesaj) {
    super(mesaj)
    this.kod = kod // 'anahtar' | 'yogun' | 'gecersiz-cevap' | 'genel'
  }
}

function modelListesi() {
  const secilen = process.env.GEMINI_MODEL?.trim()
  return secilen ? [secilen, ...VARSAYILAN_MODELLER.filter((m) => m !== secilen)] : VARSAYILAN_MODELLER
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
              ...(model.includes('lite') ? {} : { thinkingConfig: { thinkingLevel: 'minimal' } }),
            },
          }),
        },
      )

      if (yanit.status === 400 || yanit.status === 401 || yanit.status === 403) {
        const govde = await yanit.text()
        if (/API key|PERMISSION|UNAUTHENTICATED/i.test(govde)) {
          throw new YapayZekaHatasi('anahtar', 'Yapay zeka anahtarı geçersiz.')
        }
        throw new YapayZekaHatasi('genel', `Yapay zeka isteği reddetti (${yanit.status}).`)
      }
      if (!yanit.ok) {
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
      if (e instanceof YapayZekaHatasi && e.kod === 'genel') throw e
      // Süre aşımı ya da bağlantı hatası: sıradaki modeli dene
      sonHata = new YapayZekaHatasi('yogun', `${model}: ${e.name === 'TimeoutError' ? 'süre aşıldı' : e.message}`)
    }
  }

  throw sonHata ?? new YapayZekaHatasi('yogun', 'Yapay zeka şu an cevap veremedi.')
}
