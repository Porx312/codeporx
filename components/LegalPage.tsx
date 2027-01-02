import Link from 'next/link'
import SiteHeader from './freelance/SiteHeader'
import { legalRoutes } from '@/data/legalRoutes'
import { contactEmail } from '@/data/freelance'

const sections = [
  [
    [
      'Titular de la web',
      'Website operator',
      'José Blanco gestiona Codeporx desde Barcelona, España. En esta web presento mi trabajo como desarrollador independiente, publico artículos y recibo solicitudes de presupuesto.',
      'José Blanco operates Codeporx from Barcelona, Spain. I showcase my freelance development work, publish articles and receive requests for quotes here.',
    ],
    [
      'Contacto',
      'Contact',
      'Para cualquier consulta sobre esta web, su contenido o una propuesta comercial, utiliza el correo indicado arriba. También puedes solicitar un presupuesto desde la página de inicio.',
      'For questions about this site, its content or a business proposal, use the email above. You can also request a quote from the home page.',
    ],
    [
      'Información comercial',
      'Commercial information',
      'Los precios en euros y los plazos publicados son orientativos. Antes de contratar recibirás una propuesta con el alcance, el precio total, los impuestos aplicables y los gastos de terceros que correspondan.',
      'Published euro prices and timelines are estimates. Before you commit, you will receive a proposal covering scope, total cost, applicable taxes and any third-party expenses.',
    ],
  ],
  [
    [
      'Uso del sitio',
      'Using this site',
      'Puedes consultar los proyectos y artículos, compartir enlaces y solicitar información. Respeta los derechos de otras personas. Evita enviar mensajes masivos, suplantar identidades o interferir con el funcionamiento del sitio.',
      'You can browse projects and articles, share links and request information. Respect other people’s rights. Do not send spam, impersonate others or disrupt the service.',
    ],
    [
      'Presupuestos y contratación',
      'Quotes and contracts',
      'Solicitar un presupuesto es gratuito y no te obliga a contratar. El envío del formulario no reserva fechas. El alcance, las entregas, las revisiones, los derechos de uso y el pago se acuerdan por escrito para cada proyecto.',
      'Requesting a quote is free and carries no obligation. Submitting the form does not reserve dates. Scope, deliverables, revisions, usage rights and payment are agreed in writing for each project.',
    ],
    [
      'Contenidos y marcas',
      'Content and brands',
      'Los textos, diseños, vídeos, marcas y ejemplos de código pertenecen a sus respectivos titulares. Para reutilizarlos, comprueba la licencia correspondiente o solicita autorización, salvo los usos permitidos por ley.',
      'Text, designs, videos, brands and code examples belong to their respective owners. Check the relevant licence or obtain permission before reuse, except where the law permits it.',
    ],
    [
      'Resultados y enlaces externos',
      'Results and external links',
      'Las cifras de los casos de estudio reflejan proyectos concretos. Los resultados futuros dependen del mercado, la oferta y la inversión. Los sitios enlazados aplican sus propias condiciones y políticas de privacidad.',
      'Case study figures reflect specific projects. Future results depend on the market, offer and budget. Linked sites have their own terms and privacy policies.',
    ],
    [
      'Incidencias',
      'Issues',
      'Si detectas un error o consideras que un contenido vulnera tus derechos, escríbeme indicando la página afectada. Estas condiciones respetan los derechos obligatorios que te reconoce la legislación aplicable.',
      'If you notice an error or believe content infringes your rights, email me with the page address. These terms preserve your mandatory rights under applicable law.',
    ],
  ],
  [
    [
      'Responsable y finalidad',
      'Controller and purposes',
      'José Blanco es responsable del tratamiento. Cuando pides presupuesto, uso tu nombre, correo, servicio y descripción del proyecto para responder y preparar la propuesta que solicitas. La empresa y el presupuesto son opcionales. Sin los datos obligatorios no puedo tramitar la solicitud por este formulario.',
      'José Blanco is the data controller. When you request a quote, I use your name, email, service and project description to respond and prepare your proposal. Company and budget are optional. The required details are necessary to process the form.',
    ],
    [
      'Base jurídica',
      'Legal basis',
      'Tramito las solicitudes de presupuesto como medida precontractual a petición tuya. Mi interés legítimo en responder a consultas profesionales y proteger el sitio frente al abuso justifica gestionar otras consultas y limitar envíos por dirección IP. La analítica opcional se basa en tu consentimiento.',
      'I process quote requests to take pre-contractual steps at your request. My legitimate interests in handling business enquiries and preventing abuse support responding to other messages and rate limiting by IP address. Optional analytics relies on consent.',
    ],
    [
      'Alojamiento, correo y analítica',
      'Hosting, email and analytics',
      'Vercel aloja la web y procesa solicitudes técnicas. El formulario envía la consulta a mi buzón mediante un proveedor de correo. Si aceptas, Google Analytics y Vercel Web Analytics reciben datos de navegación. Los eventos de presupuesto incluyen el tipo de servicio y el idioma. El texto del mensaje y los datos de contacto se destinan al correo.',
      'Vercel hosts the site and processes technical requests. The form forwards your enquiry to my inbox through an email provider. If you agree, Google Analytics and Vercel Web Analytics receive browsing data. Quote events include service type and language. Your message and contact details are for email correspondence.',
    ],
    [
      'Comentarios y servicios externos',
      'Comments and external services',
      'Al pulsar Comentarios en un artículo se carga Giscus y tu navegador contacta con ese servicio. Si participas mediante GitHub, tu perfil y tu comentario pueden ser públicos. Evita incluir datos privados.',
      'Clicking Comentarios on a post loads Giscus and connects your browser to that service. If you participate through GitHub, your profile and comment may be public. Avoid sharing private details.',
    ],
    [
      'Transferencias internacionales',
      'International transfers',
      'Algunos proveedores pueden procesar datos fuera del Espacio Económico Europeo, incluidos Estados Unidos. Según el proveedor y el destino, pueden aplicarse decisiones de adecuación o cláusulas contractuales tipo. Puedes pedirme información sobre las garantías aplicables y una copia de ellas.',
      'Some providers may process data outside the European Economic Area, including in the United States. Depending on the provider and destination, adequacy decisions or standard contractual clauses may apply. Contact me for details and a copy of the relevant safeguards.',
    ],
    [
      'Conservación',
      'Retention',
      'Conservo la correspondencia mientras sea necesaria para atender la consulta o gestionar la relación profesional. Después, solo durante los plazos necesarios para cumplir obligaciones legales o atender reclamaciones. El límite de envíos tiene en cuenta los últimos diez minutos. La política de cookies explica los plazos del navegador.',
      'I retain correspondence as needed to handle your enquiry or manage the business relationship, then only for applicable legal obligations or claims. Rate limiting considers the last ten minutes. The cookie policy explains browser storage periods.',
    ],
    [
      'Tus derechos',
      'Your rights',
      'Escribe al correo indicado arriba para solicitar acceso, rectificación, supresión, limitación, oposición o portabilidad cuando proceda. Puedes retirar tu consentimiento en Configurar cookies sin afectar al tratamiento anterior. También puedes reclamar ante la Agencia Española de Protección de Datos.',
      'Email me to request access, correction, erasure, restriction or portability, or to object where applicable. You can withdraw consent in Cookie settings without affecting earlier processing. You may also lodge a complaint with the Spanish Data Protection Agency.',
    ],
  ],
  [
    [
      'Tu elección',
      'Your choice',
      'La analítica está desactivada hasta que pulses Aceptar. Puedes rechazarla y seguir leyendo, ver los proyectos y solicitar presupuesto. Los dos servicios opcionales tienen la misma finalidad estadística.',
      'Analytics is off until you select Accept. You may reject it and still read, browse projects and request quotes. Both optional services serve the same statistical purpose.',
    ],
    [
      'Preferencia necesaria · 180 días',
      'Essential preference · 180 days',
      'Codeporx guarda tu decisión y su fecha de caducidad en el almacenamiento local del navegador con la clave codeporx:analytics:v1. Se usa para recordar tanto la aceptación como el rechazo en ese navegador. Al caducar, volverás a ver el aviso.',
      'Codeporx stores your decision and expiry in browser local storage under codeporx:analytics:v1. This remembers either acceptance or rejection in that browser. When it expires, the prompt returns.',
    ],
    [
      'Google Analytics · Opcional',
      'Google Analytics · Optional',
      'Google utiliza las cookies propias _ga y _ga_* para distinguir navegadores y mantener información de sesión. Codeporx configura su duración en 180 días. Sirven para medir visitas, páginas y fuentes de tráfico. La personalización publicitaria está desactivada.',
      'Google uses first-party cookies _ga and _ga_* to distinguish browsers and maintain session information. Codeporx configures a 180-day lifetime. These measure visits, pages and traffic sources. Ad personalisation is disabled.',
    ],
    [
      'Vercel Web Analytics · Opcional',
      'Vercel Web Analytics · Optional',
      'Vercel mide visitas, selección de servicios y solicitudes enviadas sin instalar cookies de analítica. En Codeporx también esperamos tu aceptación para activar estas estadísticas.',
      'Vercel measures visits, service selections and submitted requests without analytics cookies. Codeporx also waits for your permission before enabling these statistics.',
    ],
    [
      'Cómo cambiar de opinión',
      'Changing your mind',
      'Abre Configurar cookies al pie de cualquier página y elige Rechazar para retirar el consentimiento. La página se recargará y se eliminarán las cookies de Google Analytics accesibles desde este sitio. También puedes borrar los datos del sitio en tu navegador.',
      'Open Cookie settings at the bottom of any page and select Reject to withdraw consent. The page will reload and clear Google Analytics cookies accessible to this site. You can also clear site data in your browser.',
    ],
  ],
]

export function legalMetadata(index: number, en: boolean) {
  const route = legalRoutes[index]
  const title = route.titles[Number(en)]
  const canonical = en ? route.en : route.es
  const description = sections[index][0][en ? 3 : 2]
  return {
    title,
    description,
    alternates: { canonical, languages: { es: route.es, en: route.en } },
    openGraph: { title, description, url: canonical },
    twitter: { title, description },
  }
}
export default function LegalPage({ index, en }: { index: number; en: boolean }) {
  const t = (es: string, english: string) => (en ? english : es)
  return (
    <div lang={en ? 'en' : 'es'} className="bg-white font-sans text-[#111110]">
      <SiteHeader lang={en ? 'en' : 'es'} />
      <main className="mx-auto max-w-4xl px-5 py-12 sm:px-10 lg:py-20">
        <Link href={en ? '/' : '/es'} className="text-sm underline underline-offset-4">
          ← {t('Inicio', 'Home')}
        </Link>
        <p className="mb-4 mt-12 text-xs uppercase tracking-widest text-neutral-600">
          {t('Actualizado el 31 de diciembre de 2026', 'Updated 31 December 2026')}
        </p>
        <h1 className="text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-none tracking-[-.055em]">
          {legalRoutes[index].titles[Number(en)]}
        </h1>
        <div className="my-9 flex flex-wrap justify-between gap-3 rounded-2xl bg-[#f4f4f3] p-5 text-sm">
          <span>José Blanco · Barcelona, {t('España', 'Spain')}</span>
          <a className="break-all underline underline-offset-4" href={'mailto:' + contactEmail}>
            {contactEmail}
          </a>
        </div>
        {sections[index].map(([es, eng, body, english]) => (
          <section key={es} className="border-t py-7">
            <h2 className="text-2xl font-semibold tracking-tight">{t(es, eng)}</h2>
            <p className="mt-3 leading-7 text-neutral-700">{t(body, english)}</p>
          </section>
        ))}
        {index === 2 && (
          <a href="https://www.aepd.es/" className="mr-6 underline">
            AEPD ↗
          </a>
        )}
        {index === 3 && (
          <>
            <a className="mr-6 underline" href="https://policies.google.com/technologies/cookies">
              Google ↗
            </a>
            <a className="mr-6 underline" href="https://vercel.com/docs/analytics/privacy-policy">
              Vercel ↗
            </a>
          </>
        )}
        {index >= 2 && (
          <Link
            className="underline"
            href={en ? legalRoutes[index === 2 ? 3 : 2].en : legalRoutes[index === 2 ? 3 : 2].es}
          >
            {legalRoutes[index === 2 ? 3 : 2].titles[Number(en)]}
          </Link>
        )}
      </main>
    </div>
  )
}
