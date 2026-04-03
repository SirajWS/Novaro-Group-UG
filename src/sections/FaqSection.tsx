import { SectionHeading } from '../components/SectionHeading'
import { faqItems } from '../data/faq'

export function FaqSection() {
  return (
    <section id="faq" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Häufige Fragen"
          description="Kurz beantwortet — für Details melden Sie sich gern persönlich."
        />
        <div className="mx-auto mt-14 max-w-3xl divide-y divide-slate-200 rounded-2xl border border-slate-200/90 bg-slate-50/50 px-1 shadow-sm">
          {faqItems.map((item) => (
            <details
              key={item.question}
              className="group border-slate-200/80 px-5 py-1 first:rounded-t-2xl last:rounded-b-2xl open:bg-white open:shadow-sm"
            >
              <summary className="cursor-pointer list-none py-4 text-left text-base font-semibold text-novaro-primary outline-none marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-center justify-between gap-3">
                  {item.question}
                  <span
                    className="text-novaro-accent transition-transform duration-200 group-open:rotate-45"
                    aria-hidden
                  >
                    +
                  </span>
                </span>
              </summary>
              <p className="pb-5 text-sm leading-relaxed text-slate-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
