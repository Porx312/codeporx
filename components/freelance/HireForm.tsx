'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { serviceOptions } from '@/data/freelance'

const formSchema = z.object({
  name: z.string().min(2, { message: 'El nombre necesita al menos 2 caracteres.' }),
  email: z.string().email({ message: 'Escribe un email válido.' }),
  service: z.string().min(1, { message: 'Elige un servicio.' }),
  message: z.string().min(10, { message: 'Cuéntame un poco más: al menos 10 caracteres.' }),
})

type FormData = z.infer<typeof formSchema>

const fieldClass =
  'mt-2 w-full border-0 border-b border-white/35 bg-transparent px-0 py-3 text-base text-[#f3efe6] shadow-none ring-0 placeholder:text-white/40 focus:border-white focus:outline-none focus:ring-0'

export default function HireForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: '', email: '', service: '', message: '' },
  })

  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [serverMessage, setServerMessage] = useState<string | null>(null)

  async function onSubmit(data: FormData) {
    setSubmitStatus('idle')
    setServerMessage(null)

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!res.ok) {
        const payload = (await res.json()) as { message?: string }
        throw new Error(payload.message ?? 'No se pudo enviar el mensaje.')
      }

      setSubmitStatus('success')
      reset()
    } catch (err) {
      setSubmitStatus('error')
      setServerMessage(err instanceof Error ? err.message : 'No se pudo enviar el mensaje.')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8" noValidate>
      <div>
        <label htmlFor="name" className="text-sm text-[#f3efe6]">
          Nombre
        </label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          placeholder="Cómo te llamas"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
          className={fieldClass}
          {...register('name')}
        />
        {errors.name && (
          <p id="name-error" className="mt-2 text-sm text-[#f0b4a2]">
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="text-sm text-[#f3efe6]">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="tu@email.com"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className={fieldClass}
          {...register('email')}
        />
        {errors.email && (
          <p id="email-error" className="mt-2 text-sm text-[#f0b4a2]">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="service" className="text-sm text-[#f3efe6]">
          Qué necesitas
        </label>
        <select
          id="service"
          defaultValue=""
          aria-invalid={!!errors.service}
          aria-describedby={errors.service ? 'service-error' : undefined}
          className={`${fieldClass} cursor-pointer`}
          {...register('service')}
        >
          <option value="" disabled>
            Elige un servicio
          </option>
          {serviceOptions.map((option) => (
            <option key={option} value={option} className="bg-[#161513] text-[#f3efe6]">
              {option}
            </option>
          ))}
        </select>
        {errors.service && (
          <p id="service-error" className="mt-2 text-sm text-[#f0b4a2]">
            {errors.service.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="text-sm text-[#f3efe6]">
          El proyecto
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Qué vendes, a quién, y qué tendría que quedar resuelto."
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={`${fieldClass} resize-y`}
          {...register('message')}
        />
        {errors.message && (
          <p id="message-error" className="mt-2 text-sm text-[#f0b4a2]">
            {errors.message.message}
          </p>
        )}
      </div>

      <div aria-live="polite">
        {submitStatus === 'success' && (
          <p className="border border-[#d7e7d4] px-4 py-3 text-sm text-[#d7e7d4]">
            Mensaje enviado. Te respondo con qué haría, qué entra y qué queda fuera.
          </p>
        )}
        {submitStatus === 'error' && (
          <p className="border border-[#f0b4a2] px-4 py-3 text-sm text-[#f0b4a2]">
            {serverMessage ?? 'No se pudo enviar. Prueba de nuevo o escríbeme por GitHub.'}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center bg-[#f3efe6] px-6 py-4 text-sm font-medium tracking-wide text-[#161513] transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting ? 'Enviando...' : 'Enviar y pedir propuesta'}
      </button>
    </form>
  )
}
