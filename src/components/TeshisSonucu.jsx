import { Link } from 'react-router-dom'
import { kategoriAdi } from '../lib/kategoriler.js'
import { IconWrench, IconPeople } from './Icons.jsx'

const ZORLUK = {
  kendin: { etiket: 'Kendin onarabilirsin', aciklama: 'Güvenli ve kolay bir iş. Adım adım birlikte yapalım.', sinif: 'kolay' },
  yardim: { etiket: 'Yardım al', aciklama: 'Biraz beceri ya da alet gerekiyor. Tamirden anlayan biriyle yapmak daha iyi.', sinif: 'orta' },
  usta: { etiket: 'Usta gerekir', aciklama: 'Tehlikeli ya da uzmanlık isteyen bir iş. Kendin açmaya çalışma.', sinif: 'zor' },
}

const tl = (sayi) => `${sayi.toLocaleString('tr-TR')} TL`

function eminlikEtiketi(eminlik) {
  if (eminlik >= 80) return 'Yüksek'
  if (eminlik >= 50) return 'Orta'
  return 'Düşük'
}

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
  const markaModel = [sonuc.marka !== 'Bilinmiyor' && sonuc.marka, sonuc.model].filter(Boolean).join(' ')

  return (
    <article className="card sonuc" aria-live="polite">
      <header className="sonuc-baslik">
        <p className="sonuc-kategori">{kategoriAdi(sonuc.kategori)}</p>
        <h2>{sonuc.esya}</h2>
        {markaModel && <p className="sonuc-marka">{markaModel}</p>}
      </header>

      <section className="sonuc-bolum">
        <h3>Muhtemel arıza</h3>
        <p>{sonuc.ariza}</p>
        <div className="eminlik">
          <div className="eminlik-ust">
            <span>Teşhis eminliği</span>
            <strong>
              %{sonuc.eminlik} · {eminlikEtiketi(sonuc.eminlik)}
            </strong>
          </div>
          <div
            className="eminlik-cubuk"
            role="meter"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={sonuc.eminlik}
            aria-label="Teşhis eminliği"
          >
            <span style={{ width: `${sonuc.eminlik}%` }} />
          </div>
        </div>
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

      {sonuc.malzemeler.length > 0 && (
        <section className="sonuc-bolum">
          <h3>Gerekenler</h3>
          <ul className="etiketler">
            {sonuc.malzemeler.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </section>
      )}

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
            <Link to="/rehber" className="btn btn-secondary">Tamir rehberine bak</Link>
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
