// https://nuxt.com/docs/api/configuration/nuxt-config
const siteUrl = 'https://linaoliveira.dev'
// Turnstile widget "portfolio - formulario de pedido" (linaoliveira.dev and the pages.dev previews).
// The site key is public; the secret lives only in Cloudflare Pages (TURNSTILE_SECRET_KEY).
const turnstileSiteKey = '0x4AAAAAAGsQnHrzTL4x1t4v'
// Cloudflare's always-pass test key, for `nuxt dev` on localhost.
const turnstileTestKey = '1x00000000000000000000AA'

export default defineNuxtConfig({
  app: {
    pageTransition: { name: 'theme-fade', mode: 'out-in' },
    head: {
      title: 'Carolina Ribeiro Oliveira | Software Engineer',
      meta: [
        { name: 'description', content: 'I build my own apps for everyday problems, from a Secret Santa that runs on WhatsApp to an AI trip planner. Software Engineer, frontend and AI.' },
        { name: 'author', content: 'Carolina Ribeiro Oliveira' },
        { name: 'theme-color', content: '#EBE7DE' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Lina Oliveira' },
        { property: 'og:image', content: `${siteUrl}/og-image.jpg` },
        { property: 'og:image:type', content: 'image/jpeg' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'Carolina Ribeiro Oliveira, Software Engineer, Frontend & AI' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: `${siteUrl}/og-image.jpg` }
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96.png' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/icon-192.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }
      ]
    }
  },
  fonts: {
    defaults: {
      styles: ['normal'],
      subsets: ['latin', 'latin-ext']
    },
    families: [
      { name: 'Inter', provider: 'google', weights: [400, 500, 700, 900] },
      { name: 'Playfair Display', provider: 'google', weights: [400, 700, 900] },
      { name: 'Caveat', provider: 'google', weights: [400, 700] }
    ]
  },
  nitro: {
    prerender: {
      // Emit /projects.html instead of /projects/index.html so the host serves
      // /projects directly, matching the canonical URLs (no trailing-slash redirect).
      autoSubfolderIndex: false,
      routes: ['/', '/pt', '/sitemap.xml']
    }
  },
  runtimeConfig: {
    public: { siteUrl, turnstileSiteKey }
  },
  $development: {
    runtimeConfig: { public: { turnstileSiteKey: turnstileTestKey } }
  },
  i18n: {
    baseUrl: siteUrl,
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
    locales: [
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
      { code: 'pt', language: 'pt-BR', name: 'Português', file: 'pt.json' }
    ]
  },
  modules: ['@nuxtjs/tailwindcss', '@nuxt/fonts', '@nuxtjs/i18n'],
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true }
})
