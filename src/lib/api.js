// Tarayıcıdan sunucu fonksiyonlarına istek atmak için tek giriş noktası.
// Yapay zeka anahtarı tarayıcıya hiç gelmez; bütün yapay zeka istekleri
// /api/... adresleri üzerinden sunucuda yapılır.

export async function apiGet(yol) {
  const yanit = await fetch(`/api/${yol}`)
  if (!yanit.ok) throw new Error(`Sunucu hatası (${yanit.status})`)
  return yanit.json()
}

export async function apiPost(yol, veri) {
  const yanit = await fetch(`/api/${yol}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(veri),
  })
  if (!yanit.ok) throw new Error(`Sunucu hatası (${yanit.status})`)
  return yanit.json()
}
