import type { Metadata } from 'next'
import FreelanceHome from '@/components/freelance/FreelanceHome'

export const metadata: Metadata = {
  alternates: { canonical: '/es', languages: { es: '/es', en: '/', 'x-default': '/' } },
}

export default function SpanishHome() {
  return <FreelanceHome lang="es" />
}
