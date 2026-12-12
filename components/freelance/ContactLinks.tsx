'use client'

import { useState } from 'react'
import { contactEmail, discordHandle } from '@/data/freelance'

export default function ContactLinks() {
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
    <ul className="mt-8 divide-y divide-[#ddd6c8] border-y border-[#ddd6c8]">
      <li className="flex flex-wrap items-baseline justify-between gap-3 py-4">
        <span className="text-xs uppercase tracking-[0.18em] text-[#6d675d]">Email</span>
        <a href={`mailto:${contactEmail}`} className="text-lg underline underline-offset-4">
          {contactEmail}
        </a>
      </li>
      <li className="flex flex-wrap items-baseline justify-between gap-3 py-4">
        <span className="text-xs uppercase tracking-[0.18em] text-[#6d675d]">Discord</span>
        <span className="flex items-center gap-4">
          <span className="font-serif text-lg">{discordHandle}</span>
          <button
            type="button"
            onClick={copyDiscord}
            className="text-sm underline underline-offset-4"
            aria-label={`Copiar el usuario de Discord ${discordHandle}`}
          >
            {copied ? 'Copiado' : 'Copiar'}
          </button>
        </span>
      </li>
    </ul>
  )
}
