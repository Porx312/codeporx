import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from '@/components/Link'
import SiteHeader from '@/components/freelance/SiteHeader'

export default function BlogShell({
  children,
  lang = 'es',
}: {
  children: React.ReactNode
  lang?: 'es' | 'en'
}) {
  const en = lang === 'en'
  const home = en ? '/en' : '/'
  return (
    <div
      lang={lang}
      className="min-h-screen bg-white font-sans text-[#111110] selection:bg-[#111110] selection:text-white"
    >
      <SiteHeader lang={lang} />
      <main className="mx-auto max-w-[1376px] px-5 pb-16 pt-12 sm:px-8 md:pb-24 md:pt-16 lg:px-12">
        {children}
      </main>
      <footer className="bg-[#111110] text-white">
        <div className="mx-auto max-w-[1376px] px-5 py-14 sm:px-8 md:py-20 lg:px-12">
          <div className="flex flex-col items-start justify-between gap-8 pb-12 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <p className="mb-5 text-xs font-medium uppercase tracking-[0.16em] text-white/60">
                CodePorx / {en ? 'Work together' : 'Trabajemos juntos'}
              </p>
              <h2 className="text-[clamp(2.5rem,5vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.06em]">
                {en
                  ? 'Turn your idea into a real product'
                  : 'Convierte tu idea en un producto real'}
                <span className="text-[#e62f49]">.</span>
              </h2>
            </div>
            <Link
              href={home + '#contacto'}
              className="inline-flex shrink-0 items-center gap-8 rounded-full bg-white px-6 py-4 text-sm font-semibold text-black transition-colors hover:bg-[#e6e6e6]"
            >
              {en ? 'Discuss your project' : 'Hablemos de tu proyecto'} <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-5 border-t border-white/15 pt-7 text-sm text-white/70">
            <Link href={home} className="flex items-center gap-2 font-semibold text-white">
              <Image src="/codeporx-mark.png" alt="" width={24} height={19} className="w-6" />
              codeporx.
            </Link>
            <div className="flex flex-wrap gap-5">
              <Link href={home + '#trabajo'}>{en ? 'Projects' : 'Proyectos'}</Link>
              <Link href={en ? '/en/blog' : '/blog'}>{en ? 'Articles' : 'Artículos'}</Link>
              <Link href={home + '#contacto'}>{en ? 'Contact' : 'Contacto'}</Link>
            </div>
            <span>© {new Date().getFullYear()} CodePorx</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
