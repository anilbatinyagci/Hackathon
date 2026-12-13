import { Link } from 'react-router-dom'
import { kategoriAdi } from '../lib/kategoriler.js'
import { esyaAdi } from '../lib/teshis.js'
import { IconWrench, IconPeople } from './Icons.jsx'
import EminlikCubugu from './EminlikCubugu.jsx'
import EnYakinYer from './EnYakinYer.jsx'

const ZORLUK = {
  kendin: { etiket: 'Kendin onarabilirsin', aciklama: 'Güvenli ve kolay bir iş. Adım adım birlikte yapalım.', sinif: 'kolay' },
  yardim: { etiket: 'Yardım al', aciklama: 'Biraz beceri ya da alet gerekiyor. Tamirden anlayan biriyle yapmak daha iyi.', sinif: 'orta' },
  usta: { etiket: 'Usta gerekir', aciklama: 'Tehlikeli ya da uzmanlık isteyen bir iş. Kendin açmaya çalışma.', sinif: 'zor' },
}

const tl = (sayi) => `${sayi.toLocaleString('tr-TR')} TL`

export default function TeshisSonucu({ sonuc, yenidenBasla }) {
  if (!sonuc.fotografUygun) {
    return (
      <div className="card sonuc" aria-live="polite">
        <p className="uyari uyari-dikkat">{sonuc.uygunsuzlukMesaji}</p>
        <button type="button" className="btn btn-primary btn-lg" onClick={yenidenBasla}>
          Yeni fotoğraf çek
        </button>
      </div>
    )
  }

  const zorluk = ZORLUK[sonuc.zorluk]
  const tasarruf = sonuc.yeniFiyatiTL - sonuc.tahminiTamirMaliyetiTL
  const ad = esyaAdi(sonuc)
  const genelAd = ad !== sonuc.esya && sonuc.esya

  return (
    <article className="card sonuc" aria-live="polite">
      <header className="sonuc-baslik">
        <p className="sonuc-kategori">{kategoriAdi(sonuc.kategori)}</p>
        <h2>{ad}</h2>
        {genelAd && <p className="sonuc-marka">{genelAd}</p>}
      </header>

      <section className="sonuc-bolum">
        <h3>Muhtemel arıza</h3>
        <p>{sonuc.ariza}</p>
        <EminlikCubugu eminlik={sonuc.eminlik} />
      </section>

      <section className={`zorluk zorluk-${zorluk.sinif}`}>
        <strong>{zorluk.etiket}</strong>
        <p>{zorluk.aciklama}</p>
      </section>

      {sonuc.guvenlikUyarilari.length > 0 && (
        <section className="uyari uyari-dikkat guvenlik">
          <strong>Güvenlik</strong>
          <ul>
            {sonuc.guvenlikUyarilari.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
        </section>
      )}

      {sonuc.yeniFiyatiTL > 0 && (
        <section className="sonuc-bolum">
          <h3>Tamir mi, yenisi mi?</h3>
          <dl className="fiyatlar">
            <div>
              <dt>Tamir</dt>
              <dd>{sonuc.tahminiTamirMaliyetiTL > 0 ? `~${tl(sonuc.tahminiTamirMaliyetiTL)}` : 'Ücretsiz'}</dd>
            </div>
            <div>
              <dt>Yenisi</dt>
              <dd>~{tl(sonuc.yeniFiyatiTL)}</dd>
            </div>
            {tasarruf > 0 && (
              <div className="fiyat-tasarruf">
                <dt>Cebinde kalır</dt>
                <dd>~{tl(tasarruf)}</dd>
              </div>
            )}
          </dl>
        </section>
      )}

      {/* Usta işinde alet listesi gösterilmez: kendin açmaya özendirmesin */}
      {sonuc.zorluk !== 'usta' && sonuc.malzemeler.length > 0 && (
        <section className="sonuc-bolum">
          <h3>Gerekenler</h3>
          <ul className="etiketler">
            {sonuc.malzemeler.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </section>
      )}

      {sonuc.sorular?.length > 0 && (
        <details className="sonuc-cevaplar">
          <summary>Verdiğin cevaplar ({sonuc.sorular.length})</summary>
          <ol>
            {sonuc.sorular.map((s) => (
              <li key={s.soru}>
                <span>{s.soru}</span>
                <strong>{s.cevap}</strong>
              </li>
            ))}
          </ol>
        </details>
      )}

      {sonuc.zorluk !== 'kendin' && <EnYakinYer sonuc={sonuc} />}

      <div className="sonuc-eylemler">
        {sonuc.zorluk === 'kendin' ? (
          <>
            <Link to="/rehber" className="btn btn-primary btn-lg">
              <IconWrench />
              Adım adım onar
            </Link>
            <Link to="/yardim" className="btn btn-secondary">Yine de yardım al</Link>
          </>
        ) : (
          <>
            <Link to="/yardim" className="btn btn-primary btn-lg">
              <IconPeople />
              Yardım al
            </Link>
            {sonuc.zorluk === 'yardim' && (
              <Link to="/rehber" className="btn btn-secondary">Tamir rehberine bak</Link>
            )}
          </>
        )}
        <button type="button" className="link-btn" onClick={yenidenBasla}>
          Başka bir eşya
        </button>
      </div>

      <p className="sonuc-not">
        Bu bir yapay zeka tahminidir, yanılabilir. Fiyatlar yaklaşıktır. Emin olmadığın bir işe girişme.
      </p>
    </article>
  )
}
