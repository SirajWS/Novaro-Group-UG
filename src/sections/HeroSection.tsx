import { Zap, ShieldCheck, Clock } from 'lucide-react'
import { ButtonLink } from '../components/ButtonLink'

const trust = [
  { icon: Clock, label: 'Schnell' },
  { icon: Zap, label: 'Flexibel' },
  { icon: ShieldCheck, label: 'Zuverlässig' },
]

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-white">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(900px 500px at 15% 0%, rgba(200,169,107,0.12), transparent 55%), radial-gradient(700px 400px at 95% 10%, rgba(15,23,42,0.06), transparent 50%)',
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-novaro-accent">
          Novaro Group UG · Vermittlung studentischer Aushilfen
        </p>
        <h1 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight text-novaro-primary sm:text-5xl lg:text-6xl lg:leading-[1.05]">
          Geprüfte Aushilfen für Hotel, Empfang &amp; Service — schnell vermittelt.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 sm:text-xl">
          Unternehmen stellen Anfragen, wir matchen passende Studierende. Flexibel, klar
          strukturiert — ohne klassisches Zeitarbeitsgefühl.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <ButtonLink to="/angebot" className="!px-8 !py-3.5 text-base">
            Personal anfragen
          </ButtonLink>
          <ButtonLink to="/karriere" variant="secondary" className="!px-8 !py-3.5 text-base">
            Jetzt bewerben
          </ButtonLink>
        </div>
        <ul className="mt-14 flex flex-wrap gap-3 sm:gap-4" aria-label="Kernversprechen">
          {trust.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm backdrop-blur-sm"
            >
              <Icon className="h-4 w-4 text-novaro-accent" strokeWidth={2} aria-hidden />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
