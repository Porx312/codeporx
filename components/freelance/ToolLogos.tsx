import { logoGroups, type LogoTool } from '@/data/freelance'

function markColor(hex: string) {
  const r = parseInt(hex.slice(0, 2), 16)
  const g = parseInt(hex.slice(2, 4), 16)
  const b = parseInt(hex.slice(4, 6), 16)
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  return luminance > 0.62 ? '#161513' : '#f3efe6'
}

function ToolMark({ tool }: { tool: LogoTool }) {
  const label = tool.label ?? tool.name

  if (tool.monogram) {
    return (
      <span
        role="img"
        aria-label={label}
        className={`font-sans font-semibold leading-none tracking-tight text-[#161513] transition-colors duration-200 group-hover:text-[var(--mark)] ${
          tool.monogram.length > 2 ? 'text-[13px]' : 'text-lg'
        }`}
      >
        {tool.monogram}
      </span>
    )
  }

  return (
    <span
      role="img"
      aria-label={label}
      className="block h-6 w-6 bg-[#161513] transition-colors duration-200 group-hover:bg-[var(--mark)]"
      style={{
        WebkitMaskImage: `url(${tool.src})`,
        maskImage: `url(${tool.src})`,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
      }}
    />
  )
}

export default function ToolLogos() {
  return (
    <div className="mt-16 space-y-16">
      {logoGroups.map((group) => (
        <div key={group.id} id={group.id === 'ia' ? 'ia' : undefined} className="scroll-mt-24">
          <h3 className="text-xs uppercase tracking-[0.18em] text-[#6d675d]">{group.title}</h3>
          {group.id === 'ia' && (
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#4f4a43]">
              Grok Bot, Grok Build en Cursor, ChatGPT, Gemini y Claude forman parte del día a día:
              pasar de la idea al borrador, revisar código, contrastar enfoques y dejar listo lo que
              se publica. La herramienta acelera. La oferta, el alcance y lo que sale a producción
              los decido yo.
            </p>
          )}
          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3 lg:grid-cols-4">
            {group.tools.map((tool) => (
              <li
                key={tool.name}
                className="group flex items-center gap-3 py-2"
                style={
                  {
                    '--brand': `#${tool.hex}`,
                    '--mark': markColor(tool.hex),
                  } as React.CSSProperties
                }
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#ddd6c8] transition-colors duration-200 group-hover:border-transparent group-hover:bg-[var(--brand)]">
                  <ToolMark tool={tool} />
                </span>
                <span aria-hidden="true" className="min-w-0 text-sm leading-snug text-[#161513]">
                  {tool.name}
                  {tool.caption && (
                    <span className="mt-0.5 block text-xs text-[#6d675d]">{tool.caption}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
