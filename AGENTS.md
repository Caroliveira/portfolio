# AGENTS.md: como trabalhar neste projeto

Manual para agentes de IA (Claude Code e outros) que mexem no **portfolio da Lina**, em https://linaoliveira.dev. Leia antes de qualquer tarefa.

## Leia também
- [ARQUITETURA.md](ARQUITETURA.md): stack, pastas, formulário, segurança, testes e publicação.
- [docs/PRODUTO.md](docs/PRODUTO.md): para quem é o site, o que cada página precisa dizer e o que a divulgação pode prometer.
- [docs/DESIGN.md](docs/DESIGN.md): marca, cores, fontes, movimento e acessibilidade.
- [README.md](README.md): visão geral, comandos e publicação.

Se uma regra destes arquivos mudar durante o trabalho, **atualize o arquivo na mesma tarefa**.

## Contexto que não pode ser esquecido
- **O site está no ar e recebe pedidos de projeto reais** pelo formulário da página de apps. Nada pode quebrar o envio.
- **Cada push na `main` publica sozinho** na Cloudflare Pages. Por isso: trabalhe num ramo e só junte na `main` com o ok da Lina.
- Dois idiomas: inglês na raiz (`/`) e português em `/pt`. Todo texto novo entra nos dois (`i18n/locales/en.json` e `pt.json`).
- O repositório é **público**: nada de preço, pesquisa de mercado, contrato ou dado pessoal aqui. Isso fica na central (`~/Documents/projects/central/portfolio/`).
- Converse com a Lina em **português do Brasil**, direto e sem jargão. Código e comentários em inglês.

## Fluxo de trabalho
1. **Mudança visual ou de texto:** `npm run dev` (http://localhost:3000), confira no computador e no celular (375 px) e **mande print** antes de propor publicar.
2. **Escolhas de design:** traga 2 ou 3 versões lado a lado, com uma recomendação.
3. **Prévia antes de produção:** todo ramo enviado ao GitHub vira uma prévia em `https://<ramo>.portfolio-9kj.pages.dev`. Passe o link para a Lina conferir. Rode `BASE=<link da prévia> npm run smoke` nela (o envio de e-mail não funciona na prévia: os segredos existem só em produção).
4. **Publicar só com o ok explícito dela** ("pode publicar"): junte o ramo na `main` e mande para o GitHub. O ok vale para aquela mudança, não para as próximas.
5. **Depois de publicar:** o GitHub Actions espera a Cloudflare publicar aquele commit e roda o `npm run smoke` em produção. Confira que passou.

## Definição de pronto
- `npm test` passando: auditoria de pacotes, testes de unidade, geração do site com os testes de busca e cabeçalhos, e testes no navegador (celular e computador, com axe).
- Nenhuma violação de acessibilidade (WCAG 2.2 AA). Texto normal com contraste de pelo menos 4,5:1; texto grande, 3:1.
- Funciona em 375 px sem rolagem lateral.
- Texto novo nos dois idiomas.
- Docs atualizadas se alguma regra mudou.

## Publicação (checklist)
1. Tudo em commit e o ramo já conferido na prévia.
2. A Cloudflare roda `npm run generate`, que **já trava a publicação** se um teste de unidade falhar, se houver aviso alto ou crítico nos pacotes ou se os testes de busca e cabeçalhos falharem.
3. Segredo novo vai em Cloudflare Pages > portfolio > Settings > Variables and secrets, **digitado pela Lina**, seguido de um novo deploy.

## Regras de segurança para o agente
- **Nunca** digite senhas, chaves ou códigos de verificação. A Lina entra nas contas e cola os segredos.
- **Nunca** envie e-mails ou mensagens em nome dela. Não use o formulário de produção para testar sem ela pedir: cada envio vai para a caixa dela e gasta a cota do Resend.
- **Nunca** coloque o e-mail ou dados pessoais dela em serviços externos.
- Mudança na conta da Cloudflare (DNS, Turnstile, segredos) só com o ok dela e anotada em `central/cloudflare/README.md`.

## Convenções de código
- Nuxt 3 gerado como site estático; nada de rota com servidor além das Pages Functions em `functions/`.
- **Sem script inline novo:** a CSP só libera, por hash, o `window.__NUXT__` que o Nuxt escreve. Script de fora entra na lista de `scripts/security-headers.mjs`.
- Funções em vez de classes, comentários curtos com o porquê.
- Tudo que vem do formulário é conferido no servidor (`functions/api/contact.ts`): formato, tamanho, origem, anti-robô e limite.
