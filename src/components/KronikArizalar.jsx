import { IconSearch, IconCheck } from './Icons.jsx'
import './KronikArizalar.css'

/**
 * Teşhis edilen modelin internetten taranmış kronik arızaları.
 * @param {{durum: 'taraniyor'|'hazir'|'hata', veri?: object}} kronik
 */
export default function KronikArizalar({ kronik }) {
  if (!kronik) return null

  if (kronik.durum === 'taraniyor') {
    return (
      <section className="card kronik kronik-taraniyor" aria-live="polite">
        <p className="kronik-ust">
          <span className="kronik-radar" aria-hidden="true" />
          Bu modelin bilinen arızaları internette taranıyor…
        </p>
        <span className="kronik-iskelet" />
        <span className="kronik-iskelet kisa" />
      </section>
    )
  }

  if (kronik.durum === 'hata') {
    return (
      <section className="card kronik">
        <p className="kronik-ust"><IconSearch />Bilinen arızalar şu an taranamadı. Teşhis yine de çalışır.</p>
      </section>
    )
  }

  const { veri } = kronik
  if (!veri) return null

  if (veri.arizalar.length === 0) {
    return (
      <section className="card kronik">
        <p className="kronik-ust"><IconSearch />{veri.cihaz} için toplulukta tekrar eden bir arıza bulunamadı.</p>
      </section>
    )
  }

  return (
    <section className="card kronik" aria-labelledby="kronik-baslik">
      <p className="kronik-ust"><IconSearch />İnternetten anlık tarandı · {veri.kaynakSayisi} topluluk sorusu</p>
      <h2 id="kronik-baslik">{veri.cihaz} için bilinen arızalar</h2>
      <ol className="kronik-liste">
        {veri.arizalar.map((a, i) => (
          <li key={a.baslik} className={i === veri.uyusan ? 'uyusan' : undefined}>
            <div className="kronik-madde-ust">
              <strong>{a.baslik}</strong>
              <span className="kronik-sayi">{a.soruSayisi} kişi bildirdi</span>
            </div>
            <p>{a.belirti}</p>
            {i === veri.uyusan && (
              <p className="kronik-uyusan"><IconCheck />Senin arızan buna benziyor, teşhis bu yönde ilerliyor.</p>
            )}
            <details>
              <summary>Kaynaklar</summary>
              <ul>
                {a.kaynaklar.map((k) => (
                  <li key={k.url}>
                    <a href={k.url} target="_blank" rel="noopener noreferrer">{k.baslik}</a>
                  </li>
                ))}
              </ul>
            </details>
          </li>
        ))}
      </ol>
      <p className="kronik-not">Kaynak: açık tamir topluluğundaki kullanıcı soruları (CC BY-NC-SA).</p>
    </section>
  )
}
