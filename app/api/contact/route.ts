import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export async function POST(request: Request) {
  const body = await request.json()
  const name = String(body.name ?? '')
  const email = String(body.email ?? '')
  const service = String(body.service ?? '')
  const message = String(body.message ?? '')

  // Configurar el transporter de nodemailer
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: parseInt(process.env.EMAIL_PORT || '587'),
    secure: process.env.EMAIL_SECURE === 'true',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  })

  try {
    // Enviar el email
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: process.env.EMAIL_TO,
      subject: 'Nuevo mensaje de contacto',
      text: `
        Nombre: ${name}
        Email: ${email}
        Servicio: ${service}
        Mensaje: ${message}
      `,
      html: `
        <h1>Nuevo mensaje de contacto</h1>
        <p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Servicio:</strong> ${escapeHtml(service)}</p>
        <p><strong>Mensaje:</strong> ${escapeHtml(message)}</p>
      `,
    })

    return NextResponse.json({ message: 'Mensaje enviado con éxito' })
  } catch (error) {
    console.error('Error al enviar el email:', error)
    return NextResponse.json({ message: 'Error al enviar el mensaje' }, { status: 500 })
  }
}
