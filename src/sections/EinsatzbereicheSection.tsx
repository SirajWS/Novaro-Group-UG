import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import { services } from '../data/services'

export function EinsatzbereicheSection() {
  return (
    <section className="py-24 sm:py-28" aria-labelledby="einsatz-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="einsatz-heading"
          eyebrow="Einsatzbereiche"
          title="Wo wir Unternehmen entlasten"
          description="Fokus auf Bereiche mit hohem Gäste- und Servicebezug — immer dort, wo Zuverlässigkeit sichtbar ist."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = s.icon
            return (
              <article
                key={s.id}
                className="group flex flex-col rounded-2xl border border-slate-200/90 bg-white p-8 shadow-sm transition-shadow duration-200 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 text-novaro-primary ring-1 ring-slate-100 transition-colors group-hover:bg-novaro-primary/5">
                  <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
                </div>
                <h3 className="mt-5 text-lg font-bold text-novaro-primary">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{s.short}</p>
              </article>
            )
          })}
        </div>
        <p className="mt-12 text-center text-sm text-slate-500">
          <Link
            to="/leistungen"
            className="font-semibold text-novaro-primary underline-offset-4 hover:text-novaro-accent hover:underline"
          >
            Alle Einsatzbereiche im Detail
          </Link>
        </p>
      </div>
    </section>
  )
}
