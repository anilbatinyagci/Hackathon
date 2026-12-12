import { Link } from 'react-router-dom'
import {
  IconCamera,
  IconQuestion,
  IconWrench,
  IconPeople,
  IconArrow,
  IconShield,
  IconLeaf,
  IconCheck,
} from '../components/Icons.jsx'
import './Home.css'

// Giriş altındaki kayan şerit: Onar'ın yardım ettiği tipik arızalar
const ARIZALAR = [
  'Kopan kulaklık kablosu',
  'Şarj almayan telefon',
  'Patlak bisiklet lastiği',
  'Paslanmış zincir',
  'Cızırdayan hoparlör',
  'Gevşek şarj kablosu',
  'Kayan bisiklet freni',
  'Tıkanmış kulaklık ızgarası',
]

const ADIMLAR = [
  { icon: IconCamera, baslik: 'Fotoğrafını çek', metin: 'Bozuk eşyanın fotoğrafını çek, istersen sorunu bir cümleyle anlat.' },
  { icon: IconQuestion, baslik: 'Birkaç soruya cevap ver', metin: 'Yapay zeka bir tamirci gibi kısa sorular sorar, arızayı netleştirir.' },
  { icon: IconWrench, baslik: 'Kendin onar', metin: 'Kolay arızalarda fotoğraflı, sade Türkçe adım adım rehber alırsın.' },
  { icon: IconPeople, baslik: 'Ya da yardım al', metin: 'Zor arızalarda yakınındaki tamirden anlayan gençlerle buluşursun.' },
]

export default function Home() {
  return (
    <div className="ana">
      {/* Giriş */}
      <section className="ana-giris">
        <div className="ana-kap ana-giris-ic">
          <div className="ana-giris-metin">
            <p className="eyebrow">
              <IconLeaf />
              Gençler için yapay zeka destekli tamir
            </p>
            <h1>
              Atma, <span>onar.</span>
            </h1>
            <p className="lead">
              Bozulan kulaklığın, şarj olmayan telefonun ya da patlak bisiklet lastiğin çöpe gitmesin. Fotoğrafını
              çek; arızayı birlikte bulalım, adım adım onaralım.
            </p>
            <div className="ana-eylemler">
              <Link to="/teshis" className="btn btn-primary btn-lg">
                <IconCamera />
                Fotoğrafını çek
              </Link>
              <a href="#nasil" className="btn btn-secondary btn-lg">
                Nasıl çalışır?
              </a>
            </div>
            <ul className="ana-guven">
              <li><IconCheck />Ücretsiz</li>
              <li><IconCheck />Üyelik yok</li>
              <li><IconCheck />Saniyeler içinde teşhis</li>
            </ul>
          </div>

          <OrnekEkran />
        </div>
      </section>

      {/* Kayan şerit */}
      <div className="ana-serit" aria-label="Onarabileceğin arızalardan örnekler">
        {[0, 1].map((kopya) => (
          <ul key={kopya} className="ana-serit-liste" aria-hidden={kopya === 1 || undefined}>
            {ARIZALAR.map((a) => (
              <li key={a}>
                <IconWrench />
                {a}
              </li>
            ))}
          </ul>
        ))}
      </div>

      {/* Nasıl çalışır */}
      <section id="nasil" className="ana-kap ana-bolum">
        <p className="ana-ust-baslik">Nasıl çalışır?</p>
        <h2 className="ana-baslik">Fotoğraftan tamire dört adım</h2>
        <ol className="ana-adimlar">
          {ADIMLAR.map(({ icon: Icon, baslik, metin }, i) => (
            <li key={baslik} className="ana-adim gorun">
              <span className="ana-adim-ikon"><Icon /></span>
              <span className="ana-adim-no">{i + 1}</span>
              <h3>{baslik}</h3>
              <p>{metin}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* İki yol */}
      <section className="ana-koyu">
        <div className="ana-kap ana-bolum">
          <p className="ana-ust-baslik">Her arızaya doğru yol</p>
          <h2 className="ana-baslik">Kolaysa sen onar, zorsa yalnız kalma</h2>
          <div className="ana-yollar">
            <article className="ana-yol gorun">
              <span className="ana-yol-ikon"><IconWrench /></span>
              <h3>Kendin onar</h3>
              <p>Fotoğraflı adımlar, gereken aletler ve güvenlik uyarıları. Bir adımda takılırsan “Takıldım” de, yapay zeka o adıma özel cevap versin.</p>
              <ul>
                <li><IconCheck />Sade Türkçe, adım adım</li>
                <li><IconCheck />Fotoğraf çekip “doğru mu?” diye sor</li>
              </ul>
            </article>
            <article className="ana-yol gorun">
              <span className="ana-yol-ikon ana-yol-ikon-sari"><IconPeople /></span>
              <h3>Yardım al</h3>
              <p>Usta işi arızalarda seni yakınındaki tamirden anlayan gençlere ve tamir buluşmalarına yönlendiririz.</p>
              <ul>
                <li><IconCheck />Yakınındaki tamirci gençler</li>
                <li><IconCheck />Tamir kafeler ve kampüs buluşmaları</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Güvenlik ve etki */}
      <section className="ana-kap ana-bolum ana-ikili">
        <article className="card ana-guvenlik gorun">
          <span className="ana-yol-ikon"><IconShield /></span>
          <div>
            <h3>Önce güvenlik</h3>
            <p>
              Şişmiş batarya, 220 volt, kırık ekran gibi riskli işlerde “kendin yap” demeyiz; seni doğrudan uzmana
              yönlendiririz.
            </p>
          </div>
        </article>
        <article className="card ana-veri gorun">
          <p className="ana-veri-sayi">62 milyon ton</p>
          <p>2022’de dünyada oluşan elektronik atık. Çoğu kayıt dışı kalıyor.</p>
          <div
            className="ana-veri-cubuk"
            role="img"
            aria-label="Elektronik atığın yüzde 22,3'ü geri dönüştürüldü, yüzde 77,7'si kayıt dışı kaldı"
          >
            <span />
          </div>
          <dl className="ana-veri-dagilim">
            <div>
              <dt>Geri dönüştürüldü</dt>
              <dd>%22,3</dd>
            </div>
            <div>
              <dt>Kayıt dışı kaldı</dt>
              <dd>%77,7</dd>
            </div>
          </dl>
          <p className="ana-veri-kaynak">Kaynak: Küresel E-Atık Raporu 2024 (BM / ITU)</p>
        </article>
      </section>

      {/* Son çağrı */}
      <section className="ana-kap ana-bolum">
        <div className="ana-cagri gorun">
          <div>
            <h2>Çekmecendeki bozuk eşya ne olacak?</h2>
            <p>Bir fotoğraf yeter. Onarılabiliyorsa birlikte onaralım; her tamir etki panelinde birikir.</p>
          </div>
          <div className="ana-cagri-dugmeler">
            <Link to="/teshis" className="btn btn-lg ana-cagri-btn">
              <IconCamera />
              Teşhise başla
            </Link>
            <Link to="/etki" className="ana-cagri-link">
              Etkimi gör <IconArrow />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

/** Giriş bölümündeki örnek teşhis ekranı (uygulamanın nasıl göründüğünü anlatır). */
function OrnekEkran() {
  return (
    <div className="ornek" aria-hidden="true">
      <div className="ornek-telefon">
        <div className="ornek-foto">
          <svg viewBox="0 0 200 120">
            <path d="M18 96c30-6 40-40 70-44s42 22 66 14 26-30 30-40" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
            <path d="M86 52l10-6M90 58l12-4" stroke="var(--c-accent)" strokeWidth="3" strokeLinecap="round" />
            <circle cx="184" cy="26" r="12" fill="#fff" />
            <rect x="176" y="34" width="16" height="22" rx="4" fill="#fff" />
          </svg>
          <span className="ornek-tarama" />
        </div>
        <div className="ornek-govde">
          <span className="ornek-etiket">Kulaklık</span>
          <p className="ornek-ariza">Kablo, jakın hemen üstünden kopmuş</p>
          <div className="ornek-eminlik">
            <span>Teşhis eminliği</span>
            <strong>%86</strong>
          </div>
          <div className="ornek-cubuk"><span /></div>
          <p className="ornek-zorluk"><IconCheck />Kendin onarabilirsin</p>
          <span className="ornek-dugme">Adım adım onar</span>
        </div>
      </div>

      <div className="ornek-rozet ornek-rozet-1">
        <span className="ornek-rozet-ikon"><IconWrench /></span>
        <div>
          <strong>Adım 2 / 6</strong>
          <span>Kabloyu soy</span>
        </div>
      </div>
      <div className="ornek-rozet ornek-rozet-2">
        <span className="ornek-rozet-ikon ornek-rozet-ikon-sari"><IconLeaf /></span>
        <div>
          <strong>~450 TL</strong>
          <span>cebinde kaldı</span>
        </div>
      </div>
    </div>
  )
}
