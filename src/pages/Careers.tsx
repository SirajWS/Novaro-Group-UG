import { usePageTitle } from '../hooks/usePageTitle'
import { CareerForm } from '../components/CareerForm'

const areas = ['Hotel', 'Empfang', 'Service', 'Events', 'Office Support']

export function Careers() {
  usePageTitle('Bewerben')
  return (
    <div>
      <div className="border-b border-slate-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-novaro-accent">
            Studierende
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-novaro-primary sm:text-5xl">
            Jetzt bewerben
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
            Du suchst flexible Jobs mit fairen Konditionen und echten Einsätzen bei Unternehmen, die
            Professionalität erwarten? Dann starte hier — wir melden uns mit passenden Optionen.
          </p>
        </div>
      </div>
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-novaro-primary">Typische Einsatzbereiche</h2>
          <p className="mt-2 text-slate-600">
            Wir vermitteln regelmäßig in diesen Bereichen — je nach Verfügbarkeit und Profil.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {areas.map((a) => (
              <li
                key={a}
                className="rounded-xl border border-slate-200/90 bg-white px-4 py-3.5 text-center text-sm font-semibold text-novaro-primary shadow-sm"
              >
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="bewerbung" className="border-t border-slate-200 bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-novaro-primary">Bewerbung</h2>
          <p className="mt-2 text-slate-600">
            Kurz ausfüllen, Lebenslauf anhängen — wir melden uns. Alternativ per E-Mail (siehe
            Kontakt).
          </p>
          <div className="mt-8 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-10">
            <CareerForm />
          </div>
        </div>
      </section>
    </div>
  )
}
