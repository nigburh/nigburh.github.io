import { useEffect, useRef } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'

export default function Layout() {
  const { pathname } = useLocation()

  const navRef = useRef<HTMLElement>(null)

  // Bei Seitenwechsel die Navigation sichtbar halten, statt ganz nach oben zu springen
  useEffect(() => {
    const nav = navRef.current
    if (nav && nav.getBoundingClientRect().top < 0) {
      nav.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [pathname])

  return (
    <div className="container">
      <header>
        <div className="image-section">
          <Link to="/">
            <img src="/logo-iot.jpg" alt="Coding und Problemlösung bei Nigbur CodeSolutions" />
          </Link>
        </div>
        <nav className="main-nav" ref={navRef}>
          <NavLink to="/" end>Start</NavLink>
          <NavLink to="/leistungen">Leistungen</NavLink>
          <NavLink to="/kontakt">Kontakt</NavLink>
        </nav>
      </header>

      {/* key sorgt dafür, dass die Einblend-Animation bei jedem Seitenwechsel neu startet */}
      <main className="main-content page-frame" key={pathname}>
        <Outlet />
      </main>

      <footer>
        <p>
          &copy; {new Date().getFullYear()} Nigbur CodeSolutions. Alle Rechte vorbehalten.{' '}
          <Link to="/impressum">Impressum</Link> | <Link to="/datenschutz">Datenschutz</Link>
        </p>
      </footer>
    </div>
  )
}
