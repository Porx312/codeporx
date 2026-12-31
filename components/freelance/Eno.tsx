import SiteHeader from './SiteHeader'
import Link from 'next/link'

export function enoMetadata(en: boolean) {
  const canonical = en ? '/en/projects/eno' : '/proyectos/eno'
  const title = en
    ? 'Industrial lead generation · ENO (Energía Nuevo Oriente)'
    : 'Captación industrial · ENO (Energía Nuevo Oriente)'
  const description = en
    ? 'How ENO used a landing page with Meta Pixel and generated over 100 messages in individual Meta Ads campaigns.'
    : 'Landing con el píxel de Meta para ENO y campañas destacadas de Meta Ads con más de 100 mensajes y un coste de 0,20 a 0,30 USD por lead.'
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
          ENO
        </h1>
        <p className="max-w-2xl text-xl leading-relaxed text-neutral-600">
          {t(
            'Desarrollé una landing para Energía Nuevo Oriente, S.A. (ENO) y gestioné campañas en Meta Ads para captar solicitudes de cotización de maquinaria, suministros y servicios industriales.',
            'I built a landing page for Energía Nuevo Oriente, S.A. (ENO) and managed Meta Ads campaigns to attract quote requests for machinery, supplies and industrial services.'
          )}
        </p>
        <div className="my-12 rounded-3xl bg-[#eeeee9] p-6 sm:p-10">
          <h2 className="font-semibold">
            {t('Resultados de captación', 'Campaign results')} · Meta Ads
          </h2>
          <dl className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              [
                t('+1.100 USD', '$1,100+'),
                t('Inversión total en Meta Ads', 'Total Meta Ads spend'),
              ],
              ['100+', t('Mensajes por campaña destacada', 'Messages per featured campaign')],
              [
                t('0,20–0,30 USD', '$0.20–$0.30'),
                t('Coste por lead en campañas destacadas', 'Cost per lead in selected campaigns'),
              ],
            ].map(([v, k]) => (
              <div key={k} className="flex flex-col-reverse gap-2">
                <dt className="text-sm">{k}</dt>
                <dd className="text-2xl font-semibold tracking-tight sm:text-3xl">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        {[
          [
            t('La landing', 'The landing page'),
            t(
              'Organicé la oferta de ENO en torno a las necesidades del comprador, desde el alquiler y la venta de equipos hasta los suministros industriales y los servicios técnicos. Así, una empresa puede identificar qué pedir antes de ponerse en contacto.',
              'I organised ENO’s offer around buyer needs, from equipment rental and sales to industrial supplies and technical services. Buyers can identify what to ask for before contacting the company.'
            ),
          ],
          [
            t('El píxel de Meta', 'Meta Pixel'),
            t(
              'Integré el píxel de Meta en la landing para medir la actividad de los visitantes que llegan desde los anuncios. En la página, cada línea de servicio ofrece una vía directa para pedir información o una cotización.',
              'I integrated Meta Pixel into the landing page to measure visits from ads. Each service category gives visitors a direct way to ask for information or request a quote.'
            ),
          ],
          [
            t('Las campañas', 'The campaigns'),
            t(
              'La inversión acumulada en Meta Ads superó los 1.100 USD. Algunas campañas generaron más de 100 mensajes y registraron costes de entre 0,20 y 0,30 USD por lead. Ese rango corresponde a las campañas destacadas. Una misma persona puede enviar varios mensajes.',
              'Total Meta Ads spend exceeded $1,100. Some campaigns generated over 100 messages and recorded costs of $0.20 to $0.30 per lead. That range applies to the featured campaigns. One person can send multiple messages.'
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
