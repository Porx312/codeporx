'use client'

import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Link from '@/components/Link'
import SearchButton from '@/components/SearchButton'

const nav = [
  { href: '/#servicios', label: 'Servicios' },
  { href: '/#trabajo', label: 'Proyectos' },
  { href: '/#stack', label: 'Tecnología' },
  { href: '/blog', label: 'Blog' },
]

export default function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-black/[0.07] bg-white/95 text-[#111110] backdrop-blur-md">
      <div className="mx-auto flex h-[73px] max-w-[1376px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <Link
          href="/#inicio"
          className="flex items-center gap-2.5 text-[1.35rem] font-bold tracking-[-0.06em]"
          onClick={() => setOpen(false)}
        >
          <span
            aria-hidden="true"
            className="grid h-8 w-8 place-items-center rounded-full bg-[#111110] text-white"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M4 5L12 12L4 19V5ZM20 5L12 12L20 19V5Z" fill="currentColor" />
            </svg>
          </span>
          codeporx<span className="-ml-2 text-[#777]">.</span>
        </Link>
        <nav aria-label="Principal" className="flex items-center gap-4 md:gap-8">
          <ul className="hidden items-center gap-7 text-[13px] font-medium lg:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-[#555] transition-colors hover:text-black">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="hidden sm:block">
            <SearchButton />
          </div>
          <Link
            href="/#contacto"
            className="hidden items-center gap-2 rounded-full bg-[#111110] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#363636] sm:inline-flex"
          >
            Hablemos <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-black/10 lg:hidden"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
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
                href="/#contacto"
                className="mt-3 flex items-center justify-between rounded-full bg-black px-5 py-3 text-white"
                onClick={() => setOpen(false)}
              >
                Cuéntame tu proyecto <ArrowUpRight size={18} />
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
