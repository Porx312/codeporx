export const githubUrl = 'https://github.com/Porx312'
export const threadsUrl = 'https://www.threads.net/porxd3'
export const projectdUrl = 'https://projectd.space'

export const services = [
  {
    id: 'web',
    number: '01',
    title: 'Desarrollo web',
    summary: 'Landing pages, aplicaciones web y SaaS.',
    detail:
      'De la estructura de la página al despliegue. La landing explica la oferta y pide el siguiente paso. La aplicación o el SaaS es el producto que la gente usa.',
    forWhom: 'Quien necesita una página que venda, o un producto web que ya se pueda usar.',
  },
  {
    id: 'meta',
    number: '02',
    title: 'Meta Ads',
    summary: 'Campañas en Meta hacia una página preparada para convertir.',
    detail:
      'He gestionado campañas de Meta Ads. El anuncio y la página se piensan juntos: el tráfico llega a una oferta clara.',
    forWhom: 'Quien ya tiene una oferta y quiere visitas de pago que puedan convertirse.',
  },
  {
    id: 'seo',
    number: '03',
    title: 'SEO',
    summary: 'Bases para que el sitio se pueda encontrar sin depender solo de la publicidad.',
    detail:
      'Estructura, contenidos y lo técnico que sostiene el posicionamiento. El objetivo es que la página responda a una búsqueda real, no acumular trucos.',
    forWhom: 'Quien quiere un canal de visitas que siga ahí cuando la campaña se pausa.',
  },
  {
    id: 'funnels',
    number: '04',
    title: 'Embudos y automatizaciones',
    summary:
      'El recorrido desde el clic hasta el contacto o la venta, y lo que lo mantiene en marcha.',
    detail:
      'Formularios, secuencias y automatizaciones para que un lead no se quede en un mensaje sin respuesta. El embudo se diseña con la página y con el anuncio.',
    forWhom: 'Quien pierde gente entre la visita y la conversación.',
  },
  {
    id: 'discord',
    number: '05',
    title: 'Discord',
    summary: 'Bots a medida y gestión del servidor.',
    detail:
      'Bots, flujos de la comunidad y la operación del servidor. Discord puede ser soporte, comunidad o parte del producto.',
    forWhom: 'Quien usa Discord como canal de verdad y necesita que funcione solo.',
  },
  {
    id: 'servers',
    number: '06',
    title: 'Servidores y VPS',
    summary: 'Linux, VPS y la operación de lo que ya está publicado.',
    detail:
      'Despliegue y mantenimiento del servidor para que el producto, la web o el bot sigan en pie. Forma parte de entregar.',
    forWhom: 'Quien necesita publicar y mantener lo que ya está diseñado.',
  },
  {
    id: 'product',
    number: '07',
    title: 'Construcción de producto',
    summary: 'De la idea a un producto que se puede usar.',
    detail:
      'Cuentas, pagos y el producto en producción. El camino habitual pasa por Next.js, Convex, Clerk, Stripe y Dokploy, según lo que el producto necesite.',
    forWhom: 'Quien quiere sacar un producto, no encargar solo una página.',
  },
] as const

export const serviceOptions = [
  ...services.map((service) => service.title),
  'Todavía no lo tengo claro',
]

export const processSteps = [
  {
    number: '01',
    title: 'Conversación',
    text: 'Qué vendes, a quién y qué tiene que pasar después del clic. Sin esto, la página y la campaña se construyen a ciegas.',
  },
  {
    number: '02',
    title: 'Alcance',
    text: 'Qué entra, qué no entra y cómo se entrega. El precio se cierra en la propuesta, según ese alcance.',
  },
  {
    number: '03',
    title: 'Construcción',
    text: 'Web, producto, campañas, SEO, embudo, Discord o servidor. Una pieza o varias, con el mismo criterio.',
  },
  {
    number: '04',
    title: 'Publicación',
    text: 'Despliegue, medición y el siguiente ajuste. Lo que se entrega tiene que estar en producción, no en un archivo.',
  },
]

export type LogoTool = {
  name: string
  label?: string
  caption?: string
  src?: string
  monogram?: string
  hex: string
}

// SVGs are Simple Icons 16.40.0 (CC0-1.0), stored in public/icons/stack.
// Monograms are original letter marks: no current permissive logo was available.
export const logoGroups: {
  id: string
  title: string
  tools: LogoTool[]
}[] = [
  {
    id: 'lenguajes',
    title: 'Lenguajes y frameworks',
    tools: [
      { name: 'TypeScript', src: '/icons/stack/typescript.svg', hex: '3178C6' },
      { name: 'JavaScript', src: '/icons/stack/javascript.svg', hex: 'F7DF1E' },
      { name: 'Next.js', src: '/icons/stack/nextdotjs.svg', hex: '000000' },
      { name: 'Node.js', src: '/icons/stack/nodedotjs.svg', hex: '5FA04E' },
      { name: 'Tailwind', src: '/icons/stack/tailwindcss.svg', hex: '06B6D4' },
      { name: 'CSS', src: '/icons/stack/css.svg', hex: '663399' },
      { name: 'HTML', src: '/icons/stack/html5.svg', hex: 'E34F26' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend e infraestructura',
    tools: [
      { name: 'Convex', src: '/icons/stack/convex.svg', hex: 'EE342F' },
      { name: 'Clerk', src: '/icons/stack/clerk.svg', hex: '6C47FF' },
      { name: 'Stripe', src: '/icons/stack/stripe.svg', hex: '635BFF' },
      { name: 'Dokploy', monogram: 'Dk', hex: '161513' },
      { name: 'Linux', src: '/icons/stack/linux.svg', hex: 'FCC624' },
      {
        name: 'S3',
        label: 'S3, Amazon Web Services',
        caption: 'AWS',
        monogram: 'S3',
        hex: 'FF9900',
      },
      { name: 'Redis', src: '/icons/stack/redis.svg', hex: 'FF4438' },
    ],
  },
  {
    id: 'herramientas',
    title: 'Herramientas',
    tools: [{ name: 'Figma', src: '/icons/stack/figma.svg', hex: 'F24E1E' }],
  },
  {
    id: 'ia',
    title: 'IA',
    tools: [
      { name: 'Grok Bot', label: 'Grok Bot, xAI', monogram: 'xAI', hex: '161513' },
      {
        name: 'Grok Build',
        label: 'Grok Build, Cursor IDE',
        caption: 'Cursor IDE',
        src: '/icons/stack/cursor.svg',
        hex: '000000',
      },
      { name: 'ChatGPT', label: 'ChatGPT, OpenAI', monogram: 'GPT', hex: '10A37F' },
      { name: 'Gemini', src: '/icons/stack/googlegemini.svg', hex: '8E75B2' },
      { name: 'Claude', label: 'Claude, Anthropic', src: '/icons/stack/claude.svg', hex: 'D97757' },
    ],
  },
]

export const projectdPoints = [
  'Biblioteca de circuitos compartida por la comunidad',
  'Rankings y batallas entre pilotos',
  'Análisis de trazadas',
  'Servidor con rotación de mapas',
]

export const otherWork = [
  'Landing pages vendidas, pensadas para conversión.',
  'Campañas de Meta Ads ya gestionadas.',
  'SEO aplicado en proyectos y explicado en el blog.',
  'Embudos de venta y automatizaciones.',
  'Bots de Discord y gestión de servidores.',
  'Productos construidos de punta a punta. ProjectD es el que está público.',
]

export const writing = [
  {
    href: '/blog/que-es-el-seo-y-para-que-sirve',
    title: 'Qué es el SEO y para qué sirve',
  },
  {
    href: '/blog/tutoriales/como-crear-landing-page-para-conversiones',
    title: 'Cómo crear una landing page para conversiones',
  },
]
