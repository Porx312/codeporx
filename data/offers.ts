export const offers = [
  {
    id: 'landing',
    price: 450,
    es: [
      'Landing page',
      'Para anunciar una oferta concreta y medir cuántas consultas genera.',
      'Una página, formulario y medición de contactos',
      '1–2 semanas',
    ],
    en: [
      'Landing page',
      'Promote one offer and measure how many enquiries it generates.',
      'One page, contact form and conversion tracking',
      '1–2 weeks',
    ],
  },
  {
    id: 'web',
    price: 900,
    es: [
      'Web empresarial',
      'Para que tus clientes encuentren el servicio adecuado y pidan presupuesto.',
      'Inicio, servicios, empresa, contacto y SEO básico',
      '3–5 semanas',
    ],
    en: [
      'Business website',
      'Help customers find the right service and request a quote.',
      'Home, services, company, contact and basic SEO',
      '3–5 weeks',
    ],
  },
  {
    id: 'saas',
    price: 2500,
    es: [
      'Aplicación web o SaaS',
      'Para lanzar una primera versión que puedas probar con usuarios reales.',
      'Acceso, panel, base de datos y un flujo principal',
      'Desde 6 semanas',
    ],
    en: [
      'Web app or SaaS',
      'Launch a first version to test with real users.',
      'Sign-in, dashboard, database and one core workflow',
      'From 6 weeks',
    ],
  },
  {
    id: 'automation',
    price: 350,
    es: [
      'Automatización',
      'Para evitar copiar datos entre formularios, hojas de cálculo y otras herramientas.',
      'Un flujo entre dos herramientas, pruebas y documentación',
      '1–2 semanas',
    ],
    en: [
      'Automation',
      'Stop copying data between forms, spreadsheets and other tools.',
      'One workflow connecting two tools, testing and documentation',
      '1–2 weeks',
    ],
  },
]
export const budgets = [
  '< 500 €',
  '500 – 1.000 €',
  '1.000 – 2.500 €',
  '2.500 – 5.000 €',
  '> 5.000 €',
]

// Prices are whole euros. Keep the existing euro suffix while localising grouping.
export function formatPrice(price: number, lang: 'es' | 'en') {
  const grouped = price.toLocaleString('en-US', { maximumFractionDigits: 0 })
  return (lang === 'es' ? grouped.replace(/,/g, '.') : grouped) + '\u00a0€'
}
