'use client'

import { contactEmail, discordHandle, discordUrl } from '@/data/freelance'

export default function ContactLinks({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  return (
    <ul className="mt-8 divide-y divide-white/15 border-y border-white/15">
      <li className="flex flex-wrap items-baseline justify-between gap-3 py-4">
        <span className="text-xs uppercase tracking-[0.18em] text-white/55">Email</span>
        <a
          href={`mailto:${contactEmail}`}
          className="break-all text-base font-medium text-white underline underline-offset-4"
        >
          {contactEmail}
        </a>
      </li>
      <li className="flex flex-wrap items-baseline justify-between gap-3 py-4">
        <span className="text-xs uppercase tracking-[0.18em] text-white/55">Discord</span>
        <a
          href={discordUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-base font-medium text-white underline underline-offset-4"
        >
          {discordHandle}
        </a>
      </li>
    </ul>
  )
}