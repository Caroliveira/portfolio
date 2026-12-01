// Prerendered at build time (see nitro.prerender.routes), so <lastmod> is the deploy date.
const pages = [
  { path: '/', priority: '1.0' },
  { path: '/projects', priority: '0.9' },
  { path: '/experience', priority: '0.6' }
]

// English lives at the root, Portuguese under /pt (i18n strategy: prefix_except_default).
const locales = [
  { hreflang: 'en-US', prefix: '' },
  { hreflang: 'pt-BR', prefix: '/pt' }
]

const localizedPath = (prefix: string, path: string) => (prefix && path === '/' ? prefix : `${prefix}${path}`)

export default defineEventHandler((event) => {
  const { public: { siteUrl } } = useRuntimeConfig(event)
  const lastmod = new Date().toISOString().slice(0, 10)

  const urls = pages.flatMap(({ path, priority }) => {
    const alternates = [
      ...locales.map(l => `    <xhtml:link rel="alternate" hreflang="${l.hreflang}" href="${siteUrl}${localizedPath(l.prefix, path)}"/>`),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}${path}"/>`
    ].join('\n')

    return locales.map(l => `  <url>
    <loc>${siteUrl}${localizedPath(l.prefix, path)}</loc>
${alternates}
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>`)
  }).join('\n')

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`
})
