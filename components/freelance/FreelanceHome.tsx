import Image from 'next/image'
import Link from '@/components/Link'
import siteMetadata from '@/data/siteMetadata'
import ContactLinks from '@/components/freelance/ContactLinks'
import SiteHeader from '@/components/freelance/SiteHeader'
import { contactEmail, githubUrl, projectdPoints, projectdUrl, services } from '@/data/freelance'
import ToolLogos from '@/components/freelance/ToolLogos'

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
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#4f4a43]">
              Landing, producto, Meta Ads, SEO, embudos y servidores. Unos cinco años programando,
              de forma autodidacta.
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
          </div>
        </section>

        <section id="servicios" className="scroll-mt-24 border-t border-[#ddd6c8]">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
            <Eyebrow>Servicios</Eyebrow>
            <h2 className="mt-6 max-w-2xl font-serif text-4xl leading-tight tracking-tight md:text-5xl">
              Una pieza o el sistema completo.
            </h2>
            <ul className="mt-12 grid gap-x-12 gap-y-8 sm:grid-cols-2">
              {services.map((service) => (
                <li key={service.id} className="border-t border-[#ddd6c8] pt-4">
                  <h3 className="font-serif text-2xl tracking-tight">{service.title}</h3>
                  <p className="mt-2 leading-relaxed text-[#4f4a43]">{service.summary}</p>
                </li>
              ))}
            </ul>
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
          </div>
        </section>

        <section id="stack" className="scroll-mt-24 border-t border-[#ddd6c8]">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <Eyebrow>Stack y herramientas</Eyebrow>
            <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-tight tracking-tight md:text-6xl">
              Con lo que construyo y con lo que lo dejo publicado.
            </h2>
            <ToolLogos />
          </div>
        </section>

        <section id="sobre-mi" className="scroll-mt-24 border-t border-[#ddd6c8]">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
            <Eyebrow>Sobre mí</Eyebrow>
            <h2 className="mt-6 font-serif text-4xl tracking-tight md:text-5xl">Porx</h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#3d3933]">
              Jose Blanco, en Barcelona. Unos cinco años programando, autodidacta. He construido
              ProjectD, he vendido landing pages y he llevado campañas, SEO, embudos, Discord y
              servidores.
            </p>
          </div>
        </section>

        <section id="contacto" className="scroll-mt-24 border-t border-[#ddd6c8]">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
            <Eyebrow>Contacto</Eyebrow>
            <h2 className="mt-6 max-w-xl font-serif text-4xl leading-tight tracking-tight md:text-5xl">
              Cuéntame el proyecto.
            </h2>
            <ContactLinks />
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
