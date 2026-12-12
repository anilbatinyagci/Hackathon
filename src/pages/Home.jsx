import { useEffect, useRef, useState } from 'react'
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
import AramaKutusu from '../components/AramaKutusu.jsx'
import KategoriIkonu from '../components/KategoriIkonu.jsx'
import ParcaAnimasyonu from '../components/ParcaAnimasyonu.jsx'
import { KATEGORI_ADLARI } from '../lib/kategoriler.js'
import tamirciler from '../data/tamirciler.json'
import bulusmalar from '../data/bulusmalar.json'
import './Home.css'

const KATEGORILER = Object.entries(KATEGORI_ADLARI).map(([kimlik, ad]) => ({
  kimlik,
  ad: kimlik === 'diger' ? 'Diğer eşyalar' : ad,
}))

const RAKAMLAR = [
  { sayi: Object.keys(KATEGORI_ADLARI).length, ek: '', metin: 'eşya türü tanınıyor' },
  { sayi: tamirciler.length, ek: '', metin: 'gönüllü tamirci seni bekliyor' },
  { sayi: bulusmalar.length, ek: '', metin: 'tamir buluşması' },
  { sayi: 0, ek: ' TL', metin: 'ücret, üyelik yok' },
]

/** Ekrana gelince 0'dan hedefe sayan rakam. Hareket azaltma tercihinde direkt hedefi gösterir. */
function SayanRakam({ hedef, ek }) {
  const ref = useRef(null)
  const [deger, setDeger] = useState(hedef)
  useEffect(() => {
    const el = ref.current
    if (!el || hedef === 0 || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setDeger(0)
    let kare
    const gozlem = new IntersectionObserver(([g]) => {
      if (!g.isIntersecting) return
      gozlem.disconnect()
      const bas = performance.now()
      const adim = (t) => {
        const ilerleme = Math.min(1, (t - bas) / 1200)
        setDeger(Math.round(hedef * (1 - (1 - ilerleme) ** 3)))
        if (ilerleme < 1) kare = requestAnimationFrame(adim)
      }
      kare = requestAnimationFrame(adim)
    })
    gozlem.observe(el)
    return () => {
      gozlem.disconnect()
      cancelAnimationFrame(kare)
    }
  }, [hedef])
  return (
    <strong ref={ref}>
      {deger}
      {ek}
    </strong>
  )
}

const ONERILER = ['Musluk damlatıyor', 'Çamaşır makinesi suyu boşaltmıyor', 'Telefonum şarj olmuyor']

const OZELLIKLER = [
  {
    to: '/teshis',
    rozet: `${KATEGORILER.length} eşya türü`,
    baslik: 'Fotoğrafla teşhis',
    metin: 'Fotoğrafını çek, yapay zeka eşyayı ve arızayı bulsun, gerekirse kısa sorular sorsun.',
    dugme: 'Teşhise başla',
    ikonlar: ['telefon', 'tesisat', 'mobilya'],
    tema: 'yesil',
  },
  {
    to: '/yardim',
    rozet: `${tamirciler.length} gönüllü · ${bulusmalar.length} buluşma`,
    baslik: 'Yalnız onarma',
    metin: 'Zor arızalarda yakınındaki gönüllülere, tamir buluşmalarına ya da doğru ustaya ulaş.',
    dugme: 'Yardım bul',
    ikonlar: ['beyaz-esya', 'bisiklet'],
    tema: 'sari',
  },
  {
    to: '/etki',
    rozet: 'TL · kg · CO₂',
    baslik: 'Etkini gör',
    metin: 'Her tamir cebinde kalan parayı, çöpe gitmeyen eşyayı ve önlenen karbonu biriktirir.',
    dugme: 'Etki panelim',
    ikonlar: ['giyim', 'bilgisayar'],
    tema: 'koyu',
  },
]

// Giriş altındaki kayan şerit: Onar'ın yardım ettiği tipik arızalar
const ARIZALAR = [
  'Damlatan musluk',
  'Şarj almayan telefon',
  'Kapağı sarkan dolap',
  'Suyu boşaltmayan çamaşır makinesi',
  'Tuşu çıkan klavye',
  'Tıkanan lavabo',
  'Kayan fermuar',
  'Patlak bisiklet lastiği',
  'Sallanan sandalye',
  'Kopan kulaklık kablosu',
]

const ADIMLAR = [
  { icon: IconCamera, baslik: 'Fotoğrafını çek', metin: 'Bozuk eşyanın fotoğrafını çek, istersen sorunu bir cümleyle anlat.' },
  { icon: IconQuestion, baslik: 'Birkaç soruya cevap ver', metin: 'Yapay zeka bir tamirci gibi kısa sorular sorar, arızayı netleştirir.' },
  { icon: IconWrench, baslik: 'Kendin onar', metin: 'Kolay arızalarda fotoğraflı, sade Türkçe adım adım rehber alırsın.' },
  { icon: IconPeople, baslik: 'Ya da yardım al', metin: 'Zor arızalarda seni yakınındaki gönüllülere ya da doğru ustaya götürürüz.' },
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
              Bozulan her şey için yapay zeka destekli tamir
            </p>
            <h1 className="kelimeli" aria-label="Atma, onar.">
              <span aria-hidden="true" style={{ '--i': 0 }}>Atma,</span>{' '}
              <span aria-hidden="true" style={{ '--i': 1 }}>onar.</span>
            </h1>
            <p className="lead">
              Damlatan musluk, kapağı sarkan dolap, şarj olmayan telefon… Evde ne bozulursa fotoğrafını çek;
              arızayı birlikte bulalım, adım adım onaralım ya da seni doğru ustaya götürelim.
            </p>
            <AramaKutusu oneriler={ONERILER} />
            <div className="ana-eylemler">
              <span className="ana-veya">veya</span>
              <Link to="/teshis" className="ana-giris-link">
                <IconCamera />
                Doğrudan fotoğrafla başla
              </Link>
              <a href="#nasil" className="ana-giris-link">
                Nasıl çalışır? <IconArrow />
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

      {/* Rakamlar */}
      <div className="ana-kap">
        <ul className="ana-rakamlar" aria-label="Onar rakamları">
          {RAKAMLAR.map((r) => (
            <li key={r.metin}>
              <SayanRakam hedef={r.sayi} ek={r.ek} />
              <span>{r.metin}</span>
            </li>
          ))}
        </ul>
      </div>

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

      {/* Öne çıkanlar */}
      <section className="ana-kap ana-bolum ana-ozellikler" aria-label="Onar ile neler yapabilirsin">
        {OZELLIKLER.map((o) => (
          <Link key={o.baslik} to={o.to} className={`ana-ozellik ana-ozellik-${o.tema} gorun`}>
            <div className="ana-ozellik-gorsel" aria-hidden="true">
              {o.ikonlar.map((k) => (
                <KategoriIkonu key={k} kategori={k} />
              ))}
            </div>
            <div className="ana-ozellik-govde">
              <span className="ana-ozellik-rozet">{o.rozet}</span>
              <h2>{o.baslik}</h2>
              <p>{o.metin}</p>
              <span className="ana-ozellik-dugme">
                {o.dugme} <IconArrow />
              </span>
            </div>
          </Link>
        ))}
      </section>

      {/* Kategoriler */}
      <section id="kategoriler" className="ana-kategoriler">
        <div className="ana-kap ana-bolum">
          <p className="ana-ust-baslik">Ne bozuldu?</p>
          <h2 className="ana-baslik">Eşyanı seç, teşhise başla</h2>
          <ul className="ana-kategori-izgara">
            {KATEGORILER.map(({ kimlik, ad }) => (
              <li key={kimlik}>
                <Link to="/teshis" state={{ kategori: kimlik }} className="ana-kategori">
                  <span className="ana-kategori-ikon">
                    <KategoriIkonu kategori={kimlik} />
                  </span>
                  <span className="ana-kategori-ad">{ad}</span>
                  <span className="ana-kategori-git">
                    Teşhis et <IconArrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Parçalarına ayrılan eşyalar */}
      <ParcaAnimasyonu />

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
              <p>Usta işi arızalarda seni yakınındaki gönüllülere, tamir buluşmalarına ya da haritada doğru ustaya (tesisatçı, elektrikçi, servis) götürürüz.</p>
              <ul>
                <li><IconCheck />Tek dokunuşla en yakın usta</li>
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
