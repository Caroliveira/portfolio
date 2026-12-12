// Reads the generated site in dist/ (runs after `nuxt generate`), so a change can't silently
// drop what search engines, AI assistants and link previews read.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

const SITE = 'https://linaoliveira.dev'
const PAGES = [
  { path: '/', file: 'index.html', lang: 'en', types: ['ProfilePage', 'WebSite'] },
  { path: '/pt', file: 'pt.html', lang: 'pt', types: ['ProfilePage', 'WebSite'] },
  { path: '/projects', file: 'projects.html', lang: 'en', types: [] },
  { path: '/pt/projects', file: 'pt/projects.html', lang: 'pt', types: [] },
  { path: '/experience', file: 'experience.html', lang: 'en', types: ['ProfilePage'] },
  { path: '/pt/experience', file: 'pt/experience.html', lang: 'pt', types: ['ProfilePage'] }
]

const read = (file: string) => readFileSync(`dist/${file}`, 'utf8')
const meta = (html: string, key: string) =>
  html.match(new RegExp(`<meta[^>]+(?:name|property)="${key}"[^>]+content="([^"]*)"`))?.[1]
const jsonLd = (html: string) =>
  [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]))

for (const { path, file, lang, types } of PAGES) describe(path, () => {
  const html = read(file)

  it('has a title and a description of a useful size', () => {
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1] ?? ''
    assert.ok(title.length > 10)
    assert.ok(title.length <= 70)
    const description = meta(html, 'description') ?? ''
    assert.ok(description.length > 50)
    assert.ok(description.length <= 320)
  })

  it('points to itself as canonical and lists both languages', () => {
    assert.ok(html.includes(`rel="canonical" href="${SITE}${path === '/' ? '' : path}"`), `rel="canonical" href="${SITE}${path === '/' ? '' : path}"`)
    assert.match(html, /hreflang="pt-BR"/)
    assert.match(html, /hreflang="en-US"/)
    assert.match(html, new RegExp(`<html[^>]+lang="${lang === 'pt' ? 'pt-BR' : 'en-US'}"`))
  })

  it('has a link preview', () => {
    assert.ok(meta(html, 'og:title'))
    assert.ok(meta(html, 'og:description'))
    assert.equal(meta(html, 'og:image'), `${SITE}/og-image.jpg`)
    assert.equal(meta(html, 'twitter:card'), 'summary_large_image')
  })

  it('has valid structured data', () => {
    const found = jsonLd(html).map(item => item['@type'])
    for (const type of types) assert.ok(found.includes(type), type)
    if (!types.length) assert.ok(found.length > 0)
  })

  it('keeps the text in the HTML, not only in JavaScript', () => {
    const text = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ')
    assert.ok(text.replace(/\s+/g, ' ').length > 1000)
  })
})

describe('sitemap and robots', () => {
  it('lists every page in the sitemap', () => {
    const sitemap = read('sitemap.xml')
    for (const { path } of PAGES) assert.ok(sitemap.includes(`<loc>${SITE}${path}</loc>`), `<loc>${SITE}${path}</loc>`)
  })

  it('lets everyone in, AI crawlers included, and points to the sitemap', () => {
    const robots = read('robots.txt')
    assert.match(robots, /User-agent: \*\s+Allow: \//)
    assert.doesNotMatch(robots, /Disallow: \/\s*$/m)
    assert.ok(robots.includes(`Sitemap: ${SITE}/sitemap.xml`), `Sitemap: ${SITE}/sitemap.xml`)
  })
})

describe('security headers', () => {
  const headers = existsSync('dist/_headers') ? read('_headers') : ''

  it('sends HSTS, CSP and nosniff on every path', () => {
    assert.match(headers, /^\/\*$/m)
    assert.ok(headers.includes('Strict-Transport-Security: max-age=31536000'), 'Strict-Transport-Security: max-age=31536000')
    assert.ok(headers.includes('X-Content-Type-Options: nosniff'), 'X-Content-Type-Options: nosniff')
    assert.ok(headers.includes("frame-ancestors 'none'"), "frame-ancestors 'none'")
    assert.ok(!headers.includes("'unsafe-inline' https://challenges"))
  })

  it('allows every inline script by its hash', () => {
    for (const { file } of PAGES) {
      for (const [, attrs, body] of read(file).matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
        if (/\bsrc=|application\/(ld\+)?json/.test(attrs) || !body.trim()) continue
        assert.ok(headers.includes(`'sha256-${createHash('sha256').update(body).digest('base64')}'`), `'sha256-${createHash('sha256').update(body).digest('base64')}'`)
      }
    }
  })
})
