import { usePageTitle } from '../hooks/usePageTitle'
import { ButtonLink } from '../components/ButtonLink'

export function About() {
  usePageTitle('Über uns')
  return (
    <div>
      <div className="border-b border-slate-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-novaro-accent">Über uns</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-novaro-primary sm:text-5xl">
            Novaro Group UG
          </h1>
        </div>
      </div>
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6 text-lg leading-relaxed text-slate-600">
            <p>
              Novaro Group UG vermittelt studentische Aushilfen und flexible Teilzeitkräfte an
              Unternehmen — mit Fokus auf Hotels, Empfang, Service, Events und Office Support. Wir
              arbeiten zunächst als <strong className="font-semibold text-novaro-primary">Vermittlungsplattform</strong>, nicht als klassisches Zeitarbeitsunternehmen.
            </p>
            <p>
              Unternehmen beschreiben ihren Bedarf, wir matchen geprüfte Profile aus unserem Pool und
              begleiten die Abstimmung — klar, schnell und verlässlich. Unser Anspruch: Premium-Feeling
              im Auftritt, pragmatische Prozesse im Hintergrund.
            </p>
            <p>
              Für Studierende bedeutet das: echte Einsätze bei etablierten Auftraggebern, faire
              Absprachen und Flexibilität rund um das Studium.
            </p>
          </div>
          <ul className="mt-12 space-y-3 text-slate-700">
            {[
              'Strukturierte Aufnahme und Auswahl',
              'Klare Kommunikation mit beiden Seiten',
              'Fokus auf Qualität statt Masse',
              'Langfristige Partnerschaften mit Unternehmen',
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-novaro-accent" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-14 flex flex-wrap gap-3">
            <ButtonLink to="/angebot" className="!px-8">
              Personal anfragen
            </ButtonLink>
            <ButtonLink to="/karriere" variant="secondary" className="!px-8">
              Bewerben
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  )
}
