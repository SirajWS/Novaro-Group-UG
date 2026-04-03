import { usePageTitle } from '../hooks/usePageTitle'
import { Link } from 'react-router-dom'

export function Datenschutz() {
  usePageTitle('Datenschutz')
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-novaro-primary">DatenschutzerklÃ¤rung</h1>
        <div className="mt-8 space-y-6 text-slate-600">
          <section>
            <h2 className="text-xl font-semibold text-novaro-primary">1. Verantwortlicher</h2>
            <p>
              Verantwortlich fÃ¼r die Datenverarbeitung auf dieser Website ist die Novaro Group UG,
              MusterstraÃŸe 1, 10115 Berlin. Kontakt: siehe{' '}
              <Link to="/kontakt" className="text-novaro-primary underline">
                Kontakt
              </Link>
              .
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-novaro-primary">2. Hosting und Aufruf der Website</h2>
            <p>
              Beim Aufruf dieser Website werden durch den Hosting-Anbieter technisch notwendige
              Informationen verarbeitet (z. B. IP-Adresse, Zeitpunkt des Zugriffs). Details entnehmen
              Sie bitte der Dokumentation Ihres Hosting-Anbieters.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-novaro-primary">3. Kontaktformulare</h2>
            <p>
              Wenn Sie Formulare nutzen, verarbeiten wir die von Ihnen eingegebenen Daten zur
              Bearbeitung Ihrer Anfrage. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Vertragsanbahnung)
              bzw. Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Beantwortung von Anfragen).
              Sofern ein externer Dienst (z. B. Formspree, Resend, E-Mail-Dienst) eingesetzt wird, gelten
              zusÃ¤tzlich dessen Bedingungen; bitte verlinken und dokumentieren Sie den Anbieter nach
              finaler Wahl.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-novaro-primary">4. Speicherdauer</h2>
            <p>
              Daten aus Anfragen werden gelÃ¶scht, sobald sie fÃ¼r die Bearbeitung nicht mehr erforderlich
              sind, sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-novaro-primary">5. Ihre Rechte</h2>
            <p>
              Sie haben das Recht auf Auskunft, Berichtigung, LÃ¶schung, EinschrÃ¤nkung der Verarbeitung,
              DatenÃ¼bertragbarkeit sowie Widerspruch gegen die Verarbeitung. Zudem haben Sie das Recht,
              sich bei einer DatenschutzaufsichtsbehÃ¶rde zu beschweren.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-novaro-primary">6. Platzhalter</h2>
            <p>
              Diese ErklÃ¤rung ist eine Vorlage und ersetzt keine Rechtsberatung. Lassen Sie den Text
              durch eine Fachperson prÃ¼fen und ergÃ¤nzen Sie konkrete Anbieter, Zwecke und Speicherdauer.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
