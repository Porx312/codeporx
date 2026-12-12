'use client'

import { useState } from 'react'
import Link from '@/components/Link'
import SearchButton from '@/components/SearchButton'

const nav = [
  { href: '/#servicios', label: 'Servicios' },
  { href: '/#trabajo', label: 'Trabajo' },
  { href: '/#stack', label: 'Stack' },
  { href: '/blog', label: 'Blog' },
]

export default function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-[#ddd6c8] bg-[#f3efe6]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <Link href="/#inicio" className="font-serif text-3xl leading-none tracking-tight">
          Porx
        </Link>
        <nav aria-label="Principal" className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 text-sm md:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-[#3d3933] hover:text-[#161513]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <SearchButton />
          <Link
            href="/#contacto"
            className="hidden bg-[#161513] px-4 py-2.5 text-sm font-medium text-[#f3efe6] hover:opacity-90 md:inline-flex"
          >
            Contratar
          </Link>
          <button
            type="button"
            className="text-sm font-medium md:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? 'Cerrar' : 'Menú'}
          </button>
        </nav>
      </div>
      {open && (
        <div id="menu-movil" className="border-t border-[#ddd6c8] px-5 py-4 md:hidden">
          <ul className="space-y-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block py-2 text-base"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/#contacto"
                className="mt-2 block bg-[#161513] px-3 py-3 text-center text-sm text-[#f3efe6]"
                onClick={() => setOpen(false)}
              >
                Contratar
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
