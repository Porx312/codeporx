import type { Metadata } from 'next'
import Main from './Main'

export const metadata: Metadata = {
  alternates: { canonical: '/', languages: { es: '/', en: '/en', 'x-default': '/' } },
}

export default async function Page() {
  return <Main />
}
