import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { allBlogs } from 'contentlayer/generated'
import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer'
import FreelanceHome from '@/components/freelance/FreelanceHome'
import ProjectDCaseStudy, { englishMetadata } from '@/components/freelance/ProjectDCaseStudy'
import BlogShell from '@/components/blog/BlogShell'
import ListLayout from '@/layouts/ListLayoutWithTags'
import siteMetadata from '@/data/siteMetadata'

const homeTitle = 'Porx — Independent developer for websites, campaigns and digital products'
const homeDescription =
  'I design and build websites, digital products, campaigns and infrastructure that help businesses grow.'
const blogTitle = 'Writing'
const blogDescription =
  'Practical notes on web development, JavaScript, backend engineering and building products. Browse the original Spanish articles.'

export const dynamicParams = false

export function generateStaticParams() {
  return [{ slug: [] }, { slug: ['projects', 'projectd'] }, { slug: ['blog'] }]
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
  if (path !== '') return notFound()
  return {
    title: { absolute: homeTitle },
    description: homeDescription,
    alternates: { canonical: '/en', languages: { es: '/', en: '/en', 'x-default': '/' } },
    openGraph: {
      title: homeTitle,
      description: homeDescription,
      url: '/en',
      siteName: siteMetadata.title,
      locale: 'en_US',
      alternateLocale: 'es_ES',
      type: 'website',
      images: [siteMetadata.socialBanner],
    },
    twitter: {
      title: homeTitle,
      description: homeDescription,
      card: 'summary_large_image',
      images: [siteMetadata.socialBanner],
    },
  }
}

export default async function EnglishPage({ params }: Props) {
  const { slug = [] } = await params
  const path = slug.join('/')
  if (path === '') return <FreelanceHome lang="en" />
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
