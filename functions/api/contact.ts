// Cloudflare Pages Function: POST /api/contact, the project request form (components/HireMe.vue).
// Forwards the message to CONTACT_TO through Resend, with the visitor as reply-to.
// Needs the RESEND_API_KEY and TURNSTILE_SECRET_KEY secrets (Cloudflare Pages > Settings > Variables and secrets).
// Without them, it answers 503 and the form points to the email address instead.

const CONTACT_TO = 'contato@linaoliveira.dev'
// Must stay on a domain verified in Resend; the visitor's address goes in reply_to.
const CONTACT_FROM = 'Portfólio <portfolio@linaoliveira.dev>'

const LIMITS = { name: 100, email: 200, message: 4000, details: 300 }
const MAX_BODY = 20_000

// The Resend quota is shared with other products, so a bot must not be able to drain it.
// Cache API counters are best effort (one per Cloudflare location), which is enough here.
const HOUR = 60 * 60
const PER_VISITOR = { max: 3, seconds: HOUR }
const EVERYONE = { max: 20, seconds: 24 * HOUR }

const SITEVERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

interface Context {
  request: Request
  env: { RESEND_API_KEY?: string, TURNSTILE_SECRET_KEY?: string }
}

const reply = (status: number, error?: string) =>
  Response.json(error ? { error } : { ok: true }, { status, headers: { 'Cache-Control': 'no-store' } })

// Asks Cloudflare whether the Turnstile token came from a person on this site, just now.
const isHuman = async (token: string, secret: string, ip: string | null) => {
  if (!token || token.length > 2048) return false
  const body = new FormData()
  body.append('secret', secret)
  body.append('response', token)
  if (ip) body.append('remoteip', ip)
  try {
    const res = await fetch(SITEVERIFY, { method: 'POST', body })
    return Boolean((await res.json() as { success?: boolean }).success)
  } catch {
    console.error('contact: could not reach turnstile')
    return false
  }
}

// Returns false once the key has used up its allowance; otherwise counts this use.
const allow = async (key: string, { max, seconds }: typeof EVERYONE) => {
  const cache = (caches as unknown as { default: Cache }).default
  const url = `https://contact-limit.invalid/${encodeURIComponent(key)}`
  const used = Number(await (await cache.match(url))?.text() ?? 0)
  if (used >= max) return false
  await cache.put(url, new Response(String(used + 1), { headers: { 'Cache-Control': `max-age=${seconds}` } }))
  return true
}

export const onRequestPost = async ({ request, env }: Context) => {
  // Browsers always send Origin on POST; other sites and simple scripts stop here.
  if (request.headers.get('origin') !== new URL(request.url).origin) return reply(403, 'origin')

  const raw = await request.text()
  if (raw.length > MAX_BODY) return reply(413, 'too_long')

  let data: Record<string, unknown>
  try {
    data = Object(JSON.parse(raw))
  } catch {
    return reply(400, 'invalid')
  }

  // Honeypot: people never see this field. Pretend it worked so bots don't adapt.
  if (data.website) return reply(200)

  const field = (key: keyof typeof LIMITS) => (typeof data[key] === 'string' ? (data[key] as string).trim() : '')
  const name = field('name').replace(/\s+/g, ' ')
  const email = field('email')
  const message = field('message')
  const details = field('details')

  const tooLong = Object.entries({ name, email, message, details })
    .some(([key, value]) => value.length > LIMITS[key as keyof typeof LIMITS])
  if (!name || !message || tooLong || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) return reply(400, 'invalid')

  if (!env.RESEND_API_KEY || !env.TURNSTILE_SECRET_KEY) return reply(503, 'not_configured')

  // Before the counters, so bots can't use up the allowance meant for people.
  const ip = request.headers.get('cf-connecting-ip')
  const token = typeof data.turnstile === 'string' ? data.turnstile : ''
  if (!await isHuman(token, env.TURNSTILE_SECRET_KEY, ip)) return reply(403, 'not_human')

  if (!await allow(`visitor:${ip ?? 'unknown'}`, PER_VISITOR) || !await allow('everyone', EVERYONE)) return reply(429, 'too_many')

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [CONTACT_TO],
        reply_to: email,
        subject: `Pedido de projeto: ${name}`,
        text: `Nome: ${name}\nEmail: ${email}\nPrazo e orçamento: ${details || '(não informado)'}\n\n${message}\n`
      })
    })
    if (res.ok) return reply(200)
    // Status only: the response body may repeat the visitor's data.
    console.error(`contact: resend answered ${res.status}`)
  } catch {
    console.error('contact: could not reach resend')
  }
  return reply(502, 'send_failed')
}
