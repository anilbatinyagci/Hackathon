// Ana sayfa bölümü: Onar'ın yardım ettiği eşyalar parçalarına ayrılıp yeniden birleşir.
// three.js sadece bölüm ekrana yaklaşınca yüklenir; sayfanın ilk açılışı yavaşlamaz.
import { lazy, Suspense, useEffect, useRef, useState } from 'react'

const ParcaSahnesi = lazy(() => import('./ParcaSahnesi.jsx'))

// Sahnede sırayla dönen eşyalar ve altında yazan kısa not
const ESYALAR = [
  { kategori: 'beyaz-esya', bicim: 'camasir-makinesi', ad: 'Çamaşır makinesi', not: 'Su boşaltmıyorsa çoğu zaman sorun alttaki pompa filtresindedir.' },
  { kategori: 'tesisat', bicim: 'musluk', ad: 'Musluk', not: 'Damlatan musluğu çoğunlukla bir conta ya da kartuş düzeltir.' },
  { kategori: 'telefon', bicim: 'duz', ad: 'Telefon', not: 'Şarj olmayan telefonun girişi çoğu zaman sadece tozla dolmuştur.' },
  { kategori: 'mobilya', bicim: 'dolap', ad: 'Dolap', not: 'Sarkan kapak, menteşedeki bir vidayla yerine gelir.' },
  { kategori: 'bilgisayar', bicim: 'dizustu', ad: 'Dizüstü bilgisayar', not: 'Isınan bilgisayarın havalandırması temizlenince fan susar.' },
  { kategori: 'ev-aleti', bicim: 'su-isitici', ad: 'Su ısıtıcı', not: 'Kireçlenen ısıtıcı limon tuzuyla ilk günkü gibi olur.' },
  { kategori: 'mobilya', bicim: 'sandalye', ad: 'Sandalye', not: 'Sallanan sandalyeye biraz tahta tutkalı yeter.' },
  { kategori: 'bisiklet', bicim: 'sehir', ad: 'Bisiklet', not: 'Patlak iç lastik, bir yama ile yeniden yola çıkar.' },
]

export default function ParcaAnimasyonu() {
  const kap = useRef(null)
  const [yakin, setYakin] = useState(false)
  const [sira, setSira] = useState(0)

  useEffect(() => {
    const el = kap.current
    if (!el) return
    const gozlem = new IntersectionObserver(
      ([g]) => {
        if (g.isIntersecting) {
          setYakin(true)
          gozlem.disconnect()
        }
      },
      { rootMargin: '300px' },
    )
    gozlem.observe(el)
    return () => gozlem.disconnect()
  }, [])

  const esya = ESYALAR[sira]

  return (
    <section className="ana-kap ana-bolum ana-parca" aria-labelledby="parca-baslik">
      <div className="ana-parca-metin">
        <p className="ana-ust-baslik">İçine bakalım</p>
        <h2 id="parca-baslik" className="ana-baslik">Her eşya parçalardan oluşur. Çoğu zaman bozulan tek bir parçadır.</h2>
        <p className="ana-parca-aciklama">
          Bütün eşyayı atmak yerine o parçayı bulup onarmak çoğu zaman mümkün. Onar, fotoğraftan hangi parçanın sorunlu
          olduğunu bulur ve ne yapacağını adım adım anlatır.
        </p>
      </div>
      <figure className="card ana-parca-kart" ref={kap}>
        <div className="ana-parca-alan" aria-hidden="true">
          {yakin && (
            <Suspense fallback={null}>
              <ParcaSahnesi esyalar={ESYALAR} onDegis={setSira} />
            </Suspense>
          )}
        </div>
        <figcaption>
          <strong>{esya.ad}</strong>
          <span>{esya.not}</span>
        </figcaption>
      </figure>
    </section>
  )
}
