'use client'

import { usePathname } from 'next/navigation'
import { slug } from 'github-slugger'
import { formatDate } from 'pliny/utils/formatDate'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'
import Link from '@/components/Link'
import siteMetadata from '@/data/siteMetadata'
import tagData from 'app/tag-data.json'
import BlogCard from '@/components/BlogCard'

interface PaginationProps {
  totalPages: number
  currentPage: number
}

interface ListLayoutProps {
  posts: CoreContent<Blog>[]
  title: string
  initialDisplayPosts?: CoreContent<Blog>[]
  pagination?: PaginationProps
}

function Pagination({ totalPages, currentPage }: PaginationProps) {
  const pathname = usePathname()
  const basePath = pathname.split('/page/')[0].replace(/^\//, '')

  const prevPage = currentPage - 1 > 0
  const nextPage = currentPage + 1 <= totalPages

  return (
    <div className="mt-10 flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-6 sm:space-y-0">
      <button
        className={`px-4 py-2 text-sm ${
          prevPage
            ? 'border border-[#161513] text-[#161513]'
            : 'cursor-not-allowed border border-[#ddd6c8] text-[#a39e94]'
        }`}
        disabled={!prevPage}
        onClick={() => {
          if (prevPage) {
            window.location.href =
              currentPage - 1 === 1 ? `/${basePath}/` : `/${basePath}/page/${currentPage - 1}`
          }
        }}
      >
        Anterior
      </button>

      <span className="text-sm text-[#5e584f]">
        Página {currentPage} de {totalPages}
      </span>

      <button
        className={`px-4 py-2 text-sm ${
          nextPage
            ? 'border border-[#161513] text-[#161513]'
            : 'cursor-not-allowed border border-[#ddd6c8] text-[#a39e94]'
        }`}
        disabled={!nextPage}
        onClick={() => {
          if (nextPage) {
            window.location.href = `/${basePath}/page/${currentPage + 1}`
          }
        }}
      >
        Siguiente
      </button>
    </div>
  )
}

export default function ListLayoutWithTags({
  posts,
  title,
  initialDisplayPosts = [],
  pagination,
}: ListLayoutProps) {
  const pathname = usePathname()
  const tagCounts = tagData as Record<string, number>
  const tagKeys = Object.keys(tagCounts)
  const sortedTags = tagKeys.sort((a, b) => tagCounts[b] - tagCounts[a])

  const displayPosts = initialDisplayPosts.length > 0 ? initialDisplayPosts : posts

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <div className="py-12">
        <h1 className="mb-12 font-serif text-5xl tracking-tight text-[#161513] md:text-6xl">
          {title}
        </h1>
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-16">
          <aside className="w-full lg:sticky lg:top-24 lg:w-52 lg:self-start">
            <h2 className="text-xs uppercase tracking-[0.18em] text-[#6d675d]">Etiquetas</h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link
                  href="/blog"
                  className={pathname.startsWith('/blog') ? 'underline underline-offset-4' : ''}
                >
                  Todas
                </Link>
              </li>
              {sortedTags.map((t) => {
                const tagFromPath = decodeURI(pathname.split('/tags/')[1] || '').split('/')[0]
                const isActive = tagFromPath === slug(t)
                return (
                  <li key={t}>
                    <Link
                      href={`/tags/${slug(t)}`}
                      className={isActive ? 'underline underline-offset-4' : 'text-[#3d3933]'}
                    >
                      {t}
                      <span className="ml-2 text-[#6d675d]">{tagCounts[t]}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </aside>

          <div className="min-w-0 flex-1">
            <div>
              {displayPosts.map((post) => (
                <BlogCard key={post.path} post={post} />
              ))}
            </div>
            {pagination && pagination.totalPages > 1 && (
              <Pagination currentPage={pagination.currentPage} totalPages={pagination.totalPages} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
