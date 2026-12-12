// Runs after `nuxt generate` (npm postgenerate): writes dist/_headers for Cloudflare Pages and dist/version.txt.
// The only inline script Nuxt emits is the window.__NUXT__ config, so the CSP allows it by hash
// instead of 'unsafe-inline'. Inline style attributes come from Vue bindings, hence style-src.
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const DIST = 'dist'

const htmlFiles = (dir) => readdirSync(dir).flatMap((name) => {
  const path = join(dir, name)
  if (statSync(path).isDirectory()) return htmlFiles(path)
  return name.endsWith('.html') ? [path] : []
})

const hashes = new Set()
for (const file of htmlFiles(DIST)) {
  for (const [, attrs, body] of readFileSync(file, 'utf8').matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
    // JSON-LD and the Nuxt payload are data, not code: CSP doesn't apply to them.
    if (/\bsrc=/.test(attrs) || /type="application\/(ld\+)?json"/.test(attrs) || !body.trim()) continue
    hashes.add(`'sha256-${createHash('sha256').update(body).digest('base64')}'`)
  }
}

export const csp = [
  "default-src 'self'",
  `script-src 'self' ${[...hashes].join(' ')} https://challenges.cloudflare.com https://static.cloudflareinsights.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self' https://cloudflareinsights.com",
  'frame-src https://challenges.cloudflare.com',
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests'
].join('; ')

const headers = `/*
  Content-Security-Policy: ${csp}
  Strict-Transport-Security: max-age=31536000
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()

/_nuxt/*
  Cache-Control: public, max-age=31536000, immutable
`

writeFileSync(join(DIST, '_headers'), headers)

// Lets the smoke test know which commit is live. Cloudflare Pages sets CF_PAGES_COMMIT_SHA.
writeFileSync(join(DIST, 'version.txt'), `${process.env.CF_PAGES_COMMIT_SHA ?? 'local'}\n`)
console.log(`_headers written with ${hashes.size} script hash(es)`)
