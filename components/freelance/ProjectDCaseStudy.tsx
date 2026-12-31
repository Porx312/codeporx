import type { Metadata } from 'next'
import Image from 'next/image'
import ProjectDVideo from './ProjectDVideo'
import Link from '@/components/Link'
import SiteHeader from '@/components/freelance/SiteHeader'
import { projectdUrl } from '@/data/freelance'
import {
  Activity,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Cloud,
  Code2,
  Database,
  Gamepad2,
  Globe2,
  HardDrive,
  KeyRound,
  Layers3,
  Network,
  Server,
  Trophy,
  Users,
} from 'lucide-react'

type Lang = 'es' | 'en'

function caseMetadata(lang: Lang): Metadata {
  const en = lang === 'en'
  const title = en ? 'ProjectD — Case study' : 'ProjectD — Caso de estudio'
  const description = en
    ? 'How I designed and built ProjectD, a competitive Assetto Corsa platform connecting game servers, real-time telemetry, rankings and a racing community.'
    : 'Cómo diseñé y construí ProjectD, una plataforma competitiva de Assetto Corsa que conecta servidores de juego, telemetría en tiempo real, rankings y comunidad.'
  const canonical = en ? '/en/projects/projectd' : '/proyectos/projectd'
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        es: '/proyectos/projectd',
        en: '/en/projects/projectd',
        'x-default': '/proyectos/projectd',
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      locale: en ? 'en_US' : 'es_ES',
      alternateLocale: en ? 'es_ES' : 'en_US',
      images: [
        { url: '/projectd-poster.webp', alt: en ? 'ProjectD interface' : 'Interfaz de ProjectD' },
      ],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/projectd-poster.webp'] },
  }
}

export const metadata = caseMetadata('es')
export const englishMetadata = caseMetadata('en')

const container = 'mx-auto max-w-[1376px] px-5 sm:px-8 lg:px-12'
const largeHeading = 'text-[clamp(2rem,4vw,3.8rem)] font-semibold leading-[1.02] tracking-[-0.06em]'
const body = 'text-[16px] leading-[1.75] text-[#555] sm:text-[17px]'
const sectionClass = 'scroll-mt-24 border-t border-black/10 py-12 md:py-16'
const pill =
  'inline-flex w-fit items-center justify-center gap-2 rounded-full bg-[#111110] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#383838]'

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p
      className={`flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] ${dark ? 'text-white/65' : 'text-[#777]'}`}
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#e62f49]" aria-hidden="true" />
      {children}
    </p>
  )
}

export default function ProjectDCaseStudy({ lang = 'es' }: { lang?: Lang } = {}) {
  const t = (es: string, en: string) => (lang === 'en' ? en : es)
  const home = lang === 'en' ? '/en' : '/'
  const sections = [
    { id: 'historia', number: '01', label: t('Historia y objetivo', 'Story and purpose') },
    { id: 'construccion', number: '02', label: t('Cómo lo construí', 'How I built it') },
    { id: 'arquitectura', number: '03', label: t('Arquitectura', 'Architecture') },
    { id: 'producto', number: '04', label: t('Experiencia del piloto', 'Driver experience') },
    { id: 'tecnologias', number: '05', label: t('Tecnologías', 'Tech stack') },
    { id: 'impacto', number: '06', label: t('Resultado', 'Outcome') },
  ]
  const metrics = [
    { value: t('2.000', '2,000'), label: t('Usuarios registrados', 'Registered users') },
    { value: '70', label: t('Usuarios activos', 'Active users') },
    { value: t('1.600', '1,600'), label: t('Miembros de Discord', 'Discord members') },
  ]
  const facts = [
    [t('Mi rol', 'My role'), 'Full-stack developer'],
    [t('Tipo', 'Type'), t('Producto propio', 'Independent product')],
    [t('Desde', 'Since'), t('Septiembre de 2025', 'September 2025')],
    [t('Alcance', 'Scope'), t('Web, sistemas e infraestructura', 'Web, systems & infrastructure')],
  ]
  const builds = [
    {
      title: t('La plataforma web', 'The web platform'),
      tools: ['Next.js', 'TypeScript', 'shadcn/ui', 'Convex'],
      text: t(
        'Construí una interfaz donde los pilotos pueden consultar servidores, clasificaciones, perfiles, equipos y torneos. Next.js y shadcn/ui son la capa de producto; Convex mantiene los datos de la aplicación sincronizados de forma reactiva.',
        'I built an interface where drivers can browse servers, leaderboards, profiles, teams and tournaments. Next.js and shadcn/ui form the product layer, while Convex keeps application data reactively synchronized.'
      ),
    },
    {
      title: t('La conexión con los servidores', 'Connecting the game servers'),
      tools: ['Node.js', 'UDP', 'Redis'],
      text: t(
        'En cada VPS instalé un agente escrito en Node.js que recibe la telemetría de los servidores dedicados de Assetto Corsa mediante UDP. Los eventos viajan por Redis a un backend principal, que los procesa y comunica a Convex.',
        'On each VPS I deployed a Node.js agent that receives UDP telemetry from the dedicated Assetto Corsa servers. Events travel through Redis to a central backend, which processes them and forwards data to Convex.'
      ),
    },
    {
      title: t('La integración dentro del juego', 'The in-game integration'),
      tools: ['Lua', 'WebSocket', 'SteamID'],
      text: t(
        'Desarrollé un HUD en Lua conectado al agente del VPS por WebSocket. El piloto puede consultar su perfil y ver datos sin salir del simulador. El HUD ejecuta la lógica de drift y batallas, además de actuar como juez; los tiempos de vuelta llegan desde el propio servidor.',
        'I developed a Lua HUD that connects to the VPS agent over WebSocket. Drivers can access their profiles and view data without leaving the simulator. The HUD runs drift and battle logic and acts as a race judge; lap times come from the game server itself.'
      ),
    },
    {
      title: t('La infraestructura y el hosting', 'Infrastructure and hosting'),
      tools: ['AssettoHosting', 'S3', 'Dokploy'],
      text: t(
        'La web también se comunica directamente con el backend para levantar servidores y configurar sesiones. Los mods y archivos que suben los usuarios se guardan en almacenamiento compatible con S3 para su distribución a los VPS. Opero los servicios principales de la plataforma en mi propia infraestructura con Dokploy.',
        'The website also talks directly to the backend to provision servers and configure sessions. User-uploaded mods and files are stored in S3-compatible object storage for distribution to the VPS fleet. I operate the platform’s core services on my own infrastructure with Dokploy.'
      ),
    },
  ]
  const telemetry = [
    {
      icon: Gamepad2,
      title: 'Assetto Corsa',
      detail: t('Servidor de juego dedicado', 'Dedicated game server'),
      transport: 'UDP',
    },
    {
      icon: Network,
      title: 'Node.js edge',
      detail: t('Agente en cada VPS', 'Agent on each VPS'),
      transport: 'Redis',
    },
    {
      icon: Database,
      title: 'Redis',
      detail: t('Transporte de eventos', 'Event transport'),
      transport: t('Eventos', 'Events'),
    },
    {
      icon: Server,
      title: t('Backend central', 'Central backend'),
      detail: t('Procesa y distribuye datos', 'Processes and distributes data'),
      transport: 'Convex',
    },
    {
      icon: Layers3,
      title: 'Convex',
      detail: t('Datos reactivos', 'Reactive application data'),
      transport: t('Datos en vivo', 'Live data'),
    },
    {
      icon: Globe2,
      title: 'Next.js',
      detail: t('Rankings, perfiles y web', 'Leaderboards, profiles & web'),
      transport: null,
    },
  ]
  const features = [
    {
      icon: Trophy,
      title: t('Competición y progreso', 'Competition and progression'),
      text: t(
        'Time attack, batallas, drift, equipos y torneos forman parte de una misma experiencia. Los tiempos se asocian al usuario mediante SteamID, de modo que la actividad del juego se refleja en su perfil.',
        'Time attack, battles, drift, teams and tournaments are part of one experience. Lap times are linked to each user through SteamID, so in-game activity is reflected in their profile.'
      ),
    },
    {
      icon: KeyRound,
      title: t('Identidad y suscripciones', 'Identity and subscriptions'),
      text: t(
        'Clerk gestiona el acceso web y Stripe las suscripciones. Un jugador puede usar su cuenta para acceder a las funciones de la plataforma.',
        'Clerk handles web sign-in and Stripe handles subscriptions. A player can use their account to access the platform’s features.'
      ),
    },
    {
      icon: Users,
      title: t('Comunidad conectada', 'A connected community'),
      text: t(
        'Convex también comunica datos al bot de Discord, que permite gestionar roles y compartir información del piloto con la comunidad.',
        'Convex also sends data to the Discord bot, which handles roles and shares player information with the community.'
      ),
    },
    {
      icon: Cloud,
      title: t('Servidores bajo demanda', 'On-demand servers'),
      text: t(
        'Desde la plataforma se pueden configurar servidores, levantar sesiones y gestionar los archivos y mods destinados al juego.',
        'Players can configure servers, provision sessions and manage their in-game files and mods directly from the platform.'
      ),
    },
  ]
  const stack = [
    {
      icon: Globe2,
      title: t('Web y UI', 'Web & UI'),
      items: ['Next.js', 'TypeScript', 'shadcn/ui'],
    },
    { icon: Server, title: 'Backend', items: ['Node.js', 'Redis', 'Convex'] },
    {
      icon: Code2,
      title: t('Integración de juego', 'Game integration'),
      items: ['Lua', 'WebSocket', 'UDP', 'SteamID'],
    },
    {
      icon: KeyRound,
      title: t('Cuentas y comunidad', 'Accounts & community'),
      items: ['Clerk', 'Stripe', 'Discord bot'],
    },
    {
      icon: HardDrive,
      title: t('Infraestructura', 'Infrastructure'),
      items: ['VPS', 'Dokploy', 'AssettoHosting', 'S3'],
    },
  ]

  return (
    <div
      lang={lang}
      className="min-h-screen bg-white font-sans text-[#111110] selection:bg-black selection:text-white"
    >
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-black focus:px-4 focus:py-2 focus:text-white"
      >
        {t('Saltar al contenido', 'Skip to content')}
      </a>
      <SiteHeader lang={lang} />
      <main id="contenido">
        <section className={`${container} pb-10 pt-8 md:pb-16 md:pt-12`}>
          <Link
            href={`${home}#trabajo`}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#555] transition-colors hover:text-black"
          >
            <ArrowLeft size={16} aria-hidden="true" /> {t('Todos los proyectos', 'All work')}
          </Link>
          <div className="mt-9 grid items-end gap-7 md:mt-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            <div>
              <Eyebrow>
                {t('Caso de estudio / Producto propio', 'Case study / Independent product')}
              </Eyebrow>
              <h1 className="mt-4 text-[clamp(4rem,10vw,8.5rem)] font-semibold leading-[0.88] tracking-[-0.085em]">
                ProjectD<span className="text-[#e62f49]">.</span>
              </h1>
              <h2 className="mt-5 max-w-3xl text-[clamp(1.7rem,3.6vw,2.9rem)] font-medium leading-[1.1] tracking-[-0.045em]">
                {t(
                  'Una plataforma competitiva para sim racing.',
                  'A competitive platform for sim racing.'
                )}
              </h2>
            </div>
            <div>
              <p className={body}>
                {t(
                  'Diseñé, construí y desplegué ProjectD para conectar el juego de Assetto Corsa con una experiencia online de competición, progreso y comunidad. Es un producto en funcionamiento que integra desarrollo full-stack, sistemas distribuidos e infraestructura.',
                  'I designed, built and deployed ProjectD to connect the Assetto Corsa simulator with an online experience for competition, progression and community. It is a live product combining full-stack development, distributed systems and infrastructure.'
                )}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link href={projectdUrl} className={pill}>
                  {t('Visitar ProjectD', 'Visit ProjectD')}{' '}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
                <a
                  href="#historia"
                  className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold hover:text-[#777]"
                >
                  {t('Leer caso de estudio', 'Read the case study')}{' '}
                  <ArrowDown size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
          <dl className="mt-9 grid grid-cols-2 gap-5 border-y border-black/10 py-5 sm:grid-cols-4 md:mt-12 md:py-7">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs font-medium text-[#777]">{label}</dt>
                <dd className="mt-2 text-sm font-semibold leading-tight md:text-base">{value}</dd>
              </div>
            ))}
          </dl>

          <figure className="relative mt-6 overflow-hidden rounded-[24px] bg-[#171719] p-3 sm:p-6 md:p-10">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#414349] via-[#242529] to-[#101012]" />
            <figcaption className="relative flex items-center justify-between gap-3 pb-3 text-[10px] font-medium uppercase tracking-wide text-white/70 sm:pb-6 sm:text-xs">
              <span>ProjectD / {t('Plataforma web', 'Web platform')}</span>
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#50cd7b]" />
                {t('En producción', 'Live product')}
              </span>
            </figcaption>
            <div className="relative overflow-hidden rounded-[12px] border border-white/15 bg-[#111114] shadow-2xl md:rounded-2xl">
              <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#25262a] px-3 py-2.5 sm:px-4 sm:py-3">
                <span className="h-2 w-2 rounded-full bg-white/25" />
                <span className="h-2 w-2 rounded-full bg-white/25" />
                <span className="h-2 w-2 rounded-full bg-white/25" />
                <span className="mx-auto pr-6 text-[10px] text-white/65 sm:text-[11px]">
                  projectd.space
                </span>
              </div>
              <ProjectDVideo label={t('Project.D en acción', 'Project.D in action')} />
            </div>
          </figure>
          <dl className="mt-5 grid grid-cols-3 divide-x divide-black/10 border-y border-black/10 py-5 sm:py-8">
            {metrics.map((metric, i) => (
              <div
                key={metric.label}
                className={`flex flex-col ${i === 0 ? 'pr-2 md:pr-5' : 'px-2.5 sm:px-6 lg:px-10'}`}
              >
                <dt className="order-2 mt-2 text-[11px] font-medium leading-tight text-[#666] sm:text-sm">
                  {metric.label}
                </dt>
                <dd className="order-1 text-[clamp(1.7rem,5.5vw,4.7rem)] font-semibold leading-none tracking-[-0.07em]">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-[#777]">
            {t('Cifras del proyecto · Diciembre de 2026', 'Project figures · December 2026')}
          </p>
        </section>

        <div
          className={`${container} grid items-start gap-8 pb-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16 lg:pb-20`}
        >
          <aside className="lg:sticky lg:top-24">
            <nav
              aria-label={t('Contenido del caso de estudio', 'Case study contents')}
              className="rounded-2xl border border-black/10 bg-[#f7f7f6] p-4 sm:p-5 lg:border-0 lg:bg-white lg:p-0 lg:pr-5"
            >
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#777] lg:mb-5">
                {t('En esta página', 'On this page')}
              </p>
              <ol className="grid gap-x-2 gap-y-1 sm:grid-cols-2 lg:block lg:space-y-1">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm font-medium text-[#555] transition-colors hover:bg-[#ededeb] hover:text-black"
                    >
                      <span className="font-mono text-[10px] text-[#b33448]">{section.number}</span>
                      {section.label}
                    </a>
                  </li>
                ))}
              </ol>
              <div className="mt-5 hidden border-t border-black/10 pt-5 lg:block">
                <p className="text-xs leading-relaxed text-[#777]">
                  {t(
                    'Un proyecto construido desde el código hasta el servidor.',
                    'A project built from code to server.'
                  )}
                </p>
                <Link
                  href={`${home}#contacto`}
                  className="mt-3 inline-flex items-center gap-2 text-xs font-semibold hover:text-[#e62f49]"
                >
                  {t('Hablemos', 'Let’s talk')} <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </aside>

          <article className="min-w-0">
            <section id="historia" className="scroll-mt-24 pb-12 md:pb-16">
              <Eyebrow>01 / {sections[0].label}</Eyebrow>
              <h2 className={`mt-4 ${largeHeading}`}>
                {t('¿Qué pasa después de cruzar la meta?', 'What happens after the finish line?')}
              </h2>
              <div className={`mt-5 max-w-[760px] space-y-4 ${body}`}>
                <p>
                  {t(
                    'Empecé ProjectD en septiembre de 2025 con una pregunta: ¿cómo convertir una sesión de Assetto Corsa en una experiencia competitiva que continúe fuera del juego? Un servidor permite correr, pero el piloto también necesita comparar tiempos, ver su evolución y encontrar rivales con los que competir.',
                    'I started ProjectD in September 2025 with a question: how could an Assetto Corsa session become a competitive experience that continues outside the game? A server lets people race, but a driver also needs to compare times, follow their progress and find rivals to compete against.'
                  )}
                </p>
                <p>
                  {t(
                    'Mi objetivo fue conectar el simulador, una plataforma web y Discord con la actividad real del piloto. Para conseguirlo tuve que construir tanto la experiencia visible como los sistemas que reciben datos de los servidores y los convierten en información útil.',
                    'My goal was to connect the simulator, a web platform and Discord with each driver’s actual activity. That meant building both the visible experience and the systems that receive server data and turn it into useful information.'
                  )}
                </p>
                <p className="font-semibold text-[#111110]">
                  {t(
                    'ProjectD es mi proyecto de producto e ingeniería de extremo a extremo: desde la interfaz hasta cómo se despliega y opera.',
                    'ProjectD is my end-to-end product and engineering project, from the interface to how it is deployed and operated.'
                  )}
                </p>
              </div>
            </section>

            <section id="construccion" className={sectionClass}>
              <Eyebrow>02 / {sections[1].label}</Eyebrow>
              <h2 className={`mt-4 ${largeHeading}`}>
                {t('De la idea al sistema.', 'From idea to system.')}
              </h2>
              <p className={`mt-5 max-w-[760px] ${body}`}>
                {t(
                  'Estas son las cuatro partes que construí para que el producto funcione como un conjunto, no como herramientas aisladas.',
                  'These are the four parts I built to make the product work as a whole, rather than as disconnected tools.'
                )}
              </p>
              <ol className="mt-8 divide-y divide-black/10 border-t border-black/10">
                {builds.map((build, i) => (
                  <li
                    key={build.title}
                    className="grid gap-3 py-6 sm:grid-cols-[48px_minmax(0,1fr)] sm:gap-5"
                  >
                    <span className="font-mono text-sm font-semibold text-[#b33448]">
                      0{i + 1}.
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                        {build.title}
                      </h3>
                      <p className={`mt-3 ${body}`}>{build.text}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {build.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-full bg-[#f3f3f1] px-3 py-1 text-[11px] font-medium text-[#555]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section id="arquitectura" className={sectionClass}>
              <Eyebrow>03 / {sections[2].label}</Eyebrow>
              <h2 className={`mt-4 ${largeHeading}`}>
                {t('Cómo viajan los datos.', 'How data moves.')}
              </h2>
              <p className={`mt-5 max-w-[760px] ${body}`}>
                {t(
                  'Separé la captura de telemetría del procesamiento central y de su presentación. Los servidores distribuidos tienen su propio agente, mientras que el backend y Convex mantienen un punto común para los datos de la plataforma.',
                  'I separated telemetry capture from central processing and presentation. Distributed servers have their own agent, while the backend and Convex provide a common point for platform data.'
                )}
              </p>

              <figure className="mt-7 rounded-[22px] bg-[#111110] p-4 text-white sm:p-7">
                <figcaption className="mb-6 flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    <Activity size={18} className="text-[#ef6378]" aria-hidden="true" />
                    {t('01 / Telemetría', '01 / Telemetry')}
                  </span>
                  <span className="text-xs text-white/50">
                    {t('Del simulador a la web', 'From simulator to web')}
                  </span>
                </figcaption>
                <ol className="grid gap-2 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-9">
                  {telemetry.map(({ icon: Icon, title, detail, transport }, i) => {
                    // Route the second row right-to-left to keep the six-node flow connected.
                    const position = [
                      '',
                      '',
                      '',
                      'sm:col-start-3 sm:row-start-2',
                      'sm:col-start-2 sm:row-start-2',
                      'sm:col-start-1 sm:row-start-2',
                    ][i]
                    return (
                      <li key={title} className={`relative flex flex-col gap-2 ${position}`}>
                        <div className="flex flex-1 items-start gap-3 rounded-xl border border-white/15 bg-[#242425] p-4 sm:flex-col sm:gap-3">
                          <span className="flex items-center justify-between gap-3 text-white/70 sm:w-full">
                            <Icon size={21} strokeWidth={1.6} aria-hidden="true" />
                            <span className="font-mono text-xs text-[#ef8796]">0{i + 1}</span>
                          </span>
                          <div>
                            <h3 className="text-sm font-semibold text-white">{title}</h3>
                            <p className="mt-1 text-xs leading-relaxed text-white/65">{detail}</p>
                            {transport && (
                              <p className="mt-3 hidden text-[10px] font-medium text-[#ef8796] sm:block">
                                {t('Envía:', 'Via:')} {transport}
                              </p>
                            )}
                          </div>
                        </div>
                        {transport && (
                          <>
                            <span className="flex items-center gap-1 self-center py-0.5 text-[10px] font-medium text-[#ef8796] sm:hidden">
                              <ArrowDown size={13} aria-hidden="true" />
                              {transport}
                            </span>
                            {i < 2 && (
                              <ArrowRight
                                size={19}
                                className="absolute -right-[26px] top-1/2 hidden -translate-y-1/2 text-[#ef8796] sm:block"
                                aria-hidden="true"
                              />
                            )}
                            {i === 2 && (
                              <ArrowDown
                                size={19}
                                className="absolute -bottom-[28px] left-1/2 hidden -translate-x-1/2 text-[#ef8796] sm:block"
                                aria-hidden="true"
                              />
                            )}
                            {i > 2 && (
                              <ArrowLeft
                                size={19}
                                className="absolute -left-[26px] top-1/2 hidden -translate-y-1/2 text-[#ef8796] sm:block"
                                aria-hidden="true"
                              />
                            )}
                          </>
                        )}
                      </li>
                    )
                  })}
                </ol>
                <p className="mt-5 text-xs leading-relaxed text-white/55">
                  {t(
                    'Flujo: Assetto Corsa → agente edge → Redis → backend central → Convex → aplicación web.',
                    'Flow: Assetto Corsa → edge agent → Redis → central backend → Convex → web application.'
                  )}
                </p>
                <div className="mt-6 border-t border-white/15 pt-5">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#ef8796]">
                    <Gamepad2 size={16} aria-hidden="true" />
                    {t('Canal dentro del juego', 'In-game channel')}
                  </p>
                  <p className="mt-3 text-base font-semibold">
                    HUD Lua ↔ WebSocket ↔ Node.js edge ↔ {t('Backend', 'Backend')}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    {t(
                      'El HUD muestra los datos disponibles y ejecuta la lógica de competición. No sustituye a la telemetría que envía el servidor dedicado.',
                      'The HUD displays available data and runs competition logic. It does not replace telemetry from the dedicated game server.'
                    )}
                  </p>
                </div>
              </figure>

              <figure className="mt-4 rounded-[22px] border border-black/10 bg-[#f6f6f5] p-4 sm:p-7">
                <figcaption className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    <Server size={18} className="text-[#b33448]" aria-hidden="true" />
                    {t('02 / Hosting', '02 / Hosting')}
                  </span>
                  <span className="text-xs text-[#777]">
                    {t('De la web al servidor', 'From web to server')}
                  </span>
                </figcaption>
                <div className="mt-5 grid items-center gap-2 text-center sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
                  <div className="rounded-xl border border-black/10 bg-white p-3 text-sm font-semibold">
                    {t('Web', 'Web')}
                  </div>
                  <ArrowRight
                    size={18}
                    className="hidden text-[#b33448] sm:block"
                    aria-hidden="true"
                  />
                  <ArrowDown
                    size={18}
                    className="mx-auto text-[#b33448] sm:hidden"
                    aria-hidden="true"
                  />
                  <div className="rounded-xl border border-black/10 bg-white p-3 text-sm font-semibold">
                    {t('Backend central', 'Central backend')}
                  </div>
                  <ArrowRight
                    size={18}
                    className="hidden text-[#b33448] sm:block"
                    aria-hidden="true"
                  />
                  <ArrowDown
                    size={18}
                    className="mx-auto text-[#b33448] sm:hidden"
                    aria-hidden="true"
                  />
                  <div className="rounded-xl bg-[#111110] p-3 text-sm font-semibold text-white">
                    Edge / VPS
                  </div>
                </div>
                <div className="mt-5 grid gap-2 sm:grid-cols-2">
                  <div className="rounded-xl bg-white p-4">
                    <p className="flex items-center gap-2 text-sm font-semibold">
                      <HardDrive size={17} aria-hidden="true" />
                      S3 / Object storage
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#555]">
                      {t(
                        'Almacena los mods que suben los usuarios y permite distribuirlos a los distintos VPS.',
                        'Stores user-uploaded mods and allows distribution across the VPS fleet.'
                      )}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-4">
                    <p className="flex items-center gap-2 text-sm font-semibold">
                      <Cloud size={17} aria-hidden="true" />
                      Dokploy / VPS
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#555]">
                      {t(
                        'Despliegue de servicios principales en mi propia infraestructura; servidores de juego con AssettoHosting.',
                        'Deployment of core services on my own infrastructure; game servers use AssettoHosting.'
                      )}
                    </p>
                  </div>
                </div>
              </figure>
              <div className="mt-7">
                <h3 className="text-xl font-semibold tracking-tight">
                  {t('Identidad y comunidad', 'Identity and community')}
                </h3>
                <p className={`mt-3 ${body}`}>
                  {t(
                    'Clerk permite identificar al usuario en la web. SteamID vincula sus tiempos de Assetto Corsa con el perfil de ProjectD. Convex distribuye datos a la web y al bot de Discord para gestionar roles e información del jugador.',
                    'Clerk identifies the user on the website. SteamID connects their Assetto Corsa times to their ProjectD profile. Convex distributes data to the website and the Discord bot for roles and player information.'
                  )}
                </p>
              </div>
            </section>

            <section id="producto" className={sectionClass}>
              <Eyebrow>04 / {sections[3].label}</Eyebrow>
              <h2 className={`mt-4 ${largeHeading}`}>
                {t('Lo que puede hacer un piloto.', 'What a driver can do.')}
              </h2>
              <p className={`mt-5 max-w-[760px] ${body}`}>
                {t(
                  'La arquitectura tiene un propósito práctico: que competir, seguir el progreso y organizar nuevas carreras resulte una experiencia conectada.',
                  'The architecture serves a practical purpose: making competition, tracking progress and organizing new races one connected experience.'
                )}
              </p>
              <div className="mt-7 grid gap-x-7 gap-y-5 sm:grid-cols-2">
                {features.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="border-t border-black/10 pt-5">
                    <Icon
                      size={23}
                      strokeWidth={1.6}
                      className="text-[#b33448]"
                      aria-hidden="true"
                    />
                    <h3 className="mt-4 text-lg font-semibold tracking-tight">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#555]">{text}</p>
                  </div>
                ))}
              </div>
              <figure className="mt-8">
                <div className="overflow-hidden rounded-[22px] bg-gradient-to-br from-[#242833] via-[#13151d] to-[#090a0d] p-5 text-white sm:p-8">
                  <div className="flex items-center justify-between border-b border-white/15 pb-4 text-xs font-semibold uppercase tracking-widest">
                    <span>ProjectD / HUD</span>
                    <span className="text-white/70">Assetto Corsa</span>
                  </div>
                  <Image
                    src="/projectd-battle.png"
                    alt={t(
                      'Marcador de una batalla entre dos pilotos',
                      'Head-to-head battle scoreboard'
                    )}
                    width={800}
                    height={267}
                    sizes="(min-width:1024px) 540px, 85vw"
                    className="mx-auto mt-5 h-auto w-full max-w-[540px]"
                  />
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Image
                      src="/projectd-timer.png"
                      alt={t(
                        'Cronómetro e indicadores de penalización',
                        'Run timer and strike indicators'
                      )}
                      width={1000}
                      height={563}
                      sizes="(min-width:640px) 340px, 85vw"
                      className="h-auto w-full"
                    />
                    <Image
                      src="/projectd-drift.png"
                      alt={t(
                        'Puntuación, multiplicador y ángulo de derrape',
                        'Drift score, multiplier and angle'
                      )}
                      width={1000}
                      height={563}
                      sizes="(min-width:640px) 340px, 85vw"
                      className="h-auto w-full"
                    />
                  </div>
                </div>
                <figcaption className="mt-3 text-sm text-neutral-600">
                  {t(
                    'Dentro del juego, el piloto puede seguir el duelo, comprobar su tiempo y ver cómo cambia su puntuación de drift.',
                    'Drivers can track a duel, check their time and follow their drift score without leaving the game.'
                  )}
                </figcaption>
              </figure>
            </section>

            <section id="tecnologias" className={sectionClass}>
              <Eyebrow>05 / {sections[4].label}</Eyebrow>
              <h2 className={`mt-4 ${largeHeading}`}>
                {t('El stack, por responsabilidad.', 'The stack, by responsibility.')}
              </h2>
              <div className="mt-6 divide-y divide-black/10 border-y border-black/10">
                {stack.map(({ icon: Icon, title, items }) => (
                  <div
                    key={title}
                    className="grid gap-3 py-4 sm:grid-cols-[200px_minmax(0,1fr)] sm:items-center"
                  >
                    <p className="flex items-center gap-3 text-sm font-semibold">
                      <Icon
                        size={19}
                        strokeWidth={1.6}
                        className="text-[#777]"
                        aria-hidden="true"
                      />
                      {title}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-[#f2f2f0] px-3 py-1.5 text-xs font-medium"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="impacto" className={sectionClass}>
              <Eyebrow>06 / {sections[5].label}</Eyebrow>
              <h2 className={`mt-4 ${largeHeading}`}>
                {t('Una idea convertida en producto real.', 'An idea turned into a real product.')}
              </h2>
              <p className={`mt-5 max-w-[760px] ${body}`}>
                {t(
                  'En diciembre de 2026, ProjectD cuenta con 2.000 usuarios registrados, 70 usuarios activos y una comunidad de 1.600 miembros en Discord. Lo que comenzó en septiembre de 2025 es hoy un producto en funcionamiento que sigo desarrollando y operando.',
                  'As of December 2026, ProjectD has 2,000 registered users, 70 active users and a Discord community of 1,600 members. What began in September 2025 is now a live product that I continue to develop and operate.'
                )}
              </p>
              <p className="mt-4 text-base font-semibold leading-relaxed text-[#111110] sm:text-lg">
                {t(
                  'Esta experiencia me ha permitido trabajar en las distintas capas de un producto: diseño, desarrollo web, integración en tiempo real, automatización, pagos e infraestructura.',
                  'This experience has let me work across the different layers of a product: design, web development, real-time integration, automation, payments and infrastructure.'
                )}
              </p>
              <Link href={projectdUrl} className={`${pill} mt-7`}>
                {t('Explorar ProjectD', 'Explore ProjectD')}{' '}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </section>
          </article>
        </div>

        <section className="bg-[#111110] text-white">
          <div
            className={`${container} grid items-end gap-8 py-16 lg:grid-cols-[1.5fr_auto] lg:py-24`}
          >
            <div>
              <Eyebrow dark>
                {t('¿Tienes un proyecto en mente?', 'Have a project in mind?')}
              </Eyebrow>
              <h2 className={`mt-5 max-w-3xl ${largeHeading}`}>
                {t('Construyamos la siguiente idea.', 'Let’s build the next idea.')}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/65">
                {t(
                  'Si necesitas una plataforma, un SaaS o una integración a medida, hablemos de cómo llevarla del concepto a producción.',
                  'If you need a platform, SaaS product or custom integration, let’s talk about getting it from concept to production.'
                )}
              </p>
            </div>
            <Link
              href={`${home}#contacto`}
              className="inline-flex w-fit items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-[#e2e2e2]"
            >
              {t('Cuéntame tu proyecto', 'Tell me about your project')}{' '}
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <footer
            className={`${container} flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-7 text-sm text-white/65`}
          >
            <Link
              href={home}
              className="flex items-center gap-2 text-xl font-semibold tracking-tight text-white"
            >
              <Image
                src="/codeporx-mark.png"
                alt=""
                width={30}
                height={23}
                className="h-auto w-[30px]"
              />{' '}
              codeporx.
            </Link>
            <Link
              href={`${home}#trabajo`}
              className="inline-flex items-center gap-2 hover:text-white"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              {t('Todos los proyectos', 'All work')}
            </Link>
          </footer>
        </section>
      </main>
    </div>
  )
}
