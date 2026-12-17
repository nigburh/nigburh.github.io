import { EMAIL } from '../content'
import { usePageTitle } from '../usePageTitle'

export default function Kontakt() {
  usePageTitle('Kontakt')

  return (
    <>
      <h2>Kontakt</h2>
      <p className="contact-info">
        Für Anfragen oder Kooperationsmöglichkeiten erreichen Sie uns gerne direkt per E-Mail:
      </p>
      <a className="cta-button" href={`mailto:${EMAIL}`}>{EMAIL}</a>

      <h3 className="contact-heading">Anschrift</h3>
      <p>
        Nigbur CodeSolutions UG (haftungsbeschränkt)<br />
        Straße der Jugend 18<br />
        14974 Ludwigsfelde
      </p>
    </>
  )
}
