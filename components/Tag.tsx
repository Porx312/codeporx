import Link from 'next/link'
import { slug } from 'github-slugger'
interface Props {
  text: string
}

const Tag = ({ text }: Props) => {
  return (
    <Link
      href={`/tags/${slug(text)}`}
      className="mr-3 text-sm uppercase tracking-wide text-[#161513] underline decoration-[#c9c1b2] underline-offset-4 hover:decoration-[#161513]"
    >
      {text.split(' ').join('-')}
    </Link>
  )
}

export default Tag
