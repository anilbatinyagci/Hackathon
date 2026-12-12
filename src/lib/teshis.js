// Teşhis isteği ve son teşhisin saklanması.
// Son teşhis, rehber ve yardım ekranlarının okuyabilmesi için tarayıcı oturumunda tutulur.
import { apiPost } from './api.js'

const SON_TESHIS = 'onar.sonTeshis'
const ONBELLEK = 'onar.teshisOnbellek'
const ONBELLEK_SINIRI = 12

// Aynı fotoğraf, açıklama ve cevaplar tekrar gönderilirse yapay zekaya yeniden sorulmaz
// (ücretsiz planın kullanım hakkını korur, "geri" dönünce bekletmez).
function ozet(metin) {
  let h = 2166136261
  for (let i = 0; i < metin.length; i++) {
    h ^= metin.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return (h >>> 0).toString(36) + metin.length.toString(36)
}

function onbellekOku() {
  try {
    return JSON.parse(sessionStorage.getItem(ONBELLEK) ?? '{}')
  } catch {
    return {}
  }
}

/**
 * @param {{base64: string, mimeType: string}} fotograf
 * @param {string} aciklama
 * @param {Array<{soru: string, cevap: string, gorsel?: {base64: string, mimeType: string}}>} gecmis
 *        Önceki soruların cevapları (yakın fotoğraf istenmişse gorsel ile)
 * @param {Array<{baslik: string, belirti: string}>} [kronik] Bu modelin bilinen kronik arızaları (kronikTara)
 * @param {{kategori: string, marka?: string, model?: string, esya?: string} | null} [urun]
 *        Gencin elle girdiği eşya (yapay zekanın tanıdığı eşya yanlışsa). Verilirse sunucu bunu esas alır.
 * @returns Teşhis sonucu + soru (sorulacak soru yoksa null). docs/SOZLESMELER.md 6. bölüm.
 */
export async function teshisIste(fotograf, aciklama, gecmis = [], kronik = [], urun = null) {
  const istek = {
    gorsel: { base64: fotograf.base64, mimeType: fotograf.mimeType },
    aciklama: aciklama.trim(),
    gecmis: gecmis.map(({ soru, cevap, gorsel }) =>
      gorsel ? { soru, cevap, gorsel: { base64: gorsel.base64, mimeType: gorsel.mimeType } } : { soru, cevap },
    ),
    ...(kronik.length > 0 && { kronik: kronik.map(({ baslik, belirti }) => ({ baslik, belirti })) }),
    ...(urun && { urun }),
  }
  const anahtar = ozet(JSON.stringify(istek))
  const onbellek = onbellekOku()
  if (onbellek[anahtar]) return onbellek[anahtar]

  const sonuc = await apiPost('teshis', istek)

  try {
    const yeni = Object.fromEntries([...Object.entries(onbellek).slice(-(ONBELLEK_SINIRI - 1)), [anahtar, sonuc]])
    sessionStorage.setItem(ONBELLEK, JSON.stringify(yeni))
  } catch {
    // Tarayıcı depolaması doluysa önbellek atlanır
  }
  return sonuc
}

/** Son teşhisi kaydeder. sonuc'tan "soru" çıkarılır; null verilirse silinir. */
export function sonTeshisiKaydet(sonuc) {
  if (!sonuc) {
    sessionStorage.removeItem(SON_TESHIS)
    return
  }
  const teshis = { ...sonuc }
  delete teshis.soru
  sessionStorage.setItem(SON_TESHIS, JSON.stringify(teshis))
}

/**
 * Eşyanın ekranda gösterilecek adı: marka ve model biliniyorsa "Apple Watch Series 9",
 * sadece marka biliniyorsa "Xiaomi akıllı saat", hiçbiri yoksa "Akıllı saat".
 */
export function esyaAdi(teshis) {
  if (!teshis) return ''
  const esya = teshis.esya ?? ''
  const marka = teshis.marka && teshis.marka !== 'Bilinmiyor' ? teshis.marka.trim() : ''
  const model = teshis.model?.trim() ?? ''
  if (!marka) return model || esya
  if (!model) return esya ? `${marka} ${esya.toLocaleLowerCase('tr-TR')}` : marka
  return model.toLocaleLowerCase('tr-TR').startsWith(marka.toLocaleLowerCase('tr-TR')) ? model : `${marka} ${model}`
}

export function sonTeshisiGetir() {
  try {
    return JSON.parse(sessionStorage.getItem(SON_TESHIS) ?? 'null')
  } catch {
    return null
  }
}
