import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { takildimSor } from '../lib/rehber.js'
import { fotografiHazirla, GorselHatasi } from '../lib/gorsel.js'
import { ApiHatasi } from '../lib/api.js'
import { IconQuestion, IconCamera, IconPeople } from './Icons.jsx'
import { useKamera } from './Kamera.jsx'

const HAZIR_SORULAR = ['Bu adımı anlamadım', 'Elimde bu alet yok', 'Parçayı bulamıyorum', 'Bir şey ters gitti']
const SORU_SINIRI = 300
const EN_FAZLA_SORU = 5 // sunucudaki sınırla aynı (netlify/functions/takildim.mjs)

/** Rehber adımında "Takıldım" düğmesi ve yapay zekayla kısa sohbet (G-10). */
export default function TakildimPaneli({ teshis, rehber, adimSirasi }) {
  const [acik, setAcik] = useState(false)
  const [gecmis, setGecmis] = useState([]) // [{ soru, cevap, uyari, yardimOner, fotoUrl }]
  const [soru, setSoru] = useState('')
  const [foto, setFoto] = useState(null)
  const [bekleniyor, setBekleniyor] = useState(false)
  const [hata, setHata] = useState('')
  const fotoGirdisi = useRef(null)
  const galeriGirdisi = useRef(null)
  const kamera = useKamera((dosya) => fotoIsle(dosya), fotoGirdisi, galeriGirdisi)

  async function sor(metin) {
    const temiz = metin.trim() || (foto ? 'Fotoğrafa bakar mısın, doğru mu yapıyorum?' : '')
    if (!temiz || bekleniyor) return
    setHata('')
    setBekleniyor(true)
    try {
      const yanit = await takildimSor({ teshis, rehber, adimSirasi, soru: temiz, gecmis, foto })
      setGecmis((g) => [...g, { soru: temiz, ...yanit, fotoUrl: foto?.dataUrl }])
      setSoru('')
      setFoto(null)
    } catch (e) {
      setHata(e instanceof ApiHatasi ? e.message : 'Cevap alınamadı. Tekrar dene.')
    } finally {
      setBekleniyor(false)
    }
  }

  function fotoSecildi(olay) {
    const dosya = olay.target.files?.[0]
    olay.target.value = ''
    if (dosya) fotoIsle(dosya)
  }

  async function fotoIsle(dosya) {
    setHata('')
    try {
      setFoto(await fotografiHazirla(dosya))
    } catch (e) {
      setHata(e instanceof GorselHatasi ? e.message : 'Fotoğraf hazırlanamadı.')
    }
  }

  if (!acik) {
    return (
      <button type="button" className="btn btn-secondary takildim-ac" onClick={() => setAcik(true)}>
        <IconQuestion />
        Takıldım, sor
      </button>
    )
  }

  const sinirDoldu = gecmis.length >= EN_FAZLA_SORU

  return (
    <section className="takildim" aria-label="Takıldım: yapay zekaya sor">
      <div className="takildim-ust">
        <strong>Bu adımda nerede takıldın?</strong>
        <button type="button" className="link-btn takildim-kapat" onClick={() => setAcik(false)}>Kapat</button>
      </div>

      {gecmis.length > 0 && (
        <ol className="takildim-sohbet" aria-live="polite">
          {gecmis.map((m, i) => (
            <li key={i}>
              <p className="balon balon-genc">
                {m.fotoUrl && <img src={m.fotoUrl} alt="Gönderdiğin fotoğraf" />}
                {m.soru}
              </p>
              <div className="balon balon-usta">
                <p>{m.cevap}</p>
                {m.uyari && <p className="uyari uyari-dikkat">{m.uyari}</p>}
                {m.yardimOner && (
                  <Link to="/yardim" className="btn btn-primary">
                    <IconPeople />
                    Yardım al
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
      )}

      {bekleniyor && (
        <p className="durum takildim-bekle" role="status">
          <span className="donen donen-koyu" aria-hidden="true" />
          Usta düşünüyor…
        </p>
      )}
      {hata && <p className="uyari uyari-hata" role="alert">{hata}</p>}

      {sinirDoldu ? (
        <p className="uyari uyari-bilgi">
          Bu adımda epey uğraştın. Tamirden anlayan biriyle devam etmek daha kolay olabilir.{' '}
          <Link to="/yardim">Yardım al</Link>
        </p>
      ) : (
        <>
          {gecmis.length === 0 && (
            <div className="takildim-hazir">
              {HAZIR_SORULAR.map((h) => (
                <button key={h} type="button" className="btn btn-secondary" disabled={bekleniyor} onClick={() => sor(h)}>
                  {h}
                </button>
              ))}
            </div>
          )}

          <form
            className="takildim-form"
            onSubmit={(e) => {
              e.preventDefault()
              sor(soru)
            }}
          >
            {foto && (
              <div className="takildim-foto">
                <img src={foto.dataUrl} alt="Eklenecek fotoğraf" />
                <button type="button" className="link-btn" onClick={() => setFoto(null)}>Kaldır</button>
              </div>
            )}
            <textarea
              value={soru}
              onChange={(e) => setSoru(e.target.value.slice(0, SORU_SINIRI))}
              rows={2}
              disabled={bekleniyor}
              placeholder={gecmis.length ? 'Başka bir sorun var mı?' : 'Ya da kendi sorunu yaz…'}
              aria-label="Sorun"
            />
            <div className="takildim-dugmeler">
              <input ref={fotoGirdisi} type="file" accept="image/*" capture="environment" onChange={fotoSecildi} hidden />
              <input ref={galeriGirdisi} type="file" accept="image/*" onChange={fotoSecildi} hidden />
              {kamera.pencere}
              <button
                type="button"
                className="btn btn-secondary"
                disabled={bekleniyor}
                onClick={kamera.ac}
                aria-label="Fotoğraf ekle"
                title="Ne gördüğünü fotoğrafla göster"
              >
                <IconCamera />
                Fotoğraf
              </button>
              <button type="submit" className="btn btn-primary" disabled={(!soru.trim() && !foto) || bekleniyor}>
                Sor
              </button>
            </div>
          </form>
        </>
      )}
    </section>
  )
}
