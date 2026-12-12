// "En yakın yere götür": gencin konumuna göre en yakın tamir yerini seçer ve Google Haritalar bağlantısı üretir.
// Haritalar'ın bağlantı adresleri kullanılır; anahtar ya da ücret gerekmez.
// Gencin konumu hiçbir bağlantıya ya da sunucuya yazılmaz: mesafe telefonda hesaplanır.
import bulusmalarVerisi from '../data/bulusmalar.json'

// Bu mesafenin içindeki tamir buluşmasına yol tarifi verilir; daha uzaksa haritada çevredeki tamirciler açılır
export const YAKIN_KM = 25

// Haritada aranacak tamirci türü ve ekranda görünen adı (eşyanın kategorisine göre)
const HARITA_ARAMALARI = {
  telefon: ['telefon tamircisi', 'telefon tamircilerini'],
  bilgisayar: ['bilgisayar tamircisi', 'bilgisayar tamircilerini'],
  kulaklik: ['kulaklık tamiri', 'kulaklık tamircilerini'],
  'sarj-kablosu': ['telefon tamircisi', 'telefon tamircilerini'],
  'sarj-adaptoru': ['elektronik tamircisi', 'elektronik tamircilerini'],
  'beyaz-esya': ['beyaz eşya servisi', 'beyaz eşya servislerini'],
  'ev-aleti': ['elektrikli ev aletleri tamiri', 'ev aleti tamircilerini'],
  tesisat: ['tesisatçı', 'tesisatçıları'],
  elektrik: ['elektrikçi', 'elektrikçileri'],
  mobilya: ['mobilya tamiri', 'mobilya tamircilerini'],
  giyim: ['terzi', 'terzi ve kunduracıları'],
  bisiklet: ['bisiklet tamircisi', 'bisiklet tamircilerini'],
  scooter: ['elektrikli scooter tamiri', 'scooter tamircilerini'],
  diger: ['tamirci', 'tamircileri'],
}

/** [haritada aranan, ekranda görünen] örnek: ['telefon tamircisi', 'telefon tamircilerini'] */
export const haritaAramasi = (kategori) => HARITA_ARAMALARI[kategori] ?? HARITA_ARAMALARI.diger

/** Google Haritalar'da çevredeki tamircileri arar; harita açıldığı cihazın konumunu kullanır. */
export function haritaAramaUrl(kategori) {
  const [arama] = haritaAramasi(kategori)
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(arama)}`
}

const gecerliKonum = (k) => k && Number.isFinite(k.lat) && Number.isFinite(k.lng)

/** Gidilecek yere yol tarifi (başlangıç: cihazın kendi konumu). */
export function yolTarifiUrl(konum) {
  if (!gecerliKonum(konum)) return null
  return `https://www.google.com/maps/dir/?api=1&destination=${konum.lat},${konum.lng}`
}

export function uzaklikKm(a, b) {
  if (!gecerliKonum(a) || !gecerliKonum(b)) return null
  const rad = Math.PI / 180
  const dLat = (b.lat - a.lat) * rad
  const dLng = (b.lng - a.lng) * rad
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2
  return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h))
}

export function mesafeMetni(km) {
  if (km == null) return ''
  if (km < 1) return `${Math.max(50, Math.round((km * 1000) / 50) * 50)} m`
  return `${km.toLocaleString('tr-TR', { maximumFractionDigits: km < 10 ? 1 : 0 })} km`
}

/** Tarayıcıdan konum ister. İzin yoksa ya da alınamazsa null döner (hata fırlatmaz). */
export function konumAl() {
  return new Promise((coz) => {
    if (!('geolocation' in navigator)) return coz(null)
    navigator.geolocation.getCurrentPosition(
      (p) => coz({ lat: p.coords.latitude, lng: p.coords.longitude }),
      () => coz(null),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 },
    )
  })
}

/**
 * Gidilecek yeri seçer.
 * - "usta" gerektiren iş: gönüllü buluşma yerine haritada çevredeki (garantili) tamirciler
 * - konum yoksa: haritada çevredeki tamirciler (harita cihazın konumunu kullanır)
 * - YAKIN_KM içinde tamir buluşması varsa: ona yol tarifi
 * - yoksa: haritada çevredeki tamirciler
 * @returns {{ tur: 'bulusma', bulusma, km, url } | { tur: 'harita', neden: 'usta'|'konum-yok'|'uzak', enYakinKm?, url }}
 */
export function enYakinSec({ konum, kategori, zorluk, bulusmalar = bulusmalarVerisi }) {
  const harita = (neden, ek = {}) => ({ tur: 'harita', neden, url: haritaAramaUrl(kategori), ...ek })
  if (zorluk === 'usta') return harita('usta')
  if (!gecerliKonum(konum)) return harita('konum-yok')

  const adaylar = (Array.isArray(bulusmalar) ? bulusmalar : [])
    .map((b) => ({ bulusma: b, km: uzaklikKm(konum, b.konum) }))
    .filter((a) => a.km != null)
    .sort((a, b) => a.km - b.km)
  const enYakin = adaylar[0]
  if (enYakin && enYakin.km <= YAKIN_KM) {
    return { tur: 'bulusma', bulusma: enYakin.bulusma, km: enYakin.km, url: yolTarifiUrl(enYakin.bulusma.konum) }
  }
  return harita('uzak', { enYakinKm: enYakin?.km ?? null })
}
