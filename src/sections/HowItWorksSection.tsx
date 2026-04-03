import { Send, Users, PlayCircle } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'

const steps = [
  {
    step: '01',
    icon: Send,
    title: 'Anfrage senden',
    text: 'Bedarf, Zeitraum und Einsatzbereich kurz beschreiben — online in wenigen Minuten.',
  },
  {
    step: '02',
    icon: Users,
    title: 'Matching durch Novaro',
    text: 'Wir prüfen Verfügbarkeit und Qualifikation und schlagen passende Profile vor.',
  },
  {
    step: '03',
    icon: PlayCircle,
    title: 'Einsatz starten',
    text: 'Nach Abstimmung startet der Einsatz — Sie behalten den Überblick, wir die Koordination.',
  },
]

export function HowItWorksSection() {
  return (
    <section className="border-y border-slate-200/80 bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Ablauf"
          title="So funktioniert es"
          description="Drei klare Schritte — von der Anfrage bis zum Einsatz."
        />
        <ol className="mt-16 grid gap-8 lg:grid-cols-3">
          {steps.map(({ step, icon: Icon, title, text }) => (
            <li
              key={step}
              className="relative rounded-2xl border border-slate-200/90 bg-slate-50/50 p-8 shadow-sm"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-novaro-accent">
                Schritt {step}
              </span>
              <div className="mt-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-novaro-primary shadow-sm ring-1 ring-slate-100">
                <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              </div>
              <h3 className="mt-5 text-lg font-bold text-novaro-primary">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
