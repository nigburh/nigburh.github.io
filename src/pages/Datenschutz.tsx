import { Link } from 'react-router-dom'
import { EMAIL } from '../content'
import { usePageTitle } from '../usePageTitle'

const GITHUB_PRIVACY = 'https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement'

export default function Datenschutz() {
  usePageTitle('Datenschutzerklärung')
  return (
    <div className="legal">
      <h2>Datenschutzerklärung</h2>

      <p>
        Mit dieser Datenschutzerklärung informieren wir Sie über Art, Umfang und Zweck der Verarbeitung
        personenbezogener Daten (nachfolgend „Daten“) beim Besuch dieser Website. Die verwendeten
        Begriffe wie „personenbezogene Daten“ oder „Verarbeitung“ richten sich nach den Definitionen in
        Art. 4 der Datenschutz-Grundverordnung (DSGVO).
      </p>

      <h3>1. Verantwortlicher</h3>
      <p>
        Nigbur CodeSolutions UG (haftungsbeschränkt)<br />
        Vertreten durch den Geschäftsführer Holger Nigbur<br />
        Straße der Jugend 18<br />
        14974 Ludwigsfelde<br />
        Deutschland<br />
        <br />
        Telefon: <img className="inline-img" src="/telnr.png" alt="Telefonnummer siehe Impressum" /><br />
        E-Mail: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
      <p>
        Wir sind nicht verpflichtet, einen Datenschutzbeauftragten zu benennen. Bei Fragen zum
        Datenschutz wenden Sie sich bitte direkt an die oben genannten Kontaktdaten.
      </p>

      <h3>2. Überblick</h3>
      <p>Diese Website ist bewusst datensparsam gestaltet:</p>
      <ul>
        <li>Es werden keine Cookies gesetzt und keine Daten im Browser gespeichert (z.&nbsp;B. Local Storage).</li>
        <li>Es findet keine Reichweitenmessung, kein Tracking und keine Werbung statt.</li>
        <li>Es werden keine Kontaktformulare oder Benutzerkonten angeboten.</li>
        <li>
          Schriftarten werden direkt von unserem Webspace ausgeliefert; es werden keine Inhalte von
          Drittanbietern (z.&nbsp;B. Google Fonts) nachgeladen.
        </li>
      </ul>
      <p>
        Personenbezogene Daten werden daher nur in folgenden Fällen verarbeitet: beim Aufruf der Website
        durch unseren Hosting-Anbieter (Abschnitt 3) und wenn Sie uns per E-Mail oder Telefon kontaktieren
        (Abschnitt 4).
      </p>

      <h3>3. Hosting bei GitHub Pages</h3>
      <p>
        Diese Website wird über den Dienst „GitHub Pages“ gehostet. Anbieter ist die GitHub, Inc.,
        88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA (eine Tochtergesellschaft der Microsoft
        Corporation).
      </p>
      <p>
        Beim Aufruf der Website verarbeitet GitHub technisch notwendige Daten, die Ihr Browser automatisch
        übermittelt. Dazu gehören insbesondere:
      </p>
      <ul>
        <li>IP-Adresse des anfragenden Geräts,</li>
        <li>Datum und Uhrzeit des Zugriffs,</li>
        <li>Name und URL der abgerufenen Datei,</li>
        <li>Website, von der aus der Zugriff erfolgt (Referrer-URL),</li>
        <li>verwendeter Browser und ggf. das Betriebssystem.</li>
      </ul>
      <p>
        Die Verarbeitung ist erforderlich, um die Website auszuliefern sowie ihre Sicherheit und
        Stabilität zu gewährleisten (z.&nbsp;B. zur Abwehr von Angriffen). Rechtsgrundlage ist unser
        berechtigtes Interesse an einer sicheren und zuverlässigen Bereitstellung unseres Onlineangebots
        gemäß Art. 6 Abs. 1 lit. f DSGVO.
      </p>
      <p>
        Wir selbst haben keinen Zugriff auf diese Protokolldaten und führen sie nicht mit anderen Daten
        zusammen. Über die Dauer der Speicherung entscheidet GitHub; GitHub speichert die IP-Adressen
        nach eigenen Angaben zu Sicherheitszwecken.
      </p>
      <p>
        <strong>Übermittlung in die USA:</strong> Bei der Nutzung von GitHub können Daten in die USA
        übermittelt werden. Die Übermittlung stützt sich auf den Angemessenheitsbeschluss der
        EU-Kommission zum EU-US Data Privacy Framework (Art. 45 DSGVO), unter dem GitHub als Teil der
        Microsoft-Unternehmensgruppe zertifiziert ist, sowie ergänzend auf die
        EU-Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO).
      </p>
      <p>
        Weitere Informationen finden Sie in der{' '}
        <a href={GITHUB_PRIVACY} target="_blank" rel="noopener noreferrer">Datenschutzerklärung von GitHub</a>.
      </p>

      <h3>4. Kontaktaufnahme per E-Mail oder Telefon</h3>
      <p>
        Wenn Sie uns per E-Mail oder Telefon kontaktieren, verarbeiten wir Ihre Angaben (z.&nbsp;B. Name,
        E-Mail-Adresse, Telefonnummer und den Inhalt Ihrer Nachricht), um Ihre Anfrage zu bearbeiten.
      </p>
      <p>
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit einem Vertrag oder
        vorvertraglichen Maßnahmen zusammenhängt. In allen übrigen Fällen beruht die Verarbeitung auf
        unserem berechtigten Interesse an der Beantwortung von Anfragen (Art. 6 Abs. 1 lit. f DSGVO).
      </p>
      <p>
        Die Bereitstellung Ihrer Daten ist freiwillig. Ohne sie können wir Ihre Anfrage jedoch nicht
        beantworten.
      </p>
      <p>
        Wir löschen Ihre Daten, sobald Ihre Anfrage abschließend bearbeitet ist und keine gesetzlichen
        Aufbewahrungspflichten entgegenstehen. Geschäftliche Korrespondenz bewahren wir gemäß den
        handels- und steuerrechtlichen Vorgaben (§ 257 HGB, § 147 AO) bis zu sechs bzw. zehn Jahre auf.
      </p>

      <h3>5. Empfänger der Daten</h3>
      <p>
        Empfänger personenbezogener Daten ist neben uns der unter Abschnitt 3 genannte Hosting-Anbieter
        GitHub. Für den Empfang von E-Mails nutzen wir einen E-Mail-Dienstleister, der Ihre Nachricht
        in unserem Auftrag verarbeitet (Art. 28 DSGVO). Eine darüber hinausgehende Weitergabe an Dritte
        findet nicht statt, es sei denn, wir sind gesetzlich dazu verpflichtet.
      </p>

      <h3>6. Ihre Rechte als betroffene Person</h3>
      <p>Sie haben das Recht:</p>
      <ul>
        <li>gemäß Art. 15 DSGVO Auskunft über Ihre von uns verarbeiteten personenbezogenen Daten zu verlangen;</li>
        <li>gemäß Art. 16 DSGVO die Berichtigung unrichtiger oder die Vervollständigung Ihrer bei uns gespeicherten Daten zu verlangen;</li>
        <li>gemäß Art. 17 DSGVO die Löschung Ihrer bei uns gespeicherten Daten zu verlangen, soweit keine gesetzlichen Pflichten oder Rechtsansprüche entgegenstehen;</li>
        <li>gemäß Art. 18 DSGVO die Einschränkung der Verarbeitung Ihrer Daten zu verlangen;</li>
        <li>gemäß Art. 20 DSGVO Ihre Daten, die Sie uns bereitgestellt haben, in einem strukturierten, gängigen und maschinenlesbaren Format zu erhalten oder die Übermittlung an einen anderen Verantwortlichen zu verlangen;</li>
        <li>gemäß Art. 7 Abs. 3 DSGVO eine erteilte Einwilligung jederzeit mit Wirkung für die Zukunft zu widerrufen;</li>
        <li>gemäß Art. 77 DSGVO sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren.</li>
      </ul>
      <p>Die für uns zuständige Aufsichtsbehörde ist:</p>
      <p>
        Die Landesbeauftragte für den Datenschutz und für das Recht auf Akteneinsicht Brandenburg<br />
        Stahnsdorfer Damm 77<br />
        14532 Kleinmachnow<br />
        <a href="https://www.lda.brandenburg.de" target="_blank" rel="noopener noreferrer">www.lda.brandenburg.de</a>
      </p>

      <h3>7. Widerspruchsrecht</h3>
      <p>
        <strong>
          Sofern Ihre personenbezogenen Daten auf Grundlage berechtigter Interessen gemäß Art. 6 Abs. 1
          lit. f DSGVO verarbeitet werden, haben Sie das Recht, gemäß Art. 21 DSGVO aus Gründen, die sich
          aus Ihrer besonderen Situation ergeben, jederzeit Widerspruch gegen diese Verarbeitung
          einzulegen. Richtet sich der Widerspruch gegen Direktwerbung, haben Sie ein generelles
          Widerspruchsrecht, das ohne Angabe einer besonderen Situation umgesetzt wird.
        </strong>
      </p>
      <p>
        Für die Ausübung Ihrer Rechte genügt eine E-Mail an: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>

      <h3>8. Automatisierte Entscheidungsfindung</h3>
      <p>
        Eine automatisierte Entscheidungsfindung einschließlich Profiling gemäß Art. 22 DSGVO findet
        nicht statt.
      </p>

      <h3>9. Änderungen dieser Datenschutzerklärung</h3>
      <p>
        Wir passen diese Datenschutzerklärung an, sobald Änderungen der Website oder der rechtlichen
        Anforderungen dies erforderlich machen. Es gilt jeweils die aktuelle, auf dieser Seite
        veröffentlichte Fassung.
      </p>
      <p><em>Stand: Dezember 2026</em></p>

      <div className="back-link"><Link to="/">&larr; Zurück zur Startseite</Link></div>
    </div>
  )
}
