import { Fragment } from 'react'

// Başlığı kelime kelime aşağıdan yükselterek gösterir (src/hareket.css: .kelimeli).
// Ekran okuyucu metni tek parça okur; kelimeler sadece görsel.
export default function KelimeKelime({ children, baslangic = 0 }) {
  const metin = String(children)
  return (
    <span className="kelimeli" aria-label={metin}>
      {metin.split(' ').map((k, i) => (
        // Boşluk span'in dışında: inline-block içindeki sondaki boşluk görünmez
        <Fragment key={`${k}-${i}`}>
          {i > 0 && ' '}
          <span aria-hidden="true" style={{ '--i': baslangic + i }}>{k}</span>
        </Fragment>
      ))}
    </span>
  )
}
