import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useUygulamaYukle, platformBul } from '../lib/uygulamaYukle.js'
import { OnarLogo } from './Icons.jsx'

const IconIndir = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 4v11" /><path d="m7 10.5 5 5 5-5" /><path d="M5 20h14" />
  </svg>
)
const IconPaylas = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 15V3" /><path d="m7.5 7.5 4.5-4.5 4.5 4.5" /><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1" />
  </svg>
)

const ADIMLAR = {
  ios: [
    <>Safari'de alttaki <b>Paylaş</b> <IconPaylas /> düğmesine dokun.</>,
    <>Listeden <b>Ana Ekrana Ekle</b>'yi seç.</>,
    <>Sağ üstteki <b>Ekle</b>'ye dokun.</>,
  ],
  android: [
    <>Tarayıcının sağ üstündeki <b>⋮</b> menüsüne dokun.</>,
    <><b>Uygulamayı yükle</b> ya da <b>Ana ekrana ekle</b>'yi seç.</>,
    <><b>Yükle</b>'ye dokun.</>,
  ],
  masaustu: [
    <>Adres çubuğunun sağındaki <b>yükle</b> simgesine tıkla.</>,
    <>Görmüyorsan tarayıcı menüsünden <b>Onar'ı yükle</b>'yi seç.</>,
  ],
}

export default function UygulamaIndir() {
  const { gorunur, dogrudanYuklenebilir, yukle } = useUygulamaYukle()
  const [acik, setAcik] = useState(false)
  const pencere = useRef(null)
  const platform = platformBul()

  useEffect(() => {
    if (!acik) return
    const kapat = (e) => e.key === 'Escape' && setAcik(false)
    window.addEventListener('keydown', kapat)
    pencere.current?.focus()
    return () => window.removeEventListener('keydown', kapat)
  }, [acik])

  if (!gorunur) return null

  const tikla = async () => {
    if (dogrudanYuklenebilir) {
      await yukle()
      return
    }
    setAcik(true)
  }

  return (
    <>
      <button type="button" className="indir-dugme" onClick={tikla} aria-label="Onar uygulamasını indir">
        <IconIndir />
        <span className="indir-uzun">Uygulamayı indir</span>
        <span className="indir-kisa">İndir</span>
        <span className="indir-nokta" aria-hidden="true" />
      </button>

      {acik && createPortal(
        <div className="indir-arka" onClick={() => setAcik(false)}>
          <div
            className="indir-pencere"
            role="dialog"
            aria-modal="true"
            aria-labelledby="indir-baslik"
            tabIndex={-1}
            ref={pencere}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="indir-ust">
              <OnarLogo className="indir-logo" />
              <div>
                <h2 id="indir-baslik">Onar'ı telefonuna ekle</h2>
                <p>Ücretsiz, mağaza gerekmez.</p>
              </div>
            </div>
            <ol className="indir-adimlar">
              {ADIMLAR[platform].map((adim, i) => (
                <li key={i}><span className="indir-no">{i + 1}</span><span>{adim}</span></li>
              ))}
            </ol>
            <button type="button" className="btn btn-primary indir-tamam" onClick={() => setAcik(false)}>
              Tamam
            </button>
          </div>
        </div>,
        document.body,
      )}
    </>
  )
}
