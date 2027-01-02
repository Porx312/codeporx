import SiteHeader from './SiteHeader'
import Link from 'next/link'

export function enoMetadata(en: boolean) {
  const canonical = en ? '/en/projects/eno' : '/proyectos/eno'
  const title = en
    ? 'Industrial lead generation · ENO (Energía Nuevo Oriente)'
    : 'Captación industrial · ENO (Energía Nuevo Oriente)'
  const description = en
    ? 'A landing page for Energía Nuevo Oriente’s Meta Ads campaigns, designed to turn ad clicks into quote requests.'
    : 'Una landing para las campañas de Meta Ads de Energía Nuevo Oriente, diseñada para convertir clics en solicitudes de cotización.'
  return {
    title,
    description,
    alternates: { canonical, languages: { es: '/proyectos/eno', en: '/en/projects/eno' } },
    openGraph: { title, description, url: canonical },
  }
}
export default function Eno({ en = false }: { en?: boolean }) {
  const t = (a: string, b: string) => (en ? b : a)
  const home = en ? '/' : '/es'
  return (
    <div className="min-h-screen bg-white font-sans text-[#111110]">
      <SiteHeader lang={en ? 'en' : 'es'} />
      <main className="mx-auto max-w-6xl px-5 py-14 sm:px-10 lg:py-24">
        <Link href={home + '#trabajo'} className="text-sm underline underline-offset-4">
          ← {t('Proyectos', 'Work')}
        </Link>
        <p className="mt-14 text-xs font-semibold uppercase tracking-widest">
          {t('Industria · Maturín, Venezuela', 'Industry · Maturín, Venezuela')}
        </p>
        <h1 className="my-6 max-w-4xl text-[clamp(2.6rem,8vw,6.6rem)] font-semibold leading-none tracking-[-.065em]">
          ENO
        </h1>
        <p className="max-w-2xl text-xl leading-relaxed text-neutral-600">
          {t(
            'Diseñé la landing de Energía Nuevo Oriente, S.A. (ENO) como parte de su embudo de captación. Desde un anuncio en Facebook o Instagram, el visitante llega a una página donde puede encontrar el servicio que necesita y pedir una cotización desde el móvil.',
            'I designed Energía Nuevo Oriente’s (ENO) landing page as part of its lead generation funnel. After clicking a Facebook or Instagram ad, visitors can find the service they need and request a quote from their phone.'
          )}
        </p>
        <div className="mt-12" />
        {[
          [
            t('Del anuncio a la landing', 'From ad to landing page'),
            t(
              'La primera pantalla ofrece dos opciones. Quien ya sabe qué necesita puede pedir una cotización directamente. Quien quiere conocer la empresa puede consultar cómo trabaja antes de escribir.',
              'The first screen offers two choices. Visitors who know what they need can request a quote immediately. Others can explore how the company works before reaching out.'
            ),
          ],
          [
            t('Servicios fáciles de comparar', 'Browsing services'),
            t(
              'Organicé los servicios en tarjetas con una imagen, un título y una descripción breve. Cada tarjeta permite consultar más información sobre esa categoría sin tener que recorrer toda la página.',
              'I organised services into cards with a picture, a heading and a short description. Each card links to more information about that category without requiring visitors to scroll through the entire page.'
            ),
          ],
          [
            t('Del interés a la consulta', 'From browsing to enquiry'),
            t(
              'Junto a cada servicio situé una opción para solicitar información. Así, cuando una persona encuentra lo que busca puede iniciar la consulta desde esa misma sección.',
              'Each service has its own enquiry option. Once visitors find what they need, they can start a conversation right there.'
            ),
          ],
        ].map(([h, p]) => (
          <section key={h} className="grid gap-4 border-t py-8 md:grid-cols-[1fr_2fr]">
            <h2 className="text-2xl font-semibold tracking-tight">{h}</h2>
            <p className="leading-relaxed text-neutral-600">{p}</p>
          </section>
        ))}
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Link href={home + '#landing'} className="rounded-full bg-black px-6 py-4 text-white">
            {t('Pedir presupuesto para una landing', 'Get a landing page quote')} ↗
          </Link>
          <a className="underline" href="https://www.enogroupve.com/">
            {t('Visitar ENO', 'Visit ENO')} ↗
          </a>
        </div>
      </main>
    </div>
  )
}
