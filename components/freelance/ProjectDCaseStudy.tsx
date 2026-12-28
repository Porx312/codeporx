import type { Metadata } from 'next'
import Image from 'next/image'
import Link from '@/components/Link'
import SiteHeader from '@/components/freelance/SiteHeader'
import { projectdUrl } from '@/data/freelance'
import {
  Activity,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Box,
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
  Wallet,
} from 'lucide-react'

const description =
  'Cómo construí ProjectD: una plataforma competitiva para Assetto Corsa con telemetría en tiempo real, infraestructura distribuida y una comunidad de más de mil miembros en Discord.'

export const metadata: Metadata = {
  title: 'ProjectD — Caso de estudio',
  description,
  alternates: { canonical: '/proyectos/projectd' },
  openGraph: {
    title: 'ProjectD — Del simulador a una plataforma competitiva',
    description,
    url: '/proyectos/projectd',
    images: [{ url: '/projectd2.png', alt: 'Interfaz de ProjectD' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ProjectD — Caso de estudio',
    description,
    images: ['/projectd2.png'],
  },
}

const metrics = [
  { value: '2.000', label: 'Usuarios registrados' },
  { value: '70', label: 'Usuarios activos' },
  { value: '1.600', label: 'Miembros en Discord' },
]

const capabilities = [
  {
    icon: Trophy,
    title: 'Competición',
    text: 'Clasificaciones de tiempos, batallas, drift, equipos y torneos. La actividad dentro del juego tiene continuidad en el perfil del piloto.',
  },
  {
    icon: Gamepad2,
    title: 'Experiencia in-game',
    text: 'HUD en Lua con perfil y datos en tiempo real. También ejecuta la lógica de drift y batallas, o funciona como juez durante las carreras.',
  },
  {
    icon: Server,
    title: 'Hosting a demanda',
    text: 'Los usuarios pueden levantar servidores desde la web, configurar sus sesiones y subir sus propios archivos o mods.',
  },
  {
    icon: Users,
    title: 'Identidad y comunidad',
    text: 'Clerk gestiona el acceso web; SteamID permite asociar los tiempos del simulador al piloto. Convex conecta el producto con el bot de Discord.',
  },
]

const telemetry = [
  {
    icon: Gamepad2,
    title: 'Assetto Corsa',
    detail: 'Servidor dedicado',
    sub: 'Telemetría del simulador',
  },
  {
    icon: Network,
    title: 'Edge Node.js',
    detail: 'Agente en cada VPS',
    sub: 'Recibe telemetría vía UDP',
  },
  {
    icon: Database,
    title: 'Redis',
    detail: 'Transporte de eventos',
    sub: 'Telemetría hacia el backend',
  },
  {
    icon: Server,
    title: 'Backend central',
    detail: 'Procesamiento y distribución',
    sub: 'Consolida eventos de los agentes',
  },
  {
    icon: Layers3,
    title: 'Convex',
    detail: 'Datos reactivos',
    sub: 'Difunde cambios a la aplicación',
  },
  {
    icon: Globe2,
    title: 'Next.js',
    detail: 'Web y rankings',
    sub: 'Actualiza la experiencia del piloto',
  },
]

const stack = [
  { icon: Globe2, title: 'Frontend', items: ['Next.js', 'TypeScript', 'shadcn/ui'] },
  { icon: Server, title: 'Backend distribuido', items: ['Node.js', 'Redis', 'Convex'] },
  { icon: Code2, title: 'Integración con el juego', items: ['Lua', 'WebSocket', 'SteamID'] },
  { icon: KeyRound, title: 'Producto y cuentas', items: ['Clerk', 'Stripe', 'Discord'] },
  { icon: Cloud, title: 'Infraestructura', items: ['Dokploy', 'VPS', 'AssettoHosting', 'S3'] },
]

const container = 'mx-auto max-w-[1376px] px-5 sm:px-8 lg:px-12'
const heading = 'text-[clamp(2.35rem,5vw,4.7rem)] font-semibold leading-[0.98] tracking-[-0.065em]'

function Label({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p
      className={`flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] ${dark ? 'text-white/65' : 'text-[#666]'}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#e62f49]" aria-hidden="true" />
      {children}
    </p>
  )
}

export default function ProjectDCaseStudy() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#111110] selection:bg-black selection:text-white">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-black focus:px-4 focus:py-2 focus:text-white"
      >
        Saltar al contenido
      </a>
      <SiteHeader />
      <main id="contenido">
        <section className={`${container} pb-14 pt-10 md:pb-20 md:pt-14`}>
          <Link
            href="/#trabajo"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#555] hover:text-black"
          >
            <ArrowLeft size={16} aria-hidden="true" /> Volver a proyectos
          </Link>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <Label>01 / Caso de estudio · Producto propio</Label>
            <span className="rounded-full border border-black/10 px-3 py-1.5 text-xs font-medium text-[#555]">
              En desarrollo desde sept. 2025
            </span>
          </div>
          <div className="mt-5 grid items-end gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
            <div>
              <h1 className="text-[clamp(3.8rem,10vw,9rem)] font-semibold leading-[0.87] tracking-[-0.09em]">
                ProjectD<span className="text-[#e62f49]">.</span>
              </h1>
              <p className="mt-4 max-w-3xl text-[clamp(1.7rem,3.8vw,3rem)] font-semibold leading-tight tracking-[-0.055em]">
                Del simulador a una plataforma competitiva.
              </p>
            </div>
            <div>
              <p className="max-w-md leading-relaxed text-[#555] md:text-lg">
                Diseñé y construí un ecosistema de sim racing que conecta servidores de Assetto
                Corsa, pilotos y comunidad en una sola experiencia.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={projectdUrl}
                  className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-[#333]"
                >
                  Visitar plataforma <ArrowUpRight size={16} />
                </Link>
                <a
                  href="#arquitectura"
                  className="inline-flex items-center gap-2 rounded-full border border-black/15 px-5 py-3 text-sm font-semibold hover:bg-[#f4f4f4]"
                >
                  Ver arquitectura <ArrowDown size={16} />
                </a>
              </div>
            </div>
          </div>
          <div className="relative mt-9 overflow-hidden rounded-[26px] bg-[#161719] p-4 sm:p-8 lg:p-12">
            <div className="absolute inset-0 bg-gradient-to-br from-[#3e4148] via-[#222326] to-[#0e0e10]" />
            <div className="relative flex items-center justify-between gap-3 pb-5 text-xs text-white/70">
              <span className="font-semibold uppercase tracking-wider">
                ProjectD / Plataforma web
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#42d77d]" /> En producción
              </span>
            </div>
            <div className="relative overflow-hidden rounded-xl border border-white/15 bg-[#111114] shadow-2xl md:rounded-2xl">
              <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#25262a] px-4 py-3">
                <span className="h-2 w-2 rounded-full bg-white/30" />
                <span className="h-2 w-2 rounded-full bg-white/30" />
                <span className="h-2 w-2 rounded-full bg-white/30" />
                <span className="mx-auto pr-6 text-[11px] text-white/65">projectd.space</span>
              </div>
              <Image
                src="/projectd2.png"
                alt="Captura real de la plataforma ProjectD con su interfaz de circuitos"
                width={1904}
                height={922}
                priority
                sizes="100vw"
                className="h-auto w-full"
              />
            </div>
          </div>
          <div className="mt-5 grid grid-cols-3 divide-x divide-black/10 border-y border-black/10 py-6 md:py-9">
            {metrics.map((metric, i) => (
              <div
                key={metric.label}
                className={i === 0 ? 'pr-2 sm:pr-5' : 'px-2.5 sm:px-6 lg:px-10'}
              >
                <p className="text-[clamp(1.7rem,6vw,5rem)] font-semibold leading-none tracking-[-0.07em]">
                  {metric.value}
                </p>
                <p className="mt-2 text-[11px] font-medium leading-tight text-[#666] sm:text-sm">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-[#666]">Cifras del proyecto · Diciembre de 2026</p>
        </section>

        <section className={`${container} pb-16 lg:pb-24`}>
          <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <div>
              <Label>02 / El reto</Label>
              <h2 className={`mt-4 ${heading}`}>Una carrera no termina al cruzar la meta.</h2>
            </div>
            <div className="space-y-4 text-base leading-relaxed text-[#555] md:text-lg">
              <p>
                Un servidor de juego permite competir, pero por sí solo no ofrece una experiencia
                persistente: los pilotos necesitan ver su progreso, comparar tiempos, formar equipos
                y volver a competir.
              </p>
              <p>
                Desde septiembre de 2025 he trabajado en una plataforma propia que vincula la sesión
                dentro de Assetto Corsa con la web, automatiza la recepción de datos y permite
                operar servidores distribuidos desde un mismo producto.
              </p>
              <p className="font-semibold text-[#111110]">
                Mi trabajo abarca diseño de producto, frontend, backend, integración con el
                simulador e infraestructura.
              </p>
            </div>
          </div>
          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-[22px] border border-black/10 bg-[#f7f7f7] p-6"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-black text-white">
                  <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <h3 className="mt-8 text-xl font-semibold tracking-tight">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#555]">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="arquitectura" className="scroll-mt-24 bg-[#111110] py-16 text-white lg:py-24">
          <div className={container}>
            <div className="grid items-end gap-6 lg:grid-cols-[1.25fr_1fr]">
              <div>
                <Label dark>03 / Ingeniería de sistemas</Label>
                <h2 className={`mt-4 ${heading}`}>De cada servidor a una sola experiencia.</h2>
              </div>
              <p className="max-w-md leading-relaxed text-white/65">
                Separé la captura de datos, el procesamiento central y la capa de producto. Cada VPS
                cuenta con su propio agente para conectar los servidores con el resto del sistema.
              </p>
            </div>
            <figure className="mt-9 rounded-[24px] border border-white/15 bg-[#1a1a1b] p-4 sm:p-7 lg:p-9">
              <figcaption className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-sm font-semibold">
                  <Activity size={17} className="text-[#ef6378]" aria-hidden="true" /> Flujo de
                  telemetría
                </span>
                <span className="text-xs text-white/55">Del juego a la web</span>
              </figcaption>
              <ol className="grid gap-2 md:grid-cols-3 lg:grid-cols-6">
                {telemetry.map(({ icon: Icon, title, detail, sub }, i) => (
                  <li key={title} className="relative flex flex-col gap-2">
                    <div className="flex h-full flex-col rounded-[16px] border border-white/15 bg-[#242425] p-4">
                      <div className="flex items-center justify-between gap-1 text-white/60">
                        <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                        <span className="font-mono text-[10px]">0{i + 1}</span>
                      </div>
                      <h3 className="mt-5 text-sm font-semibold">{title}</h3>
                      <p className="mt-2 text-[11px] font-medium text-white/80">{detail}</p>
                      <p className="mt-2 text-xs leading-relaxed text-white/60">{sub}</p>
                    </div>
                    {i < telemetry.length - 1 && (
                      <ArrowDown
                        size={16}
                        className="mx-auto text-[#ef6378] md:hidden"
                        aria-hidden="true"
                      />
                    )}
                    {i < telemetry.length - 1 && (
                      <ArrowRight
                        size={13}
                        className="absolute -right-[11px] top-12 z-10 hidden text-[#ef6378] lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </li>
                ))}
              </ol>
              <div className="mt-6 grid gap-3 lg:grid-cols-2">
                <div className="rounded-[16px] border border-white/15 p-5">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#ef8796]">
                    <Gamepad2 size={16} /> Canal in-game
                  </p>
                  <p className="mt-3 font-semibold">HUD Lua ↔ Edge ↔ Backend</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    El HUD se comunica con el agente Node.js del VPS usando WebSocket. Muestra datos
                    al piloto y ejecuta la lógica de drift, batallas y juez; no sustituye la
                    telemetría del servidor.
                  </p>
                </div>
                <div className="rounded-[16px] border border-white/15 p-5">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#ef8796]">
                    <Users size={16} /> Datos y comunidad
                  </p>
                  <p className="mt-3 font-semibold">Convex → Web + Bot Discord</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    Los datos se reflejan en la web y el bot recibe información para gestionar roles
                    y mostrar datos del usuario. SteamID permite vincular la actividad del juego al
                    perfil.
                  </p>
                </div>
              </div>
            </figure>
          </div>
        </section>

        <section className={`${container} py-16 lg:py-24`}>
          <div className="grid gap-7 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
            <div>
              <Label>04 / Infraestructura y operaciones</Label>
              <h2 className={`mt-4 ${heading}`}>Hosting bajo demanda.</h2>
            </div>
            <p className="max-w-md leading-relaxed text-[#555]">
              La web no es solo una interfaz de resultados. Está conectada directamente al backend
              para que los usuarios puedan controlar servidores y gestionar sus propios mods.
            </p>
          </div>
          <div className="mt-8 rounded-[26px] border border-black/10 bg-[#f5f5f4] p-5 sm:p-8 lg:p-10">
            <div className="grid items-stretch gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
              {[
                { icon: Globe2, title: 'Web', text: 'Crear servidores y configurar sesiones.' },
                {
                  icon: Server,
                  title: 'Backend central',
                  text: 'Coordina las solicitudes y los agentes.',
                },
                {
                  icon: Box,
                  title: 'VPS / Edge',
                  text: 'Gestiona la operación de los servidores de AssettoHosting.',
                },
              ].map(({ icon: Icon, title, text }, i) => (
                <div key={title} className="contents">
                  {i > 0 && (
                    <span className="grid place-items-center text-[#777]">
                      <ArrowRight size={22} className="hidden lg:block" />
                      <ArrowDown size={22} className="lg:hidden" />
                    </span>
                  )}
                  <article className="rounded-2xl border border-black/10 bg-white p-5">
                    <Icon size={24} strokeWidth={1.6} />
                    <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#555]">{text}</p>
                  </article>
                </div>
              ))}
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-[#111110] p-5 text-white">
                <HardDrive size={24} strokeWidth={1.6} />
                <h3 className="mt-4 font-semibold">Object storage / S3</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  Los archivos y mods que suben los usuarios se almacenan en S3 para distribuirlos
                  entre los distintos VPS.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-5">
                <Cloud size={24} strokeWidth={1.6} />
                <h3 className="mt-4 font-semibold">Dokploy · VPS propio</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#555]">
                  Despliego y opero los servicios principales de la plataforma en mi propia
                  infraestructura, mediante Dokploy.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-black/10 bg-[#f5f5f4] py-16 lg:py-24">
          <div className={container}>
            <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
              <div>
                <Label>05 / Producto en funcionamiento</Label>
                <h2 className={`mt-4 ${heading}`}>Un ecosistema, no solo una web.</h2>
                <p className="mt-5 max-w-md leading-relaxed text-[#555]">
                  La experiencia incluye cuentas con Clerk, pagos con Stripe, perfiles, rankings,
                  equipos, torneos y una comunidad conectada al juego a través de Discord.
                </p>
                <p className="mt-4 max-w-md leading-relaxed text-[#555]">
                  El resultado es un producto activo con usuarios reales, construido y mantenido
                  desde el código hasta el servidor.
                </p>
                <div className="mt-6 flex items-start gap-3">
                  <Wallet size={21} className="shrink-0" />
                  <span className="text-sm font-medium">
                    Suscripciones y funcionalidades de pago integradas con Stripe.
                  </span>
                </div>
              </div>
              <Image
                src="/projectd1.png"
                alt="Captura real de la biblioteca de circuitos de ProjectD"
                width={1904}
                height={922}
                sizes="(min-width:1024px) 55vw, 100vw"
                className="w-full rounded-[19px] border border-black/10 shadow-xl"
              />
            </div>
          </div>
        </section>

        <section className={`${container} py-16 lg:py-24`}>
          <Label>06 / Stack tecnológico</Label>
          <h2 className={`mt-4 ${heading}`}>Tecnologías al servicio del producto.</h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {stack.map(({ icon: Icon, title, items }) => (
              <article key={title} className="rounded-[20px] border border-black/10 p-5">
                <Icon size={22} strokeWidth={1.6} />
                <h3 className="mt-5 text-sm font-semibold">{title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-[#f2f2f2] px-2.5 py-1.5 text-xs font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="bg-[#111110] text-white">
          <div
            className={`${container} flex flex-wrap items-end justify-between gap-8 py-16 lg:py-24`}
          >
            <div>
              <Label dark>Construyamos algo juntos</Label>
              <h2 className={`mt-4 max-w-3xl ${heading}`}>De una idea a un producto real.</h2>
              <p className="mt-5 max-w-md leading-relaxed text-white/65">
                ¿Necesitas una plataforma, un SaaS o una integración a medida? Hablemos de lo que
                quieres crear.
              </p>
            </div>
            <Link
              href="/#contacto"
              className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black hover:bg-[#e2e2e2]"
            >
              Cuéntame tu proyecto <ArrowUpRight size={17} />
            </Link>
          </div>
          <footer
            className={`${container} flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-7 text-sm text-white/65`}
          >
            <Link
              href="/"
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
            <Link href="/#trabajo" className="inline-flex items-center gap-2 hover:text-white">
              <ArrowLeft size={15} /> Todos los proyectos
            </Link>
          </footer>
        </section>
      </main>
    </div>
  )
}
