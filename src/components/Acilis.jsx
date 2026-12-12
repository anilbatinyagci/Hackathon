import { useEffect, useState } from 'react'
import { OnarLogo } from './Icons.jsx'
import './Acilis.css'

// Site ilk açıldığında (oturumda bir kez) yükleme ekranı:
// arkada sayfa koyu perdenin altından seçilir, ortada logo ışıltıyla nabız gibi atar,
// altında yükleme çubuğu kayar. Sayfa yüklenince ekran yavaşça kaybolur.
// Hareket azaltma tercihi olanlara gösterilmez; tıklayınca ya da tuşa basınca geçilir.
const GORULDU = 'onar.acilisGoruldu'
const EN_AZ_MS = 1400 // çok hızlı yüklemede bile logo görünsün
const EN_FAZLA_MS = 3500 // yavaş bağlantıda genci bekletmesin
const KAYBOLMA_MS = 700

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
  const [durum, setDurum] = useState(() => (gosterilsinMi() ? 'yukleniyor' : 'bitti'))

  useEffect(() => {
    if (durum !== 'yukleniyor') return undefined
    const kok = document.documentElement
    kok.classList.add('acilis-var')
    const baslangic = performance.now()
    let bitti = false
    const kaybol = () => {
      if (bitti) return
      bitti = true
      kok.classList.remove('acilis-var')
      setDurum('kayboluyor')
    }
    const yuklendi = () => setTimeout(kaybol, Math.max(0, EN_AZ_MS - (performance.now() - baslangic)))
    if (document.readyState === 'complete') yuklendi()
    else window.addEventListener('load', yuklendi, { once: true })
    const sinir = setTimeout(kaybol, EN_FAZLA_MS)
    window.addEventListener('keydown', kaybol, { once: true })
    return () => {
      clearTimeout(sinir)
      window.removeEventListener('load', yuklendi)
      window.removeEventListener('keydown', kaybol)
      kok.classList.remove('acilis-var')
    }
  }, [durum])

  useEffect(() => {
    if (durum !== 'kayboluyor') return undefined
    const t = setTimeout(() => setDurum('bitti'), KAYBOLMA_MS)
    return () => clearTimeout(t)
  }, [durum])

  if (durum === 'bitti') return null

  return (
    <div
      className={`acilis${durum === 'kayboluyor' ? ' kayboluyor' : ''}`}
      aria-hidden="true"
      onClick={() => {
        document.documentElement.classList.remove('acilis-var')
        setDurum('kayboluyor')
      }}
    >
      <div className="acilis-logo">
        <OnarLogo className="acilis-logo-svg" />
      </div>
      <span className="acilis-cubuk" />
    </div>
  )
}
