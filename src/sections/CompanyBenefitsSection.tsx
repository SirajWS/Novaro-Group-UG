import { Rocket, UserCheck, CalendarRange, Workflow } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'

const items = [
  {
    icon: Rocket,
    title: 'Schnelle Verfügbarkeit',
    text: 'Kurze Wege von der Anfrage bis zur Zuordnung — ideal bei spontanem Bedarf.',
  },
  {
    icon: UserCheck,
    title: 'Geprüfte Aushilfen',
    text: 'Strukturierte Aufnahme und Auswahl — Sie wissen, mit wem Sie arbeiten.',
  },
  {
    icon: CalendarRange,
    title: 'Flexible Einsätze',
    text: 'Stunden, Tage oder Projektbezug — abgestimmt auf Ihre Planung.',
  },
  {
    icon: Workflow,
    title: 'Einfache Abwicklung',
    text: 'Klare Schritte, eine Ansprechperson, wenig Overhead für Ihr Team.',
  },
]

export function CompanyBenefitsSection() {
  return (
    <section className="border-y border-slate-200/80 bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Für Unternehmen"
          title="Vorteile, die im Alltag zählen"
          description="Weniger Friktion bei Personalengpässen — mehr Kontrolle und Planbarkeit."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-100 bg-slate-50/80 p-7 shadow-sm"
            >
              <Icon className="h-6 w-6 text-novaro-accent" strokeWidth={1.75} aria-hidden />
              <h3 className="mt-4 text-base font-bold text-novaro-primary">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
