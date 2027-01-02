'use client'
import { useEffect, useState, type FormEvent } from 'react'
import { analyticsAllowed } from '@/components/PrivacyControls'
import { track } from '@vercel/analytics'
import { offers, budgets } from '@/data/offers'
import { contactEmail } from '@/data/freelance'

export default function Quote({ lang }: { lang: 'es' | 'en' }) {
  const t = (a: string, b: string) => (lang === 'es' ? a : b)
  const [service, setService] = useState('')
  const [state, setState] = useState('idle')
  useEffect(() => {
    function choose() {
      const id = location.hash.slice(1)
      if (offers.some((o) => o.id === id)) {
        setService(id)
        if (analyticsAllowed()) track('Select service', { service: id })
      }
    }
    choose()
    window.addEventListener('hashchange', choose)
    return () => window.removeEventListener('hashchange', choose)
  }, [])
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (state === 'sending') return
    setState('sending')
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      if (!res.ok || !(await res.json()).ok) {
        setState(res.status === 400 ? 'invalid' : res.status === 429 ? 'limit' : 'error')
        return
      }
      form.reset()
      setService('')
      setState('success')
    } catch {
      setState('error')
      return
    }
    if (analyticsAllowed()) track('Quote submitted', { service, lang })
  }
  const field =
    'mt-2 block w-full min-w-0 rounded-xl border border-black/15 bg-white p-3 text-base font-normal text-black focus:border-black focus:ring-black'
  return (
    <form
      onSubmit={send}
      className="relative grid min-w-0 gap-5 rounded-3xl bg-[#f7f7f5] p-5 text-sm font-medium text-black sm:grid-cols-2 sm:p-8"
    >
      {offers.map((o) => (
        <span key={o.id} id={o.id} className="absolute top-0 scroll-mt-24" />
      ))}
      <input hidden name="website" tabIndex={-1} autoComplete="off" />
      <label>
        {t('Nombre', 'Name')}
        <input className={field} required name="name" autoComplete="name" maxLength={100} />
      </label>
      <label>
        Email
        <input
          className={field}
          required
          type="email"
          name="email"
          autoComplete="email"
          maxLength={254}
        />
      </label>
      <label className="sm:col-span-2">
        {t('Empresa (opcional)', 'Company (optional)')}
        <input className={field} name="company" maxLength={150} autoComplete="organization" />
      </label>
      <label className="min-w-0">
        {t('Servicio', 'Service')}
        <select
          className={field}
          required
          name="service"
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          <option value="">{t('Elige uno', 'Choose one')}</option>
          {offers.map((o) => (
            <option key={o.id} value={o.id}>
              {o[lang][0]}
            </option>
          ))}
          <option value="other">{t('Otra consulta', 'Other enquiry')}</option>
        </select>
      </label>
      <label className="min-w-0">
        {t('Presupuesto', 'Budget')}
        <select name="budget" className={field}>
          <option value="">{t('Por definir', 'Undecided')}</option>
          {budgets.map((b) => (
            <option key={b} value={b}>
              {lang === 'en' ? b.replace(/\./g, ',') : b}
            </option>
          ))}
        </select>
      </label>
      <label className="sm:col-span-2">
        {t('¿Qué necesitas conseguir?', 'What would you like to achieve?')}
        <textarea
          className={field}
          required
          name="message"
          rows={4}
          minLength={10}
          maxLength={3000}
          placeholder={t(
            'Por ejemplo, recibir solicitudes de presupuesto para mi taller.',
            'For example, get quote requests for my workshop.'
          )}
        />
      </label>
      <p className="text-xs leading-relaxed text-neutral-600 sm:col-span-2">
        {t(
          'José Blanco usará estos datos para responder a tu consulta por correo. Puedes pedir su eliminación escribiendo a',
          'José Blanco will use your details to answer by email. To request deletion, contact'
        )}{' '}
        {contactEmail}.{' '}
        <a
          className="underline"
          target="_blank"
          rel="noopener noreferrer"
          href={lang === 'en' ? '/en/privacy' : '/privacidad'}
        >
          {t('Política de privacidad', 'Privacy policy')} ↗
        </a>
      </p>
      <button
        disabled={state === 'sending'}
        className="rounded-full bg-black p-4 text-white hover:bg-neutral-700 disabled:opacity-60 sm:col-span-2"
      >
        {state === 'sending'
          ? t('Enviando…', 'Sending…')
          : t('Solicitar presupuesto ↗', 'Request a quote ↗')}
      </button>
      <div role="status" className="break-words empty:hidden sm:col-span-2">
        {state === 'success' ? (
          t('Solicitud enviada. Te responderé por correo.', 'Request sent. I’ll reply by email.')
        ) : state === 'invalid' ? (
          t(
            'Revisa los campos y escribe al menos 10 caracteres sobre tu proyecto.',
            'Check your details and write at least 10 characters about your project.'
          )
        ) : state === 'limit' ? (
          t(
            'Espera diez minutos antes de volver a intentarlo.',
            'Please wait ten minutes before trying again.'
          )
        ) : state === 'error' ? (
          <>
            {t('No se pudo enviar. Escríbeme a ', 'Delivery failed. Email me at ')}
            <a className="underline" href={'mailto:' + contactEmail}>
              {contactEmail}
            </a>
          </>
        ) : null}
      </div>
    </form>
  )
}
