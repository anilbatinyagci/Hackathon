// Tarayıcıdan sunucu fonksiyonlarına istek atmak için tek giriş noktası.
// Yapay zeka anahtarı tarayıcıya hiç gelmez; bütün yapay zeka istekleri
// /api/... adresleri üzerinden sunucuda yapılır.

export class ApiHatasi extends Error {
  constructor(mesaj, kod) {
    super(mesaj)
    this.kod = kod
  }
}

async function isle(yanit) {
  let veri = null
  try {
    veri = await yanit.json()
  } catch {
    // Sunucu JSON dışı bir şey döndürdü
  }
  if (!yanit.ok) {
    // Netlify'ın istek sınırı JSON döndürmez: Türkçe mesajı burada veriyoruz
    if (yanit.status === 429 && !veri?.hata) {
      throw new ApiHatasi('Çok kısa sürede çok fazla istek geldi. Bir dakika bekleyip tekrar dene.', 'sinir')
    }
    throw new ApiHatasi(veri?.hata ?? `Sunucuya ulaşılamadı (${yanit.status}). Tekrar dene.`, veri?.kod)
  }
  return veri
}

export async function apiGet(yol) {
  try {
    return await isle(await fetch(`/api/${yol}`))
  } catch (e) {
    if (e instanceof ApiHatasi) throw e
    throw new ApiHatasi('İnternet bağlantını kontrol et ve tekrar dene.', 'baglanti')
  }
}

export async function apiPost(yol, veri) {
  try {
    return await isle(
      await fetch(`/api/${yol}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(veri),
      }),
    )
  } catch (e) {
    if (e instanceof ApiHatasi) throw e
    throw new ApiHatasi('İnternet bağlantını kontrol et ve tekrar dene.', 'baglanti')
  }
}
