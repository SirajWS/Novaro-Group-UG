/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_FORM_QUOTE_URL?: string
  readonly VITE_FORM_CAREER_URL?: string
  readonly VITE_PHONE_TEL?: string
  readonly VITE_EMAIL?: string
  readonly VITE_WHATSAPP_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
