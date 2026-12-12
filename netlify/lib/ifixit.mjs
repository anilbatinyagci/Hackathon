// iFixit'ten tamir rehberi arama ve okuma.
// iFixit rehberleri CC BY-NC-SA 3.0 lisanslıdır: kaynak (başlık, yazar, bağlantı) her zaman gösterilmeli,
// ticari kullanım yok.

const API = 'https://www.ifixit.com/api/2.0'
const ISTEK_SURESI_MS = 5000
const EN_FAZLA_ADIM = 20
const ADIM_METNI_SINIRI = 4000 // bir rehberden yapay zekaya gönderilen en fazla karakter

async function getir(yol) {
  const yanit = await fetch(`${API}${yol}`, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(ISTEK_SURESI_MS),
  })
  if (!yanit.ok) throw new Error(`iFixit ${yanit.status}`)
  return yanit.json()
}

const kelimeler = (metin) =>
  metin
    .toLowerCase()
    .replace(/'s\b/g, '')
    .split(/[^a-z0-9]+/)
    .filter((k) => k.length > 1)

// "clean", "cleaning" ve "cleaner" aynı sayılsın diye kelimenin ilk 4 harfi kullanılır
const kok = (k) => k.slice(0, 4)

// iFixit araması uzun ifadelerde sonuç vermiyor; 2 ve 3 kelimelik parçalarla da aranır.
function aramaIfadeleri(terim) {
  const k = kelimeler(terim)
  const ifadeler = new Set([k.join(' ')])
  for (const boy of [3, 2]) {
    for (let i = 0; i + boy <= k.length; i++) ifadeler.add(k.slice(i, i + boy).join(' '))
  }
  return [...ifadeler].filter(Boolean).slice(0, 8)
}

/**
 * Arama terimine en uygun en fazla `adet` rehberi, adımlarıyla birlikte döndürür.
 * iFixit'e ulaşılamazsa boş liste döner (çağıran taraf yapay zeka rehberine geçer).
 */
export async function rehberAdaylari(terim, adet = 3) {
  const aranan = new Set(kelimeler(terim).map(kok))
  const bulunan = new Map() // guideid -> { baslik, puan }

  const sonuclar = await Promise.allSettled(
    aramaIfadeleri(terim).map((ifade) => getir(`/search/${encodeURIComponent(ifade)}?filter=guide&limit=10`)),
  )
  for (const s of sonuclar) {
    if (s.status !== 'fulfilled') continue
    for (const r of s.value.results ?? []) {
      if (!r.guideid || (r.locale && r.locale !== 'en')) continue
      const ortak = new Set(kelimeler(r.title).map(kok).filter((k) => aranan.has(k))).size
      const onceki = bulunan.get(r.guideid)
      // Çok aramada çıkan ve terimle çok kelimesi ortak olan rehber öne geçer
      bulunan.set(r.guideid, { baslik: r.title, puan: (onceki?.puan ?? ortak * 10) + 1 })
    }
  }

  const enIyiler = [...bulunan.entries()].sort((a, b) => b[1].puan - a[1].puan).slice(0, adet)
  const rehberler = await Promise.allSettled(enIyiler.map(([id]) => getir(`/guides/${id}`)))
  return rehberler.filter((r) => r.status === 'fulfilled').map((r) => rehberiSadelestir(r.value))
}

const UYARI_ISARETLERI = { red: 'DİKKAT', icon_caution: 'DİKKAT', icon_note: 'NOT', icon_reminder: 'NOT' }

function rehberiSadelestir(g) {
  const adimlar = (g.steps ?? []).slice(0, EN_FAZLA_ADIM).map((adim, i) => {
    const gorsel = adim.media?.type === 'image' ? adim.media.data?.[0] : null
    const satirlar = (adim.lines ?? [])
      .map((l) => (UYARI_ISARETLERI[l.bullet] ? `[${UYARI_ISARETLERI[l.bullet]}] ` : '') + (l.text_raw ?? '').trim())
      .filter(Boolean)
    return {
      no: i + 1,
      metin: [adim.title, ...satirlar].filter(Boolean).join('\n'),
      gorsel: gorsel?.standard ?? gorsel?.medium ?? null,
    }
  })

  return {
    id: g.guideid,
    baslik: g.title,
    url: g.url,
    yazar: g.author?.username ?? 'iFixit',
    sure: g.time_required ?? '',
    zorluk: g.difficulty ?? '',
    aletler: (g.tools ?? []).map((t) => t.text).filter(Boolean),
    adimlar,
  }
}

const IFIXIT_GORSEL = 'https://guide-images.cdn.ifixit.com/'
const EN_BUYUK_GORSEL_BAYT = 1_500_000

/**
 * iFixit adım fotoğrafını yapay zekaya gönderilecek şekilde indirir.
 * Sadece iFixit'in görsel sunucusundan indirilir (başka adreslere istek atılmaz). Olmazsa null.
 */
export async function adimGorseliGetir(url) {
  if (typeof url !== 'string' || !url.startsWith(IFIXIT_GORSEL)) return null
  try {
    const yanit = await fetch(url, { signal: AbortSignal.timeout(3000) })
    const tur = yanit.headers.get('content-type') ?? ''
    if (!yanit.ok || !/^image\/(jpeg|png|webp)/.test(tur)) return null
    const veri = Buffer.from(await yanit.arrayBuffer())
    if (veri.length > EN_BUYUK_GORSEL_BAYT) return null
    return { mimeType: tur.split(';')[0], data: veri.toString('base64') }
  } catch {
    return null
  }
}

/** Rehberi yapay zekaya gönderilecek düz metne çevirir. */
export function rehberMetni(r, sira) {
  let metin = `### Rehber ${sira}: ${r.baslik}\nSüre: ${r.sure} · Zorluk: ${r.zorluk} · Aletler: ${r.aletler.join(', ')}\n`
  for (const a of r.adimlar) {
    const satir = `Adım ${a.no}: ${a.metin.replace(/\n/g, ' / ')}\n`
    if (metin.length + satir.length > ADIM_METNI_SINIRI) break
    metin += satir
  }
  return metin
}
