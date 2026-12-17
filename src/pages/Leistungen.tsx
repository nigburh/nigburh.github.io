import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SERVICES } from '../content'
import { usePageTitle } from '../usePageTitle'

export default function Leistungen() {
  usePageTitle('Leistungen')
  const [active, setActive] = useState<number | null>(null)

  return (
    <>
      <h2>Was tun wir?</h2>
      <p>Unsere Kernkompetenzen umfassen unter anderem:</p>
      <div className="service-grid">
        {SERVICES.map((s, i) => (
          <button
            key={s.title}
            type="button"
            className={`service-card${active === i ? ' active' : ''}`}
            onClick={() => setActive(active === i ? null : i)}
            aria-expanded={active === i}
          >
            <span className="service-icon" aria-hidden="true">{s.icon}</span>
            <span className="service-title">{s.title}</span>
            <span className="service-text">{s.text}</span>
          </button>
        ))}
      </div>

      <p>Sie haben ein Projekt im Kopf? Sprechen Sie uns an.</p>
      <Link className="cta-button" to="/kontakt">Kontakt aufnehmen</Link>
    </>
  )
}
