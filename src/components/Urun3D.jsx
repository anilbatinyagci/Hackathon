// Teşhis edilen eşyanın 3D kartı. three.js'i sadece bu kart açılınca yükler (ilk açılış hızlı kalsın).
// Eşyanın modeli yoksa (örnek: klima, kapı, şemsiye) 3D yerine gencin kendi fotoğrafı gösterilir.
import { lazy, Suspense } from 'react'
import { modelVar } from '../lib/modelListesi.js'
import KategoriIkonu from './KategoriIkonu.jsx'

const Model3D = lazy(() => import('./Model3D.jsx'))

/**
 * @param {string} kategori  docs/SOZLESMELER.md 1. bölümdeki kimlik
 * @param {string} [bicim]   Eşyanın biçimi (SOZLESMELER.md 6. bölüm), örn. kulak-ustu, buzdolabi
 * @param {string} [foto]    Fotoğrafın dataUrl'i (sadece modeli olmayan eşyada gösterilir; modelin üstüne yapıştırılmaz)
 * @param {string} [marka]   Telefonun arka kamera düzeni için
 * @param {string} [model]
 * @param {string} ad        Ekranda gösterilecek eşya adı (esyaAdi)
 */
export default function Urun3D({ kategori, bicim, foto, ad, marka, model }) {
  if (!modelVar(kategori, bicim)) {
    return (
      <figure className="card urun-3d">
        <div className="urun-3d-alan urun-foto-alan">
          {foto ? (
            <img src={foto} alt={`${ad} fotoğrafı`} />
          ) : (
            <span className="urun-foto-ikon" aria-hidden="true">
              <KategoriIkonu kategori={kategori} />
            </span>
          )}
        </div>
        <figcaption>
          <strong>{ad}</strong>
          <span>{foto ? 'Senin çektiğin fotoğraf' : 'Bu eşyanın 3D modeli yok'}</span>
        </figcaption>
      </figure>
    )
  }
  return (
    <figure className="card urun-3d">
      <div className="urun-3d-alan" role="img" aria-label={`${ad} için döndürülebilir 3D model`}>
        <Suspense fallback={<span className="urun-3d-bekle donen donen-koyu" aria-hidden="true" />}>
          <Model3D kategori={kategori} bicim={bicim} marka={marka} model={model} />
        </Suspense>
      </div>
      <figcaption>
        <strong>{ad}</strong>
        <span>Sürükle: döndür · Tekerlek ya da iki parmak: yakınlaştır</span>
      </figcaption>
    </figure>
  )
}
