/** Formular-Ziele (z. B. Formspree: https://formspree.io/f/xxxx). Leer lassen bis konfiguriert. */
export const formEndpoints = {
  quote: import.meta.env.VITE_FORM_QUOTE_URL ?? '',
  career: import.meta.env.VITE_FORM_CAREER_URL ?? '',
} as const

export const contact = {
  phoneDisplay: '+49 (0) 000 000000',
  phoneTel: import.meta.env.VITE_PHONE_TEL ?? '+490000000000',
  email: import.meta.env.VITE_EMAIL ?? 'kontakt@novaro-group.de',
  whatsappUrl: import.meta.env.VITE_WHATSAPP_URL ?? '',
  addressLines: ['Musterstraße 1', '10115 Berlin', 'Deutschland'],
} as const
