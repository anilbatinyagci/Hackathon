// Tamir kayıtları tarayıcıda saklanır. Teşhis ve rehber ekranları kayıt yazar,
// etki paneli okur. Kaydın şekli: docs/SOZLESMELER.md, 7. bölüm.

const ANAHTAR = 'onar.tamirKayitlari'
const SONUCLAR = ['onarildi', 'yardim-istendi']

export function tamirKayitlariniGetir() {
  try {
    const kayitlar = JSON.parse(localStorage.getItem(ANAHTAR) ?? '[]')
    return Array.isArray(kayitlar) ? kayitlar : []
  } catch {
    return []
  }
}

/** Teşhisten gelen tasarruf: yenisinin fiyatı eksi tamir maliyeti. Bilinmiyorsa null. */
export function teshisTasarrufu(teshis) {
  const fark = Number(teshis?.yeniFiyatiTL) - (Number(teshis?.tahminiTamirMaliyetiTL) || 0)
  return Number.isFinite(fark) && fark > 0 ? Math.round(fark) : null
}

/** Kaydın tasarrufu: teşhisteki değer varsa o, yoksa kategorinin yeni fiyatı. */
export function kayitTasarrufu(kayit, katsayi) {
  const t = Number(kayit?.tasarrufTL)
  return Number.isFinite(t) && t >= 0 ? t : Number(katsayi?.yeniFiyatiTL) || 0
}

export function tamirKaydet({ kategori, esya, sonuc, tasarrufTL }) {
  if (!SONUCLAR.includes(sonuc)) {
    throw new Error(`Geçersiz tamir sonucu: ${sonuc}`)
  }
  const kayit = {
    id: `k-${Date.now()}`,
    tarih: new Date().toISOString(),
    kategori,
    esya,
    sonuc,
  }
  if (Number.isFinite(tasarrufTL) && tasarrufTL >= 0) kayit.tasarrufTL = tasarrufTL
  localStorage.setItem(ANAHTAR, JSON.stringify([...tamirKayitlariniGetir(), kayit]))
  return kayit
}
