import { IconSearch, IconCheck, IconWrench } from './Icons.jsx'
import { genelSorunlar } from '../lib/genelSorunlar.js'
import './KronikArizalar.css'

const KIM = { kendin: 'Kendin yapabilirsin', yardim: 'Yardım al', usta: 'Usta gerekir' }

// Modele özel tarama sonuç vermeyince: marka ve türe göre sık görülen sorunlar
function GenelSorunlar({ genel }) {
  return (
    <>
      <p className="kronik-ust"><IconWrench />{genel.ozel ? 'Bu markada bilinen sorunlar' : 'Bu tür eşyalarda bilinen sorunlar'}</p>
      <h2 id="genel-baslik">{genel.baslik}</h2>
      <ol className="kronik-liste">
        {genel.sorunlar.map((s, i) => (
          <li key={s.baslik} className={i === genel.uyusan ? 'uyusan' : undefined}>
            <div className="kronik-madde-ust">
              <strong>{s.baslik}</strong>
              <span className={`kronik-kim kronik-kim-${s.kim}`}>{KIM[s.kim]}</span>
            </div>
            <p>{s.belirti}</p>
            <p className="kronik-cozum"><strong>Genelde nasıl çözülür:</strong> {s.cozum}</p>
            {i === genel.uyusan && (
              <p className="kronik-uyusan"><IconCheck />Senin arızan buna benziyor.</p>
            )}
          </li>
        ))}
      </ol>
      <p className="kronik-not">Kaynak: üreticilerin destek sayfaları ve tamir topluluklarında sık anlatılan sorunlar. Genel bilgidir, teşhisin yerine geçmez.</p>
    </>
  )
}

/**
 * Teşhis edilen modelin internetten taranmış kronik arızaları.
 * Tarama sonuç vermezse, başarısız olursa ya da marka bilinmiyorsa
 * eşyanın markasına ve türüne göre sık görülen sorunlar gösterilir.
 * @param {{durum: 'taraniyor'|'hazir'|'hata', veri?: object} | null} kronik
 * @param {object | null} teshis Genel sorunları seçmek için teşhis (onay ekranında verilmez)
 */
export default function KronikArizalar({ kronik, teshis = null }) {
  const genel = teshis ? genelSorunlar(teshis) : null

  if (!kronik) {
    if (!genel) return null
    return (
      <section className="card kronik" aria-labelledby="genel-baslik">
        <GenelSorunlar genel={genel} />
      </section>
    )
  }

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
      <section className="card kronik" aria-labelledby={genel ? 'genel-baslik' : undefined}>
        <p className="kronik-ust kronik-bos"><IconSearch />Bu modelin arızaları şu an taranamadı.</p>
        {genel && <GenelSorunlar genel={genel} />}
      </section>
    )
  }

  const { veri } = kronik
  if (!veri) return null

  if (veri.arizalar.length === 0) {
    return (
      <section className="card kronik" aria-labelledby={genel ? 'genel-baslik' : undefined}>
        <p className="kronik-ust kronik-bos"><IconSearch />{veri.cihaz} için toplulukta tekrar eden bir arıza bulunamadı.</p>
        {genel && <GenelSorunlar genel={genel} />}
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
