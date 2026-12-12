import { useEffect, useState } from 'react'
import './Acilis.css'

// Site ilk açıldığında (oturumda bir kez) kısa açılış animasyonu:
// logo çizilir, yaprak açar, "Onar" yazısı yükselir, perde yukarı kalkar.
// Hareket azaltma tercihi olanlara gösterilmez; tıklayınca ya da tuşa basınca geçilir.
const GORULDU = 'onar.acilisGoruldu'
const PERDE_KALKAR_MS = 1900
const BITER_MS = 2600

function gosterilsinMi() {
  try {
    if (sessionStorage.getItem(GORULDU)) return false
    sessionStorage.setItem(GORULDU, '1')
  } catch {
    return false
  }
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function Acilis() {
  const [durum, setDurum] = useState(() => (gosterilsinMi() ? 'oynuyor' : 'bitti'))

  useEffect(() => {
    if (durum === 'bitti') return
    const kok = document.documentElement
    kok.classList.add('acilis-var')
    const kalk = () => {
      kok.classList.remove('acilis-var')
      setDurum((d) => (d === 'bitti' ? d : 'kalkiyor'))
    }
    const t1 = setTimeout(kalk, PERDE_KALKAR_MS)
    const t2 = setTimeout(() => setDurum('bitti'), BITER_MS)
    const gec = () => {
      clearTimeout(t1)
      kalk()
    }
    window.addEventListener('keydown', gec, { once: true })
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      window.removeEventListener('keydown', gec)
      kok.classList.remove('acilis-var')
    }
    // sadece ilk açılışta bir kez kurulur
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (durum !== 'kalkiyor') return
    const t = setTimeout(() => setDurum('bitti'), 700)
    return () => clearTimeout(t)
  }, [durum])

  if (durum === 'bitti') return null

  return (
    <div
      className={`acilis${durum === 'kalkiyor' ? ' kalkiyor' : ''}`}
      aria-hidden="true"
      onClick={() => {
        document.documentElement.classList.remove('acilis-var')
        setDurum('kalkiyor')
      }}
    >
      <div className="acilis-isik" />
      <div className="acilis-orta">
        <svg className="acilis-logo" viewBox="0 0 40 40">
          <rect className="acilis-kare" width="40" height="40" rx="11" />
          <path className="acilis-yay" d="M28.4 15A10 10 0 1 0 30 20" pathLength="1" />
          <path className="acilis-yaprak" d="M27.6 15.6c-.6-4.6 2.2-7.6 6.6-8.2.3 4.5-2.4 7.6-6.6 8.2z" />
          <circle className="acilis-nokta" cx="20" cy="20" r="3" />
        </svg>
        <p className="acilis-ad">
          {'Onar'.split('').map((h, i) => (
            <span key={i} style={{ '--i': i }}>{h}</span>
          ))}
        </p>
        <p className="acilis-slogan">Atma, onar.</p>
        <span className="acilis-cizgi" />
      </div>
    </div>
  )
}
