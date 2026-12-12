// Tamir rehberi isteği. Aynı teşhis için rehber tekrar istenmez (oturum boyunca saklanır),
// gencin kaldığı adım da saklanır: başka ekrana gidip dönünce aynı adımdan devam eder.
import { apiPost } from './api.js'

const REHBER = 'onar.rehber'
const ADIM = 'onar.rehberAdim'

const teshisAnahtari = (t) => JSON.stringify([t.esya, t.ariza, t.zorluk, t.rehberAramaTerimi])

function oku(anahtar) {
  try {
    return JSON.parse(sessionStorage.getItem(anahtar) ?? 'null')
  } catch {
    return null
  }
}

/** Bu teşhis için daha önce hazırlanmış rehber (yoksa null). */
export function kayitliRehber(teshis) {
  const kayit = oku(REHBER)
  return kayit?.anahtar === teshisAnahtari(teshis) ? kayit.rehber : null
}

export async function rehberIste(teshis) {
  const kayitli = kayitliRehber(teshis)
  if (kayitli) return kayitli

  const rehber = await apiPost('rehber', teshis)
  try {
    sessionStorage.setItem(REHBER, JSON.stringify({ anahtar: teshisAnahtari(teshis), rehber }))
    sessionStorage.removeItem(ADIM)
  } catch {
    // Depolama doluysa saklanmaz
  }
  return rehber
}

/** Kaldığı adım: -1 = özet ekranı, 0.. = adım sırası, "bitti" = tamir tamamlandı */
export function kayitliAdim(teshis) {
  const kayit = oku(ADIM)
  return kayit?.anahtar === teshisAnahtari(teshis) ? kayit.adim : -1
}

/**
 * Rehberin bir adımında takılan gencin sorusunu sorar (G-10).
 * @returns {Promise<{cevap: string, uyari: string, yardimOner: boolean}>}
 */
export function takildimSor({ teshis, rehber, adimSirasi, soru, gecmis, foto }) {
  const adim = rehber.adimlar[adimSirasi]
  return apiPost('takildim', {
    teshis: { esya: teshis.esya, ariza: teshis.ariza },
    rehberBaslik: rehber.baslik,
    adim: { no: adimSirasi + 1, toplam: rehber.adimlar.length, metin: adim.metin, uyari: adim.uyari, gorsel: adim.gorsel },
    soru,
    gecmis: gecmis.map(({ soru: s, cevap }) => ({ soru: s, cevap })),
    ...(foto && { foto: { base64: foto.base64, mimeType: foto.mimeType } }),
  })
}

export function adimKaydet(teshis, adim) {
  sessionStorage.setItem(ADIM, JSON.stringify({ anahtar: teshisAnahtari(teshis), adim }))
}
