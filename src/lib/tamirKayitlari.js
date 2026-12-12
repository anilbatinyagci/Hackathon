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

export function tamirKaydet({ kategori, esya, sonuc }) {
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
  localStorage.setItem(ANAHTAR, JSON.stringify([...tamirKayitlariniGetir(), kayit]))
  return kayit
}
