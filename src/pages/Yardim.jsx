import './Yardim.css'
import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import tamircilerVerisi from '../data/tamirciler.json'
import bulusmalarVerisi from '../data/bulusmalar.json'
import { tamirKaydet } from '../lib/tamirKayitlari.js'
import { sonTeshisiGetir, sonTeshisiKaydet, esyaAdi } from '../lib/teshis.js'
import { kategoriAdi } from '../lib/kategoriler.js'
import { IconArrow, IconCamera, IconLeaf, IconPeople, IconWrench } from '../components/Icons.jsx'

const VARSAYILAN_KONUM = { lat: 40.9903, lng: 29.029 }
// Konum paylaşılınca en yakın tamirci genç bu mesafeden uzaksa harita kartı sayfanın üstüne çıkar
const UZAK_TAMIRCI_KM = 25

// Haritada aranacak tamirci türü ve ekranda görünen adı (eşyanın kategorisine göre)
const HARITA_ARAMALARI = {
  telefon: ['telefon tamircisi', 'telefon tamircilerini'],
  kulaklik: ['kulaklık tamiri', 'kulaklık tamircilerini'],
  'sarj-kablosu': ['telefon tamircisi', 'telefon tamircilerini'],
  'sarj-adaptoru': ['elektronik tamircisi', 'elektronik tamircilerini'],
  bisiklet: ['bisiklet tamircisi', 'bisiklet tamircilerini'],
  scooter: ['elektrikli scooter tamiri', 'scooter tamircilerini'],
  diger: ['elektronik tamircisi', 'elektronik tamircilerini'],
}
const haritaAramasi = (kategori) => HARITA_ARAMALARI[kategori] ?? HARITA_ARAMALARI.diger
const TALEP_DEPOLAMA_ANAHTARI = 'onar.yardimTalepleri'

const ZORLUK_ETIKETLERI = {
  kendin: 'Kendin onarabilirsin',
  yardim: 'Yardım al',
  usta: 'Usta gerekir',
}

const TUR_ETIKETLERI = {
  'tamir-kafe': 'Tamir Kafe',
  kampus: 'Kampüs Buluşması',
}

const UYGUN_ZAMAN_SECENEKLERI = [
  'Bugün müsaitim',
  'Yarın öğleden sonra',
  'Bu hafta sonu',
  'Zaman fark etmez',
]

const BULUSMA_TERCIHI_SECENEKLERI = [
  'Kampüste buluşalım',
  'Tamir kafede buluşalım',
  'Görüntülü ön görüşme',
]

const FALLBACK_TAMIRCILER = [
  {
    id: 't1',
    ad: 'Deniz K.',
    sehir: 'İstanbul',
    semt: 'Kadıköy',
    konum: { lat: 40.9903, lng: 29.029 },
    beceriler: ['telefon', 'kulaklik', 'sarj-kablosu'],
    puan: 4.8,
    tamirSayisi: 23,
    hakkinda: 'Elektronik öğrencisiyim, şarj girişi temizliği ve kulaklık lehim işlerinde yardımcı olurum.',
  },
  {
    id: 't2',
    ad: 'Ece T.',
    sehir: 'İstanbul',
    semt: 'Beşiktaş',
    konum: { lat: 41.0422, lng: 29.0083 },
    beceriler: ['bisiklet', 'scooter'],
    puan: 4.6,
    tamirSayisi: 11,
    hakkinda: 'Kampüse bisikletle gidip geliyorum; fren ayarı, lastik yaması ve scooter mekanik işleri yaparım.',
  },
  {
    id: 't3',
    ad: 'Mert A.',
    sehir: 'Ankara',
    semt: 'Çankaya',
    konum: { lat: 39.9208, lng: 32.8541 },
    beceriler: ['telefon', 'sarj-adaptoru', 'sarj-kablosu', 'diger'],
    puan: 4.9,
    tamirSayisi: 31,
    hakkinda: 'Multimetre ve sıcak hava istasyonum var. Kablo, adaptör ve soket arızalarını birlikte inceleyebiliriz.',
  },
  {
    id: 't4',
    ad: 'Selin Y.',
    sehir: 'Bursa',
    semt: 'Nilüfer',
    konum: { lat: 40.2116, lng: 28.9833 },
    beceriler: ['kulaklik', 'telefon', 'diger'],
    puan: 4.7,
    tamirSayisi: 16,
    hakkinda: 'Mikro lehim kulübündeyim; kablosuz kulaklık kutusu ve küçük ev elektroniğinde destek veririm.',
  },
]

const FALLBACK_BULUSMALAR = [
  {
    id: 'b1',
    ad: 'Kadıköy Repair Café',
    tur: 'tamir-kafe',
    sehir: 'İstanbul',
    adres: 'Kadıköy Kent Konseyi',
    konum: { lat: 40.9905, lng: 29.027 },
    zaman: 'Her ayın ilk pazar günü 12.00–15.00',
    kaynak: 'https://www.birgun.net/makale/bozulan-esyalarin-gonullu-tamircileri-252844',
    dogrulandi: false,
  },
  {
    id: 'b2',
    ad: 'Bursa Nilüfer Tamirhane',
    tur: 'tamir-kafe',
    sehir: 'Bursa',
    adres: 'Nilüfer Belediyesi Tamirhane Atölyesi',
    konum: { lat: 40.2135, lng: 28.9862 },
    zaman: 'Belirli cumartesi günleri 13.00–17.00',
    kaynak: 'https://www.nilufer.bel.tr',
    dogrulandi: false,
  },
  {
    id: 'b3',
    ad: 'TEDU RepairTEDU',
    tur: 'kampus',
    sehir: 'Ankara',
    adres: 'TED Üniversitesi Kampüsü, Ziya Gökalp Cad. No:48',
    konum: { lat: 39.9235, lng: 32.8614 },
    zaman: 'Dönem içi öğrenci topluluğu buluşmaları',
    kaynak: 'https://www.tedu.edu.tr',
    dogrulandi: false,
  },
]

function turAdi(tur) {
  return TUR_ETIKETLERI[tur] ?? 'Tamir Buluşması'
}

function zorlukAdi(zorluk) {
  return ZORLUK_ETIKETLERI[zorluk] ?? zorluk
}

function gecerliKonumMu(konum) {
  return (
    konum &&
    typeof konum.lat === 'number' &&
    typeof konum.lng === 'number' &&
    !Number.isNaN(konum.lat) &&
    !Number.isNaN(konum.lng)
  )
}

function uzaklikKm(konumA, konumB) {
  if (!gecerliKonumMu(konumA) || !gecerliKonumMu(konumB)) return null
  const rad = Math.PI / 180
  const dLat = (konumB.lat - konumA.lat) * rad
  const dLng = (konumB.lng - konumA.lng) * rad
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(konumA.lat * rad) * Math.cos(konumB.lat * rad) * Math.sin(dLng / 2) ** 2
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return 6371 * c
}

function uzaklikMetni(km) {
  if (km == null) return 'Konum bilgisi yok'
  if (km < 1) {
    const metre = Math.max(50, Math.round((km * 1000) / 50) * 50)
    return `${metre} m`
  }
  return `${km.toFixed(1).replace('.', ',')} km`
}

function osmEmbedUrl(konum) {
  const lat = gecerliKonumMu(konum) ? konum.lat : VARSAYILAN_KONUM.lat
  const lng = gecerliKonumMu(konum) ? konum.lng : VARSAYILAN_KONUM.lng
  const deltaLat = 0.012
  const deltaLng = 0.018
  const bbox = [
    (lng - deltaLng).toFixed(5),
    (lat - deltaLat).toFixed(5),
    (lng + deltaLng).toFixed(5),
    (lat + deltaLat).toFixed(5),
  ].join(',')
  return `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${lat.toFixed(5)},${lng.toFixed(5)}`
}

function yolTarifiUrl(konum) {
  if (!gecerliKonumMu(konum)) return null
  return `https://www.google.com/maps/dir/?api=1&destination=${konum.lat},${konum.lng}`
}

// Google Haritalar'da çevredeki tamircileri arar. Konum adrese yazılmaz; harita, açıldığı cihazın konumunu kullanır.
function haritaAramaUrl(kategori) {
  const [arama] = haritaAramasi(kategori)
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(arama)}`
}

function gecerliKaynakUrl(url) {
  if (typeof url !== 'string' || !url.trim()) return null
  try {
    const parsed = new URL(url.trim())
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString()
    }
    return null
  } catch {
    return null
  }
}

function basHarfler(ad) {
  if (!ad) return '?'
  const temiz = ad.replace(/^Örnek:\s*/i, '').trim()
  const parcalar = temiz.split(/\s+/).filter(Boolean)
  if (parcalar.length === 0) return '?'
  if (parcalar.length === 1) return parcalar[0][0].toUpperCase()
  return `${parcalar[0][0]}${parcalar[parcalar.length - 1][0]}`.toUpperCase()
}

function teshisBilgisiCoz(locationState, searchParams, sonTeshis) {
  const stateObj = locationState?.teshis ?? locationState
  const gecerliSonTeshis = sonTeshis && sonTeshis.fotografUygun !== false ? sonTeshis : null
  const kaynak = stateObj || gecerliSonTeshis

  const stateKategori = typeof kaynak?.kategori === 'string' ? kaynak.kategori : ''
  const stateEsya = typeof kaynak?.esya === 'string' ? kaynak.esya : ''
  const stateAriza = typeof kaynak?.ariza === 'string' ? kaynak.ariza : ''
  const stateZorluk = typeof kaynak?.zorluk === 'string' ? kaynak.zorluk : ''
  const stateMarka = typeof kaynak?.marka === 'string' ? kaynak.marka : ''
  const stateModel = typeof kaynak?.model === 'string' ? kaynak.model : ''
  const tamirUcreti = Number.isFinite(kaynak?.tahminiTamirMaliyetiTL) ? kaynak.tahminiTamirMaliyetiTL : 0

  const queryKategori = searchParams.get('kategori') || ''
  const queryEsya = searchParams.get('esya') || ''
  const queryAriza = searchParams.get('ariza') || ''
  const queryZorluk = searchParams.get('zorluk') || ''
  const queryMarka = searchParams.get('marka') || ''
  const queryModel = searchParams.get('model') || ''

  const kategori = queryKategori || stateKategori
  const esya = queryEsya || stateEsya
  const ariza = queryAriza || stateAriza
  const zorluk = queryZorluk || stateZorluk
  const marka = queryMarka || stateMarka
  const model = queryModel || stateModel

  if (!kategori && !esya && !ariza) return null

  return {
    kategori: kategori || 'diger',
    esya: esya || kategoriAdi(kategori || 'diger'),
    ariza,
    zorluk,
    marka,
    model,
    tamirUcreti,
  }
}

function talepleriOku() {
  try {
    const kayitli = JSON.parse(sessionStorage.getItem(TALEP_DEPOLAMA_ANAHTARI) ?? '{}')
    return kayitli && typeof kayitli === 'object' && !Array.isArray(kayitli) ? kayitli : {}
  } catch {
    return {}
  }
}

const iconProps = {
  width: 16,
  height: 16,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

const IconPin = () => (
  <svg {...iconProps}>
    <path d="M12 21s-6-5.4-6-11a6 6 0 1 1 12 0c0 5.6-6 11-6 11z" />
    <circle cx="12" cy="10" r="2.2" />
  </svg>
)

const IconStar = () => (
  <svg {...iconProps} fill="currentColor" stroke="none">
    <path d="M12 2.5 14.9 8.4l6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9z" />
  </svg>
)

const IconClock = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.5 2" />
  </svg>
)

const IconCheck = () => (
  <svg {...iconProps}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

const IconExternal = () => (
  <svg {...iconProps}>
    <path d="M14 4h6v6" />
    <path d="M10 14 20 4" />
    <path d="M19 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h6" />
  </svg>
)

export default function Yardim() {
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const [oturumTeshisi, setOturumTeshisi] = useState(sonTeshisiGetir)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    setOturumTeshisi(sonTeshisiGetir())
  }, [location.key])

  const teshis = useMemo(
    () => teshisBilgisiCoz(location.state, searchParams, oturumTeshisi),
    [location.state, searchParams, oturumTeshisi],
  )
  const teshisEsyaAdi = teshis ? esyaAdi(teshis) || teshis.esya : ''

  const tamirciler = useMemo(
    () => (Array.isArray(tamircilerVerisi) && tamircilerVerisi.length > 0 ? tamircilerVerisi : FALLBACK_TAMIRCILER),
    [],
  )
  const bulusmalar = useMemo(
    () => (Array.isArray(bulusmalarVerisi) && bulusmalarVerisi.length > 0 ? bulusmalarVerisi : FALLBACK_BULUSMALAR),
    [],
  )

  const ornekTamirciVar = !(Array.isArray(tamircilerVerisi) && tamircilerVerisi.length > 0)
  const ornekBulusmaVar = !(Array.isArray(bulusmalarVerisi) && bulusmalarVerisi.length > 0)

  const [aktifSekme, setAktifSekme] = useState(() =>
    searchParams.get('sekme') === 'bulusmalar' ? 'bulusmalar' : 'tamirciler',
  )
  const [seciliBeceri, setSeciliBeceri] = useState(() => teshis?.kategori || 'tumu')
  const [seciliTur, setSeciliTur] = useState('tumu')

  const [kullaniciKonumu, setKullaniciKonumu] = useState(VARSAYILAN_KONUM)
  const [konumDurumu, setKonumDurumu] = useState('varsayilan') // 'varsayilan' | 'yukleniyor' | 'gercek' | 'hata'
  const [konumMesaji, setKonumMesaji] = useState('')

  const [acikFormId, setAcikFormId] = useState(null)
  const [formNot, setFormNot] = useState('')
  const [formZaman, setFormZaman] = useState(UYGUN_ZAMAN_SECENEKLERI[0])
  const [formTercih, setFormTercih] = useState(BULUSMA_TERCIHI_SECENEKLERI[0])
  const [formHatasi, setFormHatasi] = useState('')

  const [gonderilenTalepler, setGonderilenTalepler] = useState(talepleriOku)
  const [bildirim, setBildirim] = useState('')
  const [seciliBulusmaId, setSeciliBulusmaId] = useState(() => bulusmalar[0]?.id ?? null)

  useEffect(() => {
    if (teshis?.kategori) {
      setSeciliBeceri(teshis.kategori)
    }
  }, [teshis?.kategori])

  useEffect(() => {
    if (searchParams.get('sekme') === 'bulusmalar') {
      setAktifSekme('bulusmalar')
    }
  }, [searchParams])

  const mevcutBeceriler = useMemo(() => {
    const set = new Set()
    tamirciler.forEach((t) => {
      if (Array.isArray(t.beceriler)) {
        t.beceriler.forEach((b) => set.add(b))
      }
    })
    if (teshis?.kategori) {
      set.add(teshis.kategori)
    }
    return Array.from(set)
  }, [tamirciler, teshis?.kategori])

  const beceriSayilari = useMemo(() => {
    const sayilar = { tumu: tamirciler.length }
    mevcutBeceriler.forEach((b) => {
      sayilar[b] = tamirciler.filter((t) => Array.isArray(t.beceriler) && t.beceriler.includes(b)).length
    })
    return sayilar
  }, [tamirciler, mevcutBeceriler])

  const siraliTamirciler = useMemo(() => {
    const list = tamirciler
      .filter((t) => seciliBeceri === 'tumu' || (Array.isArray(t.beceriler) && t.beceriler.includes(seciliBeceri)))
      .map((t) => ({
        ...t,
        mesafeKm: uzaklikKm(kullaniciKonumu, t.konum),
        arizayaUygun: Boolean(teshis?.kategori && Array.isArray(t.beceriler) && t.beceriler.includes(teshis.kategori)),
      }))

    list.sort((a, b) => {
      if (a.arizayaUygun !== b.arizayaUygun) return a.arizayaUygun ? -1 : 1
      const mesafeA = a.mesafeKm ?? Number.MAX_SAFE_INTEGER
      const mesafeB = b.mesafeKm ?? Number.MAX_SAFE_INTEGER
      if (Math.abs(mesafeA - mesafeB) > 0.2) return mesafeA - mesafeB
      return (b.puan ?? 0) - (a.puan ?? 0)
    })

    return list
  }, [tamirciler, seciliBeceri, kullaniciKonumu, teshis?.kategori])

  const filtreliBulusmalar = useMemo(() => {
    const list = bulusmalar
      .filter((b) => seciliTur === 'tumu' || b.tur === seciliTur)
      .map((b) => ({
        ...b,
        mesafeKm: uzaklikKm(kullaniciKonumu, b.konum),
      }))
    list.sort((a, b) => (a.mesafeKm ?? Number.MAX_SAFE_INTEGER) - (b.mesafeKm ?? Number.MAX_SAFE_INTEGER))
    return list
  }, [bulusmalar, seciliTur, kullaniciKonumu])

  useEffect(() => {
    if (filtreliBulusmalar.length === 0) {
      setSeciliBulusmaId(null)
      return
    }
    const varMi = filtreliBulusmalar.some((b) => b.id === seciliBulusmaId)
    if (!varMi) {
      setSeciliBulusmaId(filtreliBulusmalar[0].id)
    }
  }, [filtreliBulusmalar, seciliBulusmaId])

  const seciliBulusma = useMemo(
    () => filtreliBulusmalar.find((b) => b.id === seciliBulusmaId) ?? filtreliBulusmalar[0] ?? null,
    [filtreliBulusmalar, seciliBulusmaId],
  )

  function konumumuKullan() {
    if (!('geolocation' in navigator)) {
      setKonumDurumu('hata')
      setKonumMesaji('Tarayıcın konum paylaşımını desteklemiyor; mesafeler Kadıköy merkezine göre hesaplanıyor.')
      return
    }

    setKonumDurumu('yukleniyor')
    setKonumMesaji('')
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setKullaniciKonumu({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        })
        setKonumDurumu('gercek')
        setKonumMesaji('Mesafeler bulunduğun konuma göre güncellendi.')
      },
      () => {
        setKonumDurumu('hata')
        setKonumMesaji('Konum izni alınamadı; mesafeler Kadıköy merkezine göre gösteriliyor.')
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 },
    )
  }

  function talepFormuAc(tamirci) {
    if (gonderilenTalepler[tamirci.id]) return
    if (acikFormId === tamirci.id) {
      setAcikFormId(null)
      setFormHatasi('')
      return
    }
    const varsayilanNot = teshis
      ? `${teshisEsyaAdi}${teshis.ariza ? ` — ${teshis.ariza}` : ''}`
      : ''
    setFormNot(varsayilanNot)
    setFormZaman(UYGUN_ZAMAN_SECENEKLERI[0])
    setFormTercih(BULUSMA_TERCIHI_SECENEKLERI[0])
    setFormHatasi('')
    setAcikFormId(tamirci.id)
  }

  function teshisiTemizle() {
    sonTeshisiKaydet(null)
    setOturumTeshisi(null)
    setSeciliBeceri('tumu')
  }

  function talepGonder(e, tamirci) {
    e.preventDefault()
    const temizNot = formNot.trim()
    if (temizNot.length < 4) {
      setFormHatasi('Lütfen arızayı birkaç kelimeyle kısaca anlat.')
      return
    }

    const kayitKategori =
      teshis?.kategori ||
      (seciliBeceri !== 'tumu' ? seciliBeceri : null) ||
      tamirci.beceriler?.[0] ||
      'diger'
    const kayitEsya = teshisEsyaAdi || kategoriAdi(kayitKategori)

    try {
      tamirKaydet({
        kategori: kayitKategori,
        esya: kayitEsya,
        sonuc: 'yardim-istendi',
      })
    } catch {
      // Yerel depolama kapalıysa arayüz akışı yine çalışsın.
    }

    const yeniTalep = {
      tamirciAd: tamirci.ad,
      not: temizNot,
      zaman: formZaman,
      tercih: formTercih,
      tarih: new Date().toISOString(),
    }

    const guncel = { ...gonderilenTalepler, [tamirci.id]: yeniTalep }
    setGonderilenTalepler(guncel)
    try {
      sessionStorage.setItem(TALEP_DEPOLAMA_ANAHTARI, JSON.stringify(guncel))
    } catch {
      // SessionStorage kullanılamıyorsa sessizce geç.
    }

    setAcikFormId(null)
    setFormHatasi('')
    setBildirim(`Yardım talebin iletildi (${tamirci.ad}).`)
  }

  // Yakında tamirci genç yoksa (81 ilin çoğu): çevredeki tamircileri haritada göster
  const enYakinTamirciKm = siraliTamirciler.reduce(
    (en, t) => (t.mesafeKm != null && t.mesafeKm < en ? t.mesafeKm : en),
    Number.POSITIVE_INFINITY,
  )
  const yakindaTamirciYok = konumDurumu === 'gercek' && enYakinTamirciKm > UZAK_TAMIRCI_KM
  const haritaKategori = teshis?.kategori || 'diger'
  const haritaKarti = (
    <aside className="card yardim-harita-karti" aria-label="Haritada tamirci bul">
      <div>
        <strong>{yakindaTamirciYok ? 'Yakınında tamirci genç yok' : 'Yakınında tamirci genç ya da buluşma yok mu?'}</strong>
        <p>
          Her şehirde tamirci var. Çevrendeki {haritaAramasi(haritaKategori)[1]} haritada gör.
          {teshis?.tamirUcreti > 0 &&
            ` Teşhise göre tahmini tamir ücreti ~${teshis.tamirUcreti.toLocaleString('tr-TR')} TL; çok daha yüksek fiyat isteyen olursa başka bir yere de sor.`}
          {teshis?.zorluk === 'usta' && ' Faturalı ve garantili iş yapan bir yer seç.'}
        </p>
      </div>
      <a
        href={haritaAramaUrl(haritaKategori)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-secondary yardim-harita-btn"
      >
        <IconPin />
        <span>Haritada tamirci bul</span>
      </a>
    </aside>
  )

  const seciliKaynak = seciliBulusma ? gecerliKaynakUrl(seciliBulusma.kaynak) : null
  const seciliYolTarifi = seciliBulusma ? yolTarifiUrl(seciliBulusma.konum) : null

  return (
    <section className="page yardim-page">
      <header className="yardim-header">
        <div className="yardim-header-metin">
          <h1>Yardım al</h1>
          <p className="lead">
            Tek başına çözemediğin arızalar için yakınındaki tamirci gençlerle eşleş veya gerçek tamir buluşmalarına katıl.
          </p>
        </div>

        <div className="yardim-konum-kutusu">
          <button
            type="button"
            className="btn btn-secondary yardim-konum-btn"
            onClick={konumumuKullan}
            disabled={konumDurumu === 'yukleniyor'}
          >
            <IconPin />
            <span>
              {konumDurumu === 'yukleniyor'
                ? 'Konum alınıyor...'
                : konumDurumu === 'gercek'
                  ? 'Konum güncellendi'
                  : 'Konumumu kullan'}
            </span>
          </button>
          <p className="yardim-konum-notu">
            {konumMesaji || 'Mesafeler varsayılan olarak Kadıköy merkezine göre hesaplanır.'}
          </p>
        </div>
      </header>

      {teshis ? (
        <aside className="card yardim-teshis-bandi" aria-label="Teşhis özeti">
          <div className="yardim-teshis-ust">
            <div className="yardim-teshis-etiketler">
              <span className="eyebrow">Teşhisten gelen eşya</span>
              {teshis.zorluk && (
                <span className={`yardim-zorluk-rozet yardim-zorluk-${teshis.zorluk}`}>
                  {zorlukAdi(teshis.zorluk)}
                </span>
              )}
            </div>
            <div className="yardim-teshis-ust-aksiyonlar">
              {seciliBeceri !== 'tumu' && (
                <button
                  type="button"
                  className="yardim-temizle-btn"
                  onClick={() => setSeciliBeceri('tumu')}
                >
                  Filtreyi temizle
                </button>
              )}
              {oturumTeshisi && (
                <button
                  type="button"
                  className="yardim-temizle-btn"
                  onClick={teshisiTemizle}
                >
                  Teşhisi kapat
                </button>
              )}
            </div>
          </div>
          <h2 className="yardim-teshis-baslik">{teshisEsyaAdi}</h2>
          {teshis.ariza && <p className="yardim-teshis-ariza">{teshis.ariza}</p>}
          {teshis.zorluk === 'usta' && (
            <p className="yardim-usta-uyari">
              Bu arıza uzmanlık gerektiriyor; cihazı kendin açmadan önce bir tamirciyle görüş.
            </p>
          )}
          <p className="yardim-teshis-bilgi">
            <strong>{kategoriAdi(teshis.kategori)}</strong> becerisine sahip tamirciler öncelikli olarak listelendi.
          </p>
          <div className="yardim-teshis-linkler">
            <Link to="/teshis" className="yardim-akis-link">
              Teşhise dön
            </Link>
            {teshis.zorluk !== 'usta' && (
              <Link to="/rehber" className="yardim-akis-link">
                Tamir rehberine bak
              </Link>
            )}
          </div>
        </aside>
      ) : (
        <aside className="card yardim-teshis-cagri" aria-label="Teşhis başlat">
          <div>
            <strong>Hangi arıza için yardım aradığını biliyor musun?</strong>
            <p>Önce eşyanın fotoğrafını çek; yapay zeka arızayı netleştirip sana en uygun tamircileri öne çıkarsın.</p>
          </div>
          <Link to="/teshis" className="btn btn-secondary yardim-teshis-cagri-btn">
            <IconCamera />
            <span>Fotoğrafla teşhis et</span>
          </Link>
        </aside>
      )}

      {yakindaTamirciYok && haritaKarti}

      {bildirim && (
        <div className="yardim-bildirim" role="status" aria-live="polite">
          <div className="yardim-bildirim-ana">
            <span className="yardim-bildirim-ikon">
              <IconCheck />
            </span>
            <span>{bildirim}</span>
          </div>
          <div className="yardim-bildirim-eylemler">
            <Link to="/etki" className="yardim-bildirim-link">
              <IconLeaf />
              <span>Etkimi gör</span>
            </Link>
            <Link
              to="/teshis"
              className="yardim-bildirim-link"
              onClick={() => sonTeshisiKaydet(null)}
            >
              Başka eşya teşhis et
            </Link>
            <button
              type="button"
              className="yardim-bildirim-kapat"
              onClick={() => setBildirim('')}
              aria-label="Bildirimi kapat"
            >
              Kapat
            </button>
          </div>
        </div>
      )}

      <div className="yardim-sekmeler" role="tablist" aria-label="Yardım seçenekleri">
        <button
          type="button"
          role="tab"
          id="tab-tamirciler"
          aria-selected={aktifSekme === 'tamirciler'}
          aria-controls="panel-tamirciler"
          className={`yardim-sekme ${aktifSekme === 'tamirciler' ? 'aktif' : ''}`}
          onClick={() => setAktifSekme('tamirciler')}
        >
          <IconPeople />
          <span>Tamirci Gençler</span>
          <span className="yardim-sekme-sayi">{tamirciler.length}</span>
        </button>

        <button
          type="button"
          role="tab"
          id="tab-bulusmalar"
          aria-selected={aktifSekme === 'bulusmalar'}
          aria-controls="panel-bulusmalar"
          className={`yardim-sekme ${aktifSekme === 'bulusmalar' ? 'aktif' : ''}`}
          onClick={() => setAktifSekme('bulusmalar')}
        >
          <IconWrench />
          <span>Tamir Buluşmaları</span>
          <span className="yardim-sekme-sayi">{bulusmalar.length}</span>
        </button>
      </div>

      {aktifSekme === 'tamirciler' && (
        <div
          id="panel-tamirciler"
          role="tabpanel"
          aria-labelledby="tab-tamirciler"
          className="yardim-panel"
        >
          {ornekTamirciVar && (
            <p className="yardim-veri-notu">
              Şu anda örnek tamirci profilleri gösteriliyor; veri dosyası güncellendiğinde gerçek kayıtlar otomatik yüklenir.
            </p>
          )}

          <div className="yardim-filtreler" role="group" aria-label="Beceri filtresi">
            <button
              type="button"
              aria-pressed={seciliBeceri === 'tumu'}
              className={`yardim-filtre-btn ${seciliBeceri === 'tumu' ? 'aktif' : ''}`}
              onClick={() => setSeciliBeceri('tumu')}
            >
              Tümü ({beceriSayilari.tumu ?? 0})
            </button>
            {mevcutBeceriler.map((beceri) => (
              <button
                key={beceri}
                type="button"
                aria-pressed={seciliBeceri === beceri}
                className={`yardim-filtre-btn ${seciliBeceri === beceri ? 'aktif' : ''}`}
                onClick={() => setSeciliBeceri(beceri)}
              >
                {kategoriAdi(beceri)} ({beceriSayilari[beceri] ?? 0})
              </button>
            ))}
          </div>

          {siraliTamirciler.length === 0 ? (
            <div className="card yardim-bos">
              <h3>Bu kategoride henüz tamirci yok</h3>
              <p>
                <strong>{kategoriAdi(seciliBeceri)}</strong> alanında kayıtlı bir gönüllü bulunamadı. Diğer tüm tamircileri inceleyebilir veya Tamir Buluşmaları sekmesine göz atabilirsin.
              </p>
              <div className="yardim-bos-aksiyonlar">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setSeciliBeceri('tumu')}
                >
                  Tüm tamircileri göster
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setAktifSekme('bulusmalar')}
                >
                  Tamir buluşmalarına bak
                </button>
              </div>
            </div>
          ) : (
            <div className="yardim-kart-izgarasi">
              {siraliTamirciler.map((tamirci) => {
                const gonderilen = gonderilenTalepler[tamirci.id]
                const formAcik = acikFormId === tamirci.id

                return (
                  <article
                    key={tamirci.id}
                    className={`card yardim-tamirci-kart ${tamirci.arizayaUygun ? 'uygun' : ''}`}
                  >
                    <div className="yardim-kart-ust">
                      <div className="yardim-avatar" aria-hidden="true">
                        {basHarfler(tamirci.ad)}
                      </div>
                      <div className="yardim-kimlik">
                        <div className="yardim-ad-satir">
                          <h3>{tamirci.ad}</h3>
                          {tamirci.arizayaUygun && (
                            <span className="yardim-uygun-rozet">Arızana uygun</span>
                          )}
                        </div>
                        <p className="yardim-konum-satir">
                          <IconPin />
                          <span>
                            {tamirci.semt}, {tamirci.sehir} · {uzaklikMetni(tamirci.mesafeKm)}
                          </span>
                        </p>
                      </div>
                      <div className="yardim-puan-kutu" aria-label={`Puan ${tamirci.puan}`}>
                        <span className="yardim-puan">
                          <IconStar />
                          <span>{String(tamirci.puan).replace('.', ',')}</span>
                        </span>
                        <span className="yardim-tamir-sayisi">{tamirci.tamirSayisi} tamir</span>
                      </div>
                    </div>

                    <p className="yardim-hakkinda">{tamirci.hakkinda}</p>

                    <ul className="yardim-beceri-listesi" aria-label="Beceriler">
                      {(tamirci.beceriler ?? []).map((b) => (
                        <li
                          key={b}
                          className={`yardim-beceri-etiket ${b === seciliBeceri || b === teshis?.kategori ? 'vurgulu' : ''}`}
                        >
                          {kategoriAdi(b)}
                        </li>
                      ))}
                    </ul>

                    <div className="yardim-kart-alt">
                      {gonderilen ? (
                        <button type="button" className="btn yardim-gonderildi-btn" disabled>
                          <IconCheck />
                          <span>Talep Gönderildi</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-primary yardim-iste-btn"
                          onClick={() => talepFormuAc(tamirci)}
                          aria-expanded={formAcik}
                        >
                          <span>{formAcik ? 'Formu Kapat' : 'Yardım İste'}</span>
                          {!formAcik && <IconArrow />}
                        </button>
                      )}
                    </div>

                    {gonderilen && (
                      <div className="yardim-talep-ozeti">
                        <p className="yardim-talep-ozet-baslik">Gönderilen talebin</p>
                        <p>{gonderilen.not}</p>
                        <p className="yardim-talep-meta">
                          {gonderilen.zaman} · {gonderilen.tercih}
                        </p>
                        <div className="yardim-talep-linkler">
                          <Link to="/etki" className="yardim-akis-link">
                            Etkim sayfasında takip et
                          </Link>
                        </div>
                      </div>
                    )}

                    {formAcik && !gonderilen && (
                      <form className="yardim-mini-form" onSubmit={(e) => talepGonder(e, tamirci)} noValidate>
                        <label className="yardim-alan-etiket" htmlFor={`not-${tamirci.id}`}>
                          Kısa arıza notu
                        </label>
                        <textarea
                          id={`not-${tamirci.id}`}
                          className="yardim-textarea"
                          rows={3}
                          maxLength={240}
                          placeholder="Örn: Şarj kablosu sadece belirli açıda temas ediyor."
                          value={formNot}
                          onChange={(e) => {
                            setFormNot(e.target.value)
                            if (formHatasi) setFormHatasi('')
                          }}
                        />

                        <div className="yardim-form-ikili">
                          <div>
                            <label className="yardim-alan-etiket" htmlFor={`zaman-${tamirci.id}`}>
                              Uygun zaman
                            </label>
                            <select
                              id={`zaman-${tamirci.id}`}
                              className="yardim-select"
                              value={formZaman}
                              onChange={(e) => setFormZaman(e.target.value)}
                            >
                              {UYGUN_ZAMAN_SECENEKLERI.map((secenek) => (
                                <option key={secenek} value={secenek}>
                                  {secenek}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="yardim-alan-etiket" htmlFor={`tercih-${tamirci.id}`}>
                              Buluşma tercihi
                            </label>
                            <select
                              id={`tercih-${tamirci.id}`}
                              className="yardim-select"
                              value={formTercih}
                              onChange={(e) => setFormTercih(e.target.value)}
                            >
                              {BULUSMA_TERCIHI_SECENEKLERI.map((secenek) => (
                                <option key={secenek} value={secenek}>
                                  {secenek}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {formHatasi && (
                          <p className="yardim-form-hata" role="alert">
                            {formHatasi}
                          </p>
                        )}

                        <div className="yardim-form-aksiyonlar">
                          <button type="submit" className="btn btn-primary">
                            Talebi Gönder
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => {
                              setAcikFormId(null)
                              setFormHatasi('')
                            }}
                          >
                            Vazgeç
                          </button>
                        </div>
                      </form>
                    )}
                  </article>
                )
              })}
            </div>
          )}
        </div>
      )}

      {aktifSekme === 'bulusmalar' && (
        <div
          id="panel-bulusmalar"
          role="tabpanel"
          aria-labelledby="tab-bulusmalar"
          className="yardim-panel"
        >
          {ornekBulusmaVar && (
            <p className="yardim-veri-notu">
              Şu anda varsayılan buluşma listesi gösteriliyor; veri dosyası güncellendiğinde yeni noktalar otomatik eklenir.
            </p>
          )}

          <div className="yardim-filtreler" role="group" aria-label="Buluşma türü filtresi">
            <button
              type="button"
              aria-pressed={seciliTur === 'tumu'}
              className={`yardim-filtre-btn ${seciliTur === 'tumu' ? 'aktif' : ''}`}
              onClick={() => setSeciliTur('tumu')}
            >
              Tümü ({bulusmalar.length})
            </button>
            <button
              type="button"
              aria-pressed={seciliTur === 'tamir-kafe'}
              className={`yardim-filtre-btn ${seciliTur === 'tamir-kafe' ? 'aktif' : ''}`}
              onClick={() => setSeciliTur('tamir-kafe')}
            >
              Tamir Kafe ({bulusmalar.filter((b) => b.tur === 'tamir-kafe').length})
            </button>
            <button
              type="button"
              aria-pressed={seciliTur === 'kampus'}
              className={`yardim-filtre-btn ${seciliTur === 'kampus' ? 'aktif' : ''}`}
              onClick={() => setSeciliTur('kampus')}
            >
              Kampüs ({bulusmalar.filter((b) => b.tur === 'kampus').length})
            </button>
          </div>

          {filtreliBulusmalar.length === 0 ? (
            <div className="card yardim-bos">
              <h3>Bu türde buluşma noktası bulunamadı</h3>
              <p>Tüm tamir kafeleri ve kampüs buluşmalarını görmek için filtreyi sıfırlayabilirsin.</p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setSeciliTur('tumu')}
              >
                Tüm buluşmaları göster
              </button>
            </div>
          ) : (
            <div className="yardim-bulusma-duzeni">
              <div className="yardim-harita-sutunu">
                {seciliBulusma && (
                  <div className="card yardim-harita-kart">
                    <div className="yardim-nokta-seridi" role="group" aria-label="Harita noktaları">
                      {filtreliBulusmalar.map((b, index) => (
                        <button
                          key={b.id}
                          type="button"
                          aria-pressed={b.id === seciliBulusma.id}
                          className={`yardim-nokta-btn ${b.id === seciliBulusma.id ? 'aktif' : ''}`}
                          onClick={() => setSeciliBulusmaId(b.id)}
                        >
                          <span className="yardim-nokta-no">{index + 1}</span>
                          <span>{b.ad}</span>
                        </button>
                      ))}
                    </div>

                    <div className="yardim-harita-cerceve">
                      <iframe
                        key={seciliBulusma.id}
                        title={`${seciliBulusma.ad} harita konumu`}
                        src={osmEmbedUrl(seciliBulusma.konum)}
                        loading="lazy"
                      />
                    </div>

                    <div className="yardim-harita-detay">
                      <div className="yardim-detay-rozetler">
                        <span className="eyebrow">{turAdi(seciliBulusma.tur)}</span>
                        <span className={`yardim-dogrulama ${seciliBulusma.dogrulandi ? 'dogrulandi' : ''}`}>
                          {seciliBulusma.dogrulandi ? 'Güncel doğrulandı' : 'Gitmeden saatleri kontrol et'}
                        </span>
                      </div>

                      <h3>{seciliBulusma.ad}</h3>

                      <dl className="yardim-detay-liste">
                        <div>
                          <dt>Adres</dt>
                          <dd>
                            {seciliBulusma.adres}, {seciliBulusma.sehir} ({uzaklikMetni(seciliBulusma.mesafeKm)})
                          </dd>
                        </div>
                        <div>
                          <dt>Gün ve saat</dt>
                          <dd>{seciliBulusma.zaman}</dd>
                        </div>
                      </dl>

                      <div className="yardim-detay-linkler">
                        {seciliYolTarifi && (
                          <a
                            href={seciliYolTarifi}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary"
                          >
                            <IconPin />
                            <span>Yol tarifi al</span>
                            <IconExternal />
                          </a>
                        )}
                        {seciliKaynak && (
                          <a
                            href={seciliKaynak}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary"
                          >
                            <span>Kaynak sayfası</span>
                            <IconExternal />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="yardim-bulusma-listesi" role="list" aria-label="Tamir buluşmaları listesi">
                {filtreliBulusmalar.map((bulusma, index) => {
                  const secili = seciliBulusma?.id === bulusma.id
                  return (
                    <button
                      key={bulusma.id}
                      type="button"
                      role="listitem"
                      aria-pressed={secili}
                      className={`card yardim-bulusma-kart ${secili ? 'secili' : ''}`}
                      onClick={() => setSeciliBulusmaId(bulusma.id)}
                    >
                      <div className="yardim-bulusma-kart-ust">
                        <span className="yardim-nokta-rozet">{index + 1}</span>
                        <span className="yardim-bulusma-tur">{turAdi(bulusma.tur)}</span>
                        <span className="yardim-bulusma-mesafe">{uzaklikMetni(bulusma.mesafeKm)}</span>
                      </div>
                      <h3>{bulusma.ad}</h3>
                      <p className="yardim-bulusma-adres">
                        <IconPin />
                        <span>
                          {bulusma.adres}, {bulusma.sehir}
                        </span>
                      </p>
                      <p className="yardim-bulusma-zaman">
                        <IconClock />
                        <span>{bulusma.zaman}</span>
                      </p>
                      <span className={`yardim-dogrulama ${bulusma.dogrulandi ? 'dogrulandi' : ''}`}>
                        {bulusma.dogrulandi ? 'Güncel doğrulandı' : 'Saat bilgisi kontrol edilmeli'}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {!yakindaTamirciYok && haritaKarti}
    </section>
  )
}
