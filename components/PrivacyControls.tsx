'use client'
import { useEffect, useState, useRef, type ReactNode } from 'react'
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

export default function PrivacyControls({
  googleId,
  children,
}: {
  googleId: string
  children: ReactNode
}) {
  const path = usePathname() || '/'
  const en = path === '/' || path === '/en' || path.startsWith('/en/')
  const t = (a: string, b: string) => (en ? b : a)
  const [choice, setChoice] = useState<boolean | null>(null)
  const [open, setOpen] = useState(false)
  const [blocked, setBlocked] = useState(false)
  const [settings, setSettings] = useState(false)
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
    if (settings) button.current?.focus({ preventScroll: true })
    if (choice === true && !value) {
      Object.assign(window, { ['ga-disable-' + googleId]: true })
      clearGoogle()
      location.reload()
      return
    }
    setChoice(value)
    setOpen(false)
    setSettings(false)
  }
  const action =
    'flex-1 whitespace-nowrap rounded-full border border-black/25 bg-white px-4 py-2 text-sm font-semibold text-[#111110] transition-colors hover:bg-neutral-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:flex-none'
  const consentPanel = (
    <aside
      ref={panel}
      tabIndex={-1}
      aria-labelledby="cookie-title"
      className="border-y border-black/10 bg-[#f7f7f5] text-[#111110]"
    >
      <div className="mx-auto flex max-w-[1376px] flex-col gap-3 px-5 py-3 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
        <div className="min-w-0 text-sm leading-relaxed text-neutral-700">
          <h2 id="cookie-title" className="inline font-semibold text-[#111110]">
            {t('Cookies y analítica.', 'Cookies and analytics.')}
          </h2>{' '}
          {t(
            'Con tu permiso, usamos cookies de Google Analytics y estadísticas sin cookies de Vercel para medir visitas y consultas. Puedes rechazar y seguir navegando.',
            'With your permission, we use Google Analytics cookies and cookieless Vercel statistics to measure visits and enquiries. You can reject and keep browsing.'
          )}{' '}
          <Link
            href={en ? '/en/cookies' : '/cookies'}
            className="whitespace-nowrap underline underline-offset-2"
          >
            {t('Ver política', 'Cookie policy')}
          </Link>
          {settings && choice !== null && (
            <p className="mt-1">
              {choice
                ? t(
                    'Analítica activada. Al retirarla se recargará la página.',
                    'Analytics enabled. Withdrawing reloads this page.'
                  )
                : t('Analítica desactivada.', 'Analytics disabled.')}
            </p>
          )}
          {blocked && (
            <p role="status" className="mt-1">
              {t(
                'El navegador bloquea el almacenamiento. La analítica seguirá desactivada.',
                'Storage is blocked. Analytics will stay off.'
              )}
            </p>
          )}
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" className={action} onClick={() => save(false)}>
            {t('Rechazar', 'Reject')}
          </button>
          <button type="button" className={action} onClick={() => save(true)}>
            {t('Aceptar', 'Accept')}
          </button>
        </div>
      </div>
    </aside>
  )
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
      {open && !settings && consentPanel}
      {children}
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
            aria-expanded={open && settings}
            onClick={() => {
              setSettings(true)
              setOpen(true)
              requestAnimationFrame(() => panel.current?.focus())
            }}
            className="underline underline-offset-4 sm:ml-auto"
          >
            {t('Configurar cookies', 'Cookie settings')}
          </button>
        </div>
      </nav>
      {open && settings && consentPanel}
    </>
  )
}
