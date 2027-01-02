import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { allBlogs } from 'contentlayer/generated'
import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer'
import ProjectDCaseStudy, { englishMetadata } from '@/components/freelance/ProjectDCaseStudy'
import BlogShell from '@/components/blog/BlogShell'
import ListLayout from '@/layouts/ListLayoutWithTags'
import siteMetadata from '@/data/siteMetadata'

const blogTitle = 'Writing'
const blogDescription =
  'Practical notes on web development, JavaScript, backend engineering and building products. Browse the original Spanish articles.'

export const dynamicParams = false

export function generateStaticParams() {
  return [{ slug: ['projects', 'projectd'] }, { slug: ['blog'] }]
}

type Props = { params: Promise<{ slug?: string[] }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug = [] } = await params
  const path = slug.join('/')
  if (path === 'projects/projectd') return englishMetadata
  if (path === 'blog') {
    return {
      title: blogTitle,
      description: blogDescription,
      alternates: {
        canonical: '/en/blog',
        languages: { es: '/blog', en: '/en/blog', 'x-default': '/blog' },
      },
      openGraph: {
        title: blogTitle,
        description: blogDescription,
        url: '/en/blog',
        locale: 'en_US',
        alternateLocale: 'es_ES',
        type: 'website',
        images: [siteMetadata.socialBanner],
      },
      twitter: {
        title: blogTitle,
        description: blogDescription,
        card: 'summary_large_image',
        images: [siteMetadata.socialBanner],
      },
    }
  }
  return notFound()
}

export default async function EnglishPage({ params }: Props) {
  const { slug = [] } = await params
  const path = slug.join('/')
  if (path === 'projects/projectd') return <ProjectDCaseStudy lang="en" />
  if (path === 'blog') {
    const posts = allCoreContent(sortPosts(allBlogs.filter((post) => !post.draft)))
    return (
      <BlogShell lang="en">
        <ListLayout posts={posts} initialDisplayPosts={posts} title="Writing" lang="en" />
      </BlogShell>
    )
  }
  return notFound()
}
