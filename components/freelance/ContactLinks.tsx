'use client'

import { Mail } from 'lucide-react'
import { SiDiscord } from 'react-icons/si'
import { contactEmail, discordHandle, discordUrl } from '@/data/freelance'

const linkClass =
  'inline-flex items-center gap-4 text-base font-medium text-white underline underline-offset-4'

export default function ContactLinks({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  return (
    <ul className="mt-8 divide-y divide-white/15 border-y border-white/15">
      <li className="flex flex-wrap items-center justify-between gap-3 py-4">
        <span className="text-xs uppercase tracking-[0.18em] text-white/55">Email</span>
        <a href={`mailto:${contactEmail}`} className={`${linkClass} break-all`}>
          <Mail
            className="h-[1.125rem] w-[1.125rem] shrink-0 text-white/85"
            strokeWidth={1.75}
            aria-hidden
          />
          {contactEmail}
        </a>
      </li>
      <li className="flex flex-wrap items-center justify-between gap-3 py-4">
        <span className="text-xs uppercase tracking-[0.18em] text-white/55">Discord</span>
        <a href={discordUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <SiDiscord className="h-[1.125rem] w-[1.125rem] shrink-0 text-white/85" aria-hidden />
          {discordHandle}
        </a>
      </li>
    </ul>
  )
}
