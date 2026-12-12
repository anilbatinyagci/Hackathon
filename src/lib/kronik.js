// Teşhis edilen marka/modelin kronik arızalarını tarama (/api/kronik).
// Aynı model ve arıza için oturum boyunca bir kez taranır.
import { apiPost } from './api.js'

const ONBELLEK = 'onar.kronikOnbellek'

const markaBiliniyor = (t) => Boolean(t?.marka && t.marka !== 'Bilinmiyor' && t.fotografUygun !== false)

function oku() {
  try {
    return JSON.parse(sessionStorage.getItem(ONBELLEK) ?? '{}')
  } catch {
    return {}
  }
}

/**
 * @param {object} teshis  Teşhis sonucu (marka, model, esya, kategori, ariza)
 * @param {string} aciklama Gencin açıklaması
 * @returns {Promise<null | {cihaz, arizalar: Array<{baslik, belirti, soruSayisi, kaynaklar}>, uyusan, kaynakSayisi}>}
 *          Marka bilinmiyorsa null. Tarama başarısız olursa hata fırlatır.
 */
export async function kronikTara(teshis, aciklama = '') {
  if (!markaBiliniyor(teshis)) return null
  const istek = {
    marka: teshis.marka,
    model: teshis.model ?? '',
    esya: teshis.esya,
    kategori: teshis.kategori,
    ariza: teshis.ariza ?? '',
    aciklama: aciklama.trim(),
  }
  const anahtar = `${istek.marka}|${istek.model}|${istek.ariza}`.toLocaleLowerCase('tr-TR')
  const onbellek = oku()
  if (onbellek[anahtar]) return onbellek[anahtar]
  const sonuc = await apiPost('kronik', istek)
  try {
    sessionStorage.setItem(ONBELLEK, JSON.stringify({ ...onbellek, [anahtar]: sonuc }))
  } catch {
    // depolama doluysa önbellek atlanır
  }
  return sonuc
}
