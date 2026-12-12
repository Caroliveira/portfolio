# Portfolio

A personal portfolio designed with a tactile aesthetic, featuring watercolor textures and recycled paper elements. For more details on the visual language, see [docs/DESIGN.md](docs/DESIGN.md). How to work on it: [AGENTS.md](AGENTS.md) and [ARQUITETURA.md](ARQUITETURA.md).

## Stack

- **Framework**: [Nuxt 3](https://nuxt.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)

## Setup

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev`: Starts the development server at `localhost:3000`.
- `npm run build`: Builds the application for production.
- `npm run preview`: Previews the production build locally.
- `npm run generate`: Generates the static site. Before it: unit tests and `npm audit --audit-level=high`; after it: security headers and the search checks. Cloudflare Pages runs this, so a failing check stops the deploy.
- `npm test`: `generate` plus the browser tests (Playwright with axe, mobile and desktop).
- `npm run smoke`: Quick check of the live site (`BASE=https://<branch>.portfolio-9kj.pages.dev npm run smoke` for a preview).

## Contact form

The form on the projects page posts to `functions/api/contact.ts`, a Cloudflare Pages Function that sends the message through [Resend](https://resend.com/). It needs the `RESEND_API_KEY` (a key with sending access only) and `TURNSTILE_SECRET_KEY` secrets in the Pages project, followed by a new deploy. Turnstile, Cloudflare's bot check, stays invisible unless Cloudflare asks the visitor to click. The sender domain, `linaoliveira.dev`, is verified in Resend.

Without the key the form shows an error with the contact email address. Functions don't run in `npm run dev`, so the form always fails there.
