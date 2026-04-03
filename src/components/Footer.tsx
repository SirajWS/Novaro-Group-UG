import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Logo } from './Logo'
import { contact } from '../config'

const footerLinks = [
  { to: '/leistungen', label: 'Einsatzbereiche' },
  { to: '/ueber-uns', label: 'Über uns' },
  { to: '/angebot', label: 'Personal anfragen' },
  { to: '/karriere', label: 'Bewerben' },
  { to: '/kontakt', label: 'Kontakt' },
  { to: '/impressum', label: 'Impressum' },
  { to: '/datenschutz', label: 'Datenschutz' },
]

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-novaro-primary text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo variant="light" />
            <p className="text-sm leading-relaxed text-slate-400">
              Premium-Vermittlung studentischer Aushilfen für Hotels, Empfang, Service, Events und
              Office — schnell, klar strukturiert, vertrauenswürdig.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-novaro-accent">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-novaro-accent">
              Kontakt
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-novaro-accent" aria-hidden />
                <span>
                  {contact.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-novaro-accent" aria-hidden />
                <a href={`tel:${contact.phoneTel}`} className="hover:text-white">
                  {contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-novaro-accent" aria-hidden />
                <a href={`mailto:${contact.email}`} className="hover:text-white">
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-novaro-accent">
              Unternehmen
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Personalbedarf schildern — wir kümmern uns um Matching und Abstimmung. Unverbindlich
              und transparent.
            </p>
            <Link
              to="/angebot"
              className="mt-5 inline-flex rounded-xl bg-novaro-accent px-6 py-2.5 text-sm font-semibold text-novaro-primary transition-opacity hover:opacity-90"
            >
              Personal anfragen
            </Link>
          </div>
        </div>
        <div className="mt-14 border-t border-slate-700/80 pt-8 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Novaro Group UG. Alle Rechte vorbehalten.
        </div>
      </div>
    </footer>
  )
}
