// Quick check of the live site after a deploy: `npm run smoke` (or BASE=https://<preview>.pages.dev).
// With EXPECT_COMMIT set, first waits until the deploy of that commit is live (dist/version.txt).
const BASE = (process.env.BASE ?? 'https://linaoliveira.dev').replace(/\/$/, '')
const EXPECT = process.env.EXPECT_COMMIT
const failures = []

const check = (ok, label) => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}`)
  if (!ok) failures.push(label)
}
const get = (path, headers = {}) => fetch(BASE + path, { headers, redirect: 'manual' })

if (EXPECT) {
  const until = Date.now() + 15 * 60_000
  for (;;) {
    const live = (await get(`/version.txt?t=${Date.now()}`).then(r => r.text()).catch(() => '')).trim()
    if (live === EXPECT) break
    if (Date.now() > until) {
      console.log(`FAIL commit ${EXPECT} not live after 15 minutes (live: ${live || 'unknown'})`)
      process.exit(1)
    }
    await new Promise(r => setTimeout(r, 20_000))
  }
  console.log(`ok   commit ${EXPECT} is live`)
}

for (const [path, text] of [
  ['/', 'Carolina Ribeiro Oliveira'],
  ['/pt', 'Carolina Ribeiro Oliveira'],
  ['/projects', 'id="contact"'],
  ['/pt/projects', 'id="contact"'],
  ['/experience', 'iFood'],
  ['/pt/experience', 'iFood'],
  ['/sitemap.xml', '<loc>'],
  ['/robots.txt', 'Sitemap:']
]) {
  const res = await get(path, { 'accept-language': 'en' })
  check(res.status === 200 && (await res.text()).includes(text), `${path} answers 200 with its content`)
}

const page = await get('/pt/projects')
check(/frame-ancestors 'none'/.test(page.headers.get('content-security-policy') ?? ''), 'pages send the CSP')
check((page.headers.get('strict-transport-security') ?? '').includes('max-age='), 'pages send HSTS')

const home = await get('/', { 'accept-language': 'pt-BR,pt;q=0.9' })
check(home.status === 302 && home.headers.get('location')?.endsWith('/pt'), '/ sends Portuguese browsers to /pt')

check((await get('/nao-existe')).status === 404, 'unknown pages answer 404')

const contact = (headers) => fetch(`${BASE}/api/contact`, { method: 'POST', headers, body: '{"name":"Smoke"}' })
check((await contact({ origin: BASE, 'content-type': 'application/json' })).status === 400, 'the form API refuses an incomplete request')
check((await contact({ origin: 'https://example.com' })).status === 403, 'the form API refuses other sites')

if (failures.length) {
  console.log(`\n${failures.length} check(s) failed on ${BASE}`)
  process.exit(1)
}
console.log(`\nAll good on ${BASE}`)
