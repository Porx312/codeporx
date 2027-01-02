import Image from 'next/image'
import ProjectDVideo from './ProjectDVideo'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Quote from './Quote'
import { offers, formatPrice } from '@/data/offers'
import Link from '@/components/Link'
import siteMetadata from '@/data/siteMetadata'
import ContactLinks from '@/components/freelance/ContactLinks'
import SiteHeader from '@/components/freelance/SiteHeader'
import { contactEmail, githubUrl, logoGroups, projectdUrl } from '@/data/freelance'

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteMetadata.siteUrl}/#porx`,
      name: 'Porx',
      alternateName: ['Jose Blanco', 'Codeporx'],
      url: siteMetadata.siteUrl,
      jobTitle: 'Freelancer de desarrollo web, publicidad y producto',
      description: siteMetadata.description,
      knowsLanguage: 'es',
      address: { '@type': 'PostalAddress', addressLocality: 'Barcelona', addressCountry: 'ES' },
      email: contactEmail,
      sameAs: [githubUrl],
      knowsAbout: [
        'Desarrollo web',
        'React',
        'Next.js',
        'TypeScript',
        'Meta Ads',
        'SEO',
        'Embudos de venta',
        'Automatización',
        'Discord',
        'Administración de servidores',
      ],
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${siteMetadata.siteUrl}/#servicio`,
      name: 'Porx',
      url: siteMetadata.siteUrl,
      image: `${siteMetadata.siteUrl}${siteMetadata.socialBanner}`,
      description: siteMetadata.description,
      areaServed: 'ES',
      availableLanguage: 'Spanish',
      address: { '@type': 'PostalAddress', addressLocality: 'Barcelona', addressCountry: 'ES' },
      founder: { '@id': `${siteMetadata.siteUrl}/#porx` },
    },
  ],
}

const stepsEs = [
  {
    n: '01',
    title: 'Entender el negocio',
    text: 'Definimos qué necesitas, a quién va dirigido y cuál es el siguiente paso de tu cliente.',
  },
  {
    n: '02',
    title: 'Diseñar y construir',
    text: 'Creamos una experiencia clara, rápida y adaptada a cada pantalla.',
  },
  {
    n: '03',
    title: 'Lanzar y mejorar',
    text: 'Publicamos, medimos y ajustamos lo que sea necesario con datos reales.',
  },
]

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p
      className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] ${dark ? 'text-white/60' : 'text-[#777]'}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${dark ? 'bg-white/60' : 'bg-[#111110]'}`}
      />
      {children}
    </p>
  )
}

const primary =
  'inline-flex w-fit items-center justify-center gap-3 rounded-full bg-[#111110] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#383838] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4'

const stepsEn = [
  {
    n: '01',
    title: 'Understand the business',
    text: 'We define what you need, who it is for and the next step for your customer.',
  },
  {
    n: '02',
    title: 'Design and build',
    text: 'We create a clear, fast experience that works on every screen.',
  },
  {
    n: '03',
    title: 'Launch and improve',
    text: 'We deploy, measure and refine based on real results.',
  },
]

const groupNames: Record<string, string> = {
  lenguajes: 'Languages and frameworks',
  backend: 'Backend and infrastructure',
  herramientas: 'Tools',
}

export default function FreelanceHome({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  const en = lang === 'en'
  const t = (es: string, english: string) => (en ? english : es)
  const home = en ? '/' : '/es'
  const steps = en ? stepsEn : stepsEs
  return (
    <div
      lang={lang}
      className="min-h-screen bg-white font-sans text-[#111110] selection:bg-black selection:text-white"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            en
              ? {
                  ...jsonLd,
                  '@graph': jsonLd['@graph'].map((node) => ({
                    ...node,
                    description:
                      'Independent web development, digital products, campaigns and infrastructure in Barcelona.',
                    ...(node['@type'] === 'Person'
                      ? {
                          jobTitle: 'Independent full-stack developer',
                          knowsAbout: [
                            'Web development',
                            'React',
                            'Next.js',
                            'TypeScript',
                            'Meta Ads',
                            'SEO',
                            'Sales funnels',
                            'Automation',
                            'Discord',
                            'Server administration',
                          ],
                        }
                      : {}),
                  })),
                }
              : jsonLd
          ),
        }}
      />
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-black focus:px-4 focus:py-2 focus:text-white"
      >
        {t('Saltar al contenido', 'Skip to content')}
      </a>
      <SiteHeader lang={lang} />
      <main id="contenido">
        <section
          id="inicio"
          className="mx-auto max-w-[1376px] scroll-mt-24 px-5 pb-10 pt-12 sm:px-8 lg:px-12 lg:pt-20"
        >
          <Eyebrow>
            {t('Disponible para proyectos · Barcelona', 'Available for work · Barcelona')}
          </Eyebrow>
          <div className="mb-10 mt-6 grid items-end gap-7 lg:grid-cols-[1.65fr_1fr] lg:gap-16">
            <h1 className="text-[clamp(2.8rem,6.6vw,6.4rem)] font-semibold leading-[.99] tracking-[-.065em]">
              {t(
                'Webs que convierten visitas en consultas.',
                'Websites that turn visits into enquiries.'
              )}
            </h1>
            <div>
              <p className="max-w-lg text-lg leading-relaxed text-neutral-600">
                {t(
                  'Soy José Blanco. Diseño webs para empresas, desarrollo aplicaciones y automatizo el seguimiento de tus clientes.',
                  'I’m José Blanco. I design business websites, build web apps and automate customer follow-up.'
                )}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <a href="#contacto" className={primary}>
                  {t('Solicitar presupuesto', 'Request a quote')} <ArrowUpRight size={17} />
                </a>
                <a href="#servicios" className="text-sm font-semibold underline underline-offset-4">
                  {t('Ver precios', 'View pricing')}
                </a>
              </div>
            </div>
          </div>
          <div id="trabajo" className="grid scroll-mt-24 gap-4 lg:grid-cols-[1.45fr_1fr]">
            <div className="flex flex-col justify-between overflow-hidden rounded-3xl bg-[#141416] text-white">
              <ProjectDVideo label={t('ProjectD en acción', 'ProjectD in action')} />
              <Link
                href={en ? '/en/projects/projectd' : '/proyectos/projectd'}
                className="flex items-center justify-between gap-3 p-6 hover:underline"
              >
                <span>ProjectD · {t('2.000 usuarios registrados', '2,000 registered users')}</span>
                <ArrowUpRight />
              </Link>
            </div>
            <article className="flex flex-col justify-between gap-8 rounded-3xl bg-[#eeeee9] p-7 sm:p-10">
              <Eyebrow>
                {t('Industria · Captación de clientes', 'Industrial · Lead generation')}
              </Eyebrow>
              <div>
                <h2 className="max-w-sm text-4xl font-semibold leading-none tracking-[-.055em] sm:text-5xl">
                  ENO
                </h2>
                <p className="mt-4 max-w-md text-neutral-600">
                  {t(
                    'Una landing para las campañas de Meta Ads de Energía Nuevo Oriente. Tras hacer clic en un anuncio, el visitante puede explorar los servicios y pedir una cotización.',
                    'A landing page for Energía Nuevo Oriente’s Meta Ads campaigns. After clicking an ad, visitors can explore services and request a quote.'
                  )}
                </p>
              </div>
              <div>
                <div className="grid gap-3 border-t border-black/15 pt-5 min-[420px]:grid-cols-2 lg:grid-cols-[1fr_1.2fr]">
                  {[
                    ['Meta Ads', t('Entrada al embudo', 'Funnel entry point')],
                    [t('Landing', 'Landing page'), t('Solicitud de cotización', 'Quote request')],
                  ].map(([v, k]) => (
                    <div key={k}>
                      <strong className="text-xl tracking-tight sm:text-2xl lg:text-xl xl:text-2xl">
                        {v}
                      </strong>
                      <p className="mt-1 text-sm text-neutral-600">{k}</p>
                    </div>
                  ))}
                </div>
                <Link
                  href={en ? '/en/projects/eno' : '/proyectos/eno'}
                  className="mt-7 inline-flex items-center gap-2 font-semibold hover:underline"
                >
                  {t('Ver caso de estudio', 'Read case study')} <ArrowRight size={17} />
                </Link>
              </div>
            </article>
          </div>
        </section>
        <section
          id="servicios"
          className="mx-auto max-w-[1376px] scroll-mt-16 px-5 py-14 sm:px-8 lg:px-12"
        >
          <Eyebrow>{t('Servicios y precios', 'Services and pricing')}</Eyebrow>
          <h2 className="mb-9 mt-4 text-5xl font-semibold tracking-[-.055em] sm:text-6xl">
            {t('¿Qué quieres lanzar?', 'What are you launching?')}
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {offers.map((offer, i) => {
              const [name, summary, scope, time] = offer[lang]
              return (
                <article
                  key={offer.id}
                  className="flex flex-col rounded-3xl border border-black/15 p-6 sm:p-9"
                >
                  <div className="flex items-center justify-between text-sm text-neutral-600">
                    <span>0{i + 1}</span>
                    <span>{time}</span>
                  </div>
                  <h3 className="mt-6 text-3xl font-semibold tracking-tight">{name}</h3>
                  <p className="mt-3 max-w-md flex-1 text-neutral-600">{summary}</p>
                  <p className="my-5 text-sm">{scope}.</p>
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-5">
                    <strong>
                      {t('Desde ', 'From ')}
                      {formatPrice(offer.price, lang)}
                    </strong>
                    <a
                      className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4"
                      href={'#' + offer.id}
                    >
                      {t('Pedir presupuesto', 'Get a quote')} <ArrowUpRight size={16} />
                    </a>
                  </div>
                </article>
              )
            })}
          </div>
          <p className="mt-5 text-sm text-neutral-600">
            {t(
              'Precios y plazos orientativos. Confirmamos el alcance antes de empezar. Dominio, alojamiento, publicidad y licencias se presupuestan aparte.',
              'Estimates only. We agree on scope before starting. Domains, hosting, ads and licences are quoted separately.'
            )}
          </p>
        </section>
        <section
          id="sobre-mi"
          className="mx-auto max-w-[1376px] scroll-mt-24 px-5 pt-6 sm:px-8 lg:px-12 lg:pb-24"
        >
          <div className="grid gap-8 rounded-[28px] bg-[#f4f4f3] p-6 sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:p-12">
            <div>
              <Eyebrow>{t('Cómo trabajo', 'How I work')}</Eyebrow>
              <h2 className="mt-4 text-[clamp(2.2rem,4vw,3.8rem)] font-semibold leading-none tracking-[-0.06em]">
                {t('Hola, soy José.', 'Hi, I’m José.')}
              </h2>
              <p className="mt-5 max-w-sm leading-relaxed text-[#555]">
                {t(
                  'Empecé a programar en 2022. Desde Barcelona desarrollo y mantengo ProjectD, una plataforma de competición con 2.000 usuarios registrados. Si trabajamos juntos, hablarás conmigo desde la primera llamada hasta el lanzamiento.',
                  'I started coding in 2022. From Barcelona I build and run ProjectD, a racing platform with 2,000 registered users. You’ll work directly with me from our first call to launch.'
                )}
              </p>
            </div>
            <ol className="space-y-4">
              {steps.map((s) => (
                <li key={s.n} className="flex gap-4 border-t border-black/10 pt-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-sm font-semibold">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="font-semibold">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#646464]">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section
          id="stack"
          className="mx-auto max-w-[1376px] scroll-mt-24 px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
        >
          <div className="grid gap-10 lg:grid-cols-[0.92fr_1fr] lg:gap-16">
            <div>
              <Eyebrow>{t('Capacidad técnica', 'Technical expertise')}</Eyebrow>
              <h2 className="mt-4 text-[clamp(2.35rem,4.5vw,4.2rem)] font-semibold leading-[0.98] tracking-[-0.065em]">
                {t('Diseño, desarrollo y soporte.', 'Design, development and support.')}
              </h2>
              <p className="mt-5 max-w-md leading-relaxed text-[#666]">
                {t(
                  'Puedo conectar tu web con pagos, cuentas de usuario y bases de datos. También me encargo del despliegue y el mantenimiento.',
                  'I can integrate payments, user accounts and databases, and handle deployment and maintenance.'
                )}
              </p>
              <Link
                href={githubUrl}
                className="mt-6 inline-flex items-center gap-2 font-semibold underline underline-offset-4"
              >
                {t('Ver mi GitHub', 'Explore my GitHub')} <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {logoGroups.map((group) => (
                <div
                  key={group.id}
                  className={`rounded-[20px] border border-black/10 p-5 ${group.id === 'herramientas' ? 'sm:col-span-2' : ''}`}
                >
                  <h3 className="text-sm font-semibold tracking-tight">
                    {en ? groupNames[group.id] : group.title}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.tools.map((tool) => (
                      <span
                        key={tool.name}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#f3f3f3] px-2.5 py-1.5 text-[12px] font-medium text-[#333]"
                      >
                        {tool.monogram ? (
                          <span
                            aria-hidden="true"
                            className="text-[10px] font-bold leading-none"
                            style={{ color: `#${tool.hex}` }}
                          >
                            {tool.monogram}
                          </span>
                        ) : tool.src ? (
                          <Image
                            src={tool.src}
                            alt=""
                            width={14}
                            height={14}
                            className="h-3.5 w-3.5 object-contain"
                          />
                        ) : null}
                        {tool.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1376px] px-5 pb-20 sm:px-8 lg:px-12">
          <h2 className="mb-6 text-4xl font-semibold tracking-tight">
            {t('Preguntas frecuentes', 'Frequently asked questions')}
          </h2>
          {[
            [
              t('¿Qué pasa después de pedir presupuesto?', 'What happens after I enquire?'),
              t(
                'Te escribo para aclarar los objetivos y preparar una propuesta con entregables, fechas y precio. La consulta es gratuita.',
                'I’ll email you to clarify goals and prepare a proposal with deliverables, dates and pricing. Enquiries are free.'
              ),
            ],
            [
              t('¿Puedo mejorar una web existente?', 'Can you improve an existing site?'),
              t(
                'Sí. Envíame la URL y dime qué quieres mejorar, por ejemplo, las consultas desde el móvil.',
                'Yes. Share the URL and what you want to improve, such as enquiries from mobile visitors.'
              ),
            ],
            [
              t('¿Ofreces mantenimiento y campañas?', 'Do you handle maintenance and campaigns?'),
              t(
                'Sí. El mantenimiento básico parte de 49 €/mes y la gestión de Meta Ads de 250 €/mes, con inversión publicitaria aparte.',
                'Yes. Basic maintenance starts at €49/month and Meta Ads management at €250/month, excluding ad spend.'
              ),
            ],
            [
              t('¿Trabajas fuera de Barcelona?', 'Do you work outside Barcelona?'),
              t(
                'Sí, trabajo en remoto. Podemos revisar los avances por videollamada o por correo.',
                'Yes, I work remotely. We can review progress over video calls or email.'
              ),
            ],
          ].map(([q, a]) => (
            <details key={q} className="border-t py-5">
              <summary className="cursor-pointer text-lg font-medium">{q}</summary>
              <p className="mt-3 max-w-2xl text-neutral-600">{a}</p>
            </details>
          ))}
        </section>
        <section id="contacto" className="scroll-mt-16 bg-[#111110] text-white">
          <div className="mx-auto grid max-w-[1376px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_1.2fr] lg:gap-20 lg:px-12 lg:py-24">
            <div className="min-w-0">
              <Eyebrow dark>{t('Hablemos', 'Get in touch')}</Eyebrow>
              <h2 className="mt-6 text-5xl font-semibold tracking-[-.055em] sm:text-6xl">
                {t('Cuéntame tu proyecto.', 'Tell me about your project.')}
              </h2>
              <p className="mt-5 max-w-sm text-white/75">
                {t(
                  'Dime qué necesitas y para cuándo. Te responderé por correo con los siguientes pasos.',
                  'Tell me what you need and when. I’ll email you with next steps.'
                )}
              </p>
              <ContactLinks lang={lang} />
            </div>
            <Quote lang={lang} />
          </div>
        </section>
      </main>
      <footer className="bg-[#111110] text-white">
        <div className="mx-auto flex max-w-[1376px] flex-col gap-6 border-t border-white/15 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <div>
            <p className="flex items-center gap-2 text-2xl font-semibold tracking-[-0.06em]">
              <Image
                src="/codeporx-mark.png"
                alt=""
                width={31}
                height={24}
                className="h-auto w-[31px]"
              />
              codeporx<span className="text-white/40">.</span>
            </p>
            <p className="mt-1 text-xs text-white/50">
              Jose Blanco · Barcelona · © {new Date().getFullYear()}
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/75">
            <li>
              <Link href={`${home}#servicios`}>{t('Servicios', 'Services')}</Link>
            </li>
            <li>
              <Link href={`${home}#trabajo`}>{t('Proyectos', 'Work')}</Link>
            </li>
            <li>
              <Link href={en ? '/en/blog' : '/blog'}>{en ? 'Writing' : 'Blog'}</Link>
            </li>
            <li>
              <Link href={githubUrl}>GitHub</Link>
            </li>
            <li>
              <Link href={`${home}#contacto`}>{t('Contacto', 'Contact')}</Link>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  )
}
