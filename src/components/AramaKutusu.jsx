import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { IconSearch } from './Icons.jsx'

// Arızayı yazıp teşhise geçme kutusu. Yazılan metin teşhis ekranındaki açıklama alanına taşınır.
export default function AramaKutusu({ kucuk = false, oneriler = [] }) {
  const [metin, setMetin] = useState('')
  const git = useNavigate()

  const basla = (aciklama) => git('/teshis', { state: { aciklama: aciklama.trim() } })

  return (
    <div className={kucuk ? 'arama arama-kucuk' : 'arama'}>
      <form
        role="search"
        className="arama-form"
        onSubmit={(e) => {
          e.preventDefault()
          basla(metin)
        }}
      >
        <IconSearch />
        <input
          type="search"
          value={metin}
          onChange={(e) => setMetin(e.target.value.slice(0, 300))}
          placeholder={kucuk ? 'Ne bozuldu?' : 'Ne bozuldu? Örnek: şarj olmuyor'}
          aria-label="Arızayı kısaca yaz"
          enterKeyHint="go"
        />
        {!kucuk && (
          <button type="submit" className="btn btn-primary">
            Teşhise başla
          </button>
        )}
      </form>
      {oneriler.length > 0 && (
        <div className="arama-oneriler">
          <span>Sık sorulanlar:</span>
          {oneriler.map((o) => (
            <button key={o} type="button" onClick={() => basla(o)}>
              {o}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
