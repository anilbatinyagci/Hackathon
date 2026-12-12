import { useState } from 'react'
import { enYakinSec, haritaAramasi, haritaAramaUrl, konumAl, mesafeMetni, YAKIN_KM } from '../lib/enYakin.js'
import { IconPin } from './Icons.jsx'

const tl = (sayi) => `${sayi.toLocaleString('tr-TR')} TL`

/**
 * Teşhis sonucunda "En yakın yere götür": konuma göre en yakın tamir buluşmasına yol tarifi
 * ya da Google Haritalar'da çevredeki tamirciler. Usta gerektiren işte doğrudan haritaya gider.
 */
export default function EnYakinYer({ sonuc }) {
  const [durum, setDurum] = useState('bos') // 'bos' | 'aliniyor' | 'hazir'
  const [secim, setSecim] = useState(null)
  const [, gorunenAd] = haritaAramasi(sonuc.kategori)
  const ucret = sonuc.tahminiTamirMaliyetiTL > 0 ? ` Tahmini ücret ~${tl(sonuc.tahminiTamirMaliyetiTL)}; çok daha yüksek isteyen olursa başka bir yere de sor.` : ''

  // Usta gerektiren iş: konum gerekmez, tek dokunuşla harita açılır
  if (sonuc.zorluk === 'usta') {
    return (
      <section className="en-yakin" aria-label="En yakın tamirci">
        <a className="btn btn-secondary btn-lg" href={haritaAramaUrl(sonuc.kategori)} target="_blank" rel="noopener noreferrer">
          <IconPin />
          En yakın tamirciye götür
        </a>
        <p className="en-yakin-not">
          Harita çevrendeki {gorunenAd} gösterir. Faturalı ve garantili iş yapan bir yer seç.{ucret}
        </p>
      </section>
    )
  }

  async function bul() {
    setDurum('aliniyor')
    const konum = await konumAl()
    setSecim(enYakinSec({ konum, kategori: sonuc.kategori, zorluk: sonuc.zorluk }))
    setDurum('hazir')
  }

  if (durum !== 'hazir') {
    return (
      <section className="en-yakin" aria-label="En yakın tamir yeri">
        <button type="button" className="btn btn-secondary btn-lg" onClick={bul} disabled={durum === 'aliniyor'}>
          {durum === 'aliniyor' ? <span className="donen donen-koyu" aria-hidden="true" /> : <IconPin />}
          {durum === 'aliniyor' ? 'Konumun alınıyor…' : 'En yakın yere götür'}
        </button>
        <p className="en-yakin-not">Konumun sadece mesafeyi hesaplamak için kullanılır, hiçbir yere gönderilmez.</p>
      </section>
    )
  }

  if (secim.tur === 'bulusma') {
    const { bulusma, km, url } = secim
    return (
      <section className="en-yakin en-yakin-sonuc" aria-live="polite">
        <p className="en-yakin-baslik">En yakın tamir buluşması · {mesafeMetni(km)}</p>
        <strong>{bulusma.ad}</strong>
        <p className="en-yakin-not">{bulusma.adres} · {bulusma.zaman}</p>
        {!bulusma.dogrulandi && <p className="en-yakin-not">Gitmeden önce gün ve saati kontrol et.</p>}
        <a className="btn btn-primary" href={url} target="_blank" rel="noopener noreferrer">
          <IconPin />
          Yol tarifi al
        </a>
        <a className="link-btn en-yakin-link" href={haritaAramaUrl(sonuc.kategori)} target="_blank" rel="noopener noreferrer">
          Ya da çevrendeki {gorunenAd} haritada gör
        </a>
      </section>
    )
  }

  const aciklama =
    secim.neden === 'konum-yok'
      ? 'Konumuna ulaşılamadı. Harita, telefonunun konumuna göre en yakın tamircileri gösterir.'
      : `${YAKIN_KM} km içinde tamir buluşması yok${secim.enYakinKm != null ? ` (en yakını ${mesafeMetni(secim.enYakinKm)})` : ''}. Çevrendeki ${gorunenAd} haritada aç.`

  return (
    <section className="en-yakin en-yakin-sonuc" aria-live="polite">
      <p className="en-yakin-not">{aciklama}{ucret}</p>
      <a className="btn btn-primary" href={secim.url} target="_blank" rel="noopener noreferrer">
        <IconPin />
        Haritada en yakın tamirciler
      </a>
    </section>
  )
}
