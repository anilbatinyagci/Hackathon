import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { fotografiHazirla, GorselHatasi } from '../lib/gorsel.js'
import { teshisIste, sonTeshisiKaydet, sonTeshisiGetir, esyaAdi } from '../lib/teshis.js'
import { ApiHatasi } from '../lib/api.js'
import { IconCamera, IconSpark, IconCheck, IconShield } from '../components/Icons.jsx'
import TeshisSonucu from '../components/TeshisSonucu.jsx'
import TeshisSorusu from '../components/TeshisSorusu.jsx'
import UrunOnayi from '../components/UrunOnayi.jsx'
import { useKamera } from '../components/Kamera.jsx'
import Urun3D from '../components/Urun3D.jsx'
import KronikArizalar from '../components/KronikArizalar.jsx'
import KelimeKelime from '../components/KelimeKelime.jsx'
import { kronikTara } from '../lib/kronik.js'
import { KATEGORI_ORNEKLERI, kategoriAdi } from '../lib/kategoriler.js'
import './Teshis.css'

const ACIKLAMA_SINIRI = 300
const EN_FAZLA_SORU = 5 // sunucudaki sınırla aynı (netlify/functions/teshis.mjs)

const hataMesaji = (e) => (e instanceof ApiHatasi ? e.message : 'Beklenmeyen bir sorun oldu. Tekrar dene.')
const yukariKaydir = () => window.scrollTo({ top: 0, behavior: 'smooth' })
const BEKLEME_MESAJLARI = ['Fotoğraf inceleniyor…', 'Eşya tanınıyor…', 'Arıza aranıyor…', 'Neredeyse hazır…']

export default function Teshis() {
  // Ana sayfadaki arama kutusu ya da kategori kutusundan gelindiyse: yeni teşhis, açıklama hazır
  const { state: gelen } = useLocation()
  const yeniBaslangic = Boolean(gelen?.aciklama || gelen?.kategori)
  const kategoriIpucu = KATEGORI_ORNEKLERI[gelen?.kategori] ? gelen.kategori : null
  const kameraGirdisi = useRef(null)
  const galeriGirdisi = useRef(null)
  const [fotograf, setFotograf] = useState(null)
  const [aciklama, setAciklama] = useState(() => (gelen?.aciklama ?? '').slice(0, ACIKLAMA_SINIRI))
  const [hazirlaniyor, setHazirlaniyor] = useState(false)
  const [teshisEdiliyor, setTeshisEdiliyor] = useState(false)
  const [beklemeSirasi, setBeklemeSirasi] = useState(0)
  const [hata, setHata] = useState('')
  const [sonuc, setSonuc] = useState(() => (yeniBaslangic ? null : sonTeshisiGetir()))
  // Modelin internetten taranan kronik arızaları: { durum: 'taraniyor' | 'hazir' | 'hata', veri }
  const [kronik, setKronik] = useState(() => (sonuc?.kronik ? { durum: 'hazir', veri: sonuc.kronik } : null))
  const kronikIstendi = useRef(false)
  // Soru aşaması: yanitlar[i], i soru cevaplandıktan sonraki teşhistir. gecmis = verilen cevaplar.
  const [yanitlar, setYanitlar] = useState([])
  const [gecmis, setGecmis] = useState([])
  const [cevapBekleniyor, setCevapBekleniyor] = useState(false)
  const [soruHatasi, setSoruHatasi] = useState('')
  // Eşya onayı: ilk teşhisten sonra "Eşyan bu mu?" sorulur. null (henüz yok) | 'soruluyor' | 'elle' | 'tamam'
  const [onay, setOnay] = useState(null)
  // Genç eşyayı elle girdiyse { kategori, marka, model, esya }: sonraki bütün isteklerde gönderilir
  const [urun, setUrun] = useState(null)
  const [elleBekleniyor, setElleBekleniyor] = useState(false)
  const [elleHata, setElleHata] = useState('')
  const guncel = yanitlar.at(-1)
  const kamera = useKamera((dosya) => dosyaIsle(dosya), kameraGirdisi, galeriGirdisi)

  // Teşhis sürerken bekleme mesajını değiştir
  useEffect(() => {
    if (!teshisEdiliyor) return
    setBeklemeSirasi(0)
    const zamanlayici = setInterval(
      () => setBeklemeSirasi((s) => Math.min(s + 1, BEKLEME_MESAJLARI.length - 1)),
      1800,
    )
    return () => clearInterval(zamanlayici)
  }, [teshisEdiliyor])

  // Marka bilinince modelin kronik arızalarını bir kez tara (teşhisi bekletmeden, arka planda)
  function kronikBaslat(teshis) {
    if (kronikIstendi.current || !teshis?.marka || teshis.marka === 'Bilinmiyor' || teshis.fotografUygun === false) return
    kronikIstendi.current = true
    setKronik({ durum: 'taraniyor' })
    kronikTara(teshis, aciklama)
      .then((veri) => setKronik(veri ? { durum: 'hazir', veri } : null))
      .catch(() => setKronik({ durum: 'hata' }))
  }

  // Tarama, teşhis bittikten sonra gelirse son teşhise eklenir (sayfa yenilense de görünsün)
  useEffect(() => {
    if (sonuc && kronik?.durum === 'hazir' && !sonuc.kronik) {
      const yeni = { ...sonuc, kronik: kronik.veri }
      sonTeshisiKaydet(yeni)
      setSonuc(yeni)
    }
  }, [sonuc, kronik])

  function dosyaSecildi(olay) {
    const dosya = olay.target.files?.[0]
    olay.target.value = '' // aynı fotoğraf tekrar seçilebilsin
    if (dosya) dosyaIsle(dosya)
  }

  async function dosyaIsle(dosya) {
    setHata('')
    setHazirlaniyor(true)
    try {
      setFotograf(await fotografiHazirla(dosya))
    } catch (e) {
      setHata(e instanceof GorselHatasi ? e.message : 'Fotoğraf hazırlanırken bir sorun oldu. Tekrar dene.')
    } finally {
      setHazirlaniyor(false)
    }
  }

  async function teshisEt(olay) {
    olay.preventDefault()
    if (!fotograf || teshisEdiliyor) return
    setHata('')
    setTeshisEdiliyor(true)
    try {
      const ilk = await teshisIste(fotograf, aciklama)
      setGecmis([])
      setYanitlar([ilk])
      setUrun(null)
      setElleHata('')
      if (ilk.fotografUygun) {
        setOnay('soruluyor') // önce eşyayı gence onaylat
      } else {
        setOnay('tamam')
        bitir(ilk, [])
      }
      yukariKaydir()
    } catch (e) {
      setHata(hataMesaji(e))
    } finally {
      setTeshisEdiliyor(false)
    }
  }

  // Genç yapay zekanın tanıdığı eşyayı onayladı: teşhise olduğu gibi devam
  function urunuOnayla() {
    setOnay('tamam')
    kronikBaslat(guncel)
    if (!guncel.soru) bitir(guncel, [])
    yukariKaydir()
  }

  // Genç eşyayı elle girdi: teşhis bu eşyaya göre baştan istenir
  async function urunuElleGir(yeniUrun) {
    if (elleBekleniyor) return
    setElleHata('')
    setElleBekleniyor(true)
    try {
      const yeni = { ...(await teshisIste(fotograf, aciklama, [], [], yeniUrun)), elleGirildi: true }
      setUrun(yeniUrun)
      setGecmis([])
      setYanitlar([yeni])
      setOnay('tamam')
      kronikBaslat(yeni)
      if (!yeni.soru) bitir(yeni, [])
      yukariKaydir()
    } catch (e) {
      setElleHata(hataMesaji(e))
    } finally {
      setElleBekleniyor(false)
    }
  }

  async function cevapla(cevap, gorsel) {
    if (cevapBekleniyor) return
    const yeniGecmis = [...gecmis, { soru: guncel.soru.metin, cevap, ...(gorsel && { gorsel }) }]
    setSoruHatasi('')
    setCevapBekleniyor(true)
    try {
      const yanit = await teshisIste(fotograf, aciklama, yeniGecmis, kronik?.veri?.arizalar ?? [], urun)
      const yeni = urun ? { ...yanit, elleGirildi: true } : yanit
      setGecmis(yeniGecmis)
      setYanitlar((y) => [...y, yeni])
      kronikBaslat(yeni)
      if (!yeni.soru) bitir(yeni, yeniGecmis)
      yukariKaydir()
    } catch (e) {
      setSoruHatasi(hataMesaji(e))
    } finally {
      setCevapBekleniyor(false)
    }
  }

  function oncekiSoru() {
    setSoruHatasi('')
    setGecmis((g) => g.slice(0, -1))
    setYanitlar((y) => y.slice(0, -1))
  }

  function bitir(son = guncel, cevaplar = gecmis) {
    const sonTeshis = {
      ...son,
      soru: null,
      sorular: cevaplar.map(({ soru, cevap }) => ({ soru, cevap })),
      ...(kronik?.durum === 'hazir' && { kronik: kronik.veri }),
    }
    sonTeshisiKaydet(sonTeshis)
    setSonuc(sonTeshis)
    yukariKaydir()
  }

  function yenidenBasla() {
    setSonuc(null)
    setYanitlar([])
    setGecmis([])
    setFotograf(null)
    setAciklama('')
    setHata('')
    setSoruHatasi('')
    setOnay(null)
    setUrun(null)
    setElleHata('')
    setKronik(null)
    kronikIstendi.current = false
    sonTeshisiKaydet(null)
    yukariKaydir()
  }

  // Soru ve sonuç ekranları: solda içerik, sağda eşyanın döndürülebilir 3D modeli
  // Onay ekranında (ekSinif verilince) eşya henüz kesinleşmediği için genel sorunlar gösterilmez
  const ikiliDuzen = (teshis, baslik, icerik, ekSinif = '') => (
    <section className={`page teshis teshis-ikili ${ekSinif}`.trim()}>
      <div className="teshis-ikili-baslik">{baslik}</div>
      <aside className="teshis-ikili-model">
        <Urun3D kategori={teshis.kategori} bicim={teshis.bicim} marka={teshis.marka} model={teshis.model} foto={fotograf?.dataUrl} ad={esyaAdi(teshis)} />
      </aside>
      <div className="teshis-ikili-icerik">
        {icerik}
        <KronikArizalar kronik={kronik} teshis={ekSinif ? null : teshis} />
      </div>
    </section>
  )

  if (sonuc) {
    return ikiliDuzen(
      sonuc,
      <div className="soru-baslik">
        {fotograf && <img src={fotograf.dataUrl} alt="Teşhis edilen eşya" />}
        <h1><KelimeKelime>Teşhis sonucu</KelimeKelime></h1>
      </div>,
      <TeshisSonucu sonuc={sonuc} yenidenBasla={yenidenBasla} />,
    )
  }

  if (guncel && (onay === 'soruluyor' || onay === 'elle')) {
    return ikiliDuzen(
      guncel,
      <div className="soru-baslik">
        {fotograf && <img src={fotograf.dataUrl} alt="Teşhis edilen eşya" />}
        <div>
          <h1><KelimeKelime>{onay === 'elle' ? 'Eşyanı yaz' : 'Eşyanı tanıdım'}</KelimeKelime></h1>
          <p className="lead">Teşhise geçmeden önce doğru eşyaya baktığımdan emin olalım.</p>
        </div>
      </div>,
      <UrunOnayi
        tahmin={guncel}
        elleMi={onay === 'elle'}
        setElleMi={(evet) => {
          setElleHata('')
          setOnay(evet ? 'elle' : 'soruluyor')
        }}
        bekleniyor={elleBekleniyor}
        hata={elleHata}
        onayla={urunuOnayla}
        elleGir={urunuElleGir}
      />,
      'teshis-ikili-onay',
    )
  }

  if (guncel?.soru) {
    return ikiliDuzen(
      guncel,
      <div className="soru-baslik">
        {fotograf && <img src={fotograf.dataUrl} alt="Teşhis edilen eşya" />}
        <div>
          <h1><KelimeKelime>Birkaç kısa soru</KelimeKelime></h1>
          <p className="lead">{esyaAdi(guncel)} · Cevabına göre teşhisi netleştiriyorum.</p>
        </div>
      </div>,
      <TeshisSorusu
        key={gecmis.length}
        yanit={guncel}
        soruNo={gecmis.length + 1}
        enFazla={EN_FAZLA_SORU}
        bekleniyor={cevapBekleniyor}
        hata={soruHatasi}
        cevapla={cevapla}
        geri={oncekiSoru}
        bitir={() => bitir()}
      />,
    )
  }

  const mesgul = hazirlaniyor || teshisEdiliyor

  return (
    <section className="page teshis">
      <h1>
        <KelimeKelime>{kategoriIpucu ? `${kategoriAdi(kategoriIpucu)} teşhisi` : 'Fotoğrafla teşhis'}</KelimeKelime>
      </h1>
      <p className="lead">
        {aciklama && !fotograf
          ? 'Sorunu yazdın. Şimdi eşyanın fotoğrafını ekle, yapay zeka arızayı bulsun.'
          : 'Bozuk eşyanın fotoğrafını çek, yapay zeka arızayı bulsun.'}
      </p>

      <input
        ref={kameraGirdisi}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={dosyaSecildi}
        hidden
      />
      <input ref={galeriGirdisi} type="file" accept="image/*" onChange={dosyaSecildi} hidden />
      {kamera.pencere}

      <div className="teshis-duzen">
      <form onSubmit={teshisEt} className="teshis-form">
        {fotograf ? (
          <figure className={`card foto-onizleme${teshisEdiliyor ? ' inceleniyor' : ''}`}>
            <div className="foto-cerceve">
              <img src={fotograf.dataUrl} alt="Teşhis için seçilen fotoğraf" />
              {teshisEdiliyor && <span className="tarama" aria-hidden="true" />}
            </div>
            {!teshisEdiliyor && (
              <figcaption>
                <button type="button" className="btn btn-secondary" onClick={kamera.ac}>
                  Yeniden çek
                </button>
                <button type="button" className="btn btn-secondary" onClick={() => galeriGirdisi.current.click()}>
                  Başka fotoğraf seç
                </button>
                <button type="button" className="link-btn" onClick={() => setFotograf(null)}>
                  Kaldır
                </button>
              </figcaption>
            )}
          </figure>
        ) : (
          <div className="card foto-sec">
            <span className="foto-sec-ikon"><IconCamera /></span>
            <p className="foto-sec-baslik">Eşyanın fotoğrafını ekle</p>
            <p className="foto-sec-ipucu">Eşya net görünsün. Bozuk yer varsa yakından çek.</p>
            <div className="foto-sec-dugmeler">
              <button
                type="button"
                className="btn btn-primary"
                onClick={kamera.ac}
                disabled={hazirlaniyor}
              >
                <IconCamera />
                Fotoğraf çek
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => galeriGirdisi.current.click()}
                disabled={hazirlaniyor}
              >
                Galeriden seç
              </button>
            </div>
            {hazirlaniyor && <p className="durum" role="status">Fotoğraf hazırlanıyor…</p>}
          </div>
        )}

        {hata && <p className="uyari uyari-hata" role="alert">{hata}</p>}

        <label className="alan">
          <span className="alan-baslik">Sorunu kısaca anlat <span className="istege-bagli">(isteğe bağlı)</span></span>
          <textarea
            value={aciklama}
            onChange={(e) => setAciklama(e.target.value.slice(0, ACIKLAMA_SINIRI))}
            rows={3}
            disabled={teshisEdiliyor}
            placeholder={KATEGORI_ORNEKLERI[kategoriIpucu] ?? 'Örnek: Sol kulaklık ses vermiyor, şarj kutusunda ışık yanmıyor.'}
          />
          <span className="alan-sayac">{aciklama.length}/{ACIKLAMA_SINIRI}</span>
        </label>

        <button type="submit" className="btn btn-primary btn-lg" disabled={!fotograf || mesgul}>
          {teshisEdiliyor ? (
            <>
              <span className="donen" aria-hidden="true" />
              <span role="status">{BEKLEME_MESAJLARI[beklemeSirasi]}</span>
            </>
          ) : (
            'Teşhis et'
          )}
        </button>
      </form>

      <aside className="teshis-ipuclari" aria-label="İpuçları">
        <section className="card">
          <h2>İyi bir fotoğraf için</h2>
          <ul>
            <li><IconSpark />Işık bol olsun, flaş yansıtmasın.</li>
            <li><IconCamera />Bozuk yeri yakından ve net çek.</li>
            <li><IconCheck />Karede tek eşya olsun.</li>
          </ul>
        </section>
        <section className="card teshis-ipucu-guvenlik">
          <h2><IconShield />Önce güvenlik</h2>
          <p>Şişmiş batarya, yanık kokusu ya da kıvılcım varsa eşyayı kullanma ve prizden çek.</p>
        </section>
      </aside>
      </div>
    </section>
  )
}
