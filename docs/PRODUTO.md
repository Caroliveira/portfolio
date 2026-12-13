# Produto

## Para quem
1. **Quem pode contratar a Lina** (recrutadores, empresas): precisa ver em segundos o que ela faz, o trabalho fixo atual e a trajetória.
2. **Quem tem uma ideia de app** e procura alguém para fazer: precisa entender que ela aceita projetos sob encomenda e conseguir pedir sem sair da página.
3. **Quem chega por um dos apps** (Cãozada, Trem que Sorteia, Itinera, kicumê?, Nudge): conhece quem fez e os outros apps.

## Promessa
Produtos e apps próprios, feitos com capricho, do design à publicação: o Cãozada, um produto para negócios, e apps para problemas do dia a dia. E ela faz o mesmo para outras pessoas.

## Diferenciais reais (os únicos que a divulgação pode usar)
- Os apps da página existem e estão no ar (cada um com o seu estado: web, Play Store ou teste).
- Ela faz o caminho inteiro: ideia, design, código, publicação e medição.
- Responde os pedidos em até 3 dias.
- Engenheira de Software de IA no trabalho fixo, com mais de 7 anos de frontend, backend e mobile.

## Páginas
- **Início:** o produto em destaque ("Meu produto": Cãozada), os outros apps em "Mais da bancada" ("Apps que eu idealizei e construí"), o cartão "Sob encomenda" (leva ao formulário) e o cartão do trabalho fixo (leva à carreira). Tem de explicar em 5 segundos, no celular, o que ela faz.
- **Apps:** duas seções, "Meu produto" e "Mais da bancada". Cada app com o que resolve, o que faz, estado (no ar, Play Store, teste) e link com `?ref=portfolio`. Termina no formulário de pedido.
  - **Sem base técnica na tela** (decisão da Lina, 13/12/2026): a página fala com quem pode virar cliente, e a lista de tecnologias afasta esse público. As tecnologias ficam só nos dados para busca (`keywords`). Pelo mesmo motivo, a frase, a descrição e "O que faz" de cada app falam a língua de quem usa ("funciona sem internet", não "PWA offline-first"). A parte técnica fica na Carreira. As linhas de "O que faz" vão em letra normal (só a primeira maiúscula e os nomes próprios), nunca Com Cada Palavra Maiúscula.
- **Carreira:** linha do tempo das empresas e papéis.

## O Cãozada no site
- Entrou em 13/12/2026, no ar em caozada.com.br. Não é um app pessoal: é um produto para quem cuida de cães como negócio, por isso tem lugar próprio (`kind: 'product'` em `usePortfolio.ts`).
- Só os diferenciais reais do `docs/PRODUTO.md` do Cãozada. Sem preço aqui (o repositório é público e o preço muda) e sem nome de cliente.

## Formulário de pedido
- Campos: nome, e-mail, o que precisa e para quem, prazo e orçamento (opcional).
- Diz que ela pega poucos projetos e responde em até 3 dias, e que o e-mail serve só para responder.
- Depois do envio, a carta "Chegou aqui, {nome}!" com o e-mail que a pessoa digitou.
- Se falhar, o texto continua no formulário e aparece o e-mail `contato@linaoliveira.dev`.
- O ok sobre oferecer trabalho sob encomenda foi decisão da Lina em 11/12/2026, registrada na central.

## Medição
- **Chegam:** visitas (Web Analytics).
- **Ação principal:** pedidos de projeto recebidos, contados na caixa de e-mail.
