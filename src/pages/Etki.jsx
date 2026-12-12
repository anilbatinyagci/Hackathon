import './Etki.css'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import etkiKatsayilariVerisi from '../data/etki-katsayilari.json'
import okulSiralamasiVerisi from '../data/okul-siralamasi.json'
import { tamirKaydet, tamirKayitlariniGetir } from '../lib/tamirKayitlari.js'
import { sonTeshisiGetir, sonTeshisiKaydet, esyaAdi as teshisEsyaAdi } from '../lib/teshis.js'
import { KATEGORI_ADLARI, kategoriAdi } from '../lib/kategoriler.js'
import { IconArrow, IconCamera, IconLeaf, IconPeople, IconWrench } from '../components/Icons.jsx'

const SECILI_OKUL_ANAHTARI = 'onar.seciliOkul'
// Onarıldı diye işaretlenen yardım taleplerinin kimlikleri. Kalıcıdır; yoksa tarayıcı kapanınca talep tekrar sayılabilir.
const TAMAMLANAN_YARDIM_ANAHTARI = 'onar.tamamlananYardimlar'
const YENI_ONARIM_SURESI_MS = 3 * 60 * 1000

const KATEGORI_LISTESI = Object.entries(KATEGORI_ADLARI).map(([kimlik, ad]) => ({
  kimlik,
  ad,
}))

const FALLBACK_KATSAYILAR = [
  { kategori: 'telefon', ortalamaAgirlikKg: 0.2, yeniFiyatiTL: 15000, uretimKarbonuKg: 60, kaynak: '', ornek: true },
  { kategori: 'kulaklik', ortalamaAgirlikKg: 0.05, yeniFiyatiTL: 1500, uretimKarbonuKg: 5, kaynak: '', ornek: true },
  { kategori: 'sarj-kablosu', ortalamaAgirlikKg: 0.03, yeniFiyatiTL: 250, uretimKarbonuKg: 1, kaynak: '', ornek: true },
  { kategori: 'sarj-adaptoru', ortalamaAgirlikKg: 0.06, yeniFiyatiTL: 600, uretimKarbonuKg: 2, kaynak: '', ornek: true },
  { kategori: 'bisiklet', ortalamaAgirlikKg: 13, yeniFiyatiTL: 8000, uretimKarbonuKg: 100, kaynak: '', ornek: true },
  { kategori: 'scooter', ortalamaAgirlikKg: 12, yeniFiyatiTL: 12000, uretimKarbonuKg: 150, kaynak: '', ornek: true },
  { kategori: 'diger', ortalamaAgirlikKg: 0.5, yeniFiyatiTL: 1000, uretimKarbonuKg: 10, kaynak: '', ornek: true },
]

const FALLBACK_OKULLAR = [
  { okul: 'Karabük Üniversitesi', sehir: 'Karabük', tamirSayisi: 142 },
  { okul: 'İstanbul Teknik Üniversitesi', sehir: 'İstanbul', tamirSayisi: 128 },
  { okul: 'Orta Doğu Teknik Üniversitesi', sehir: 'Ankara', tamirSayisi: 115 },
]

function tlBicimle(tutar) {
  return `${new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 0 }).format(tutar)} TL`
}

function kgBicimle(deger, ondalik = 2) {
  const yuvarlanmis = Number(deger.toFixed(ondalik))
  return `${new Intl.NumberFormat('tr-TR', { maximumFractionDigits: ondalik }).format(yuvarlanmis)} kg`
}

function tarihBicimle(iso) {
  try {
    return new Intl.DateTimeFormat('tr-TR', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso))
  } catch {
    return ''
  }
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

function seciliOkulOku() {
  try {
    return localStorage.getItem(SECILI_OKUL_ANAHTARI) || ''
  } catch {
    return ''
  }
}

function tamamlananYardimlariOku() {
  try {
    const kayitli = JSON.parse(localStorage.getItem(TAMAMLANAN_YARDIM_ANAHTARI) ?? '[]')
    return Array.isArray(kayitli) ? kayitli : []
  } catch {
    return []
  }
}

function gecerliAktifTeshisOku() {
  const t = sonTeshisiGetir()
  return t && t.fotografUygun !== false ? t : null
}

export default function Etki() {
  const katsayilar = useMemo(
    () =>
      Array.isArray(etkiKatsayilariVerisi) && etkiKatsayilariVerisi.length > 0
        ? etkiKatsayilariVerisi
        : FALLBACK_KATSAYILAR,
    [],
  )

  const katsayiHaritasi = useMemo(() => {
    const harita = {}
    katsayilar.forEach((k) => {
      if (k?.kategori) {
        harita[k.kategori] = k
      }
    })
    return harita
  }, [katsayilar])

  const okullar = useMemo(
    () =>
      Array.isArray(okulSiralamasiVerisi) && okulSiralamasiVerisi.length > 0
        ? okulSiralamasiVerisi
        : FALLBACK_OKULLAR,
    [],
  )

  const ornekKatsayiVar = useMemo(
    () => katsayilar.some((k) => k?.ornek === true),
    [katsayilar],
  )

  const [kayitlar, setKayitlar] = useState(tamirKayitlariniGetir)
  const [aktifTeshis, setAktifTeshis] = useState(gecerliAktifTeshisOku)
  const [tamamlananYardimIdleri, setTamamlananYardimIdleri] = useState(tamamlananYardimlariOku)
  const [seciliKategori, setSeciliKategori] = useState('kulaklik')
  const [esyaAdi, setEsyaAdi] = useState('')
  const [bildirim, setBildirim] = useState('')
  const [siralamaSekmesi, setSiralamaSekmesi] = useState('okul')
  const [seciliOkul, setSeciliOkul] = useState(() => seciliOkulOku() || okullar[0]?.okul || '')

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const yenile = () => {
      setKayitlar(tamirKayitlariniGetir())
      setAktifTeshis(gecerliAktifTeshisOku())
    }
    window.addEventListener('storage', yenile)
    window.addEventListener('focus', yenile)
    return () => {
      window.removeEventListener('storage', yenile)
      window.removeEventListener('focus', yenile)
    }
  }, [])

  useEffect(() => {
    const onarilanlar = kayitlar.filter((k) => k?.sonuc === 'onarildi')
    const son = onarilanlar.at(-1)
    if (!son?.tarih) return
    const fark = Date.now() - Date.parse(son.tarih)
    if (fark >= 0 && fark <= YENI_ONARIM_SURESI_MS) {
      const katsayi = katsayiHaritasi[son.kategori] ?? katsayiHaritasi.diger
      const ekTL = tlBicimle(Number(katsayi?.yeniFiyatiTL) || 0)
      const ekAtik = kgBicimle(Number(katsayi?.ortalamaAgirlikKg) || 0)
      const ekKarbon = kgBicimle(Number(katsayi?.uretimKarbonuKg) || 0, 1)
      setBildirim((onceki) =>
        onceki || `Harika! ${son.esya || kategoriAdi(son.kategori)} etkine eklendi (+${ekTL}, +${ekAtik} e-atık, +${ekKarbon} CO₂).`,
      )
    }
  }, [katsayiHaritasi])

  const onarilanKayitlar = useMemo(
    () => kayitlar.filter((k) => k?.sonuc === 'onarildi'),
    [kayitlar],
  )

  const yardimKayitlari = useMemo(
    () => kayitlar.filter((k) => k?.sonuc === 'yardim-istendi' && !tamamlananYardimIdleri.includes(k.id)),
    [kayitlar, tamamlananYardimIdleri],
  )

  const toplamEtki = useMemo(() => {
    return onarilanKayitlar.reduce(
      (acc, kayit) => {
        const katsayi = katsayiHaritasi[kayit.kategori] ?? katsayiHaritasi.diger
        if (!katsayi) return acc
        return {
          kurtarilanEsya: acc.kurtarilanEsya + 1,
          tasarrufTL: acc.tasarrufTL + (Number(katsayi.yeniFiyatiTL) || 0),
          atikKg: acc.atikKg + (Number(katsayi.ortalamaAgirlikKg) || 0),
          karbonKg: acc.karbonKg + (Number(katsayi.uretimKarbonuKg) || 0),
        }
      },
      { kurtarilanEsya: 0, tasarrufTL: 0, atikKg: 0, karbonKg: 0 },
    )
  }, [onarilanKayitlar, katsayiHaritasi])

  const kategoriDagilimi = useMemo(() => {
    const sayac = {}
    onarilanKayitlar.forEach((k) => {
      const kat = k.kategori || 'diger'
      sayac[kat] = (sayac[kat] || 0) + 1
    })
    const liste = Object.entries(sayac).map(([kategori, adet]) => {
      const katsayi = katsayiHaritasi[kategori] ?? katsayiHaritasi.diger
      return {
        kategori,
        ad: kategoriAdi(kategori),
        adet,
        tasarrufTL: adet * (Number(katsayi?.yeniFiyatiTL) || 0),
      }
    })
    liste.sort((a, b) => b.adet - a.adet || b.tasarrufTL - a.tasarrufTL)
    return liste
  }, [onarilanKayitlar, katsayiHaritasi])

  const enYuksekKategoriAdeti = kategoriDagilimi[0]?.adet || 1

  const tersGecmis = useMemo(
    () => [...kayitlar].reverse(),
    [kayitlar],
  )

  const okulSiralamasi = useMemo(() => {
    const guncel = okullar.map((item) => {
      const kullanicininOkulu = item.okul === seciliOkul
      const eklenecek = kullanicininOkulu ? onarilanKayitlar.length : 0
      return {
        ...item,
        kullanicininOkulu,
        toplamTamir: (Number(item.tamirSayisi) || 0) + eklenecek,
      }
    })
    guncel.sort((a, b) => b.toplamTamir - a.toplamTamir)
    return guncel
  }, [okullar, seciliOkul, onarilanKayitlar.length])

  const sehirSiralamasi = useMemo(() => {
    const harita = {}
    okulSiralamasi.forEach((item) => {
      const sehir = item.sehir || 'Diğer'
      if (!harita[sehir]) {
        harita[sehir] = {
          sehir,
          toplamTamir: 0,
          okulSayisi: 0,
          kullanicininSehri: false,
        }
      }
      harita[sehir].toplamTamir += item.toplamTamir
      harita[sehir].okulSayisi += 1
      if (item.kullanicininOkulu) {
        harita[sehir].kullanicininSehri = true
      }
    })
    return Object.values(harita).sort((a, b) => b.toplamTamir - a.toplamTamir)
  }, [okulSiralamasi])

  function okulDegistir(yeniOkul) {
    setSeciliOkul(yeniOkul)
    try {
      localStorage.setItem(SECILI_OKUL_ANAHTARI, yeniOkul)
    } catch {
      // Yerel depolama kapalıysa sessizce geç.
    }
  }

  function tamirEkle(e) {
    e.preventDefault()
    const temizEsya = esyaAdi.trim() || kategoriAdi(seciliKategori)
    try {
      tamirKaydet({
        kategori: seciliKategori,
        esya: temizEsya,
        sonuc: 'onarildi',
      })
    } catch {
      return
    }
    const guncel = tamirKayitlariniGetir()
    setKayitlar(guncel)
    setEsyaAdi('')

    const katsayi = katsayiHaritasi[seciliKategori] ?? katsayiHaritasi.diger
    const ekTL = tlBicimle(Number(katsayi?.yeniFiyatiTL) || 0)
    const ekAtik = kgBicimle(Number(katsayi?.ortalamaAgirlikKg) || 0)
    const ekKarbon = kgBicimle(Number(katsayi?.uretimKarbonuKg) || 0, 1)
    setBildirim(`${temizEsya} kaydedildi: +${ekTL}, +${ekAtik} e-atık, +${ekKarbon} CO₂ önlendi.`)
  }

  function yardimiOnarildiIsaretle(kayit) {
    if (!kayit || tamamlananYardimIdleri.includes(kayit.id)) return
    const kategori = kayit.kategori || 'diger'
    const ad = kayit.esya || kategoriAdi(kategori)
    try {
      tamirKaydet({
        kategori,
        esya: ad,
        sonuc: 'onarildi',
      })
    } catch {
      return
    }
    const yeniListe = [...tamamlananYardimIdleri, kayit.id]
    setTamamlananYardimIdleri(yeniListe)
    try {
      localStorage.setItem(TAMAMLANAN_YARDIM_ANAHTARI, JSON.stringify(yeniListe))
    } catch {
      // localStorage kullanılamıyorsa sessizce geç.
    }
    setKayitlar(tamirKayitlariniGetir())
    const katsayi = katsayiHaritasi[kategori] ?? katsayiHaritasi.diger
    const ekTL = tlBicimle(Number(katsayi?.yeniFiyatiTL) || 0)
    const ekAtik = kgBicimle(Number(katsayi?.ortalamaAgirlikKg) || 0)
    const ekKarbon = kgBicimle(Number(katsayi?.uretimKarbonuKg) || 0, 1)
    setBildirim(`${ad} onarıldı olarak eklendi: +${ekTL}, +${ekAtik} e-atık, +${ekKarbon} CO₂ önlendi.`)
  }

  function aktifTeshisiKapat() {
    sonTeshisiKaydet(null)
    setAktifTeshis(null)
  }

  const aktifTeshisAdi = aktifTeshis ? teshisEsyaAdi(aktifTeshis) || aktifTeshis.esya : ''
  const sonOnarilan = onarilanKayitlar.at(-1)
  const aktifTeshisAzOnceOnarildi = Boolean(
    aktifTeshis &&
      sonOnarilan &&
      sonOnarilan.kategori === aktifTeshis.kategori &&
      sonOnarilan.esya === aktifTeshisAdi &&
      sonOnarilan.tarih &&
      Date.now() - Date.parse(sonOnarilan.tarih) <= YENI_ONARIM_SURESI_MS,
  )

  // Ortalama binek otomobil için ~0.17 kg CO2/km, bir telefon tam şarjı için ~0.008 kg CO2 varsayımı.
  const otomobilKm = Math.round(toplamEtki.karbonKg / 0.17)
  const telefonSarji = Math.round(toplamEtki.karbonKg / 0.008)

  return (
    <section className="page etki-page">
      <header className="etki-header">
        <div>
          <h1>Etkim</h1>
          <p className="lead">
            Çöpe atmadan onardığın her eşya cebinde para, doğada önlenen elektronik atık ve karbon olarak birikir.
          </p>
        </div>
        {yardimKayitlari.length > 0 && (
          <Link to="/yardim" className="etki-yardim-rozet">
            <span>{yardimKayitlari.length} yardım talebi bekliyor</span>
          </Link>
        )}
      </header>

      {bildirim && (
        <div className="etki-bildirim" role="status" aria-live="polite">
          <span>{bildirim}</span>
          <div className="etki-bildirim-eylemler">
            <Link
              to="/teshis"
              className="etki-bildirim-link"
              onClick={() => sonTeshisiKaydet(null)}
            >
              Başka eşya onar
            </Link>
            <button
              type="button"
              className="etki-bildirim-kapat"
              onClick={() => setBildirim('')}
            >
              Kapat
            </button>
          </div>
        </div>
      )}

      {aktifTeshis && !aktifTeshisAzOnceOnarildi && (
        <aside className="card etki-devam-bandi" aria-label="Devam eden teşhis">
          <div className="etki-devam-metin">
            <span className="eyebrow">Devam eden teşhis</span>
            <strong>{aktifTeshisAdi}</strong>
            {aktifTeshis.ariza && <p>{aktifTeshis.ariza}</p>}
          </div>
          <div className="etki-devam-eylemler">
            {aktifTeshis.zorluk !== 'usta' && (
              <Link to="/rehber" className="btn btn-primary etki-devam-btn">
                <IconWrench />
                <span>Rehbere devam et</span>
              </Link>
            )}
            <Link to="/yardim" className="btn btn-secondary etki-devam-btn">
              <IconPeople />
              <span>Yardım al</span>
            </Link>
            <button type="button" className="link-btn" onClick={aktifTeshisiKapat}>
              Kapat
            </button>
          </div>
        </aside>
      )}

      <div className="etki-kpi-izgara" aria-label="Toplam sürdürülebilirlik etkisi">
        <article className="card etki-kpi-kart">
          <span className="etki-kpi-etiket">Kurtarılan eşya</span>
          <strong className="etki-kpi-deger">{toplamEtki.kurtarilanEsya}</strong>
          <span className="etki-kpi-alt">Kendi onardığın eşya</span>
        </article>

        <article className="card etki-kpi-kart etki-kpi-vurgu">
          <span className="etki-kpi-etiket">Tasarruf</span>
          <strong className="etki-kpi-deger">{tlBicimle(toplamEtki.tasarrufTL)}</strong>
          <span className="etki-kpi-alt">Yenisini almayarak korunan bütçe</span>
        </article>

        <article className="card etki-kpi-kart">
          <span className="etki-kpi-etiket">Önlenen elektronik atık</span>
          <strong className="etki-kpi-deger">{kgBicimle(toplamEtki.atikKg)}</strong>
          <span className="etki-kpi-alt">Çöpe gitmeyen donanım ağırlığı</span>
        </article>

        <article className="card etki-kpi-kart">
          <span className="etki-kpi-etiket">Önlenen karbon salımı</span>
          <strong className="etki-kpi-deger">{kgBicimle(toplamEtki.karbonKg, 1)} CO₂</strong>
          <span className="etki-kpi-alt">Üretim kaynaklı salım tasarrufu</span>
        </article>
      </div>

      {ornekKatsayiVar && (
        <p className="etki-veri-notu">
          Bazı etki katsayıları henüz örnek değerlerle hesaplanıyor; kaynaklı veriler girildikçe tutarlar otomatik güncellenir.
        </p>
      )}

      {toplamEtki.karbonKg > 0 && (
        <div className="card etki-karsilik-bandi">
          <span className="etki-karsilik-ikon" aria-hidden="true">
            <IconLeaf />
          </span>
          <p>
            Önlediğin <strong>{kgBicimle(toplamEtki.karbonKg, 1)} CO₂</strong>, yaklaşık{' '}
            <strong>{new Intl.NumberFormat('tr-TR').format(otomobilKm)} km</strong> otomobil yolculuğuna veya{' '}
            <strong>{new Intl.NumberFormat('tr-TR').format(telefonSarji)}</strong> tam telefon şarjına eşdeğerdir.
          </p>
        </div>
      )}

      <div className="etki-iki-sutun">
        <div className="etki-sol-sutun">
          <section className="card etki-kayit-karti" aria-labelledby="tamir-ekle-baslik">
            <div className="etki-bolum-baslik">
              <IconWrench />
              <div>
                <h2 id="tamir-ekle-baslik">Tamirini kaydet</h2>
                <p>Tamamladığın bir onarımı ekleyip etki rakamlarını anında güncelleyebilirsin.</p>
              </div>
            </div>

            <form className="etki-form" onSubmit={tamirEkle}>
              <div className="etki-form-satir">
                <div>
                  <label className="etki-etiket" htmlFor="etki-kategori">
                    Eşya türü
                  </label>
                  <select
                    id="etki-kategori"
                    className="etki-input"
                    value={seciliKategori}
                    onChange={(e) => setSeciliKategori(e.target.value)}
                  >
                    {KATEGORI_LISTESI.map((k) => (
                      <option key={k.kimlik} value={k.kimlik}>
                        {k.ad}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="etki-etiket" htmlFor="etki-esya">
                    Eşya adı (isteğe bağlı)
                  </label>
                  <input
                    id="etki-esya"
                    type="text"
                    className="etki-input"
                    maxLength={60}
                    placeholder="Örn: Kablosuz kulaklık"
                    value={esyaAdi}
                    onChange={(e) => setEsyaAdi(e.target.value)}
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary etki-ekle-btn">
                <span>Onardım, etkime ekle</span>
                <IconArrow />
              </button>
            </form>
          </section>

          <section className="card etki-gecmis-karti" aria-labelledby="gecmis-baslik">
            <h2 id="gecmis-baslik">Kategori dağılımı ve geçmiş</h2>

            {kayitlar.length === 0 ? (
              <div className="etki-bos">
                <p>
                  Henüz kayıtlı bir tamirin yok. İlk eşyanı fotoğrafla teşhis edip onararak etkinin arttığını burada görebilirsin.
                </p>
                <Link to="/teshis" className="btn btn-primary">
                  <IconCamera />
                  <span>Fotoğrafla teşhis başlat</span>
                </Link>
              </div>
            ) : (
              <>
                {kategoriDagilimi.length > 0 && (
                  <ul className="etki-dagilim-listesi" aria-label="Onarılan eşya dağılımı">
                    {kategoriDagilimi.map((item) => (
                      <li key={item.kategori} className="etki-dagilim-satir">
                        <div className="etki-dagilim-ust">
                          <span>{item.ad}</span>
                          <span>
                            {item.adet} eşya · {tlBicimle(item.tasarrufTL)}
                          </span>
                        </div>
                        <div className="etki-cubuk-zemin" aria-hidden="true">
                          <div
                            className="etki-cubuk-dolu"
                            style={{ width: `${Math.round((item.adet / enYuksekKategoriAdeti) * 100)}%` }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                )}

                <ul className="etki-gecmis-listesi" aria-label="Tamir kayıtları">
                  {tersGecmis.map((kayit) => {
                    const onarildiMi = kayit.sonuc === 'onarildi'
                    const yardimTamamlandi = tamamlananYardimIdleri.includes(kayit.id)
                    const katsayi = katsayiHaritasi[kayit.kategori] ?? katsayiHaritasi.diger
                    return (
                      <li key={kayit.id} className="etki-gecmis-oge">
                        <div className="etki-gecmis-sol">
                          <strong>{kayit.esya || kategoriAdi(kayit.kategori)}</strong>
                          <span className="etki-gecmis-alt">
                            {kategoriAdi(kayit.kategori)}
                            {kayit.tarih ? ` · ${tarihBicimle(kayit.tarih)}` : ''}
                          </span>
                        </div>
                        <div className="etki-gecmis-sag">
                          <span className={`etki-durum-rozet ${onarildiMi ? 'onarildi' : 'yardim'}`}>
                            {onarildiMi ? 'Onarıldı' : yardimTamamlandi ? 'Tamamlandı' : 'Yardım istendi'}
                          </span>
                          {onarildiMi && katsayi && (
                            <span className="etki-gecmis-katki">
                              +{tlBicimle(Number(katsayi.yeniFiyatiTL) || 0)}
                            </span>
                          )}
                          {!onarildiMi && !yardimTamamlandi && (
                            <button
                              type="button"
                              className="etki-tamamla-btn"
                              onClick={() => yardimiOnarildiIsaretle(kayit)}
                            >
                              Onarıldı olarak kaydet
                            </button>
                          )}
                        </div>
                      </li>
                    )
                  })}
                </ul>

                <div className="etki-akis-eylemler">
                  <Link
                    to="/teshis"
                    className="btn btn-secondary"
                    onClick={() => sonTeshisiKaydet(null)}
                  >
                    <IconCamera />
                    <span>Yeni eşya teşhis et</span>
                  </Link>
                  <Link to="/yardim" className="btn btn-secondary">
                    <IconPeople />
                    <span>Yardım ve buluşmalar</span>
                  </Link>
                </div>
              </>
            )}
          </section>
        </div>

        <section className="card etki-siralama-karti" aria-labelledby="siralama-baslik">
          <div className="etki-siralama-ust">
            <h2 id="siralama-baslik">Topluluk sıralaması</h2>
            <p>Tamir ettikçe okulunun ve şehrinin sırası yükselir.</p>
          </div>

          <div className="etki-okul-secici">
            <label className="etki-etiket" htmlFor="secili-okul">
              Okulunu seç
            </label>
            <select
              id="secili-okul"
              className="etki-input"
              value={seciliOkul}
              onChange={(e) => okulDegistir(e.target.value)}
            >
              {okullar.map((item) => (
                <option key={item.okul} value={item.okul}>
                  {item.okul} ({item.sehir})
                </option>
              ))}
            </select>
          </div>

          <div className="etki-sekmeler" role="tablist" aria-label="Sıralama görünümü">
            <button
              type="button"
              role="tab"
              aria-selected={siralamaSekmesi === 'okul'}
              className={`etki-sekme ${siralamaSekmesi === 'okul' ? 'aktif' : ''}`}
              onClick={() => setSiralamaSekmesi('okul')}
            >
              Okul sıralaması
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={siralamaSekmesi === 'sehir'}
              className={`etki-sekme ${siralamaSekmesi === 'sehir' ? 'aktif' : ''}`}
              onClick={() => setSiralamaSekmesi('sehir')}
            >
              Şehir sıralaması
            </button>
          </div>

          {siralamaSekmesi === 'okul' ? (
            <ol className="etki-siralama-listesi">
              {okulSiralamasi.map((item, index) => (
                <li
                  key={item.okul}
                  className={`etki-siralama-satir ${item.kullanicininOkulu ? 'benim' : ''}`}
                >
                  <span className="etki-sira-no">{index + 1}</span>
                  <div className="etki-sira-bilgi">
                    <div className="etki-sira-baslik">
                      <strong>{item.okul}</strong>
                      {item.kullanicininOkulu && <span className="etki-senin-rozet">Senin okulun</span>}
                    </div>
                    <span className="etki-sira-alt">{item.sehir}</span>
                  </div>
                  <strong className="etki-sira-sayi">{item.toplamTamir} tamir</strong>
                </li>
              ))}
            </ol>
          ) : (
            <ol className="etki-siralama-listesi">
              {sehirSiralamasi.map((item, index) => (
                <li
                  key={item.sehir}
                  className={`etki-siralama-satir ${item.kullanicininSehri ? 'benim' : ''}`}
                >
                  <span className="etki-sira-no">{index + 1}</span>
                  <div className="etki-sira-bilgi">
                    <div className="etki-sira-baslik">
                      <strong>{item.sehir}</strong>
                      {item.kullanicininSehri && <span className="etki-senin-rozet">Senin şehrin</span>}
                    </div>
                    <span className="etki-sira-alt">{item.okulSayisi} üniversite</span>
                  </div>
                  <strong className="etki-sira-sayi">{item.toplamTamir} tamir</strong>
                </li>
              ))}
            </ol>
          )}

          <p className="etki-demo-notu">Örnek topluluk verisiyle gösterilmektedir.</p>

          <details className="etki-katsayi-detay">
            <summary>Hesaplamada kullanılan kategori katsayıları ve kaynaklar</summary>
            <div className="etki-tablo-sarici">
              <table className="etki-tablo">
                <thead>
                  <tr>
                    <th>Eşya</th>
                    <th>Ağırlık</th>
                    <th>Yeni fiyatı</th>
                    <th>Karbon</th>
                  </tr>
                </thead>
                <tbody>
                  {katsayilar.map((k) => {
                    const kaynak = gecerliKaynakUrl(k.kaynak)
                    return (
                      <tr key={k.kategori}>
                        <td>
                          {kategoriAdi(k.kategori)}
                          {kaynak && (
                            <>
                              {' '}
                              <a href={kaynak} target="_blank" rel="noopener noreferrer">
                                (kaynak)
                              </a>
                            </>
                          )}
                        </td>
                        <td>{kgBicimle(Number(k.ortalamaAgirlikKg) || 0)}</td>
                        <td>{tlBicimle(Number(k.yeniFiyatiTL) || 0)}</td>
                        <td>{kgBicimle(Number(k.uretimKarbonuKg) || 0, 1)}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
            {katsayilar.some((k) => k.kaynaklar) && (
              <ul className="etki-kaynak-listesi">
                {katsayilar
                  .filter((k) => k.kaynaklar)
                  .map((k) => (
                    <li key={`kaynak-${k.kategori}`}>
                      <strong>{kategoriAdi(k.kategori)}:</strong>{' '}
                      {[k.kaynaklar.agirlik, k.kaynaklar.fiyat, k.kaynaklar.karbon].filter(Boolean).join(' · ')}
                    </li>
                  ))}
              </ul>
            )}
          </details>
        </section>
      </div>
    </section>
  )
}
