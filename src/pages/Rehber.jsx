import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { sonTeshisiGetir, sonTeshisiKaydet } from '../lib/teshis.js'
import { rehberIste, kayitliRehber, kayitliAdim, adimKaydet } from '../lib/rehber.js'
import { tamirKaydet } from '../lib/tamirKayitlari.js'
import { ApiHatasi } from '../lib/api.js'
import { IconCamera, IconPeople, IconWrench, IconLeaf } from '../components/Icons.jsx'
import TakildimPaneli from '../components/TakildimPaneli.jsx'
import './Rehber.css'

const BEKLEME_MESAJLARI = ['iFixit\'te rehber aranıyor…', 'En uygun rehber seçiliyor…', 'Sade Türkçeye çevriliyor…', 'Neredeyse hazır…']
const ZORLUK_ADI = { kolay: 'Kolay', orta: 'Orta', zor: 'Zor' }

export default function Rehber() {
  const [teshis] = useState(() => sonTeshisiGetir())
  const [rehber, setRehber] = useState(() => (teshis ? kayitliRehber(teshis) : null))
  const [adim, setAdim] = useState(() => (teshis ? kayitliAdim(teshis) : -1))
  const [yukleniyor, setYukleniyor] = useState(false)
  const [beklemeSirasi, setBeklemeSirasi] = useState(0)
  const [hata, setHata] = useState('')

  const uygun = teshis?.fotografUygun && teshis.zorluk !== 'usta'

  async function yukle() {
    setHata('')
    setYukleniyor(true)
    try {
      setRehber(await rehberIste(teshis))
    } catch (e) {
      setHata(e instanceof ApiHatasi ? e.message : 'Rehber hazırlanamadı. Tekrar dene.')
    } finally {
      setYukleniyor(false)
    }
  }

  // Ekran açılınca rehberi bir kez iste (geliştirme modunda React efekti iki kez çalıştırır)
  const istendi = useRef(false)
  useEffect(() => {
    if (istendi.current || !uygun || rehber) return
    istendi.current = true
    yukle()
  }, [])

  useEffect(() => {
    if (!yukleniyor) return
    setBeklemeSirasi(0)
    const z = setInterval(() => setBeklemeSirasi((s) => Math.min(s + 1, BEKLEME_MESAJLARI.length - 1)), 2000)
    return () => clearInterval(z)
  }, [yukleniyor])

  function adimaGit(yeni) {
    setAdim(yeni)
    adimKaydet(teshis, yeni)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function onardim() {
    tamirKaydet({ kategori: teshis.kategori, esya: teshis.esya, sonuc: 'onarildi' })
    adimaGit('bitti')
  }

  if (!teshis) {
    return (
      <Sayfa>
        <div className="card rehber-bos">
          <p>Rehber, teşhis edilen eşyaya göre hazırlanır. Önce bozuk eşyanın fotoğrafını çek.</p>
          <Link to="/teshis" className="btn btn-primary btn-lg">
            <IconCamera />
            Teşhise başla
          </Link>
        </div>
      </Sayfa>
    )
  }

  if (!uygun) {
    return (
      <Sayfa esya={teshis.esya}>
        <div className="card rehber-bos">
          <p className="uyari uyari-hata">
            <strong>Bu tamir usta işi.</strong> {teshis.ariza}. Kendin açmaya ya da onarmaya çalışma; yanlış bir adım
            yangın ya da elektrik çarpması gibi tehlikelere yol açabilir.
          </p>
          <Link to="/yardim" className="btn btn-primary btn-lg">
            <IconPeople />
            Yardım al
          </Link>
        </div>
      </Sayfa>
    )
  }

  if (!rehber) {
    return (
      <Sayfa esya={teshis.esya}>
        {hata ? (
          <div className="card rehber-bos">
            <p className="uyari uyari-hata" role="alert">{hata}</p>
            <button type="button" className="btn btn-primary btn-lg" onClick={yukle}>Tekrar dene</button>
          </div>
        ) : (
          <div className="card rehber-yukleniyor" role="status">
            <span className="donen donen-koyu" aria-hidden="true" />
            <p>{BEKLEME_MESAJLARI[beklemeSirasi]}</p>
            <div className="iskelet" aria-hidden="true"><span /><span /><span /></div>
          </div>
        )}
      </Sayfa>
    )
  }

  const toplam = rehber.adimlar.length

  if (adim === 'bitti') {
    return (
      <Sayfa esya={teshis.esya}>
        <div className="card rehber-bitti">
          <span className="rehber-bitti-ikon"><IconLeaf /></span>
          <h2>Tebrikler, onardın!</h2>
          <p>
            {teshis.esya} çöpe gitmedi.
            {teshis.yeniFiyatiTL > 0 && (
              <> Yenisini almadığın için cebinde yaklaşık <strong>{(teshis.yeniFiyatiTL - teshis.tahminiTamirMaliyetiTL).toLocaleString('tr-TR')} TL</strong> kaldı.</>
            )}
          </p>
          <Link to="/etki" className="btn btn-primary btn-lg">
            <IconLeaf />
            Etkimi gör
          </Link>
          <Link to="/teshis" className="btn btn-secondary" onClick={() => sonTeshisiKaydet(null)}>
            Başka bir eşya onar
          </Link>
        </div>
      </Sayfa>
    )
  }

  if (adim === -1 || typeof adim !== 'number' || adim >= toplam) {
    return (
      <Sayfa esya={teshis.esya}>
        <article className="card rehber-ozet">
          <h2>{rehber.baslik}</h2>
          {rehber.ozet && <p>{rehber.ozet}</p>}
          <ul className="rehber-bilgi">
            {rehber.sure && <li>⏱ {rehber.sure}</li>}
            <li>{ZORLUK_ADI[rehber.zorluk]}</li>
            <li>{toplam} adım</li>
          </ul>

          {rehber.guvenlik.length > 0 && (
            <section className="uyari uyari-dikkat">
              <strong>Başlamadan önce</strong>
              <ul>{rehber.guvenlik.map((g) => <li key={g}>{g}</li>)}</ul>
            </section>
          )}

          {rehber.aletler.length > 0 && (
            <section>
              <h3>Gerekenler</h3>
              <ul className="etiketler">{rehber.aletler.map((a) => <li key={a}>{a}</li>)}</ul>
            </section>
          )}

          <button type="button" className="btn btn-primary btn-lg" onClick={() => adimaGit(0)}>
            <IconWrench />
            Başla
          </button>
          <Kaynak kaynak={rehber.kaynak} />
        </article>
      </Sayfa>
    )
  }

  const a = rehber.adimlar[adim]
  const son = adim === toplam - 1

  return (
    <Sayfa esya={teshis.esya}>
      <div className="rehber-ilerleme" aria-hidden="true">
        <span style={{ width: `${((adim + 1) / toplam) * 100}%` }} />
      </div>
      <article className="card rehber-adim" aria-live="polite">
        <p className="rehber-adim-no">Adım {adim + 1} <span>/ {toplam}</span></p>
        {a.gorsel && <img src={a.gorsel} alt={`Adım ${adim + 1} fotoğrafı`} loading="lazy" />}
        <p className="rehber-adim-metin">{a.metin}</p>
        {a.uyari && <p className="uyari uyari-dikkat"><strong>Dikkat:</strong> {a.uyari}</p>}

        <div className="rehber-dugmeler">
          <button type="button" className="btn btn-secondary" onClick={() => adimaGit(adim - 1)}>
            {adim === 0 ? 'Özete dön' : 'Geri'}
          </button>
          {son ? (
            <button type="button" className="btn btn-primary" onClick={onardim}>Onardım!</button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={() => adimaGit(adim + 1)}>Sonraki adım</button>
          )}
        </div>
        {son && (
          <Link to="/yardim" className="rehber-yardim">Olmadı mı? Yardım al</Link>
        )}
        <TakildimPaneli key={adim} teshis={teshis} rehber={rehber} adimSirasi={adim} />
      </article>
      <Kaynak kaynak={rehber.kaynak} />
    </Sayfa>
  )
}

function Sayfa({ esya, children }) {
  return (
    <section className="page rehber">
      <h1>Tamir rehberi</h1>
      <p className="lead">{esya ? `${esya} · adım adım, sade Türkçe` : 'Adım adım, sade Türkçe tamir talimatları.'}</p>
      <div className="rehber-icerik">{children}</div>
    </section>
  )
}

// iFixit lisansı (CC BY-NC-SA 3.0) kaynak gösterimini zorunlu kılar.
function Kaynak({ kaynak }) {
  if (!kaynak) {
    return <p className="rehber-kaynak">Bu adımları yapay zeka hazırladı; fotoğraf yok. Emin olmadığın adımda dur ve yardım iste.</p>
  }
  return (
    <p className="rehber-kaynak">
      Kaynak: <a href={kaynak.url} target="_blank" rel="noopener noreferrer">{kaynak.baslik}</a> · {kaynak.yazar} ·
      iFixit · <a href="https://creativecommons.org/licenses/by-nc-sa/3.0/deed.tr" target="_blank" rel="noopener noreferrer">{kaynak.lisans}</a>.
      Yapay zeka ile Türkçeye uyarlandı.
    </p>
  )
}
