# Arquitetura

## Stack
- **Nuxt 3** + **Tailwind CSS** + **@nuxtjs/i18n**, gerado como site estático (`npm run generate`, saída em `dist`).
- **Cloudflare Pages** (projeto `portfolio`), com o domínio `linaoliveira.dev`. Publicação automática a cada push na `main`; os outros ramos viram prévias em `*.portfolio-9kj.pages.dev`.
- **Pages Functions** só onde precisa de servidor: `functions/index.ts` (idioma da página inicial) e `functions/api/contact.ts` (formulário). O resto são arquivos estáticos, grátis e sem limite.
- **Resend** envia o e-mail do formulário, de `portfolio@linaoliveira.dev` para `contato@linaoliveira.dev` (Email Routing encaminha para a caixa da Lina).
- **Turnstile** (anti-robô da Cloudflare), widget "portfolio - formulario de pedido".

## Pastas
| Pasta | O quê |
|---|---|
| `pages/` | as três páginas: início, apps (com o formulário) e carreira |
| `components/` | peças das páginas; `HireMe.vue` é o formulário, `LetterReceived.vue` a carta de confirmação |
| `composables/usePortfolio.ts` | conteúdo dos apps, carreira e dados estruturados da pessoa |
| `i18n/locales/` | textos em inglês e português |
| `functions/` | Pages Functions |
| `server/routes/sitemap.xml.ts` | sitemap, gerado no build |
| `scripts/` | `security-headers.mjs` (cabeçalhos e versão, depois do build) e `smoke.mjs` (teste rápido do site no ar) |
| `tests/unit/` | funções do servidor, rodam antes do build |
| `tests/build/` | busca, sitemap e cabeçalhos no site gerado, rodam depois do build |
| `tests/e2e/` | Playwright com axe, no celular (375 px) e no computador |

## Idiomas
Inglês na raiz, português em `/pt` (`prefix_except_default`). Quem chega em `/` com o navegador em português vai para `/pt` (`functions/index.ts`), a menos que já tenha escolhido o idioma no botão (cookie `lang`). Robôs sem `Accept-Language` ficam em `/`.

## Formulário de pedido
`POST /api/contact` confere, nesta ordem: origem (só o próprio site), tamanho, campo-isca, campos obrigatórios e tamanhos, segredos configurados, **Turnstile** e, por último, os limites (3 por hora por visitante e 20 por dia no total, na Cache API, aproximados por região). O Turnstile vem antes dos limites para um robô não gastar a cota das pessoas.

O widget do Turnstile carrega só quando a pessoa começa a preencher, fica invisível e aparece só se a Cloudflare pedir um clique. Em `nuxt dev` usa a chave de teste da Cloudflare, que sempre passa.

Segredos (Cloudflare Pages > Settings > Variables and secrets, em Production): `RESEND_API_KEY` e `TURNSTILE_SECRET_KEY`. Sem eles a API responde 503 e o formulário mostra o e-mail. Na prévia não há segredos, então o envio sempre falha lá. Erros vão para o log só com o status, nunca com os dados da pessoa.

## Segurança
- `dist/_headers` é escrito depois do build: CSP (scripts só do próprio site, do Turnstile e do Web Analytics, mais o hash do `window.__NUXT__`), HSTS, `nosniff`, `Referrer-Policy`, `Permissions-Policy` e `frame-ancestors 'none'`. Os arquivos de `/_nuxt/` ficam guardados por 1 ano (o nome muda a cada versão).
- DNS: DMARC `p=quarantine` desde 12/12/2026, porque o domínio manda e-mail pelo Resend (DKIM alinhado).
- Dependabot avisa e propõe atualizações; a auditoria de pacotes trava a publicação em aviso alto ou crítico.

## Testes e publicação
| Comando | O quê |
|---|---|
| `npm run test:unit` | funções do servidor (Node, sem dependência extra) |
| `npm run generate` | antes: testes de unidade + `npm audit --audit-level=high`; depois: cabeçalhos, versão e testes de busca |
| `npm run test:e2e` | Playwright + axe sobre o `dist` |
| `npm test` | `generate` + `test:e2e` |
| `npm run smoke` | teste rápido no site no ar (`BASE=` para a prévia, `EXPECT_COMMIT=` para esperar um commit) |

No GitHub Actions: `ci.yml` em todo push (Linux) e `smoke.yml` depois de cada push na `main`. A Cloudflare roda o mesmo `npm run generate`, então um teste quebrado não chega ao ar mesmo sem o Actions.

## Medição
Visitas pelo Cloudflare Web Analytics da zona, lidas pela central (`coletar.py`). Pedidos de projeto contados na caixa de `contato@`, em cada revisão. Os links para os apps levam `?ref=portfolio`.
