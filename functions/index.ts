// Cloudflare Pages Function: runs only for "/" (the English home page).
// Sends visitors whose browser prefers Portuguese to /pt before any HTML is served,
// unless they already picked a language with the switch (cookie set by LangSwitch.vue).
// Deep links (/projects, /pt/projects…) and crawlers without Accept-Language are untouched.

const LANG_COOKIE = 'lang'

interface PagesContext {
  request: Request
  next: () => Promise<Response>
}

const cookieLang = (cookieHeader: string | null) =>
  cookieHeader?.match(new RegExp(`(?:^|;\\s*)${LANG_COOKIE}=(en|pt)`))?.[1]

// Picks the highest-weighted language among en/pt in Accept-Language.
const preferredLang = (acceptLanguage: string | null) => {
  if (!acceptLanguage) return undefined
  const ranked = acceptLanguage
    .split(',')
    .map((part) => {
      const [tag, ...params] = part.trim().toLowerCase().split(';')
      const q = params.find(p => p.trim().startsWith('q='))
      return { tag, q: q ? Number(q.trim().slice(2)) : 1 }
    })
    .filter(l => l.tag && !Number.isNaN(l.q))
    .sort((a, b) => b.q - a.q)
  return ranked.find(l => l.tag.startsWith('pt') || l.tag.startsWith('en'))?.tag.slice(0, 2)
}

export const onRequestGet = async ({ request, next }: PagesContext) => {
  const lang = cookieLang(request.headers.get('cookie')) ?? preferredLang(request.headers.get('accept-language'))

  if (lang !== 'pt') {
    const response = await next()
    const res = new Response(response.body, response)
    res.headers.append('Vary', 'Accept-Language, Cookie')
    return res
  }

  const url = new URL(request.url)
  url.pathname = '/pt'
  return new Response(null, {
    status: 302,
    headers: {
      Location: url.toString(),
      Vary: 'Accept-Language, Cookie',
      'Cache-Control': 'private, no-store'
    }
  })
}
