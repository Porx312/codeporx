'use client'

import { useState } from 'react'
import { contactEmail, discordHandle } from '@/data/freelance'

export default function ContactLinks({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  const en = lang === 'en'
  const [copied, setCopied] = useState(false)

  async function copyDiscord() {
    try {
      await navigator.clipboard.writeText(discordHandle)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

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
        <span className="flex items-center gap-4">
          <span className="text-base font-medium text-white">{discordHandle}</span>
          <button
            type="button"
            onClick={copyDiscord}
            className="rounded-full border border-white/20 px-3 py-1.5 text-sm text-white hover:bg-white/10"
            aria-label={`${en ? 'Copy Discord username' : 'Copiar el usuario de Discord'} ${discordHandle}`}
          >
            {copied ? (en ? 'Copied' : 'Copiado') : en ? 'Copy' : 'Copiar'}
          </button>
        </span>
      </li>
    </ul>
  )
}
