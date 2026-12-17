import { Link } from 'react-router-dom'
import { usePageTitle } from '../usePageTitle'

export default function NotFound() {
  usePageTitle('Seite nicht gefunden')
  return (
    <>
      <h2>Seite nicht gefunden</h2>
      <p>Die angeforderte Seite existiert leider nicht.</p>
      <div className="back-link"><Link to="/">&larr; Zurück zur Startseite</Link></div>
    </>
  )
}
