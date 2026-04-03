import { usePageTitle } from '../hooks/usePageTitle'
import { QuoteForm } from '../components/QuoteForm'

export function RequestQuote() {
  usePageTitle('Personal anfragen')
  return (
    <div>
      <div className="border-b border-slate-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-novaro-accent">
            Unternehmen
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-novaro-primary sm:text-5xl">
            Personal anfragen
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
            Beschreiben Sie kurz Bedarf, Zeitraum und Einsatzbereich. Wir melden uns mit passenden
            Optionen aus unserem Pool — diskret, strukturiert, ohne Umwege.
          </p>
        </div>
      </div>
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <QuoteForm />
        </div>
      </section>
    </div>
  )
}
