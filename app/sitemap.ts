import { legalRoutes } from '@/data/legalRoutes'
import { MetadataRoute } from 'next'
import { allBlogs } from 'contentlayer/generated'
import siteMetadata from '@/data/siteMetadata'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = siteMetadata.siteUrl

  const blogRoutes = allBlogs
    .filter((post) => !post.draft)
    .map((post) => ({
      url: `${siteUrl}/${post.path}`,
      lastModified: post.lastmod || post.date,
    }))

  const lastModified = new Date().toISOString().split('T')[0]
  const localizedPairs = [
    ...legalRoutes.map(({ es, en }) => [es.slice(1), en.slice(1)]),
    ['', 'en'],
    ['blog', 'en/blog'],
    ['proyectos/projectd', 'en/projects/projectd'],
    ['proyectos/eno', 'en/projects/eno'],
  ]
  const routes = localizedPairs.flatMap(([es, en]) =>
    [es, en].map((route) => ({
      url: `${siteUrl}/${route}`,
      lastModified,
      alternates: { languages: { es: `${siteUrl}/${es}`, en: `${siteUrl}/${en}` } },
    }))
  )
  const tagRoute = { url: `${siteUrl}/tags`, lastModified }

  return [...routes, tagRoute, ...blogRoutes]
}
