import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { onRequestGet } from '../../functions/index.ts'

const page = () => new Response('<html>home</html>', { headers: { 'content-type': 'text/html' } })

const visit = (headers: Record<string, string>) =>
  onRequestGet({ request: new Request('https://linaoliveira.dev/', { headers }), next: async () => page() })

describe('GET / language choice', () => {
  it('sends Portuguese browsers to /pt', async () => {
    const res = await visit({ 'accept-language': 'pt-BR,pt;q=0.9,en;q=0.8' })
    assert.equal(res.status, 302)
    assert.equal(res.headers.get('location'), 'https://linaoliveira.dev/pt')
  })

  it('keeps English browsers and crawlers on /', async () => {
    assert.equal((await visit({ 'accept-language': 'en-US,en;q=0.9' })).status, 200)
    assert.equal((await visit({})).status, 200)
  })

  it('follows the language picked with the switch', async () => {
    assert.equal((await visit({ 'accept-language': 'pt-BR', 'cookie': 'lang=en' })).status, 200)
    assert.equal((await visit({ 'accept-language': 'en-US', 'cookie': 'lang=pt' })).status, 302)
  })

  it('picks the highest-weighted language', async () => {
    assert.equal((await visit({ 'accept-language': 'en;q=0.5,pt;q=0.9' })).status, 302)
  })
})
