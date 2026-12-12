import { useEffect, useState } from 'react'

/**
 * Onar'a özel bekleme animasyonu: anahtar bir somunu sıkar, çevresinde yapraklar döner.
 * Altında aşama listesi sırayla tamamlanır.
 * @param {string[]} asamalar  Sırayla gösterilecek aşamalar
 * @param {number} sure        Aşamalar arası süre (ms)
 */
export default function OnarYukleniyor({ asamalar, sure = 2200, baslik = 'Hazırlanıyor' }) {
  const [sira, setSira] = useState(0)

  useEffect(() => {
    const z = setInterval(() => setSira((s) => Math.min(s + 1, asamalar.length - 1)), sure)
    return () => clearInterval(z)
  }, [asamalar.length, sure])

  return (
    <div className="onar-yukleniyor" role="status" aria-live="polite">
      <svg className="oy-sahne" viewBox="0 0 160 160" aria-hidden="true">
        <circle className="oy-halka" cx="80" cy="80" r="66" />
        <circle className="oy-halka-dolu" cx="80" cy="80" r="66" pathLength="100" />
        <g className="oy-yapraklar">
          <path d="M80 6c7 5 9 13 0 20-9-7-7-15 0-20z" />
          <path d="M80 6c7 5 9 13 0 20-9-7-7-15 0-20z" transform="rotate(120 80 80)" />
          <path d="M80 6c7 5 9 13 0 20-9-7-7-15 0-20z" transform="rotate(240 80 80)" />
        </g>
        <g className="oy-somun">
          <path d="M95 80l-7.5 13h-15L65 80l7.5-13h15z" />
          <circle cx="80" cy="80" r="5.5" />
        </g>
        <g className="oy-anahtar">
          <path d="M60.95 69A22 22 0 1 1 60.95 91" />
          <path d="M103 80H140" />
        </g>
      </svg>

      <p className="oy-baslik">{baslik}</p>
      <ol className="oy-asamalar">
        {asamalar.map((a, i) => (
          <li key={a} className={i < sira ? 'bitti' : i === sira ? 'simdi' : ''}>
            <span className="oy-isaret" aria-hidden="true" />
            {a}
          </li>
        ))}
      </ol>
    </div>
  )
}
