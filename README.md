# Portfolio

A personal portfolio designed with a tactile aesthetic, featuring watercolor textures and recycled paper elements. For more details on the visual language, see the [Brand Identity](BRAND_IDENTITY.md).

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
- `npm run generate`: Generates a static version of the site.

## Contact form

The form on the projects page posts to `functions/api/contact.ts`, a Cloudflare Pages Function that sends the message through [Resend](https://resend.com/). It needs the `RESEND_API_KEY` secret in the Pages project (a key with sending access only), followed by a new deploy. The sender domain, `linaoliveira.dev`, is verified in Resend.

Without the key the form shows an error with the contact email address. Functions don't run in `npm run dev`, so the form always fails there.
