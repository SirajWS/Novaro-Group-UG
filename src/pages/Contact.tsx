import { usePageTitle } from '../hooks/usePageTitle'
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { contact } from '../config'
import { ButtonAnchor, ButtonLink } from '../components/ButtonLink'

export function Contact() {
  usePageTitle('Kontakt')
  return (
    <div>
      <div className="border-b border-slate-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-novaro-accent">
            Kontakt
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-novaro-primary sm:text-5xl">
            Kontakt
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
            Wir antworten zügig — ob Unternehmen mit Personalbedarf oder Studierende mit Fragen zur
            Bewerbung.
          </p>
        </div>
      </div>
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
          <div className="space-y-6 rounded-2xl border border-slate-200/90 bg-white p-8 shadow-sm sm:p-10">
            <h2 className="text-lg font-bold text-novaro-primary">Anschrift</h2>
            <div className="flex gap-3 text-slate-600">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-novaro-accent" aria-hidden />
              <div>
                <p className="font-semibold text-novaro-primary">Novaro Group UG</p>
                {contact.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-3 text-slate-600">
              <Phone className="h-5 w-5 shrink-0 text-novaro-accent" aria-hidden />
              <a href={`tel:${contact.phoneTel}`} className="font-medium text-novaro-primary hover:underline">
                {contact.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-3 text-slate-600">
              <Mail className="h-5 w-5 shrink-0 text-novaro-accent" aria-hidden />
              <a href={`mailto:${contact.email}`} className="font-medium text-novaro-primary hover:underline">
                {contact.email}
              </a>
            </div>
            {contact.whatsappUrl ? (
              <div className="flex items-center gap-3 text-slate-600">
                <MessageCircle className="h-5 w-5 shrink-0 text-novaro-accent" aria-hidden />
                <ButtonAnchor href={contact.whatsappUrl} variant="ghost" className="!px-0 !py-0 font-medium">
                  WhatsApp
                </ButtonAnchor>
              </div>
            ) : null}
          </div>
          <div className="flex flex-col justify-center rounded-2xl border border-slate-200/80 bg-novaro-primary p-8 text-white shadow-sm sm:p-10">
            <h2 className="text-lg font-bold">Nächster Schritt</h2>
            <p className="mt-3 leading-relaxed text-slate-300">
              Unternehmen: Bedarf über das Formular melden. Studierende: direkt bewerben — wir melden
              uns mit passenden Einsätzen.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <ButtonLink
                to="/angebot"
                className="!bg-novaro-accent !py-3.5 !text-base !text-novaro-primary hover:!opacity-90"
              >
                Personal anfragen
              </ButtonLink>
              <ButtonLink
                to="/karriere"
                variant="secondary"
                className="!border-white/25 !bg-transparent !py-3.5 !text-base !text-white hover:!border-white/50 hover:!bg-white/10"
              >
                Jetzt bewerben
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
