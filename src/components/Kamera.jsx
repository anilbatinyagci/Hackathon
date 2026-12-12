import { useEffect, useRef, useState } from 'react'
import { IconCamera } from './Icons.jsx'

// Telefonda <input capture> telefonun kendi kamerasını açar; o daha iyidir.
// Bilgisayarda tarayıcılar capture'ı yok sayıp dosya seçtirir, bu yüzden orada
// web kamerası bu pencereyle açılır.
function bilgisayarKamerasiKullanilsinMi() {
  const dokunmatik = window.matchMedia?.('(pointer: coarse)').matches
  return !dokunmatik && Boolean(navigator.mediaDevices?.getUserMedia)
}

/**
 * "Fotoğraf çek" düğmesi için: bilgisayarda kamera penceresi, telefonda yerel kamera.
 * @param {(dosya: File) => void} dosyaGeldi  Çekilen ya da seçilen fotoğraf
 * @param {React.RefObject} kameraGirdisi     <input type="file" capture> (telefon için)
 * @param {React.RefObject} galeriGirdisi     <input type="file"> (kamera yoksa yedek)
 */
export function useKamera(dosyaGeldi, kameraGirdisi, galeriGirdisi) {
  const [acik, setAcik] = useState(false)

  function ac() {
    if (bilgisayarKamerasiKullanilsinMi()) setAcik(true)
    else kameraGirdisi.current?.click()
  }

  const pencere = acik ? (
    <KameraPenceresi
      cekildi={(dosya) => {
        setAcik(false)
        dosyaGeldi(dosya)
      }}
      kapat={() => setAcik(false)}
      galeridenSec={() => {
        setAcik(false)
        galeriGirdisi.current?.click()
      }}
    />
  ) : null

  return { ac, pencere }
}

const HATA_MESAJLARI = {
  NotAllowedError: 'Kamera izni verilmedi. Adres çubuğundaki kamera simgesinden izin verebilir ya da galeriden seçebilirsin.',
  NotFoundError: 'Bu bilgisayarda kamera bulunamadı. Fotoğrafı galeriden seçebilirsin.',
  NotReadableError: 'Kamera başka bir uygulama tarafından kullanılıyor. O uygulamayı kapatıp tekrar dene.',
}

function KameraPenceresi({ cekildi, kapat, galeridenSec }) {
  const video = useRef(null)
  const akis = useRef(null)
  const cekDugmesi = useRef(null)
  const [kameralar, setKameralar] = useState([])
  const [kameraSirasi, setKameraSirasi] = useState(0)
  const [hazir, setHazir] = useState(false)
  const [hata, setHata] = useState('')

  // Kamerayı aç; pencere kapanınca ya da kamera değişince eskisini kapat
  useEffect(() => {
    let iptal = false
    setHazir(false)
    setHata('')

    async function baslat() {
      try {
        const cihaz = kameralar[kameraSirasi]?.deviceId
        const yeni = await navigator.mediaDevices.getUserMedia({
          video: {
            ...(cihaz ? { deviceId: { exact: cihaz } } : { facingMode: 'environment' }),
            width: { ideal: 1920 },
            height: { ideal: 1080 },
          },
          audio: false,
        })
        if (iptal) {
          yeni.getTracks().forEach((t) => t.stop())
          return
        }
        akis.current = yeni
        video.current.srcObject = yeni
        await video.current.play().catch(() => {})
        setHazir(true)

        // İzin verildikten sonra kamera adları görünür; birden fazla kamera varsa değiştirme düğmesi çıkar
        if (kameralar.length === 0) {
          const liste = (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === 'videoinput')
          if (!iptal && liste.length > 1) setKameralar(liste)
        }
      } catch (e) {
        if (!iptal) setHata(HATA_MESAJLARI[e.name] ?? 'Kamera açılamadı. Fotoğrafı galeriden seçebilirsin.')
      }
    }
    baslat()

    return () => {
      iptal = true
      akis.current?.getTracks().forEach((t) => t.stop())
      akis.current = null
    }
  }, [kameraSirasi]) // sadece kamera değişince yeniden başlar

  // Kamera hazır olunca "Çek" düğmesine odaklan (Enter/boşlukla çekilebilsin)
  useEffect(() => {
    if (hazir) cekDugmesi.current?.focus()
  }, [hazir])

  // Esc ile kapat
  useEffect(() => {
    const tus = (e) => e.key === 'Escape' && kapat()
    window.addEventListener('keydown', tus)
    return () => window.removeEventListener('keydown', tus)
  }, [kapat])

  function cek() {
    const v = video.current
    if (!v?.videoWidth) return
    const tuval = document.createElement('canvas')
    tuval.width = v.videoWidth
    tuval.height = v.videoHeight
    tuval.getContext('2d').drawImage(v, 0, 0)
    tuval.toBlob(
      (blob) => blob && cekildi(new File([blob], `kamera-${Date.now()}.jpg`, { type: 'image/jpeg' })),
      'image/jpeg',
      0.92,
    )
  }

  return (
    <div className="kamera-arka" role="dialog" aria-modal="true" aria-label="Kamera" onClick={(e) => e.target === e.currentTarget && kapat()}>
      <div className="kamera-pencere">
        <div className="kamera-ust">
          <strong>Eşyayı kameraya göster</strong>
          <button type="button" className="link-btn" onClick={kapat}>Kapat</button>
        </div>

        {hata ? (
          <div className="kamera-hata">
            <p className="uyari uyari-hata" role="alert">{hata}</p>
            <button type="button" className="btn btn-primary" onClick={galeridenSec}>Galeriden seç</button>
          </div>
        ) : (
          <>
            <div className="kamera-goruntu">
              <video ref={video} playsInline muted aria-label="Kamera görüntüsü" />
              {!hazir && <span className="kamera-yukleniyor">Kamera açılıyor…</span>}
            </div>
            <div className="kamera-dugmeler">
              {kameralar.length > 1 ? (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setKameraSirasi((s) => (s + 1) % kameralar.length)}
                >
                  Kamerayı değiştir
                </button>
              ) : (
                <button type="button" className="btn btn-secondary" onClick={galeridenSec}>Galeriden seç</button>
              )}
              <button ref={cekDugmesi} type="button" className="btn btn-primary btn-lg" onClick={cek} disabled={!hazir}>
                <IconCamera />
                Çek
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
