'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { slug } from 'github-slugger'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'
import { ArrowLeft, ArrowRight, ArrowUpRight, Search } from 'lucide-react'
import Link from '@/components/Link'
import tagData from 'app/tag-data.json'

interface PaginationProps {
  totalPages: number
  currentPage: number
}

interface ListLayoutProps {
  posts: CoreContent<Blog>[]
  title: string
  initialDisplayPosts?: CoreContent<Blog>[]
  pagination?: PaginationProps
  lang?: 'es' | 'en'
}

const tagCounts = tagData as Record<string, number>
const sortedTags = Object.keys(tagCounts).sort(
  (a, b) => tagCounts[b] - tagCounts[a] || a.localeCompare(b)
)

const englishTagNames: Record<string, string> = {
  'desarrollo-web': 'Web development',
  'diseño-web': 'Web design',
  'bases-de-datos': 'Databases',
  'pruebas-web': 'Web testing',
  autenticacion: 'Authentication',
  contribuciones: 'Contributions',
  dominios: 'Domains',
  rutas: 'Routing',
  comandos: 'Commands',
}

const displayTag = (tag: string, en: boolean) =>
  (en && englishTagNames[slug(tag)]) || tag.replace(/-/g, ' ')

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

function Pagination({ totalPages, currentPage, lang }: PaginationProps & { lang: 'es' | 'en' }) {
  const pathname = usePathname() || '/blog'
  const basePath = pathname.replace(/\/page\/\d+\/?$/, '').replace(/\/$/, '')
  const en = lang === 'en'
  const buttonClass =
    'inline-flex min-h-11 items-center gap-2 rounded-full border border-black/15 px-4 py-2 text-sm font-medium transition-colors hover:border-black hover:bg-[#f4f4f4]'
  const disabledClass = 'inline-flex min-h-11 items-center gap-2 px-4 py-2 text-sm text-[#888]'

  return (
    <nav
      aria-label={en ? 'Article pages' : 'Páginas de artículos'}
      className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-6"
    >
      {currentPage > 1 ? (
        <Link
          href={currentPage === 2 ? basePath : basePath + '/page/' + (currentPage - 1)}
          rel="prev"
          className={buttonClass}
        >
          <ArrowLeft size={16} /> {en ? 'Previous' : 'Anterior'}
        </Link>
      ) : (
        <span className={disabledClass} aria-disabled="true">
          <ArrowLeft size={16} /> {en ? 'Previous' : 'Anterior'}
        </span>
      )}
      <span className="text-sm text-[#666]">
        {en ? 'Page' : 'Página'} {currentPage} {en ? 'of' : 'de'} {totalPages}
      </span>
      {currentPage < totalPages ? (
        <Link href={basePath + '/page/' + (currentPage + 1)} rel="next" className={buttonClass}>
          {en ? 'Next' : 'Siguiente'} <ArrowRight size={16} />
        </Link>
      ) : (
        <span className={disabledClass} aria-disabled="true">
          {en ? 'Next' : 'Siguiente'} <ArrowRight size={16} />
        </span>
      )}
    </nav>
  )
}

export default function ListLayoutWithTags({
  posts,
  title,
  initialDisplayPosts = [],
  pagination,
  lang = 'es',
}: ListLayoutProps) {
  const pathname = usePathname() || '/blog'
  const en = lang === 'en'
  const tagPath = decodeURI(pathname.split('/tags/')[1] || '').split('/')[0]
  const [query, setQuery] = useState('')
  const [englishTag, setEnglishTag] = useState('')
  const activeTag = en ? englishTag : tagPath
  const matchingPosts = posts.filter((post) => {
    const tags = post.tags || []
    const searchContent = [
      post.title,
      post.summary,
      ...tags,
      ...tags.map((tag) => displayTag(tag, en)),
    ]
      .filter(Boolean)
      .join(' ')
    return (
      normalize(searchContent).includes(normalize(query.trim())) &&
      (!englishTag || !en || tags.some((tag) => slug(tag) === englishTag))
    )
  })
  const filtering = Boolean(query.trim() || (en && englishTag))
  const visiblePosts =
    !filtering && initialDisplayPosts.length > 0 ? initialDisplayPosts : matchingPosts
  const showFeatured = !activeTag && !filtering && (!pagination || pagination.currentPage === 1)
  const featured = showFeatured ? visiblePosts[0] : undefined
  const regularPosts = featured ? visiblePosts.slice(1) : visiblePosts

  function tagControl(tag: string) {
    const isActive = activeTag === tag
    const classes = `inline-flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
      isActive ? 'bg-[#111110] text-white' : 'text-[#444] hover:bg-[#f5f5f5]'
    }`
    const content = (
      <>
        <span className="capitalize">
          {tag ? displayTag(tag, en) : en ? 'All articles' : 'Todos los artículos'}
        </span>
        {tag && (
          <span className={isActive ? 'text-white/65' : 'text-[#888]'}>{tagCounts[tag]}</span>
        )}
      </>
    )
    return en ? (
      <button
        type="button"
        className={classes}
        aria-pressed={isActive}
        onClick={() => setEnglishTag(tag)}
      >
        {content}
      </button>
    ) : (
      <Link
        href={tag ? '/tags/' + slug(tag) : '/blog'}
        className={classes}
        aria-current={isActive ? 'page' : undefined}
      >
        {content}
      </Link>
    )
  }

  function postMeta(post: CoreContent<Blog>, dark = false) {
    const minutes = post.readingTime?.minutes
    const readableDate = new Intl.DateTimeFormat(en ? 'en-GB' : 'es-ES', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(post.date))
    return (
      <div
        className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] font-medium ${dark ? 'text-white/60' : 'text-[#646464]'}`}
      >
        <time dateTime={post.date}>{readableDate}</time>
        {typeof minutes === 'number' && (
          <>
            <span aria-hidden="true">·</span>
            <span>
              {Math.max(1, Math.ceil(minutes))} {en ? 'min read' : 'min de lectura'}
            </span>
          </>
        )}
        {en && (
          <span
            className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${dark ? 'border-white/25 text-white/80' : 'border-black/10 text-[#444]'}`}
          >
            ES · Spanish
          </span>
        )}
      </div>
    )
  }

  function postTags(post: CoreContent<Blog>, dark = false) {
    return (
      <div className="flex flex-wrap gap-2">
        {(post.tags || []).slice(0, 3).map((tag) => {
          const className = `rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
            dark
              ? 'border-white/20 text-white/70 hover:border-white/50'
              : 'border-black/10 bg-white text-[#555] hover:border-black/35'
          }`
          return en ? (
            <button
              type="button"
              key={tag}
              onClick={() => setEnglishTag(slug(tag))}
              className={className}
            >
              {displayTag(tag, en)}
            </button>
          ) : (
            <Link key={tag} href={'/tags/' + slug(tag)} className={className}>
              {displayTag(tag, en)}
            </Link>
          )
        })}
      </div>
    )
  }

  const sectionTitle = tagPath
    ? title
    : en && englishTag
      ? displayTag(englishTag, true)
      : en
        ? 'All articles'
        : 'Todos los artículos'
  const activeInTop = sortedTags.slice(0, 7).includes(activeTag)
  const moreTags = sortedTags.slice(7)

  return (
    <section>
      <div className="flex flex-col justify-between gap-8 border-b border-black/10 pb-10 md:flex-row md:items-end md:pb-12">
        <div className="max-w-4xl">
          <p className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#777]">
            <span className="h-2 w-2 rounded-full bg-[#e62f49]" /> CodePorx /{' '}
            {en ? 'Journal' : 'Blog'}
          </p>
          <h1 className="text-[clamp(3.1rem,7.8vw,7.2rem)] font-semibold leading-[0.95] tracking-[-0.075em]">
            {tagPath ? title : en ? 'Ideas, built in code' : 'Ideas hechas código'}
            <span className="text-[#e62f49]">.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#555] md:text-lg">
            {tagPath
              ? en
                ? 'Explore notes and practical guides on this topic.'
                : 'Explora artículos, guías prácticas y aprendizajes sobre este tema.'
              : en
                ? 'Customer acquisition, SaaS, pricing and web development. Read the original Spanish articles and try the calculators.'
                : 'Cómo captar clientes, lanzar un SaaS y cobrar por lo que construyes. Casos de ENO y ProjectD, calculadoras y guías de desarrollo web.'}
          </p>
          {en && (
            <p className="mt-3 text-sm text-[#555]">
              Article navigation is in English. The original articles are written in Spanish.
            </p>
          )}
        </div>
        <div className="flex w-fit items-baseline gap-2 rounded-full border border-black/10 px-4 py-2.5 text-sm text-[#555]">
          <span className="text-xl font-semibold tracking-tight text-black">{posts.length}</span>
          {en ? 'articles' : 'artículos'}
        </div>
      </div>

      <div className="mt-10 grid items-start gap-9 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-16">
        <div className="min-w-0">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl font-semibold tracking-tight md:text-2xl">{sectionTitle}</h2>
            <label className="relative block w-full sm:max-w-[280px]">
              <span className="sr-only">{en ? 'Search articles' : 'Buscar artículos'}</span>
              <Search
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#777]"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={en ? 'Search articles…' : 'Buscar artículos…'}
                className="w-full rounded-full border border-black/15 bg-white py-3 pl-11 pr-4 text-sm text-[#111110] placeholder:text-[#777] focus:border-black focus:ring-0"
              />
            </label>
          </div>
          <div className="mb-5 lg:hidden">
            <details className="group rounded-xl border border-black/10">
              <summary className="cursor-pointer px-4 py-3 text-sm font-semibold">
                {en ? 'Browse by topic' : 'Explorar por tema'}
                {activeTag ? ' · ' + displayTag(activeTag, en) : ''}
              </summary>
              <div className="grid gap-1 border-t border-black/10 p-2 sm:grid-cols-2">
                {['', ...sortedTags].map((tag) => (
                  <div key={tag || 'all'}>{tagControl(tag)}</div>
                ))}
              </div>
            </details>
          </div>
          {featured && (
            <article className="relative mb-10 overflow-hidden rounded-[26px] bg-[#111110] p-6 text-white sm:p-8 lg:p-10">
              <div
                className="absolute -right-14 -top-14 h-52 w-52 rounded-full border-[34px] border-white/[0.045]"
                aria-hidden="true"
              />
              <div className="relative">
                <p className="mb-6 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/65">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e62f49]" />
                  {en ? 'Latest article' : 'Último artículo'}
                </p>
                {postMeta(featured, true)}
                <h3
                  lang="es"
                  className="mt-4 max-w-3xl text-3xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-4xl md:text-5xl"
                >
                  <Link
                    href={'/' + featured.path}
                    className="transition-colors hover:text-white/80"
                  >
                    {featured.title}
                  </Link>
                </h3>
                {featured.summary && (
                  <p
                    lang="es"
                    className="mt-4 max-w-2xl text-sm leading-relaxed text-white/65 md:text-base"
                  >
                    {featured.summary}
                  </p>
                )}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
                  {postTags(featured, true)}
                  <Link
                    href={'/' + featured.path}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#111110] hover:bg-[#e6e6e6]"
                  >
                    {en ? 'Read in Spanish' : 'Leer artículo'} <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
            </article>
          )}
          {visiblePosts.length === 0 && (
            <div
              className="rounded-2xl border border-black/10 bg-[#f7f7f7] p-8 text-sm text-[#555]"
              role="status"
            >
              {en
                ? 'No matching articles. Try another search or topic.'
                : 'No encontramos artículos. Prueba otra búsqueda o tema.'}
              <button
                type="button"
                className="ml-2 font-semibold text-black underline"
                onClick={() => {
                  setQuery('')
                  setEnglishTag('')
                }}
              >
                {en ? 'Reset' : 'Limpiar'}
              </button>
            </div>
          )}
          {regularPosts.length > 0 && (
            <div>
              <div className="mb-2 flex items-center justify-between border-b border-black/10 pb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#777]">
                <span>
                  {filtering ? (en ? 'Search results' : 'Resultados') : en ? 'Archive' : 'Archivo'}
                </span>
                <span>
                  {filtering ? matchingPosts.length : regularPosts.length}{' '}
                  {en ? 'articles' : 'artículos'}
                </span>
              </div>
              {regularPosts.map((post) => (
                <article
                  key={post.path}
                  className="group flex flex-col gap-4 border-b border-black/10 py-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8 md:py-8"
                >
                  <div className="min-w-0 flex-1">
                    {postMeta(post)}
                    <h3
                      lang="es"
                      className="mt-2 text-[21px] font-semibold leading-tight tracking-[-0.035em] sm:text-2xl md:text-[28px]"
                    >
                      <Link
                        href={'/' + post.path}
                        className="transition-colors hover:text-[#b31d35]"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    {post.summary && (
                      <p
                        lang="es"
                        className="mt-2 line-clamp-3 max-w-2xl text-sm leading-relaxed text-[#555] md:text-base"
                      >
                        {post.summary}
                      </p>
                    )}
                    <div className="mt-4">{postTags(post)}</div>
                  </div>
                  <Link
                    href={'/' + post.path}
                    aria-label={(en ? 'Read in Spanish: ' : 'Leer artículo: ') + post.title}
                    className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-black/10 px-4 py-2.5 text-xs font-semibold transition-colors hover:border-black hover:bg-black hover:text-white sm:mt-4"
                  >
                    {en ? 'Read in Spanish' : 'Leer'} <ArrowUpRight size={15} />
                  </Link>
                </article>
              ))}
            </div>
          )}
          {!filtering && pagination && pagination.totalPages > 1 && (
            <Pagination {...pagination} lang={lang} />
          )}
        </div>
        <aside className="hidden lg:sticky lg:top-28 lg:block">
          <div className="mb-3 flex items-center justify-between border-b border-black/10 pb-4">
            <h2 className="text-sm font-semibold">{en ? 'Topics' : 'Temas'}</h2>
            <span className="text-xs text-[#777]">{sortedTags.length}</span>
          </div>
          <div className="space-y-1">
            {tagControl('')}
            {sortedTags.slice(0, 7).map((tag) => (
              <div key={tag}>{tagControl(tag)}</div>
            ))}
          </div>
          {moreTags.length > 0 && (
            <details open={!activeInTop && Boolean(activeTag) ? true : undefined} className="mt-3">
              <summary className="cursor-pointer px-3 py-2 text-xs font-semibold text-[#666]">
                {en ? 'More topics' : 'Más temas'} ({moreTags.length})
              </summary>
              <div className="mt-2 space-y-1">
                {moreTags.map((tag) => (
                  <div key={tag}>{tagControl(tag)}</div>
                ))}
              </div>
            </details>
          )}
          <div className="mt-8 border-t border-black/10 pt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#777]">
              {en ? 'Beyond the articles' : 'Más allá de los artículos'}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#555]">
              {en
                ? 'See how I designed, built and deployed ProjectD.'
                : 'Descubre cómo diseñé, desarrollé y desplegué ProjectD.'}
            </p>
            <Link
              href={en ? '/en/projects/projectd' : '/proyectos/projectd'}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold underline decoration-black/20 underline-offset-4 hover:decoration-black"
            >
              {en ? 'Case study' : 'Caso de estudio'} <ArrowUpRight size={15} />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  )
}
