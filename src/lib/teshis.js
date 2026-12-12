// Teşhis isteği ve son teşhisin saklanması.
// Son teşhis, rehber ve yardım ekranlarının okuyabilmesi için tarayıcı oturumunda tutulur.
import { apiPost } from './api.js'

const SON_TESHIS = 'onar.sonTeshis'
const ONBELLEK = 'onar.teshisOnbellek'

// Aynı fotoğraf ve açıklama tekrar gönderilirse yapay zekaya yeniden sorulmaz
// (ücretsiz planın kullanım hakkını korur).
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

export async function teshisIste(fotograf, aciklama) {
  const anahtar = ozet(fotograf.base64 + '|' + aciklama.trim())
  const onbellek = onbellekOku()
  if (onbellek[anahtar]) return onbellek[anahtar]

  const sonuc = await apiPost('teshis', {
    gorsel: { base64: fotograf.base64, mimeType: fotograf.mimeType },
    aciklama: aciklama.trim(),
  })

  try {
    // Önbellekte en fazla son 5 teşhis tutulur
    const yeni = Object.fromEntries([...Object.entries(onbellek).slice(-4), [anahtar, sonuc]])
    sessionStorage.setItem(ONBELLEK, JSON.stringify(yeni))
  } catch {
    // Tarayıcı depolaması doluysa önbellek atlanır
  }
  return sonuc
}

export function sonTeshisiKaydet(sonuc) {
  sessionStorage.setItem(SON_TESHIS, JSON.stringify(sonuc))
}

export function sonTeshisiGetir() {
  try {
    return JSON.parse(sessionStorage.getItem(SON_TESHIS) ?? 'null')
  } catch {
    return null
  }
}
