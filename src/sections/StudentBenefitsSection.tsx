import { Clock3, Wallet, MapPin, GraduationCap } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'

const items = [
  {
    icon: Clock3,
    title: 'Flexible Jobs',
    text: 'Einsätze, die zu Vorlesungszeiten und Prüfungsphasen passen.',
  },
  {
    icon: Wallet,
    title: 'Faire Bezahlung',
    text: 'Transparente Absprachen — du weißt vorher, was auf dich zukommt.',
  },
  {
    icon: MapPin,
    title: 'Einfache Einsätze',
    text: 'Klare Briefings und Ansprechpartner — wenig Bürokratie.',
  },
  {
    icon: GraduationCap,
    title: 'Erfahrung sammeln',
    text: 'Praxis in Hotel, Service und Büro — stark für den Lebenslauf.',
  },
]

export function StudentBenefitsSection() {
  return (
    <section className="bg-slate-50 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Für Studierende"
          title="Arbeiten, die zu deinem Studium passt"
          description="Werde Teil eines Pools professioneller Aushilfen — mit echten Einsätzen bei etablierten Unternehmen."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm"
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
