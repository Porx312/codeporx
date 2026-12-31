'use client'
import { useState } from 'react'

const examples = {
  ads: {
    title: 'Compara el coste de captar un cliente',
    labels: ['Gasto en anuncios (€)', 'Contactos únicos', 'Ventas a clientes nuevos'],
    initial: ['120', '400', '2'],
    units: ['Por contacto', 'Por cliente nuevo'],
  },
  ai: {
    title: 'Calcula el coste de una entrega',
    labels: ['Coste por intento (€)', 'Intentos totales', 'Diseños entregados'],
    initial: ['0,40', '180', '100'],
    units: ['Coste total', 'Por diseño entregado'],
  },
}
const euro = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 4,
})
export default function CostCalculator({ mode }: { mode: keyof typeof examples }) {
  const { title, labels, initial, units } = examples[mode]
  const [values, setValues] = useState(initial)
  const [amount, count, results] = values.map((v) => Number(v.replace(',', '.')))
  const valid =
    values.every((v, i) => (i === 0 ? /^\d+(?:[.,]\d{1,4})?$/ : /^\d+$/).test(v)) &&
    count > 0 &&
    results <= count
  const total = mode === 'ads' ? amount : amount * count
  return (
    <section
      aria-label={title}
      className="not-prose my-8 rounded-3xl bg-[#f2f2ef] p-5 text-[#111110] sm:p-7"
    >
      <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
      <div className="my-5 grid gap-4 sm:grid-cols-3">
        {labels.map((label, i) => (
          <label
            key={label}
            className="flex min-w-0 flex-col justify-between gap-2 text-sm font-medium"
          >
            {label}
            <input
              type="text"
              inputMode={i === 0 ? 'decimal' : 'numeric'}
              maxLength={10}
              value={values[i]}
              onChange={(e) =>
                setValues(values.map((value, j) => (i === j ? e.target.value : value)))
              }
              className="w-full rounded-xl border border-black/15 bg-white p-3 text-base tabular-nums focus:border-black focus:ring-black"
            />
          </label>
        ))}
      </div>
      <div aria-live="polite" className="grid gap-4 border-t border-black/15 pt-5 sm:grid-cols-2">
        {valid ? (
          units.map((unit, i) => (
            <div key={unit}>
              <div className="text-sm">{unit}</div>
              <div className="mt-1 break-words text-2xl font-semibold tracking-tight">
                {i === 1 && results === 0
                  ? 'Sin resultados'
                  : euro.format(
                      i === 1 ? total / results : mode === 'ads' ? amount / count : total
                    )}
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm sm:col-span-2">
            {mode === 'ads'
              ? 'Introduce un gasto válido, al menos un contacto y como máximo una venta por contacto.'
              : 'Introduce un coste válido, al menos un intento y como máximo una entrega por intento.'}
          </p>
        )}
      </div>
      <button
        type="button"
        className="mt-5 text-sm underline underline-offset-4"
        onClick={() => setValues(initial)}
      >
        Restablecer ejemplo
      </button>
    </section>
  )
}
