import { useState } from 'react'
import type { FormEvent } from 'react'
import { formEndpoints } from '../config'

const inputClass =
  'mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-novaro-text shadow-sm placeholder:text-slate-400 focus:border-novaro-accent focus:outline-none focus:ring-2 focus:ring-novaro-accent/20'
const labelClass = 'block text-sm font-medium text-slate-700'

const bereiche = [
  'Hotel',
  'Empfang',
  'Service',
  'Events',
  'Office Support',
  'Sonstiges',
]

export function CareerForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setErrorMessage('')
    const form = e.currentTarget
    const endpoint = formEndpoints.career

    if (!endpoint) {
      setStatus('error')
      setErrorMessage(
        'Das Bewerbungsformular ist noch nicht mit einem E-Mail-Dienst verknüpft. Bitte senden Sie Ihre Bewerbung per E-Mail oder tragen Sie VITE_FORM_CAREER_URL ein.',
      )
      return
    }

    setStatus('sending')
    const body = new FormData(form)

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        body,
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error('Netzwerkfehler')
      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
      setErrorMessage('Senden fehlgeschlagen. Bitte versuchen Sie es erneut oder schreiben Sie uns direkt.')
    }
  }

  if (status === 'success') {
    return (
      <div
        className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900"
        role="status"
      >
        <p className="font-semibold">Vielen Dank für Ihre Bewerbung.</p>
        <p className="mt-2 text-sm">Wir prüfen Ihre Unterlagen und melden uns bei passenden Möglichkeiten.</p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6" encType="multipart/form-data">
      {!formEndpoints.career ? (
        <p className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Hinweis: Für Datei-Uploads eignet sich z. B. Formspree (Paid) oder ein eigenes Backend. Tragen
          Sie <code className="font-mono">VITE_FORM_CAREER_URL</code> ein, sobald Ihr Endpunkt steht.
        </p>
      ) : null}
      {status === 'error' && errorMessage ? (
        <p className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900" role="alert">
          {errorMessage}
        </p>
      ) : null}

      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="cf-first">
            Vorname *
          </label>
          <input id="cf-first" name="Vorname" type="text" required className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="cf-last">
            Nachname *
          </label>
          <input id="cf-last" name="Nachname" type="text" required className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="cf-phone">
            Telefonnummer *
          </label>
          <input id="cf-phone" name="Telefonnummer" type="tel" required className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="cf-email">
            E-Mail *
          </label>
          <input id="cf-email" name="E-Mail" type="email" required className={inputClass} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="cf-area">
            Bereich *
          </label>
          <select id="cf-area" name="Bereich" required className={inputClass} defaultValue="">
            <option value="" disabled>
              Bitte wählen
            </option>
            {bereiche.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="cf-cv">
            Lebenslauf (PDF) {formEndpoints.career ? '*' : ''}
          </label>
          <input
            id="cf-cv"
            name="attachment"
            type="file"
            accept=".pdf,application/pdf"
            className={`${inputClass} py-2 file:mr-4 file:rounded file:border-0 file:bg-novaro-primary file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white`}
            required={Boolean(formEndpoints.career)}
          />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="cf-msg">
            Nachricht
          </label>
          <textarea id="cf-msg" name="Nachricht" rows={4} className={inputClass} />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full rounded-xl bg-novaro-primary px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-novaro-secondary disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === 'sending' ? 'Wird gesendet …' : 'Jetzt bewerben'}
      </button>
    </form>
  )
}
