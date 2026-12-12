import Link from '@/components/Link'

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-5 py-24">
      <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#6d675d]">404</p>
      <h1 className="mt-4 font-serif text-5xl tracking-tight md:text-7xl">Esta página no está.</h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#4f4a43]">
        El enlace no corresponde a ninguna sección. Puedes volver al inicio o escribirme desde el
        formulario de contacto.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="inline-flex items-center justify-center bg-[#161513] px-6 py-4 text-sm font-medium text-[#f3efe6]"
        >
          Volver al inicio
        </Link>
        <Link
          href="/#contacto"
          className="inline-flex items-center justify-center border border-[#161513] px-6 py-4 text-sm font-medium"
        >
          Contacto
        </Link>
      </div>
    </main>
  )
}
