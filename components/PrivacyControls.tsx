'use client'
import { useEffect, useState, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import Script from 'next/script'
import { Analytics } from '@vercel/analytics/next'
import { legalRoutes } from '@/data/legalRoutes'

const key = 'codeporx:analytics:v1'
const lifetime = 180 * 86400000
function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || 'null')
    if (
      typeof saved?.allowed === 'boolean' &&
      Number.isFinite(saved.until) &&
      saved.until > Date.now()
    )
      return saved as { allowed: boolean; until: number }
    if (saved) localStorage.removeItem(key)
  } catch {
    return null
  }
  return null
}
export function analyticsAllowed() {
  return read()?.allowed === true
}

function clearGoogle() {
  for (const pair of document.cookie.split(';')) {
    const name = pair.trim().split('=')[0]
    if (!/^_ga(?:_|$)/.test(name)) continue
    for (const domain of ['', '; Domain=' + location.hostname, '; Domain=codeporx.com']) {
      document.cookie = name + '=; Max-Age=0; Path=/' + domain
    }
  }
}

export default function PrivacyControls({ googleId }: { googleId: string }) {
  const path = usePathname() || '/'
  const en = path === '/' || path === '/en' || path.startsWith('/en/')
  const t = (a: string, b: string) => (en ? b : a)
  const [choice, setChoice] = useState<boolean | null>(null)
  const [open, setOpen] = useState(false)
  const [blocked, setBlocked] = useState(false)
  const panel = useRef<HTMLElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    function sync() {
      const value = read()?.allowed ?? null
      if (value !== true) clearGoogle()
      if (choice === true && value !== true) {
        Object.assign(window, { ['ga-disable-' + googleId]: true })
        location.reload()
        return
      }
      setChoice(value)
      setOpen(value === null)
    }
    function changed(event: StorageEvent) {
      if (event.key === key || event.key === null) sync()
    }
    sync()
    window.addEventListener('storage', changed)
    window.addEventListener('pageshow', sync)
    const timer = setInterval(() => {
      if (choice !== null && !read()) sync()
    }, 60000)
    return () => {
      window.removeEventListener('storage', changed)
      window.removeEventListener('pageshow', sync)
      clearInterval(timer)
    }
  }, [choice, googleId])
  function save(value: boolean) {
    try {
      localStorage.setItem(key, JSON.stringify({ allowed: value, until: Date.now() + lifetime }))
    } catch {
      setBlocked(true)
      if (!value) setOpen(false)
      return
    }
    if (choice !== null) button.current?.focus({ preventScroll: true })
    if (choice === true && !value) {
      Object.assign(window, { ['ga-disable-' + googleId]: true })
      clearGoogle()
      location.reload()
      return
    }
    setChoice(value)
    setOpen(false)
  }
  const action =
    'flex-1 rounded-full bg-[#161615] px-4 py-3 text-sm font-semibold text-white hover:bg-neutral-700 focus-visible:outline-offset-4'
  return (
    <>
      {choice === true && (
        <>
          <Script id="codeporx-analytics">{`
 window.dataLayer=window.dataLayer||[];
 function gtag(){window.dataLayer.push(arguments);}
 gtag('consent','default',{ad_storage:'denied',ad_personalization:'denied',ad_user_data:'denied',analytics_storage:'granted'});
 gtag('js',new Date());
 gtag('config','${googleId}',{cookie_expires:15552000,cookie_update:false,allow_google_signals:false,allow_ad_personalization_signals:false});
 `}</Script>
          <Script src={'https://www.googletagmanager.com/gtag/js?id=' + googleId} />
          <Analytics />
        </>
      )}
      <nav
        aria-label={t('Información legal', 'Legal information')}
        className="bg-[#111110] text-white"
      >
        <div className="mx-auto flex max-w-[1376px] flex-wrap items-center gap-x-6 gap-y-4 border-t border-white/15 px-5 py-7 text-sm sm:px-8 lg:px-12">
          {legalRoutes.map((r) => (
            <Link className="text-white/80 hover:underline" key={r.es} href={en ? r.en : r.es}>
              {r.titles[en ? 1 : 0]}
            </Link>
          ))}
          <button
            ref={button}
            aria-expanded={open}
            onClick={() => {
              setOpen(true)
              requestAnimationFrame(() => panel.current?.focus({ preventScroll: true }))
            }}
            className="underline underline-offset-4 sm:ml-auto"
          >
            {t('Configurar cookies', 'Cookie settings')}
          </button>
        </div>
      </nav>
      {open && (
        <aside
          ref={panel}
          tabIndex={-1}
          aria-labelledby="cookie-title"
          className="fixed bottom-3 left-3 right-3 z-[70] max-h-[75dvh] max-w-md overflow-auto rounded-3xl border border-black/15 bg-white p-5 text-[#111110] shadow-2xl sm:bottom-6 sm:left-6 sm:p-6"
        >
          <h2 id="cookie-title" className="text-xl font-semibold tracking-tight">
            {t('Cookies y analítica', 'Cookies and analytics')}
          </h2>
          <p className="my-3 text-sm leading-relaxed text-neutral-700">
            {t(
              'Si aceptas, usamos cookies de Google Analytics y estadísticas sin cookies de Vercel para medir visitas y solicitudes de presupuesto. Puedes rechazar la analítica y seguir usando la web.',
              'If you accept, we use Google Analytics cookies and cookieless Vercel statistics to measure visits and quote requests. You can reject analytics and still use the site.'
            )}{' '}
            <Link href={en ? '/en/cookies' : '/cookies'} className="underline underline-offset-2">
              {t('Ver política', 'Cookie policy')}
            </Link>
          </p>
          {choice !== null && (
            <p className="mb-3 text-sm">
              {choice
                ? t(
                    'Analítica activada. Al retirarla se recargará la página.',
                    'Analytics enabled. Withdrawing reloads this page.'
                  )
                : t('Analítica desactivada.', 'Analytics disabled.')}
            </p>
          )}
          {blocked && (
            <p role="status">
              {t(
                'El navegador bloquea el almacenamiento. La analítica seguirá desactivada.',
                'Storage is blocked. Analytics will stay off.'
              )}
            </p>
          )}
          <div className="flex gap-3">
            <button className={action} onClick={() => save(false)}>
              {t('Rechazar', 'Reject')}
            </button>
            <button className={action} onClick={() => save(true)}>
              {t('Aceptar', 'Accept')}
            </button>
          </div>
        </aside>
      )}
    </>
  )
}
