import SiteHeader from './SiteHeader'
import Link from 'next/link'

export function enoMetadata(en: boolean) {
  const canonical = en ? '/en/projects/eno' : '/proyectos/eno'
  const title = en
    ? 'Industrial lead generation · Energía Nuevo Oriente'
    : 'Captación industrial · Energía Nuevo Oriente'
  const description = en
    ? 'Company website and a Meta Ads campaign that generated 37 leads for an industrial equipment business.'
    : 'Una web empresarial y una campaña de Meta Ads que generó 37 contactos para una empresa de equipos industriales.'
  return {
    title,
    description,
    alternates: { canonical, languages: { es: '/proyectos/eno', en: '/en/projects/eno' } },
    openGraph: { title, description, url: canonical },
  }
}
export default function Eno({ en = false }: { en?: boolean }) {
  const t = (a: string, b: string) => (en ? b : a)
  const home = en ? '/en' : '/'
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
          Energía Nuevo Oriente
        </h1>
        <p className="max-w-2xl text-xl leading-relaxed text-neutral-600">
          {t(
            '¿Cómo llegar a empresas que necesitan alquilar o comprar maquinaria? Trabajé en dos frentes para ENO, la web corporativa y una campaña de captación en Meta Ads.',
            'How do you reach businesses looking to rent or buy machinery? I worked on ENO’s corporate website and a lead generation campaign on Meta Ads.'
          )}
        </p>
        <div className="my-12 rounded-3xl bg-[#eeeee9] p-6 sm:p-10">
          <h2 className="font-semibold">
            {t('Resultados de la campaña', 'Campaign results')} · Meta Ads
          </h2>
          <dl className="mt-8 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {[
              ['37', t('Contactos', 'Leads')],
              [t('0,97 USD', '$0.97'), t('Coste por contacto', 'Cost per lead')],
              [t('6.037', '6,037'), t('Personas alcanzadas', 'People reached')],
              [t('36,06 USD', '$36.06'), t('Inversión', 'Ad spend')],
            ].map(([v, k]) => (
              <div key={k} className="flex flex-col-reverse gap-2">
                <dt className="text-sm">{k}</dt>
                <dd className="text-2xl font-semibold tracking-tight sm:text-4xl">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        {[
          [
            t('La web', 'The website'),
            t(
              'Organicé la oferta de ENO en torno a las necesidades del comprador, desde el alquiler y la venta de equipos hasta los suministros industriales y los servicios técnicos. Así, una empresa puede identificar qué pedir antes de ponerse en contacto.',
              'I organised ENO’s offer around buyer needs, from equipment rental and sales to industrial supplies and technical services. Buyers can identify what to ask for before contacting the company.'
            ),
          ],
          [
            t('La campaña', 'The campaign'),
            t(
              'Usé formularios de Meta por categoría para recoger el interés en cada tipo de equipo. Con esa información el equipo comercial puede iniciar la conversación sabiendo qué busca cada persona.',
              'I used Meta forms by category to capture interest in each type of equipment. This gives the sales team a starting point for each conversation.'
            ),
          ],
          [
            t('Cómo leer los resultados', 'What the numbers mean'),
            t(
              'Los 37 contactos proceden de los formularios de la campaña. El coste por contacto se calcula dividiendo la inversión entre esos registros. Para medir ventas haría falta seguir cada consulta hasta el cierre comercial.',
              'The 37 leads came from campaign forms. Cost per lead is ad spend divided by form submissions. Measuring sales requires tracking those enquiries through to closed deals.'
            ),
          ],
        ].map(([h, p]) => (
          <section key={h} className="grid gap-4 border-t py-8 md:grid-cols-[1fr_2fr]">
            <h2 className="text-2xl font-semibold tracking-tight">{h}</h2>
            <p className="leading-relaxed text-neutral-600">{p}</p>
          </section>
        ))}
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Link href={home + '#web'} className="rounded-full bg-black px-6 py-4 text-white">
            {t('Pedir presupuesto web', 'Get a website quote')} ↗
          </Link>
          <a className="underline" href="https://enogroupve.com">
            {t('Visitar ENO', 'Visit ENO')} ↗
          </a>
        </div>
      </main>
    </div>
  )
}
