import { AlertCircle, CheckCircle2 } from 'lucide-react'

export function ProblemSolutionSection() {
  return (
    <section className="border-b border-slate-200/80 bg-slate-50 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 lg:items-stretch">
          <div className="flex flex-col rounded-2xl border border-slate-200/90 bg-white p-8 shadow-sm sm:p-10">
            <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-500">
              <AlertCircle className="h-4 w-4 text-slate-400" aria-hidden />
              Problem
            </div>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-novaro-primary sm:text-3xl">
              Personalmangel und kurzfristige Ausfälle kosten Sie Zeit und Nerven.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Spitzen, Krankheitsausfälle oder Events — plötzlich fehlen Hände an Rezeption, im
              Service oder im Büro. Klassische Prozesse sind oft zu langsam.
            </p>
          </div>
          <div className="flex flex-col rounded-2xl border border-novaro-primary/10 bg-novaro-primary p-8 text-white shadow-sm sm:p-10">
            <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-novaro-accent">
              <CheckCircle2 className="h-4 w-4" aria-hidden />
              Lösung
            </div>
            <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
              Novaro vermittelt schnell passende, geprüfte Aushilfen.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">
              Sie definieren Bedarf und Zeitraum — wir liefern strukturiertes Matching aus unserem
              Pool motivierter Studierender. Einfache Abwicklung, klare Erwartungen.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
