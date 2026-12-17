import { Link } from 'react-router-dom'
import { EMAIL } from '../content'
import { usePageTitle } from '../usePageTitle'

export default function Impressum() {
  usePageTitle('Impressum')
  return (
    <div className="legal">
      <h2>Impressum</h2>

      <h3>Angaben gemäß § 5 DDG:</h3>
      <p>
        Nigbur CodeSolutions UG (haftungsbeschränkt)<br />
        Straße der Jugend 18<br />
        14974 Ludwigsfelde<br />
        Deutschland
      </p>

      <h3>Vertreten durch Geschäftsführer:</h3>
      <p>Holger Nigbur</p>

      <h3>Kontakt:</h3>
      <p>
        Telefon: <img className="inline-img" src="/telnr.png" alt="Telefon" /><br />
        E-Mail: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>

      <h3>Handelsregistereintrag:</h3>
      <p>
        Registergericht: Potsdam<br />
        Registernummer: HRB 40340
      </p>

      <h3>Umsatzsteuer-ID:</h3>
      <p>
        Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:<br />
        DE239143054
      </p>

      <div className="back-link"><Link to="/">&larr; Zurück zur Startseite</Link></div>
    </div>
  )
}
