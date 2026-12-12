import Link from '@/components/Link'
import SearchButton from '@/components/SearchButton'

export default function BlogShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="dark min-h-screen bg-black text-white">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link href="/" className="font-serif text-2xl tracking-tight text-white">
            Porx
          </Link>
          <nav aria-label="Blog" className="flex items-center gap-5 text-sm text-gray-200">
            <Link href="/" className="hover:text-white">
              Inicio
            </Link>
            <Link href="/blog" className="hover:text-white">
              Blog
            </Link>
            <Link href="/#contacto" className="hover:text-white">
              Contratar
            </Link>
            <SearchButton />
          </nav>
        </div>
      </header>
      <main>{children}</main>
    </div>
  )
}
