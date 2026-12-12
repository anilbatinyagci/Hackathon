import { useRef, useState } from 'react'
import { fotografiHazirla, GorselHatasi } from '../lib/gorsel.js'
import { IconCamera } from '../components/Icons.jsx'
import './Teshis.css'

const ACIKLAMA_SINIRI = 300

export default function Teshis() {
  const kameraGirdisi = useRef(null)
  const galeriGirdisi = useRef(null)
  const [fotograf, setFotograf] = useState(null)
  const [aciklama, setAciklama] = useState('')
  const [hazirlaniyor, setHazirlaniyor] = useState(false)
  const [hata, setHata] = useState('')
  const [bilgi, setBilgi] = useState('')

  async function dosyaSecildi(olay) {
    const dosya = olay.target.files?.[0]
    olay.target.value = '' // aynı fotoğraf tekrar seçilebilsin
    if (!dosya) return
    setHata('')
    setBilgi('')
    setHazirlaniyor(true)
    try {
      setFotograf(await fotografiHazirla(dosya))
    } catch (e) {
      setHata(e instanceof GorselHatasi ? e.message : 'Fotoğraf hazırlanırken bir sorun oldu. Tekrar dene.')
    } finally {
      setHazirlaniyor(false)
    }
  }

  function fotografiKaldir() {
    setFotograf(null)
    setBilgi('')
  }

  function teshisEt(olay) {
    olay.preventDefault()
    // Yapay zeka teşhisi G-07 görevinde buraya bağlanacak.
    setBilgi('Fotoğraf hazır. Yapay zeka teşhisi bir sonraki adımda (G-07) eklenecek.')
  }

  return (
    <section className="page teshis">
      <h1>Fotoğrafla teşhis</h1>
      <p className="lead">Bozuk eşyanın fotoğrafını çek, yapay zeka arızayı bulsun.</p>

      <input
        ref={kameraGirdisi}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={dosyaSecildi}
        hidden
      />
      <input ref={galeriGirdisi} type="file" accept="image/*" onChange={dosyaSecildi} hidden />

      <form onSubmit={teshisEt} className="teshis-form">
        {fotograf ? (
          <figure className="card foto-onizleme">
            <img src={fotograf.dataUrl} alt="Teşhis için seçilen fotoğraf" />
            <figcaption>
              <button type="button" className="btn btn-secondary" onClick={() => kameraGirdisi.current.click()}>
                Yeniden çek
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => galeriGirdisi.current.click()}>
                Başka fotoğraf seç
              </button>
              <button type="button" className="link-btn" onClick={fotografiKaldir}>
                Kaldır
              </button>
            </figcaption>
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
                onClick={() => kameraGirdisi.current.click()}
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
            placeholder="Örnek: Sol kulaklık ses vermiyor, şarj kutusunda ışık yanmıyor."
          />
          <span className="alan-sayac">{aciklama.length}/{ACIKLAMA_SINIRI}</span>
        </label>

        <button type="submit" className="btn btn-primary btn-lg" disabled={!fotograf || hazirlaniyor}>
          Teşhis et
        </button>

        {bilgi && <p className="uyari uyari-bilgi" role="status">{bilgi}</p>}
      </form>
    </section>
  )
}
