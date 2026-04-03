import { Quote } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'

const testimonials = [
  {
    quote:
      'Wir hatten innerhalb von zwei Tagen Verstärkung an der Rezeption. Kommunikation war klar, die Profile passten.',
    name: 'Leitung Front Office',
    company: 'Hotel in Berlin-Mitte',
    rating: 5,
  },
  {
    quote:
      'Für unsere Firmenfeier haben wir zuverlässige Service-Aushilfen bekommen. Professioneller Ablauf ohne Überraschungen.',
    name: 'Office Managerin',
    company: 'Tech-Unternehmen, München',
    rating: 5,
  },
  {
    quote:
      'Novaro versteht, dass es im Hotel schnell gehen muss. Die Vermittlung war unkompliziert und seriös.',
    name: 'Operations Director',
    company: 'Boutique Hotel, Hamburg',
    rating: 5,
  },
]

function Stars({ n }: { n: number }) {
  return (
    <p className="text-sm tracking-tight text-novaro-accent" aria-label={`${n} von 5 Sternen`}>
      {'★'.repeat(n)}
      <span className="sr-only"> {n} von 5 Sternen</span>
    </p>
  )
}

export function TestimonialsSection() {
  return (
    <section className="border-b border-slate-200/80 bg-slate-50 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Referenzen"
          title="Vertrauen durch Ergebnisse"
          description="Auszug aus Rückmeldungen von Unternehmen — authentisch im Ton, realistisch im Alltag."
        />
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.company}
              className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-8 shadow-sm"
            >
              <Quote className="h-8 w-8 text-novaro-accent/80" strokeWidth={1.25} aria-hidden />
              <Stars n={t.rating} />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">
                „{t.quote}“
              </blockquote>
              <figcaption className="mt-6 border-t border-slate-100 pt-5 text-sm">
                <span className="font-semibold text-novaro-primary">{t.name}</span>
                <span className="mt-0.5 block text-slate-500">{t.company}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-10 text-center text-xs text-slate-400">
          Beispielbewertungen zur Illustration — ersetzen Sie diese durch echte Referenzen, sobald
          vorhanden.
        </p>
      </div>
    </section>
  )
}
