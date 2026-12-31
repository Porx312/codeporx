interface Project {
  title: string
  description: string
  href?: string
  imgSrc?: string
  category: string
}

const projectsData: Project[] = [
  {
    title: 'ProjectD',
    description:
      'Plataforma de sim racing en projectd.space. Incluye una biblioteca de circuitos de la comunidad, rankings, batallas, análisis de trazadas y un servidor con rotación de mapas.',
    imgSrc: '/projectd-poster.webp',
    href: 'https://projectd.space',
    category: 'Sim racing',
  },
]

export default projectsData
