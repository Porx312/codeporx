import Link from '@/components/Link'
import { formatDate } from 'pliny/utils/formatDate'
import siteMetadata from '@/data/siteMetadata'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'

interface BlogCardProps {
  post: CoreContent<Blog>
}

export default function BlogCard({ post }: BlogCardProps) {
  const { title, summary, date, path } = post

  return (
    <article className="border-t border-[#ddd6c8] py-8">
      <time dateTime={date} className="text-xs uppercase tracking-[0.16em] text-[#6d675d]">
        {formatDate(date, siteMetadata.locale)}
      </time>
      <h2 className="mt-2 font-serif text-3xl leading-tight tracking-tight">
        <Link href={`/${path}`} className="hover:underline">
          {title}
        </Link>
      </h2>
      {summary && <p className="mt-3 max-w-2xl leading-relaxed text-[#4f4a43]">{summary}</p>}
    </article>
  )
}
