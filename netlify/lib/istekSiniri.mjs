// IP başına basit istek sınırı (yapay zeka kotasını kötüye kullanıma karşı korur).
// Netlify'ın kendi sınırı (config.rateLimit) ücretsiz planda en fazla 2 fonksiyona konabildiği için
// teşhis ve rehber orada sınırlanır; takıldım ve kronik bu dosyayla sınırlanır.
// Sayaç sunucunun belleğinde tutulur: aynı sunucu örneği çalıştığı sürece geçerlidir.

const PENCERE_MS = 60_000
const kayitlar = new Map() // anahtar -> zaman damgaları

/** Sınır aşıldıysa true döner. */
export function sinirAsildiMi(baglam, ad, enFazla) {
  const ip = baglam?.ip ?? 'bilinmiyor'
  const anahtar = `${ad}:${ip}`
  const simdi = Date.now()
  const liste = (kayitlar.get(anahtar) ?? []).filter((t) => simdi - t < PENCERE_MS)
  if (liste.length >= enFazla) {
    kayitlar.set(anahtar, liste)
    return true
  }
  liste.push(simdi)
  kayitlar.set(anahtar, liste)
  if (kayitlar.size > 5000) {
    for (const [k, v] of kayitlar) if (!v.some((t) => simdi - t < PENCERE_MS)) kayitlar.delete(k)
  }
  return false
}

export const SINIR_MESAJI = 'Çok kısa sürede çok fazla istek geldi. Bir dakika bekleyip tekrar dene.'
