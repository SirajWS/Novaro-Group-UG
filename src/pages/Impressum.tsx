import { usePageTitle } from '../hooks/usePageTitle'

export function Impressum() {
  usePageTitle('Impressum')
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-novaro-primary">Impressum</h1>
        <div className="prose prose-slate mt-8 max-w-none space-y-6 text-slate-600">
          <section>
            <h2 className="text-xl font-semibold text-novaro-primary">Angaben gemÃ¤ÃŸ Â§ 5 TMG</h2>
            <p>
              Novaro Group UG
              <br />
              MusterstraÃŸe 1
              <br />
              10115 Berlin
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-novaro-primary">Vertreten durch</h2>
            <p>GeschÃ¤ftsfÃ¼hrung: [Name eintragen]</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-novaro-primary">Kontakt</h2>
            <p>
              Telefon: [Telefonnummer]
              <br />
              E-Mail: kontakt@novaro-group.de
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-novaro-primary">Registereintrag</h2>
            <p>
              Eintragung im Handelsregister.
              <br />
              Registergericht: [Amtsgericht]
              <br />
              Registernummer: [HRB xxxxx]
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-novaro-primary">Umsatzsteuer-ID</h2>
            <p>
              Umsatzsteuer-Identifikationsnummer gemÃ¤ÃŸ Â§ 27 a Umsatzsteuergesetz:
              <br />
              [DE123456789]
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-novaro-primary">Hinweis</h2>
            <p>
              Platzhalterangaben bitte durch die korrekten Daten Ihrer Novaro Group UG ersetzen. Bei
              rechtlichen Fragen wenden Sie sich an eine Rechtsberatung.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
