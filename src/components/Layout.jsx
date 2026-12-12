import { NavLink, Outlet, Link, useLocation } from 'react-router-dom'
import { IconHome, IconCamera, IconPeople, IconLeaf, OnarLogo } from './Icons.jsx'

const NAV = [
  { to: '/', label: 'Ana sayfa', icon: IconHome, end: true },
  { to: '/teshis', label: 'Teşhis', icon: IconCamera },
  { to: '/yardim', label: 'Yardım', icon: IconPeople },
  { to: '/etki', label: 'Etkim', icon: IconLeaf },
]

export default function Layout() {
  const { pathname } = useLocation()
  const anaSayfa = pathname === '/'

  return (
    <div className="app">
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
          {pathname !== '/teshis' && (
            <Link to="/teshis" className="btn btn-primary topbar-cta">
              <IconCamera />
              Teşhis et
            </Link>
          )}
        </div>
      </header>

      <main className={`content${anaSayfa ? ' genis' : ''}`}>
        <Outlet />
      </main>

      <footer className="altbilgi">
        <div className="altbilgi-ic">
          <Link to="/" className="brand" aria-label="Onar ana sayfa">
            <OnarLogo />
            <span>Onar</span>
          </Link>
          <p>Atma, onar. Yapay zeka ile sürdürülebilir bir gelecek için.</p>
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
