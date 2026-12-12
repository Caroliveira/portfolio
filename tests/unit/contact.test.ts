import assert from 'node:assert/strict'
import { afterEach, beforeEach, describe, it } from 'node:test'
import { onRequestPost } from '../../functions/api/contact.ts'

const ORIGIN = 'https://linaoliveira.dev'
const env = { RESEND_API_KEY: 're_test', TURNSTILE_SECRET_KEY: 'turnstile_test' }
const valid = { name: 'Maria  Teste', email: 'maria@example.com', message: 'Preciso de um app', details: '', turnstile: 'token-ok' }

// Cache API stand-in: the rate limit keeps its counters there.
const store = new Map<string, string>()
const fakeCache = {
  match: async (url: string) => (store.has(url) ? new Response(store.get(url)) : undefined),
  put: async (url: string, res: Response) => { store.set(url, await res.text()) }
}

const original = { fetch: globalThis.fetch, error: console.error }
let sentToResend: Array<Record<string, unknown>>
let resendStatus: number
let turnstileOk: boolean
let logged: string[]

const post = (body: unknown, { origin = ORIGIN, ip = '203.0.113.1', raw }: { origin?: string, ip?: string, raw?: string } = {}) =>
  onRequestPost({
    request: new Request(`${ORIGIN}/api/contact`, {
      method: 'POST',
      headers: { 'origin': origin, 'cf-connecting-ip': ip, 'content-type': 'application/json' },
      body: raw ?? JSON.stringify(body)
    }),
    env
  })

beforeEach(() => {
  store.clear()
  sentToResend = []
  resendStatus = 200
  turnstileOk = true
  logged = []
  Object.assign(globalThis, { caches: { default: fakeCache } })
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    if (url.includes('turnstile')) {
      const form = init.body as FormData
      return Response.json({ success: turnstileOk && form.get('response') === 'token-ok' && form.get('secret') === env.TURNSTILE_SECRET_KEY })
    }
    sentToResend.push(JSON.parse(init.body as string))
    return new Response('maria@example.com', { status: resendStatus })
  }) as typeof fetch
  console.error = (message: string) => { logged.push(message) }
})

afterEach(() => {
  globalThis.fetch = original.fetch
  console.error = original.error
})

describe('POST /api/contact', () => {
  it('sends a valid request to the inbox, with the visitor as reply-to', async () => {
    const res = await post(valid)
    assert.equal(res.status, 200)
    assert.deepEqual(await res.json(), { ok: true })
    const [sent] = sentToResend
    assert.deepEqual(sent.to, ['contato@linaoliveira.dev'])
    assert.equal(sent.reply_to, 'maria@example.com')
    assert.equal(sent.subject, 'Pedido de projeto: Maria Teste')
    assert.match(sent.text as string, /Prazo e orçamento: \(não informado\)/)
  })

  it('refuses other sites', async () => {
    assert.equal((await post(valid, { origin: 'https://evil.example' })).status, 403)
    assert.equal(sentToResend.length, 0)
  })

  it('refuses bodies that are too big or not JSON', async () => {
    assert.equal((await post(null, { raw: 'x'.repeat(20_001) })).status, 413)
    assert.equal((await post(null, { raw: 'not json' })).status, 400)
  })

  for (const [label, change] of [
    ['no name', { name: ' ' }],
    ['a bad email', { email: 'maria' }],
    ['no message', { message: '' }],
    ['a message that is too long', { message: 'x'.repeat(4001) }]
  ] as const) {
    it(`refuses ${label}`, async () => {
      assert.equal((await post({ ...valid, ...change })).status, 400)
      assert.equal(sentToResend.length, 0)
    })
  }

  it('pretends to accept the honeypot without sending', async () => {
    assert.equal((await post({ ...valid, website: 'http://spam' })).status, 200)
    assert.equal(sentToResend.length, 0)
  })

  it('refuses without a valid Turnstile token, before using the allowance', async () => {
    assert.equal((await post({ ...valid, turnstile: '' })).status, 403)
    turnstileOk = false
    assert.equal((await post(valid)).status, 403)
    assert.equal(store.size, 0)
    assert.equal(sentToResend.length, 0)
  })

  it('answers 503 while a secret is missing', async () => {
    const res = await onRequestPost({
      request: new Request(`${ORIGIN}/api/contact`, { method: 'POST', headers: { origin: ORIGIN }, body: JSON.stringify(valid) }),
      env: { RESEND_API_KEY: 're_test' }
    })
    assert.equal(res.status, 503)
  })

  it('limits each visitor to 3 an hour', async () => {
    for (let i = 0; i < 3; i++) assert.equal((await post(valid)).status, 200)
    assert.equal((await post(valid)).status, 429)
    assert.equal((await post(valid, { ip: '203.0.113.2' })).status, 200)
  })

  it('limits everyone together to 20 a day', async () => {
    for (let i = 0; i < 20; i++) assert.equal((await post(valid, { ip: `198.51.100.${i}` })).status, 200)
    assert.equal((await post(valid, { ip: '198.51.100.99' })).status, 429)
  })

  it('answers 502 when Resend fails, logging only the status', async () => {
    resendStatus = 500
    assert.equal((await post(valid)).status, 502)
    assert.deepEqual(logged, ['contact: resend answered 500'])
  })
})
