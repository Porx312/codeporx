import Image from 'next/image'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChartNoAxesCombined,
  Globe2,
  Layers3,
  Server,
  Workflow,
} from 'lucide-react'
import Link from '@/components/Link'
import siteMetadata from '@/data/siteMetadata'
import ContactLinks from '@/components/freelance/ContactLinks'
import SiteHeader from '@/components/freelance/SiteHeader'
import { contactEmail, githubUrl, logoGroups, projectdUrl, services } from '@/data/freelance'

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

const serviceGroupsEs = [
  {
    title: 'Web y producto',
    category: '01 / Construcción',
    icon: Globe2,
    body: 'Landing pages, aplicaciones y SaaS que explican tu oferta y están preparados para crecer.',
    tags: ['Desarrollo web', 'Producto digital'],
  },
  {
    title: 'Marketing y conversión',
    category: '02 / Crecimiento',
    icon: ChartNoAxesCombined,
    body: 'Campañas y SEO con una página que conecta el anuncio con una acción clara.',
    tags: ['Meta Ads', 'SEO', 'Embudos'],
  },
  {
    title: 'Automatización',
    category: '03 / Operación',
    icon: Workflow,
    body: 'Conecta formularios, herramientas y Discord para reducir tareas manuales y responder antes.',
    tags: ['Integraciones', 'Bots', 'Flujos'],
  },
  {
    title: 'Infraestructura',
    category: '04 / Despliegue',
    icon: Server,
    body: 'Del código al servidor: publicación, configuración y mantenimiento del producto.',
    tags: ['VPS', 'Linux', 'Docker'],
  },
]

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

const serviceGroupsEn = [
  {
    title: 'Web & product',
    category: '01 / Build',
    icon: Globe2,
    body: 'Landing pages, web apps and SaaS products that communicate your offer and are built to grow.',
    tags: ['Web development', 'Digital product'],
  },
  {
    title: 'Marketing & conversion',
    category: '02 / Growth',
    icon: ChartNoAxesCombined,
    body: 'Campaigns and SEO with a website that connects the ad to a clear action.',
    tags: ['Meta Ads', 'SEO', 'Funnels'],
  },
  {
    title: 'Automation',
    category: '03 / Operations',
    icon: Workflow,
    body: 'Connect forms, tools and Discord to reduce manual work and respond faster.',
    tags: ['Integrations', 'Bots', 'Workflows'],
  },
  {
    title: 'Infrastructure',
    category: '04 / Deployment',
    icon: Server,
    body: 'From code to server: launch, configure and maintain your product.',
    tags: ['VPS', 'Linux', 'Docker'],
  },
]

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

const englishServices: Record<string, { title: string; summary: string }> = {
  web: { title: 'Web development', summary: 'Landing pages, web applications and SaaS.' },
  meta: { title: 'Meta Ads', summary: 'Meta campaigns that lead to a page designed to convert.' },
  seo: {
    title: 'SEO',
    summary: 'Build a site people can discover without relying only on paid advertising.',
  },
  funnels: {
    title: 'Funnels and automation',
    summary: 'From the first click to contact or sale, with workflows that keep it moving.',
  },
  discord: { title: 'Discord', summary: 'Custom bots and server management.' },
  servers: {
    title: 'Servers and VPS',
    summary: 'Linux, VPS and the operation of deployed products.',
  },
  product: {
    title: 'Product development',
    summary: 'Take an idea all the way to a working product.',
  },
}

const groupNames: Record<string, string> = {
  lenguajes: 'Languages and frameworks',
  backend: 'Backend and infrastructure',
  herramientas: 'Tools',
  ia: 'AI',
}

export default function FreelanceHome({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  const en = lang === 'en'
  const t = (es: string, english: string) => (en ? english : es)
  const home = en ? '/en' : '/'
  const serviceGroups = en ? serviceGroupsEn : serviceGroupsEs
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
          className="mx-auto max-w-[1376px] scroll-mt-24 px-5 pb-12 pt-12 sm:px-8 md:pt-20 lg:px-12 lg:pb-20"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Eyebrow>
              {t('Desarrollo independiente · Barcelona', 'Independent development · Barcelona')}
            </Eyebrow>
            <span className="text-xs font-medium text-[#686868]">
              {t('Diseño · Desarrollo · Crecimiento', 'Design · Development · Growth')}
            </span>
          </div>
          <div className="mt-7 grid items-end gap-7 lg:grid-cols-[minmax(0,1.8fr)_minmax(260px,0.65fr)] lg:gap-12">
            <h1 className="max-w-[890px] text-[clamp(3.1rem,7.2vw,7rem)] font-semibold leading-[0.9] tracking-[-0.085em]">
              {t('Webs que', 'Websites that')}
              <br /> <span className="text-[#111110]">{t('impulsan ventas.', 'drive sales.')}</span>
            </h1>
            <div className="pb-1 lg:pb-3">
              <p className="max-w-sm text-base leading-relaxed text-[#555] md:text-lg">
                {t(
                  'Soy Jose Blanco. Diseño y desarrollo productos digitales, landing pages y sistemas que ayudan a convertir visitas en oportunidades reales.',
                  'I’m Jose Blanco. I design and develop digital products, landing pages and systems that help turn visitors into real business opportunities.'
                )}
              </p>
              <Link href={`${home}#contacto`} className={`${primary} mt-5`}>
                {t('Cuéntame tu proyecto', 'Tell me about your project')}{' '}
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="relative mt-9 overflow-hidden rounded-[26px] bg-[#efefeb] md:mt-12 md:rounded-[34px]">
            <div className="relative h-[260px] w-full sm:h-[390px] lg:h-[465px]">
              <Image
                src="/codeporx-studio.webp"
                alt={t(
                  'Un espacio de trabajo digital minimalista, con un portátil y luz natural',
                  'A minimal digital workspace with a laptop and natural light'
                )}
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/15 to-transparent" />
            </div>
            <div className="relative z-10 mx-3 -mt-12 mb-3 overflow-hidden rounded-[20px] bg-white shadow-[0_8px_38px_#00000012] sm:absolute sm:bottom-6 sm:left-6 sm:mx-0 sm:mb-0 sm:w-[350px] lg:bottom-8 lg:left-8 lg:w-[390px]">
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span>{t('Un solo proceso.', 'One clear process.')}</span>
                  <Layers3 size={18} aria-hidden="true" />
                </div>
                <div className="my-4 h-px bg-black/10" />
                <h2 className="text-2xl font-semibold leading-none tracking-[-0.045em]">
                  {t('De la idea al lanzamiento.', 'From idea to launch.')}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#656565]">
                  {t(
                    'Estrategia, diseño y código trabajan juntos. Sin depender de soluciones genéricas.',
                    'Strategy, design and code work together. No generic solutions.'
                  )}
                </p>
              </div>
              <Link
                href={`${home}#servicios`}
                className="flex items-center justify-between bg-[#111110] px-5 py-4 text-sm font-medium text-white sm:px-6"
              >
                <span>{t('Descubre mis servicios', 'Explore my services')}</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <span className="absolute right-5 top-5 rounded-full bg-white/90 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#333]">
              Digital studio
            </span>
          </div>
          <div className="mt-5 flex items-center justify-between gap-3 border-b border-black/10 pb-5 text-xs text-[#666]">
            <span>
              {t(
                'Desarrollo a medida. Enfoque en resultados.',
                'Custom development. Focused on results.'
              )}
            </span>
            <Link
              href="#trabajo"
              className="inline-flex items-center gap-2 font-semibold text-black"
            >
              {t('Ver trabajo', 'See my work')} <ArrowDown size={14} />
            </Link>
          </div>
        </section>

        <section
          id="servicios"
          className="mx-auto max-w-[1376px] scroll-mt-24 px-5 py-12 sm:px-8 lg:px-12 lg:py-20"
        >
          <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <Eyebrow>{t('Servicios', 'Services')}</Eyebrow>
              <h2 className="mt-4 max-w-3xl text-[clamp(2.4rem,5vw,4.7rem)] font-semibold leading-[0.98] tracking-[-0.065em]">
                {t('Todo lo que necesitas', 'Everything you need')}
                <br className="hidden md:block" /> {t('para avanzar.', 'to move forward.')}
              </h2>
            </div>
            <p className="max-w-md leading-relaxed text-[#666]">
              {t(
                'No necesitas contratar a alguien para cada pieza. Puedo ayudarte a conectar la web, la adquisición de clientes y la parte técnica de tu negocio.',
                'You don’t need a different person for every piece. I can help connect your website, customer acquisition and the technical side of your business.'
              )}
            </p>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {serviceGroups.map(({ title, category, icon: Icon, body, tags }) => (
              <article
                key={title}
                className="group flex min-h-[260px] flex-col rounded-[23px] border border-[#e6e6e6] bg-[#f7f7f7] p-5 transition-colors hover:border-[#d3d3d3] hover:bg-[#f0f0f0] md:p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-black text-white">
                    <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#666]">
                    {category}
                  </span>
                </div>
                <h3 className="mt-9 text-xl font-semibold leading-tight tracking-[-0.035em]">
                  {title}
                </h3>
                <p className="mt-3 flex-1 text-[14px] leading-relaxed text-[#555]">{body}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-black/10 bg-white px-2.5 py-1 text-[11px] font-medium text-[#555]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <details className="mt-5 rounded-[18px] border border-black/10 px-5 py-4">
            <summary className="cursor-pointer font-semibold">
              {t('Ver todos los servicios', 'See all services')}
            </summary>
            <ul className="mt-5 grid gap-5 md:grid-cols-2">
              {services.map((s) => (
                <li key={s.id} className="border-t border-black/10 pt-4">
                  <h3 className="font-semibold">{en ? englishServices[s.id].title : s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#555]">
                    {en ? englishServices[s.id].summary : s.summary}
                  </p>
                </li>
              ))}
            </ul>
          </details>
        </section>

        <section id="trabajo" className="scroll-mt-24 bg-[#f5f5f4] py-16 lg:py-24">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 lg:px-12">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <Eyebrow>{t('Trabajo seleccionado', 'Selected work')}</Eyebrow>
                <h2 className="mt-4 text-[clamp(2.4rem,5vw,4.7rem)] font-semibold leading-none tracking-[-0.065em]">
                  {t('Menos promesas.', 'Less talk.')}
                  <br />
                  {t('Más trabajo real.', 'More real work.')}
                </h2>
              </div>
              <p className="max-w-sm leading-relaxed text-[#666]">
                {t(
                  'Productos que he diseñado, programado y llevado a producción.',
                  'Products I have designed, developed and brought into production.'
                )}
              </p>
            </div>
            <article className="mt-10 grid overflow-hidden rounded-[28px] bg-[#111110] text-white lg:grid-cols-[1.35fr_1fr]">
              <div className="relative min-h-[280px] overflow-hidden bg-[#1a1b1e] p-5 sm:min-h-[380px] sm:p-10 lg:min-h-[440px]">
                <div className="absolute inset-0 bg-gradient-to-br from-[#4c4a49] via-[#242527] to-[#0d0e10]" />
                <div className="relative overflow-hidden rounded-[14px] border border-white/10 bg-[#15171e] shadow-2xl">
                  <div className="flex h-8 items-center gap-1.5 border-b border-white/10 bg-[#23242a] px-3">
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                    <span className="mx-auto pr-6 text-[10px] text-white/60">projectd.space</span>
                  </div>
                  <Image
                    src="/projectd2.png"
                    alt={t(
                      'ProjectD, captura de la interfaz de análisis y circuitos',
                      'ProjectD circuit analysis interface'
                    )}
                    width={1904}
                    height={922}
                    sizes="(min-width: 1024px) 700px, 95vw"
                    className="block h-auto w-full"
                  />
                </div>
                <div className="relative ml-auto mt-[-5%] w-[66%] overflow-hidden rounded-[12px] border border-white/10 shadow-2xl">
                  <Image
                    src="/projectd1.png"
                    alt={t(
                      'ProjectD, captura de la biblioteca de circuitos',
                      'ProjectD circuit library'
                    )}
                    width={1904}
                    height={922}
                    sizes="(min-width: 1024px) 400px, 66vw"
                    className="h-auto w-full"
                  />
                </div>
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                <Eyebrow dark>
                  {t('Producto propio · Sim racing', 'Independent product · Sim racing')}
                </Eyebrow>
                <h3 className="mt-5 text-[clamp(2.8rem,5vw,4.6rem)] font-semibold leading-none tracking-[-0.07em]">
                  ProjectD<span className="text-white/40">.</span>
                </h3>
                <p className="mt-5 max-w-md text-base leading-relaxed text-white/70">
                  {t(
                    'Una plataforma competitiva para Assetto Corsa. Rankings, partidas, herramientas para pilotos y una comunidad alrededor de las carreras.',
                    'A competitive platform for Assetto Corsa: leaderboards, racing sessions, driver tools and a community built around driving.'
                  )}
                </p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {[
                    'Next.js',
                    'TypeScript',
                    'Backend',
                    t('Tiempo real', 'Real time'),
                    t('Infraestructura', 'Infrastructure'),
                  ].map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/20 px-3 py-1.5 text-xs font-medium text-white/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-7 grid grid-cols-3 gap-3 border-t border-white/15 pt-5">
                  {[
                    [t('2.000', '2,000'), t('Registrados', 'Registered')],
                    ['70', t('Activos', 'Active')],
                    [t('1.600', '1,600'), 'Discord'],
                  ].map(([value, label]) => (
                    <div key={label}>
                      <p className="text-xl font-semibold tracking-tight sm:text-2xl">{value}</p>
                      <p className="mt-1 text-[11px] text-white/65">{label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Link
                    href={en ? '/en/projects/projectd' : '/proyectos/projectd'}
                    className="inline-flex w-fit items-center gap-3 rounded-full bg-white px-5 py-3.5 text-sm font-semibold text-black hover:bg-[#e2e2e2]"
                  >
                    {t('Ver caso de estudio', 'Read the case study')} <ArrowRight size={17} />
                  </Link>
                  <Link
                    href={projectdUrl}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-white/85 underline underline-offset-4"
                  >
                    {t('Visitar ProjectD', 'Visit ProjectD')} <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            </article>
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
                {t(
                  'El código detrás de una buena experiencia.',
                  'The code behind a great experience.'
                )}
              </h2>
              <p className="mt-5 max-w-md leading-relaxed text-[#666]">
                {t(
                  'Trabajo con herramientas modernas para diseñar, programar, desplegar y mantener productos completos. Elegir la tecnología adecuada también es parte del trabajo.',
                  'I use modern tools to design, build, deploy and maintain complete products. Choosing the right technology is part of the job.'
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
                <div key={group.id} className="rounded-[20px] border border-black/10 p-5">
                  <h3 className="text-sm font-semibold tracking-tight">
                    {en ? groupNames[group.id] : group.title}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.tools.map((tool) => (
                      <span
                        key={tool.name}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#f3f3f3] px-2.5 py-1.5 text-[12px] font-medium text-[#333]"
                      >
                        {tool.src && (
                          <Image
                            src={tool.src}
                            alt=""
                            width={14}
                            height={14}
                            className="h-3.5 w-3.5 object-contain"
                          />
                        )}
                        {tool.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="sobre-mi"
          className="mx-auto max-w-[1376px] scroll-mt-24 px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24"
        >
          <div className="grid gap-8 rounded-[28px] bg-[#f4f4f3] p-6 sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:p-12">
            <div>
              <Eyebrow>{t('Cómo trabajo', 'How I work')}</Eyebrow>
              <h2 className="mt-4 text-[clamp(2.2rem,4vw,3.8rem)] font-semibold leading-none tracking-[-0.06em]">
                {t('Un proceso claro, contigo.', 'A clear process, together.')}
              </h2>
              <p className="mt-5 max-w-sm leading-relaxed text-[#555]">
                {t(
                  'Soy Jose, desarrollador full stack autodidacta en Barcelona. Me gusta construir, entender el negocio y participar en cada etapa del producto.',
                  'I’m Jose, a self-taught full-stack developer based in Barcelona. I like building things, understanding the business and taking part in every stage of a product.'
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

        <section id="contacto" className="scroll-mt-24 bg-[#111110] text-white">
          <div className="mx-auto grid max-w-[1376px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:px-12 lg:py-24">
            <div>
              <Eyebrow dark>{t('Hablemos', 'Let’s talk')}</Eyebrow>
              <h2 className="mt-4 max-w-3xl text-[clamp(3rem,7vw,6.6rem)] font-semibold leading-[.9] tracking-[-0.08em]">
                {t('¿Qué vamos a construir?', 'What shall we build?')}
              </h2>
              <p className="mt-5 max-w-md text-white/65">
                {t(
                  'Cuéntame qué tienes en mente, qué quieres conseguir y en qué punto estás.',
                  'Tell me what you have in mind, what you want to achieve and where you are today.'
                )}
              </p>
              <a
                href={`mailto:${contactEmail}`}
                className="mt-7 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black hover:bg-[#e2e2e2]"
              >
                {t('Empezar una conversación', 'Start a conversation')} <ArrowUpRight size={18} />
              </a>
            </div>
            <ContactLinks lang={lang} />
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
