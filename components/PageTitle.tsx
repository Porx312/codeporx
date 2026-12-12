import { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export default function PageTitle({ children }: Props) {
  return (
    <h1 className="max-w-full break-words font-serif text-4xl leading-tight tracking-tight text-[#161513] sm:text-5xl md:text-6xl">
      {children}
    </h1>
  )
}
