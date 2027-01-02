import type { Metadata } from 'next'
import FreelanceHome from '@/components/freelance/FreelanceHome'
import siteMetadata from '@/data/siteMetadata'

const homeTitle = 'Porx — Independent developer for websites, campaigns and digital products'
const homeDescription =
  'I design and build websites, digital products, campaigns and infrastructure that help businesses grow.'

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: { canonical: '/', languages: { es: '/es', en: '/', 'x-default': '/' } },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: '/',
    siteName: siteMetadata.title,
    locale: 'en_US',
    alternateLocale: 'es_ES',
    type: 'website',
    images: [siteMetadata.socialBanner],
  },
  twitter: {
    title: homeTitle,
    description: homeDescription,
    card: 'summary_large_image',
    images: [siteMetadata.socialBanner],
  },
}

export default function Page() {
  return <FreelanceHome lang="en" />
}
