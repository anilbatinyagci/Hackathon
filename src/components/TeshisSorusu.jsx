import { useRef, useState } from 'react'
import { fotografiHazirla, GorselHatasi } from '../lib/gorsel.js'
import { IconCamera } from './Icons.jsx'
import EminlikCubugu from './EminlikCubugu.jsx'
import { useKamera } from './Kamera.jsx'

export const FOTOGRAF_CEVABI = 'Yakından fotoğraf çekti'
const FOTOGRAF_YOK = 'Fotoğraf çekemedi'

/**
 * Yapay zekanın sorduğu tek soruyu gösterir.
 * cevapla(cevap, gorsel?) çağrılınca üst bileşen yeni teşhisi ister.
 */
export default function TeshisSorusu({ yanit, soruNo, enFazla, bekleniyor, hata, cevapla, geri, bitir }) {
  const { soru } = yanit
  const kamera = useRef(null)
  const galeri = useRef(null)
  const [secilen, setSecilen] = useState(null)
  const [fotoHatasi, setFotoHatasi] = useState('')
  const [fotoHazirlaniyor, setFotoHazirlaniyor] = useState(false)

  function sec(cevap, gorsel) {
    setSecilen(cevap)
    cevapla(cevap, gorsel)
  }

  function fotografSecildi(olay) {
    const dosya = olay.target.files?.[0]
    olay.target.value = ''
    if (dosya) fotografIsle(dosya)
  }

  async function fotografIsle(dosya) {
    setFotoHatasi('')
    setFotoHazirlaniyor(true)
    try {
      const gorsel = await fotografiHazirla(dosya)
      sec(FOTOGRAF_CEVABI, gorsel)
    } catch (e) {
      setFotoHatasi(e instanceof GorselHatasi ? e.message : 'Fotoğraf hazırlanırken bir sorun oldu. Tekrar dene.')
    } finally {
      setFotoHazirlaniyor(false)
    }
  }

  const kameraPenceresi = useKamera((dosya) => fotografIsle(dosya), kamera, galeri)
  const kilitli = bekleniyor || fotoHazirlaniyor

  return (
    <div className="soru-akisi">
      <div className="card soru-durum">
        <p className="soru-tahmin">
          <span>Şu anki tahminim</span>
          {yanit.ariza}
        </p>
        <EminlikCubugu eminlik={yanit.eminlik} />
      </div>

      <section className="card soru-kart" aria-live="polite">
        <p className="soru-sayac">
          Soru {soruNo} <span>/ en fazla {enFazla}</span>
        </p>
        <h2>{soru.metin}</h2>
        {soru.neden && <p className="soru-neden">{soru.neden}</p>}

        {soru.tip === 'fotograf' ? (
          <div className="soru-secenekler">
            <input ref={kamera} type="file" accept="image/*" capture="environment" onChange={fotografSecildi} hidden />
            <input ref={galeri} type="file" accept="image/*" onChange={fotografSecildi} hidden />
            {kameraPenceresi.pencere}
            <button type="button" className="btn btn-primary" disabled={kilitli} onClick={kameraPenceresi.ac}>
              {bekleniyor && secilen === FOTOGRAF_CEVABI ? <span className="donen" aria-hidden="true" /> : <IconCamera />}
              {fotoHazirlaniyor ? 'Fotoğraf hazırlanıyor…' : 'Yakından fotoğraf çek'}
            </button>
            <button type="button" className="btn btn-secondary" disabled={kilitli} onClick={() => galeri.current.click()}>
              Galeriden seç
            </button>
            <button type="button" className="btn btn-secondary" disabled={kilitli} onClick={() => sec(FOTOGRAF_YOK)}>
              {bekleniyor && secilen === FOTOGRAF_YOK && <span className="donen donen-koyu" aria-hidden="true" />}
              Çekemiyorum
            </button>
          </div>
        ) : (
          <div className="soru-secenekler">
            {soru.secenekler.map((s) => (
              <button
                key={s}
                type="button"
                className={`btn secenek${bekleniyor && secilen === s ? ' secili' : ''}`}
                disabled={kilitli}
                onClick={() => sec(s)}
              >
                {bekleniyor && secilen === s && <span className="donen donen-koyu" aria-hidden="true" />}
                {s}
              </button>
            ))}
          </div>
        )}

        {bekleniyor && <p className="durum" role="status">Cevabına göre teşhis güncelleniyor…</p>}
        {(hata || fotoHatasi) && <p className="uyari uyari-hata" role="alert">{hata || fotoHatasi}</p>}
      </section>

      <div className="soru-alt">
        {soruNo > 1 && (
          <button type="button" className="link-btn" disabled={kilitli} onClick={geri}>
            ← Önceki soru
          </button>
        )}
        <button type="button" className="link-btn" disabled={kilitli} onClick={bitir}>
          Soruları geç, sonucu göster
        </button>
      </div>
    </div>
  )
}
