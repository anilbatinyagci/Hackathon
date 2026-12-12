import { Link } from 'react-router-dom'
import { IconCamera, IconQuestion, IconWrench, IconPeople, IconArrow } from '../components/Icons.jsx'

const ADIMLAR = [
  { icon: IconCamera, baslik: 'Fotoğrafını çek', metin: 'Bozuk eşyanın fotoğrafını çek, istersen sorunu bir cümleyle anlat.' },
  { icon: IconQuestion, baslik: 'Birkaç soruya cevap ver', metin: 'Yapay zeka bir tamirci gibi kısa sorular sorar, arızayı netleştirir.' },
  { icon: IconWrench, baslik: 'Kendin onar', metin: 'Kolay arızalarda sade Türkçe, adım adım tamir rehberi alırsın.' },
  { icon: IconPeople, baslik: 'Ya da yardım al', metin: 'Zor arızalarda yakınındaki tamirden anlayan gençlerle buluşursun.' },
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <p className="eyebrow">Gençler için yapay zeka destekli tamir</p>
        <h1>Atma, onar.</h1>
        <p className="lead">
          Bozulan kulaklığın, şarj olmayan telefonun ya da patlak bisiklet lastiğin çöpe gitmesin.
          Fotoğrafını çek, arızayı birlikte bulalım.
        </p>
        <Link to="/teshis" className="btn btn-primary btn-lg">
          <IconCamera />
          Bozuk eşyanın fotoğrafını çek
        </Link>
      </section>

      <section className="section">
        <h2>Nasıl çalışır?</h2>
        <ol className="steps">
          {ADIMLAR.map(({ icon: Icon, baslik, metin }, i) => (
            <li key={baslik} className="card step">
              <span className="step-icon"><Icon /></span>
              <div>
                <p className="step-no">{i + 1}. adım</p>
                <h3>{baslik}</h3>
                <p>{metin}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <Link to="/etki" className="card impact-teaser">
          <div>
            <h2>Her tamir bir kazanç</h2>
            <p>Kurtardığın eşyaları, biriktirdiğin parayı ve önlediğin elektronik atığı gör.</p>
          </div>
          <IconArrow />
        </Link>
      </section>
    </>
  )
}
