// Teşhis edilen eşyanın 3D kartı. three.js'i sadece bu kart açılınca yükler (ilk açılış hızlı kalsın).
import { lazy, Suspense } from 'react'

const Model3D = lazy(() => import('./Model3D.jsx'))

/**
 * @param {string} kategori  docs/SOZLESMELER.md 1. bölümdeki kimlik
 * @param {string} [bicim]   Eşyanın biçimi (SOZLESMELER.md 6. bölüm), örn. kulak-ustu
 * @param {string} [foto]    Fotoğrafın dataUrl'i (telefonun ekranına ve "diğer" kartına yansır)
 * @param {string} ad        Ekranda gösterilecek eşya adı (esyaAdi)
 */
export default function Urun3D({ kategori, bicim, foto, ad }) {
  return (
    <figure className="card urun-3d">
      <div className="urun-3d-alan" role="img" aria-label={`${ad} için döndürülebilir 3D model`}>
        <Suspense fallback={<span className="urun-3d-bekle donen donen-koyu" aria-hidden="true" />}>
          <Model3D kategori={kategori} bicim={bicim} foto={foto} />
        </Suspense>
      </div>
      <figcaption>
        <strong>{ad}</strong>
        <span>Sürükle: döndür · Tekerlek ya da iki parmak: yakınlaştır</span>
      </figcaption>
    </figure>
  )
}
