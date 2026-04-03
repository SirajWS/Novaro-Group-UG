import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { formEndpoints } from '../config'
import { services } from '../data/services'

const inputClass =
  'mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-novaro-text shadow-sm placeholder:text-slate-400 focus:border-novaro-accent focus:outline-none focus:ring-2 focus:ring-novaro-accent/20'
const labelClass = 'block text-sm font-medium text-slate-700'

export function QuoteForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setErrorMessage('')
    const form = e.currentTarget
    const endpoint = formEndpoints.quote

    if (!endpoint) {
      setStatus('error')
      setErrorMessage(
        'Das Formular ist noch nicht mit einem E-Mail-Dienst verknüpft. Bitte kontaktieren Sie uns telefonisch oder per E-Mail, oder tragen Sie VITE_FORM_QUOTE_URL ein (z. B. Formspree).',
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
      setErrorMessage('Senden fehlgeschlagen. Bitte erneut versuchen oder direkt kontaktieren.')
    }
  }

  if (status === 'success') {
    return (
      <div
        className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900"
        role="status"
      >
        <p className="font-semibold">Vielen Dank — Anfrage eingegangen.</p>
        <p className="mt-2 text-sm">
          Wir melden uns zeitnah mit dem nächsten Schritt. Bei Bedarf{' '}
          <Link to="/angebot" className="underline">
            weitere Anfrage senden
          </Link>
          .
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {!formEndpoints.quote ? (
        <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Hinweis: Setzen Sie <code className="font-mono">VITE_FORM_QUOTE_URL</code> (z. B. Formspree),
          damit Anfragen automatisch ankommen.
        </p>
      ) : null}
      {status === 'error' && errorMessage ? (
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900" role="alert">
          {errorMessage}
        </p>
      ) : null}

      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="qf-company">
            Unternehmen / Hotel *
          </label>
          <input
            id="qf-company"
            name="Unternehmen / Hotel"
            type="text"
            required
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="qf-contact">
            Ansprechpartner *
          </label>
          <input id="qf-contact" name="Ansprechpartner" type="text" required className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="qf-phone">
            Telefonnummer *
          </label>
          <input id="qf-phone" name="Telefonnummer" type="tel" required className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="qf-email">
            E-Mail *
          </label>
          <input id="qf-email" name="E-Mail" type="email" required className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="qf-location">
            Einsatzort / Standort *
          </label>
          <input id="qf-location" name="Standort" type="text" required className={inputClass} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="qf-service">
            Einsatzbereich *
          </label>
          <select
            id="qf-service"
            name="Einsatzbereich"
            required
            className={inputClass}
            defaultValue=""
          >
            <option value="" disabled>
              Bitte wählen
            </option>
            {services.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Mehrere Bereiche">Mehrere Bereiche</option>
            <option value="Sonstiges">Sonstiges</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="qf-people">
            Anzahl Personen / geschätzter Umfang
          </label>
          <input
            id="qf-people"
            name="Anzahl Personen / Umfang"
            type="text"
            className={inputClass}
            placeholder="z. B. 2 Personen, 3 Tage, nur Abends …"
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="qf-start">
            Gewünschter Start
          </label>
          <input id="qf-start" name="Gewünschter Start" type="date" className={inputClass} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="qf-message">
            Kurzbeschreibung des Bedarfs *
          </label>
          <textarea
            id="qf-message"
            name="Nachricht"
            required
            rows={5}
            className={inputClass}
            placeholder="Aufgaben, Schichtzeiten, Besonderheiten, Dresscode …"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full rounded-xl bg-novaro-primary px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-novaro-secondary disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === 'sending' ? 'Wird gesendet …' : 'Personal anfragen'}
      </button>
    </form>
  )
}
