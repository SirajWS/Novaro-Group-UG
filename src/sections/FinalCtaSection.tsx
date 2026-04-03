import { ButtonLink } from '../components/ButtonLink'

export function FinalCtaSection() {
  return (
    <section className="border-t border-slate-200/80 bg-novaro-primary py-24 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
          Jetzt Personal anfragen
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
          In wenigen Minuten starten — wir melden uns mit einem klaren nächsten Schritt.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <ButtonLink
            to="/angebot"
            className="!min-w-[200px] !bg-novaro-accent !px-8 !py-3.5 !text-base !text-novaro-primary hover:!opacity-90"
          >
            Personal anfragen
          </ButtonLink>
          <ButtonLink
            to="/karriere"
            variant="secondary"
            className="!min-w-[200px] !border-white/25 !bg-transparent !px-8 !py-3.5 !text-base !text-white hover:!border-white/50 hover:!bg-white/10"
          >
            Jetzt bewerben
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
