import { NavLink, Outlet, Link } from 'react-router-dom'
import { IconHome, IconCamera, IconPeople, IconLeaf } from './Icons.jsx'

const NAV = [
  { to: '/', label: 'Ana sayfa', icon: IconHome, end: true },
  { to: '/teshis', label: 'Teşhis', icon: IconCamera },
  { to: '/yardim', label: 'Yardım', icon: IconPeople },
  { to: '/etki', label: 'Etkim', icon: IconLeaf },
]

export default function Layout() {
  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-inner">
          <Link to="/" className="brand" aria-label="Onar ana sayfa">
            <img src="/favicon.svg" alt="" width="32" height="32" />
            <span>Onar</span>
          </Link>
          <nav className="topnav" aria-label="Ana menü">
            {NAV.map(({ to, label, end }) => (
              <NavLink key={to} to={to} end={end}>
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="content">
        <Outlet />
      </main>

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
