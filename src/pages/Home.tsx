import { Link } from 'react-router-dom'
import { EXPERTISE } from '../content'
import { usePageTitle } from '../usePageTitle'

export default function Home() {
  usePageTitle()

  return (
    <>
      <div className="status-message">
        Ihr Partner für innovative und maßgeschneiderte Softwarelösungen
      </div>

      <p>
        Willkommen bei Nigbur CodeSolutions!<br />
        Wir konzentrieren uns darauf, komplexe Herausforderungen in der digitalen Welt zu meistern –
        mit effizientem Code, innovativen Ansätzen und transparenter Kommunikation.
      </p>

      <h2>Unsere Erfahrung</h2>
      <div className="chips">
        {EXPERTISE.map((e) => (
          <span key={e} className="chip">{e}</span>
        ))}
      </div>
      <p>
        Mit Erfahrung in den Bereichen Telematik, IoT, KI und Cyber Security glauben wir an effizienten Code, innovative
        Ansätze und transparente Kommunikation, um langfristige Werte für unsere Kunden zu schaffen.
      </p>

      <div className="button-row">
        <Link className="cta-button" to="/leistungen">Unsere Leistungen</Link>
        <Link className="cta-button secondary" to="/kontakt">Kontakt aufnehmen</Link>
      </div>
    </>
  )
}
