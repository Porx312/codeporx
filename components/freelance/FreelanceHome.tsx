import Image from 'next/image'
import Link from '@/components/Link'
import siteMetadata from '@/data/siteMetadata'
import HireForm from '@/components/freelance/HireForm'
import SiteHeader from '@/components/freelance/SiteHeader'
import {
  aiTools,
  githubUrl,
  otherWork,
  processSteps,
  projectdPoints,
  projectdUrl,
  services,
  stackGroups,
  threadsUrl,
  writing,
} from '@/data/freelance'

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
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Barcelona',
        addressCountry: 'ES',
      },
      sameAs: [githubUrl, threadsUrl],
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
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Barcelona',
        addressCountry: 'ES',
      },
      founder: { '@id': `${siteMetadata.siteUrl}/#porx` },
    },
  ],
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#6d675d]">{children}</p>
  )
}

export default function FreelanceHome() {
  return (
    <div className="bg-[#f3efe6] text-[#161513]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-[#161513] focus:px-4 focus:py-2 focus:text-[#f3efe6]"
      >
        Saltar al contenido
      </a>

      <SiteHeader />

      <main id="contenido">
        <section id="inicio" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 pb-20 pt-16 md:px-8 md:pb-28 md:pt-24">
            <Eyebrow>Freelance · webs, campañas y producto</Eyebrow>
            <h1 className="mt-6 max-w-5xl font-serif text-[clamp(2.7rem,7vw,5.6rem)] leading-[0.98] tracking-[-0.03em]">
              Construyo la web, las campañas y el sistema que convierten{' '}
              <em className="font-normal">visitas en clientes.</em>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#4f4a43] md:text-xl">
              Una sola persona para la landing, el producto, Meta Ads, el SEO, el embudo y el
              servidor. Unos cinco años programando, de forma autodidacta.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/#contacto"
                className="inline-flex items-center justify-center bg-[#161513] px-6 py-4 text-sm font-medium tracking-wide text-[#f3efe6] hover:opacity-90"
              >
                Contratar a Porx
              </Link>
              <Link
                href="/#servicios"
                className="inline-flex items-center justify-center border border-[#161513] px-6 py-4 text-sm font-medium tracking-wide hover:bg-[#161513] hover:text-[#f3efe6]"
              >
                Ver servicios
              </Link>
            </div>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-[#5e584f]">
              Puedes encargarme una pieza —una landing, una campaña, un bot— o el recorrido
              completo: página, tráfico, embudo y servidor.
            </p>

            <dl className="mt-16 grid border-y border-[#ddd6c8] sm:grid-cols-2 lg:grid-cols-4">
              {[
                ['Experiencia', 'Unos cinco años'],
                ['Formación', 'Autodidacta'],
                ['Producto en producción', 'ProjectD'],
                ['Desde', 'Barcelona'],
              ].map(([term, detail]) => (
                <div
                  key={term}
                  className="border-[#ddd6c8] px-0 py-6 sm:px-5 sm:first:pl-0 lg:border-l lg:first:border-l-0"
                >
                  <dt className="text-xs uppercase tracking-[0.18em] text-[#6d675d]">{term}</dt>
                  <dd className="mt-2 font-serif text-2xl">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="servicios" className="scroll-mt-24 border-t border-[#ddd6c8]">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <Eyebrow>Servicios</Eyebrow>
            <div className="mt-6 grid gap-8 md:grid-cols-12">
              <h2 className="font-serif text-4xl leading-tight tracking-tight md:col-span-7 md:text-6xl">
                Qué puedo hacer por ti.
              </h2>
              <p className="text-lg leading-relaxed text-[#4f4a43] md:col-span-5 md:pt-3">
                Elige una pieza o el sistema completo. Cada encargo se acuerda por escrito: qué
                entra, qué no entra y cómo se entrega.
              </p>
            </div>

            <div className="mt-14 divide-y divide-[#ddd6c8] border-y border-[#ddd6c8]">
              {services.map((service) => (
                <article
                  key={service.id}
                  className="grid gap-4 py-10 md:grid-cols-12 md:gap-8 md:py-14"
                >
                  <p className="font-serif text-xl text-[#6d675d] md:col-span-1">
                    {service.number}
                  </p>
                  <h3 className="font-serif text-3xl tracking-tight md:col-span-4 md:text-4xl">
                    {service.title}
                  </h3>
                  <div className="space-y-4 md:col-span-7">
                    <p className="text-lg leading-relaxed">{service.summary}</p>
                    <p className="leading-relaxed text-[#4f4a43]">{service.detail}</p>
                    <p className="text-sm leading-relaxed text-[#5e584f]">
                      <span className="mr-2 text-xs uppercase tracking-[0.18em] text-[#6d675d]">
                        Para quién
                      </span>
                      {service.forWhom}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="trabajo" className="scroll-mt-24 border-t border-[#ddd6c8]">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <Eyebrow>Trabajo seleccionado</Eyebrow>
            <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-tight tracking-tight md:text-6xl">
              Hecho y publicado.
            </h2>

            <article className="mt-14 grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="relative aspect-[16/10] overflow-hidden border border-[#ddd6c8] bg-[#e7e1d4]">
                <Image
                  src="/projectd1.png"
                  alt="Biblioteca de circuitos de ProjectD: búsqueda y listado de trazados de la comunidad"
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#6d675d]">
                  Plataforma de sim racing
                </p>
                <h3 className="mt-3 font-serif text-4xl tracking-tight md:text-5xl">ProjectD</h3>
                <p className="mt-6 text-lg leading-relaxed text-[#4f4a43]">
                  Una plataforma completa, construida de punta a punta. En{' '}
                  <Link
                    href={projectdUrl}
                    className="underline decoration-[#c9c1b2] underline-offset-4"
                  >
                    projectd.space
                  </Link>{' '}
                  la comunidad comparte circuitos, compite y analiza trazadas. El producto, la
                  comunidad y el servidor son parte del mismo encargo.
                </p>
                <ul className="mt-8 space-y-3">
                  {projectdPoints.map((point) => (
                    <li key={point} className="border-t border-[#ddd6c8] pt-3 text-[#3d3933]">
                      {point}
                    </li>
                  ))}
                </ul>
                <Link
                  href={projectdUrl}
                  className="mt-8 inline-flex text-sm font-medium underline decoration-[#161513] underline-offset-4"
                >
                  Ver ProjectD
                </Link>
              </div>
            </article>

            <div className="mt-16 grid gap-6 lg:grid-cols-2">
              <aside className="border border-dashed border-[#c9c1b2] p-6 md:p-8">
                <p className="text-xs font-medium uppercase tracking-[0.18em]">TODO</p>
                <h3 className="mt-3 font-serif text-3xl">Ejemplo de landing vendida</h3>
                <p className="mt-4 leading-relaxed text-[#4f4a43]">
                  He vendido landing pages. Falta un ejemplo público: URL, sector y una captura. No
                  hace falta el nombre del cliente si no quieres publicarlo.
                </p>
              </aside>
              <aside className="border border-dashed border-[#c9c1b2] p-6 md:p-8">
                <p className="text-xs font-medium uppercase tracking-[0.18em]">TODO</p>
                <h3 className="mt-3 font-serif text-3xl">Caso de Meta Ads o de producto</h3>
                <p className="mt-4 leading-relaxed text-[#4f4a43]">
                  He gestionado campañas y he construido productos además de ProjectD. Si quieres
                  enseñar un resultado, añade el caso aquí. Sin cifras ni nombres que no estén
                  confirmados.
                </p>
              </aside>
            </div>

            <div className="mt-16">
              <h3 className="font-serif text-3xl">También he hecho</h3>
              <ul className="mt-6 grid gap-x-12 gap-y-3 md:grid-cols-2">
                {otherWork.map((item) => (
                  <li key={item} className="border-t border-[#ddd6c8] py-3 leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-16">
              <h3 className="font-serif text-3xl">Escrito y publicado</h3>
              <p className="mt-4 max-w-2xl leading-relaxed text-[#4f4a43]">
                En el blog hay guías propias sobre los mismos temas que ofrezco. Documentan el
                criterio con el que trabajo.
              </p>
              <ul className="mt-6 space-y-3">
                {writing.map((post) => (
                  <li key={post.href}>
                    <Link
                      href={post.href}
                      className="underline decoration-[#c9c1b2] underline-offset-4"
                    >
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="proceso" className="scroll-mt-24 border-t border-[#ddd6c8]">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <Eyebrow>Cómo trabajo</Eyebrow>
            <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-tight tracking-tight md:text-6xl">
              Cuatro pasos. Una propuesta clara antes de construir.
            </h2>
            <ol className="mt-14 grid gap-12 md:grid-cols-2 md:gap-x-16 md:gap-y-16">
              {processSteps.map((step) => (
                <li key={step.number}>
                  <p className="font-serif text-5xl tracking-tight text-[#6d675d]">{step.number}</p>
                  <h3 className="mt-4 font-serif text-3xl">{step.title}</h3>
                  <p className="mt-4 max-w-md leading-relaxed text-[#4f4a43]">{step.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-14 max-w-2xl text-sm leading-relaxed text-[#5e584f]">
              TODO: si quieres publicar un rango de precios o un plazo habitual, este es el sitio.
              Ahora mismo no hay tarifas ni tiempos inventados.
            </p>
          </div>
        </section>

        <section id="stack" className="scroll-mt-24 border-t border-[#ddd6c8]">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <Eyebrow>Stack y herramientas</Eyebrow>
            <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-tight tracking-tight md:text-6xl">
              Con lo que construyo y con lo que lo dejo publicado.
            </h2>
            <div className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
              {stackGroups.map((group) => (
                <div key={group.title}>
                  <h3 className="text-xs uppercase tracking-[0.18em] text-[#6d675d]">
                    {group.title}
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {group.items.map((item) => (
                      <li key={item} className="font-serif text-2xl tracking-tight">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="ia" className="scroll-mt-24 border-t border-[#ddd6c8]">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Eyebrow>Flujo con IA</Eyebrow>
                <h2 className="mt-6 font-serif text-4xl leading-tight tracking-tight md:text-5xl">
                  Las uso cada día. El criterio del encargo sigue siendo mío.
                </h2>
              </div>
              <div className="lg:col-span-7">
                <p className="text-lg leading-relaxed text-[#4f4a43]">
                  Grok Bot, Grok Build en Cursor, ChatGPT, Gemini y Claude forman parte del día a
                  día: pasar de la idea al borrador, revisar código, contrastar enfoques y dejar
                  listo lo que se publica. La herramienta acelera. La oferta, el alcance y lo que
                  sale a producción los decido yo.
                </p>
                <ul className="mt-8 divide-y divide-[#ddd6c8] border-y border-[#ddd6c8]">
                  {aiTools.map((tool) => (
                    <li key={tool} className="py-4 font-serif text-2xl tracking-tight">
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="sobre-mi" className="scroll-mt-24 border-t border-[#ddd6c8]">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow>Sobre mí</Eyebrow>
              <h2 className="mt-6 font-serif text-5xl tracking-tight md:text-7xl">Porx</h2>
              <p className="mt-4 text-[#5e584f]">Jose Blanco · Barcelona</p>
            </div>
            <div className="space-y-6 text-lg leading-relaxed text-[#3d3933] lg:col-span-7">
              <p>
                Llevo unos cinco años programando, y lo he aprendido haciendo: construyendo y
                vendiendo lo que construía.
              </p>
              <p>
                He sacado una plataforma entera de sim racing, he vendido landing pages, he
                gestionado campañas de Meta Ads y trabajo SEO, embudos, automatizaciones, bots de
                Discord y servidores. El mismo tipo de trabajo que ofrezco aquí.
              </p>
              <p>
                Si el proyecto necesita web, tráfico y el sistema que hay detrás, hablas con la
                persona que lo construye.
              </p>
              <p>
                <Link
                  href={githubUrl}
                  className="underline decoration-[#c9c1b2] underline-offset-4"
                >
                  GitHub
                </Link>
                <span className="px-3 text-[#c9c1b2]">/</span>
                <Link
                  href={threadsUrl}
                  className="underline decoration-[#c9c1b2] underline-offset-4"
                >
                  Threads
                </Link>
              </p>
            </div>
          </div>
        </section>

        <section id="contacto" className="scroll-mt-24 bg-[#161513] text-[#f3efe6]">
          <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#c8c2b6]">
                Contacto
              </p>
              <h2 className="mt-6 font-serif text-4xl leading-tight tracking-tight md:text-6xl">
                Cuéntame el proyecto.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-[#d9d3c7]">
                Si necesitas una landing, un producto, campañas, SEO, un embudo, un bot o un
                servidor, escríbeme. La respuesta es una propuesta: qué haría, qué entra y qué no.
              </p>
              <p className="mt-8 border border-dashed border-white/30 p-4 text-sm leading-relaxed text-[#d9d3c7]">
                <span className="font-medium uppercase tracking-[0.16em] text-[#f3efe6]">TODO</span>
                <span className="mt-2 block">
                  Añadir un email público y un enlace de agenda. Hasta entonces el formulario y{' '}
                  <Link href={githubUrl} className="underline underline-offset-4">
                    GitHub
                  </Link>{' '}
                  son el contacto.
                </span>
              </p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <HireForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#ddd6c8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 md:flex-row md:items-end md:justify-between md:px-8">
          <div>
            <p className="font-serif text-3xl">Porx</p>
            <p className="mt-2 text-sm text-[#5e584f]">
              Freelancer · Barcelona · © {new Date().getFullYear()}
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <li>
              <Link href="/#servicios">Servicios</Link>
            </li>
            <li>
              <Link href="/#trabajo">Trabajo</Link>
            </li>
            <li>
              <Link href="/#ia">IA</Link>
            </li>
            <li>
              <Link href="/#sobre-mi">Sobre mí</Link>
            </li>
            <li>
              <Link href="/blog">Blog</Link>
            </li>
            <li>
              <Link href={githubUrl}>GitHub</Link>
            </li>
            <li>
              <Link href="/#contacto">Contacto</Link>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  )
}
