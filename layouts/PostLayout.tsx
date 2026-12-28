import { ReactNode } from 'react'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog, Authors } from 'contentlayer/generated'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { slug as slugTag } from 'github-slugger'
import Comments from '@/components/Comments'
import Link from '@/components/Link'
import Image from '@/components/Image'
import siteMetadata from '@/data/siteMetadata'
import ScrollTopAndComment from '@/components/ScrollTopAndComment'

const editUrl = (path: string) => `${siteMetadata.siteRepo}/blob/main/data/${path}`

interface LayoutProps {
  content: CoreContent<Blog>
  authorDetails: CoreContent<Authors>[]
  next?: { path: string; title: string }
  prev?: { path: string; title: string }
  children: ReactNode
}

export default function PostLayout({ content, authorDetails, next, prev, children }: LayoutProps) {
  const { filePath, slug, date, title, tags, summary } = content
  const minutes = content.readingTime?.minutes
  const readableDate = new Intl.DateTimeFormat(siteMetadata.locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date))

  return (
    <article lang="es" className="mx-auto min-w-0 max-w-[1160px]">
      <ScrollTopAndComment />
      <Link
        href="/blog"
        className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-[#555] hover:text-black"
      >
        <ArrowLeft size={16} /> Volver al blog
      </Link>
      <header className="border-b border-black/10 pb-9 md:pb-12">
        <p className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#777]">
          <span className="h-2 w-2 rounded-full bg-[#e62f49]" />
          CodePorx / Artículos
          <span aria-hidden="true">·</span>
          <time dateTime={date}>{readableDate}</time>
          {typeof minutes === 'number' && (
            <>
              <span aria-hidden="true">·</span>
              {Math.max(1, Math.ceil(minutes))} min
            </>
          )}
        </p>
        <h1 className="max-w-[1040px] break-words text-[clamp(2.6rem,6.1vw,5.4rem)] font-semibold leading-[1.01] tracking-[-0.065em]">
          {title}
        </h1>
        {summary && (
          <p className="mt-6 max-w-[760px] text-lg leading-relaxed text-[#555] md:text-xl">
            {summary}
          </p>
        )}
        {authorDetails.length > 0 && (
          <ul aria-label="Autores" className="mt-7 flex flex-wrap gap-5">
            {authorDetails.map((author) => (
              <li key={author.name} className="flex items-center gap-3">
                {author.avatar && (
                  <Image
                    src={author.avatar}
                    width={44}
                    height={44}
                    alt=""
                    className="h-11 w-11 rounded-full border border-black/10 object-cover"
                  />
                )}
                <div>
                  <p className="text-sm font-semibold text-[#111110]">{author.name}</p>
                  <p className="text-xs text-[#666]">{author.occupation || 'Autor'}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </header>

      <div className="mt-8 grid min-w-0 gap-10 md:mt-12 lg:grid-cols-[minmax(0,760px)_minmax(0,1fr)] lg:gap-16">
        <div className="min-w-0">
          <div className="prose min-w-0 max-w-none break-words pb-8 [--tw-prose-body:#414141] [--tw-prose-headings:#111110] sm:prose-lg prose-headings:scroll-mt-24 prose-headings:font-sans prose-headings:font-semibold prose-headings:tracking-[-0.03em] prose-a:font-medium prose-a:text-[#111110] prose-a:underline-offset-4 prose-pre:overflow-x-auto prose-pre:rounded-xl prose-img:rounded-xl">
            {children}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-black/10 py-5 text-sm">
            <span className="text-[#666]">Artículo de CodePorx</span>
            <Link
              href={editUrl(filePath)}
              className="inline-flex items-center gap-2 font-medium text-black underline decoration-black/20 underline-offset-4 hover:decoration-black"
            >
              Ver en GitHub <ArrowUpRight size={15} />
            </Link>
          </div>
          {siteMetadata.comments?.provider && (
            <div
              className="my-8 min-w-0 rounded-2xl border border-black/10 p-5 text-center"
              id="comment"
            >
              <Comments slug={slug} />
            </div>
          )}
        </div>
        <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          {tags && tags.length > 0 && (
            <div className="border-b border-black/10 pb-7">
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#777]">
                Temas
              </h2>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <Link
                    key={tag}
                    href={'/tags/' + slugTag(tag)}
                    className="rounded-full border border-black/10 px-3 py-1.5 text-xs font-medium text-[#555] transition-colors hover:border-black hover:text-black"
                  >
                    {tag.replace(/-/g, ' ')}
                  </Link>
                ))}
              </div>
            </div>
          )}
          <div className="mt-6 rounded-[20px] bg-[#f5f5f5] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777]">
              Del blog al producto
            </p>
            <h2 className="mt-3 text-xl font-semibold leading-tight tracking-[-0.03em]">
              Así construí ProjectD.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#555]">
              Arquitectura, telemetría y evolución de un producto con usuarios reales.
            </p>
            <Link
              href="/proyectos/projectd"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold"
            >
              Ver caso de estudio <ArrowUpRight size={15} />
            </Link>
          </div>
        </aside>
      </div>

      {(prev?.path || next?.path) && (
        <nav aria-label="Otros artículos" className="mt-12 grid gap-3 md:grid-cols-2">
          {[
            { post: prev, label: 'Artículo anterior', Icon: ArrowLeft },
            { post: next, label: 'Artículo siguiente', Icon: ArrowRight },
          ].map(({ post, label, Icon }) =>
            post?.path ? (
              <Link
                key={label}
                href={'/' + post.path}
                className="group flex min-w-0 flex-col gap-4 rounded-2xl border border-black/10 p-6 transition-colors hover:border-black/35 hover:bg-[#f7f7f7]"
              >
                <span className="flex items-center justify-between gap-3 text-xs font-semibold uppercase tracking-[0.13em] text-[#777]">
                  {label}
                  <Icon size={16} />
                </span>
                <span className="break-words text-xl font-semibold leading-tight tracking-[-0.035em] group-hover:text-[#b31d35]">
                  {post.title}
                </span>
              </Link>
            ) : (
              <div key={label} className="hidden md:block" />
            )
          )}
        </nav>
      )}
    </article>
  )
}
