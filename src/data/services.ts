import {
  Building2,
  Bell,
  HandHelping,
  PartyPopper,
  Briefcase,
  type LucideIcon,
} from 'lucide-react'

export type ServiceItem = {
  id: string
  title: string
  short: string
  description: string
  icon: LucideIcon
}

/** Einsatzbereiche für Vermittlung studentischer Aushilfen */
export const services: ServiceItem[] = [
  {
    id: 'hotel',
    title: 'Hotel',
    short: 'Rezeption, Housekeeping, Service — wenn Gästeerlebnis zählt.',
    description:
      'Kurzfristige Unterstützung für Housekeeping, Frühstücksservice, Rezeptionshilfe und ähnliche Aufgaben. Ideal bei Peaks, Ausfällen oder saisonalen Spitzen.',
    icon: Building2,
  },
  {
    id: 'empfang',
    title: 'Empfang',
    short: 'Professioneller erster Eindruck für Besucher und Teams.',
    description:
      'Aushilfen für Empfang, Besuchermanagement und Büroorganisation — diskret, zuverlässig und auf Ihre Abläufe abgestimmt.',
    icon: Bell,
  },
  {
    id: 'service',
    title: 'Service',
    short: 'Gastronomie, Veranstaltung, Gästebetreuung.',
    description:
      'Flexible Kräfte für Service im Restaurant, bei Events oder für Gästebetreuung — dort, wo Höflichkeit und Tempo gleichermaßen zählen.',
    icon: HandHelping,
  },
  {
    id: 'events',
    title: 'Events',
    short: 'Auf- und Abbau, Betreuung, Laufende Unterstützung.',
    description:
      'Verstärkung für Messen, Firmenfeiern und Veranstaltungen: von Aufbau über Garderobe bis zu Runnern — strukturiert gemeldet und eingeteilt.',
    icon: PartyPopper,
  },
  {
    id: 'office',
    title: 'Office Support',
    short: 'Backoffice, Assistenz, Organisation.',
    description:
      'Unterstützung im Büroalltag: von Datenpflege und Assistenz bis zu allgemeinen administrativen Aufgaben — flexibel nach Bedarf.',
    icon: Briefcase,
  },
]
