import { usePageTitle } from '../hooks/usePageTitle'
import { SectionHeading } from '../components/SectionHeading'
import { ButtonLink } from '../components/ButtonLink'
import { services } from '../data/services'

export function Services() {
  usePageTitle('Einsatzbereiche')
  return (
    <div className="bg-novaro-bg">
      <div className="border-b border-slate-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-novaro-accent">
            Einsatzbereiche
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-novaro-primary sm:text-5xl">
            Wo wir vermitteln
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
            Studentische Aushilfen für Hotel, Empfang, Service, Events und Office Support — immer
            dort, wo Professionalität sichtbar ist.
          </p>
        </div>
      </div>
      <section className="py-24 sm:py-28" aria-labelledby="services-detail-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="services-detail-heading"
            title="Bereiche im Detail"
            description="Kombinationen sind möglich. Sprechen Sie uns an, wenn Ihr Bedarf mehrere Rollen umfasst."
          />
          <div className="mt-16 space-y-8">
            {services.map((s) => {
              const Icon = s.icon
              return (
                <article
                  key={s.id}
                  className="grid gap-8 rounded-2xl border border-slate-200/90 bg-white p-8 shadow-sm transition-shadow duration-200 hover:shadow-md md:grid-cols-[auto_1fr] md:items-start md:p-10"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-slate-50 text-novaro-primary ring-1 ring-slate-100">
                    <Icon className="h-7 w-7" strokeWidth={1.75} aria-hidden />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-novaro-primary">{s.title}</h2>
                    <p className="mt-3 leading-relaxed text-slate-600">{s.description}</p>
                  </div>
                </article>
              )
            })}
          </div>
          <div className="mt-20 rounded-2xl bg-novaro-primary px-8 py-12 text-center text-white shadow-sm sm:px-12">
            <p className="text-xl font-semibold">Bereit für das Matching?</p>
            <p className="mx-auto mt-2 max-w-xl text-slate-300">
              Wir klären Verfügbarkeit und nächste Schritte — unverbindlich und transparent.
            </p>
            <div className="mt-8 flex justify-center">
              <ButtonLink
                to="/angebot"
                className="!bg-novaro-accent !px-8 !py-3.5 !text-base !text-novaro-primary hover:!opacity-90"
              >
                Personal anfragen
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
