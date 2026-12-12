import { useEffect } from 'react'
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom'
import { IconHome, IconCamera, IconPeople, IconLeaf, IconShield, IconSun, IconMoon, OnarLogo } from './Icons.jsx'
import AramaKutusu from './AramaKutusu.jsx'
import Acilis from './Acilis.jsx'
import { useHareketler } from '../lib/hareketler.js'
import { useTema } from '../lib/tema.js'

const NAV = [
  { to: '/', label: 'Ana sayfa', icon: IconHome, end: true },
  { to: '/teshis', label: 'Teşhis', icon: IconCamera },
  { to: '/yardim', label: 'Yardım', icon: IconPeople },
  { to: '/etki', label: 'Etkim', icon: IconLeaf },
]

export default function Layout() {
  const { pathname, hash, key } = useLocation()
  const anaSayfa = pathname === '/'
  useHareketler(pathname)
  const { tema, degistir } = useTema()

  // Sayfa değişince en üstten başla (bağlantı bir bölümü gösteriyorsa oraya git)
  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }))
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return (
    <div className="app">
      <Acilis />
      {/* İlk yüklemede (key "default") değil, sayfalar arası geçişte görünür */}
      {key !== 'default' && <span key={pathname} className="gecis-cizgi" aria-hidden="true" />}
      <header className="topbar">
        <div className="topbar-inner">
          <Link to="/" className="brand" aria-label="Onar ana sayfa">
            <OnarLogo />
            <span>Onar</span>
          </Link>
          <nav className="topnav" aria-label="Ana menü">
            {NAV.map(({ to, label, end }) => (
              <NavLink key={to} to={to} end={end}>
                {label}
              </NavLink>
            ))}
          </nav>
          {pathname !== '/teshis' && !anaSayfa && (
            <div className="topbar-arama">
              <AramaKutusu kucuk />
            </div>
          )}
          {pathname !== '/teshis' && (
            <Link to="/teshis" className="btn btn-primary topbar-cta">
              <IconCamera />
              Teşhis et
            </Link>
          )}
          <button
            type="button"
            className="tema-dugme"
            onClick={degistir}
            aria-label={tema === 'koyu' ? 'Açık temaya geç' : 'Koyu temaya geç'}
            title={tema === 'koyu' ? 'Açık tema' : 'Koyu tema'}
          >
            <span key={tema} className="tema-ikon">{tema === 'koyu' ? <IconSun /> : <IconMoon />}</span>
          </button>
        </div>
        <span className="kaydirma-cizgi" aria-hidden="true" />
      </header>

      <main className={`content${anaSayfa ? ' genis' : ''}`}>
        <div key={pathname} className="sayfa-gecis">
          <Outlet />
        </div>
      </main>

      <footer className="altbilgi">
        <div className="altbilgi-ic">
          <div className="altbilgi-marka">
            <Link to="/" className="brand" aria-label="Onar ana sayfa">
              <OnarLogo />
              <span>Onar</span>
            </Link>
            <p>Bozulan eşyanı çöpe atma. Fotoğrafını çek, yapay zekayla teşhis et, adım adım onar.</p>
          </div>
          <nav className="altbilgi-sutun" aria-label="Uygulama">
            <h2>Uygulama</h2>
            <ul>
              <li><Link to="/teshis">Fotoğrafla teşhis</Link></li>
              <li><Link to="/yardim">Gönüllü tamirciler</Link></li>
              <li><Link to="/yardim">Tamir buluşmaları</Link></li>
              <li><Link to="/etki">Etki panelim</Link></li>
            </ul>
          </nav>
          <nav className="altbilgi-sutun" aria-label="Onar hakkında">
            <h2>Onar</h2>
            <ul>
              <li><Link to="/">Ana sayfa</Link></li>
              <li><a href="/#nasil">Nasıl çalışır?</a></li>
              <li><a href="/#kategoriler">Hangi eşyalar?</a></li>
            </ul>
          </nav>
          <div className="altbilgi-sutun altbilgi-guvenlik">
            <h2><IconShield />Önce güvenlik</h2>
            <p>Şişmiş batarya, yanık kokusu ya da kıvılcım varsa eşyayı kullanma, prizden çek ve uzmana danış.</p>
          </div>
          <div className="altbilgi-alt">
            <p>© 2026 Onar · Atma, onar. Yapay zeka ile sürdürülebilir bir gelecek için.</p>
            <p>Tamir rehberleri CC BY-NC-SA lisanslı açık kaynaklardan Türkçeye uyarlanır.</p>
          </div>
        </div>
      </footer>

      <nav className="bottomnav" aria-label="Alt menü">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end}>
            <Icon />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
