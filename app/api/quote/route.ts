import { createTransport } from 'nodemailer'
import { offers, budgets } from '@/data/offers'

const attempts = new Map<string, number[]>()
const reply = (status: number) => Response.json({ ok: status === 200 }, { status })
export async function POST(req: Request) {
  if (
    req.headers.get('origin') !== new URL(req.url).origin ||
    !req.headers.get('content-type')?.startsWith('application/json')
  )
    return reply(403)
  if (Number(req.headers.get('content-length')) > 20000) return reply(413)
  const body = await req.json().catch(() => null)
  if (!body || body.website) return reply(400)
  const [name, email, company, service, budget, message] = [
    'name',
    'email',
    'company',
    'service',
    'budget',
    'message',
  ].map((k) => (typeof body[k] === 'string' ? body[k].trim() : ''))
  const title = offers.find((o) => o.id === service)?.es[0] || (service === 'other' ? 'Otro' : '')
  if (
    !name ||
    name.length > 100 ||
    email.length > 254 ||
    !/^[^\s<>,;@"\\]+@[^\s<>,;@"\\]+\.[^\s<>,;@"\\]+$/.test(email) ||
    company.length > 150 ||
    !title ||
    (budget && !budgets.includes(budget)) ||
    message.length < 10 ||
    message.length > 3000 ||
    /[\r\n]/.test(name + company)
  )
    return reply(400)
  const now = Date.now()
  const key =
    req.headers.get('x-real-ip') || req.headers.get('x-forwarded-for')?.split(',')[0] || 'local'
  for (const [ip, times] of attempts)
    if (times[times.length - 1] < now - 600000) attempts.delete(ip)
  const recent = (attempts.get(key) || []).filter((n) => n > now - 600000)
  if (recent.length >= 4 || attempts.size > 5000) return reply(429)
  attempts.set(key, [...recent, now])
  const {
    EMAIL_HOST: host,
    EMAIL_PORT,
    EMAIL_USER: user,
    EMAIL_PASS: pass,
    EMAIL_FROM: from,
    EMAIL_TO: to,
    EMAIL_SECURE,
  } = process.env
  if (!host || !user || !pass || !from || !to) return reply(503)
  const port = Number(EMAIL_PORT || 587)
  try {
    const mail = createTransport({
      host,
      port,
      secure: EMAIL_SECURE === 'true' || port === 465,
      requireTLS: true,
      auth: { user, pass },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 12000,
    })
    const result = await mail.sendMail({
      from,
      to,
      replyTo: email,
      subject: 'Codeporx · ' + title,
      text: [name, email, company, title, budget || 'Sin presupuesto definido', '', message].join(
        '\n'
      ),
    })
    return reply(result.accepted.length ? 200 : 502)
  } catch {
    return reply(502)
  }
}
