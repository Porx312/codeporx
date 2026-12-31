'use client'

import { legalRoutes } from '@/data/legalRoutes'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Link from '@/components/Link'
import SearchButton from '@/components/SearchButton'

type Language = 'es' | 'en'

function languagePath(pathname: string, language: Language) {
  const clean = pathname.replace(/\/$/, '') || '/'
  const legal = legalRoutes.find((route) => route.es === clean || route.en === clean)
  if (legal) return legal[language]
  if (clean === '/proyectos/eno' || clean === '/en/projects/eno')
    return language === 'en' ? '/en/projects/eno' : '/proyectos/eno'
  if (language === 'en') {
    if (clean === '/proyectos/projectd' || clean === '/en/projects/projectd')
      return '/en/projects/projectd'
    if (clean.startsWith('/blog') || clean.startsWith('/tags') || clean === '/en/blog')
      return '/en/blog'
    return '/en'
  }
  if (clean === '/en/projects/projectd' || clean === '/proyectos/projectd')
    return '/proyectos/projectd'
  if (clean === '/en/blog') return '/blog'
  if (clean.startsWith('/blog') || clean.startsWith('/tags')) return clean
  return '/'
}

export default function SiteHeader({ lang = 'es' }: { lang?: Language }) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname() || '/'
  const en = lang === 'en'
  const home = en ? '/en' : '/'
  const blog = en ? '/en/blog' : '/blog'
  const nav = [
    { href: `${home}#servicios`, label: en ? 'Services' : 'Servicios' },
    { href: `${home}#trabajo`, label: en ? 'Work' : 'Proyectos' },
    { href: `${home}#sobre-mi`, label: en ? 'About' : 'Sobre mí' },
    { href: blog, label: en ? 'Writing' : 'Blog' },
  ]

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="sticky top-0 z-40 border-b border-black/[0.07] bg-white/95 text-[#111110] backdrop-blur-md">
      <div className="mx-auto flex h-[73px] max-w-[1376px] items-center justify-between gap-2 px-4 sm:gap-6 sm:px-8 lg:px-12">
        <Link
          href={`${home}#inicio`}
          className="flex shrink-0 items-center gap-2 text-[1.25rem] font-bold tracking-[-0.06em] sm:text-[1.35rem]"
          onClick={() => setOpen(false)}
        >
          <span
            aria-hidden="true"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-[9px] bg-[#111110]"
          >
            <Image src="/codeporx-mark.png" alt="" width={24} height={19} className="h-auto w-6" />
          </span>
          codeporx<span className="-ml-2 text-[#777]">.</span>
        </Link>
        <nav
          aria-label={en ? 'Main navigation' : 'Navegación principal'}
          className="flex items-center gap-2 sm:gap-4 lg:gap-6"
        >
          <ul className="hidden items-center gap-6 text-[13px] font-medium lg:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-[#555] transition-colors hover:text-black">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="hidden md:block">
            <SearchButton />
          </div>
          <div
            aria-label={en ? 'Language' : 'Idioma'}
            className="flex shrink-0 items-center rounded-full border border-black/10 p-0.5 text-[11px] font-semibold"
          >
            {(['es', 'en'] as const).map((language) => (
              <Link
                key={language}
                href={languagePath(pathname, language)}
                lang={language}
                hrefLang={language}
                aria-label={language === 'es' ? 'Español' : 'English'}
                aria-current={lang === language ? 'true' : undefined}
                onClick={() => setOpen(false)}
                className={`rounded-full px-2 py-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${lang === language ? 'bg-[#111110] text-white' : 'text-[#666] hover:text-black'}`}
              >
                {language.toUpperCase()}
              </Link>
            ))}
          </div>
          <Link
            href={`${home}#contacto`}
            className="hidden items-center gap-2 rounded-full bg-[#111110] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#363636] sm:inline-flex"
          >
            {en ? 'Get in touch' : 'Hablemos'}{' '}
            <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-black/10 lg:hidden"
            aria-label={
              open ? (en ? 'Close menu' : 'Cerrar menú') : en ? 'Open menu' : 'Abrir menú'
            }
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </nav>
      </div>
      {open && (
        <div id="menu-movil" className="border-t border-black/10 px-5 py-5 lg:hidden">
          <ul className="space-y-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-lg px-3 py-3 text-lg font-medium hover:bg-[#f4f4f4]"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={`${home}#contacto`}
                className="mt-3 flex items-center justify-between rounded-full bg-black px-5 py-3 text-white"
                onClick={() => setOpen(false)}
              >
                {en ? 'Tell me about your project' : 'Cuéntame tu proyecto'}{' '}
                <ArrowUpRight size={18} />
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
