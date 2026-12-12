import { useState } from 'react'
import { KATEGORI_ADLARI, kategoriAdi } from '../lib/kategoriler.js'
import { esyaAdi } from '../lib/teshis.js'
import { IconCheck } from './Icons.jsx'

// Elle giriş alanlarındaki örnekler (kategoriye göre)
const ORNEKLER = {
  telefon: ['Samsung', 'Galaxy A54'],
  bilgisayar: ['Lenovo', 'IdeaPad 3'],
  kulaklik: ['JBL', 'Tune 520BT'],
  'sarj-kablosu': ['Anker', 'USB-C kablo'],
  'sarj-adaptoru': ['Xiaomi', '33W adaptör'],
  bisiklet: ['Bianchi', 'Spillo Rubino'],
  'beyaz-esya': ['Arçelik', '9 kg çamaşır makinesi'],
  'ev-aleti': ['Philips', 'Su ısıtıcı'],
  tesisat: ['Artema', 'Mutfak bataryası'],
  elektrik: ['Viko', 'Topraklı priz'],
  mobilya: ['IKEA', 'PAX dolap'],
  giyim: ['Nike', 'Air Force 1'],
  scooter: ['Xiaomi', 'Mi Scooter 3'],
  diger: ['Apple', 'Watch Series 9'],
}

// Geniş kategorilerde eşyanın adı da sorulur (Mobilya: dolap mı masa mı?)
const ADI_GEREKLI = new Set(['bilgisayar', 'beyaz-esya', 'ev-aleti', 'tesisat', 'elektrik', 'mobilya', 'giyim', 'diger'])

// Eşya adı alanındaki örnek
const ESYA_ORNEKLERI = {
  bilgisayar: 'Klavye',
  'beyaz-esya': 'Çamaşır makinesi',
  'ev-aleti': 'Elektrikli süpürge',
  tesisat: 'Lavabo musluğu',
  elektrik: 'Tavan lambası',
  mobilya: 'Gardırop kapağı',
  giyim: 'Mont fermuarı',
  diger: 'Akıllı saat',
}

/**
 * İlk teşhisten sonra yapay zekanın tanıdığı eşyayı gence onaylatır.
 * "Hayır" denirse eşyanın kategori, marka ve modelini elle girdiği formu gösterir.
 */
export default function UrunOnayi({ tahmin, elleMi, setElleMi, bekleniyor, hata, onayla, elleGir }) {
  const [kategori, setKategori] = useState(tahmin.kategori)
  const [esya, setEsya] = useState(ADI_GEREKLI.has(tahmin.kategori) ? tahmin.esya : '')
  const [marka, setMarka] = useState(tahmin.marka !== 'Bilinmiyor' ? tahmin.marka : '')
  const [model, setModel] = useState(tahmin.model ?? '')
  const ad = esyaAdi(tahmin)
  const genelAd = ad !== tahmin.esya && tahmin.esya
  const [markaOrnek, modelOrnek] = ORNEKLER[kategori] ?? ORNEKLER.diger
  const esyaGerekli = ADI_GEREKLI.has(kategori)

  function gonder(olay) {
    olay.preventDefault()
    if (bekleniyor || (esyaGerekli && !esya.trim())) return
    elleGir({
      kategori,
      marka: marka.trim(),
      model: model.trim(),
      ...(esyaGerekli && { esya: esya.trim() }),
    })
  }

  if (!elleMi) {
    return (
      <section className="card soru-kart urun-onayi" aria-live="polite">
        <p className="soru-sayac">Önce eşyanı doğrulayalım</p>
        <h2>Eşyan bu mu?</h2>
        <div className="urun-tahmin">
          {kategoriAdi(tahmin.kategori) !== ad && <span className="sonuc-kategori">{kategoriAdi(tahmin.kategori)}</span>}
          <strong>{ad}</strong>
          {genelAd && <span>{genelAd}</span>}
        </div>
        <p className="soru-neden">Eşyanı doğru bilirsem arızayı, fiyatı ve tamir yolunu daha doğru bulurum.</p>
        <div className="urun-onay-dugmeler">
          <button type="button" className="btn btn-primary btn-lg" onClick={onayla}>
            <IconCheck />
            Evet, doğru
          </button>
          <button type="button" className="btn btn-secondary btn-lg" onClick={() => setElleMi(true)}>
            Hayır, değil
          </button>
        </div>
      </section>
    )
  }

  return (
    <form className="card soru-kart urun-elle" onSubmit={gonder} aria-live="polite">
      <p className="soru-sayac">Eşyanı kendin yaz</p>
      <h2>Eşyan ne?</h2>
      <p className="soru-neden">Yazdığın eşyaya göre teşhise devam ederim. Marka ve modeli bilmiyorsan boş bırak.</p>

      <label className="alan">
        <span className="alan-baslik">Ne tür bir eşya?</span>
        <select value={kategori} onChange={(e) => setKategori(e.target.value)} disabled={bekleniyor}>
          {Object.entries(KATEGORI_ADLARI).map(([kimlik, adi]) => (
            <option key={kimlik} value={kimlik}>
              {adi}
            </option>
          ))}
        </select>
      </label>

      {esyaGerekli && (
        <label className="alan">
          <span className="alan-baslik">Eşyanın adı</span>
          <input
            value={esya}
            onChange={(e) => setEsya(e.target.value.slice(0, 40))}
            placeholder={`Örnek: ${ESYA_ORNEKLERI[kategori] ?? ESYA_ORNEKLERI.diger}`}
            required
            disabled={bekleniyor}
          />
        </label>
      )}

      <div className="urun-elle-ikili">
        <label className="alan">
          <span className="alan-baslik">Marka <span className="istege-bagli">(isteğe bağlı)</span></span>
          <input
            value={marka}
            onChange={(e) => setMarka(e.target.value.slice(0, 40))}
            placeholder={`Örnek: ${markaOrnek}`}
            disabled={bekleniyor}
          />
        </label>
        <label className="alan">
          <span className="alan-baslik">Model <span className="istege-bagli">(isteğe bağlı)</span></span>
          <input
            value={model}
            onChange={(e) => setModel(e.target.value.slice(0, 60))}
            placeholder={`Örnek: ${modelOrnek}`}
            disabled={bekleniyor}
          />
        </label>
      </div>

      {hata && <p className="uyari uyari-hata" role="alert">{hata}</p>}

      <button type="submit" className="btn btn-primary btn-lg" disabled={bekleniyor || (esyaGerekli && !esya.trim())}>
        {bekleniyor ? (
          <>
            <span className="donen" aria-hidden="true" />
            <span role="status">Teşhis yenileniyor…</span>
          </>
        ) : (
          'Teşhise devam et'
        )}
      </button>
      <button type="button" className="link-btn urun-geri" disabled={bekleniyor} onClick={() => setElleMi(false)}>
        ← Geri
      </button>
    </form>
  )
}
