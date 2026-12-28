import Link from '@/components/Link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { slug } from 'github-slugger'
import tagData from 'app/tag-data.json'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Temas',
  description:
    'Explora los artículos de CodePorx por temas de desarrollo web, infraestructura y producto.',
})

export default async function Page() {
  const tagCounts = tagData as Record<string, number>
  const sortedTags = Object.keys(tagCounts).sort(
    (a, b) => tagCounts[b] - tagCounts[a] || a.localeCompare(b)
  )

  return (
    <section>
      <Link
        href="/blog"
        className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-[#555] hover:text-black"
      >
        <ArrowLeft size={16} /> Volver al blog
      </Link>
      <p className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#777]">
        <span className="h-2 w-2 rounded-full bg-[#e62f49]" /> CodePorx / Blog
      </p>
      <h1 className="text-[clamp(3.1rem,7.8vw,7.2rem)] font-semibold leading-[0.95] tracking-[-0.075em]">
        Explora los temas<span className="text-[#e62f49]">.</span>
      </h1>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-[#555] md:text-lg">
        Encuentra artículos y guías sobre las tecnologías que utilizo para construir productos.
      </p>
      <div className="mt-10 grid gap-3 border-t border-black/10 pt-8 sm:grid-cols-2 lg:grid-cols-3">
        {sortedTags.map((tag) => (
          <Link
            key={tag}
            href={'/tags/' + slug(tag)}
            className="group flex items-start justify-between gap-3 rounded-2xl border border-black/10 p-5 transition-colors hover:border-black/35 hover:bg-[#f7f7f7]"
          >
            <div>
              <h2 className="text-lg font-semibold capitalize tracking-tight">
                {tag.replace(/-/g, ' ')}
              </h2>
              <p className="mt-1 text-sm text-[#666]">
                {tagCounts[tag]} {tagCounts[tag] === 1 ? 'artículo' : 'artículos'}
              </p>
            </div>
            <ArrowUpRight
              className="shrink-0 text-[#777] transition-colors group-hover:text-black"
              size={18}
            />
          </Link>
        ))}
      </div>
    </section>
  )
}
