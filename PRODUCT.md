# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Principal: turista de Manaus e da região Norte tirando o primeiro visto
  (muitas vezes a família inteira), com medo da burocracia e de ter o visto
  recusado. Pesquisa no celular e decide conversando pelo WhatsApp.
- Também principal: quem já teve visto e precisa renovar.
- Outros públicos atendidos: estudantes e quem quer trabalhar fora
  (intercâmbio), clientes de todo o Brasil 100% online e clientes de língua
  espanhola da América Latina (atendidos pelo número do Peru).

## Product Purpose

Assessoria de vistos (americano, canadense, chinês e peruano), passaporte
brasileiro e intercâmbio. O site existe para levar o visitante à conversa no
WhatsApp, onde a análise inicial é gratuita. Sucesso: o visitante entende o
que a assessoria faz por ele e começa a conversa.

## Positioning

Assessoria de Manaus, com atendimento presencial em Manaus
(Rua Costa Azevedo, 9, sala 901, Centro) e em Brasília, e 100% online para o
país inteiro e para a América Latina em espanhol. Reconhecida como Empresa do
Ano 2025 e Empresa Destaque 2026. Parcelamento em até 10x sem juros no cartão.

Diferencial que o site conta: Manaus não faz entrevista de visto americano;
quem mora na cidade viaja para isso, e o preparo é feito antes, por gente daqui.
"Líder de mercado" saiu do site: só volta com uma fonte que comprove.

## Operating Context

- Tudo começa e acontece pelo WhatsApp: (92) 98126-5897 em português e
  +51 939 125 188 em espanhol. Instagram @amazonvisto.
- A assessoria monta a lista de documentos do caso, cuida do processo junto ao
  consulado ou embaixada e informa o cliente a cada etapa.
- Entrevista consular e coleta de biometria são feitas pessoalmente pelo
  solicitante, no posto consular.
- A decisão do visto é sempre do consulado.

## Capabilities and Constraints

- Site estático (HTML, CSS e JS puros), publicado no GitHub Pages a partir do
  branch `main` (cardosodan/AmazonVisto).
- Versão em espanhol (`es.html`) gerada do `index.html` por
  `scripts/gerar-es.mjs`; todo texto novo precisa do par de tradução lá.
- Pendentes, com `hidden` até a empresa informar: preços por serviço, itens
  específicos de cada serviço, nomes da equipe, e-mail, CNPJ e link do Reclame
  Aqui. A confirmar: o horário de atendimento (hoje: segunda a sexta, 9h às 18h, hora de Manaus).
- A confirmar com a empresa: modalidades citadas nas fichas (B1/B2, TRV, L/M).

## Brand Commitments

- Nome: Amazon Visto (`translate="no"`). Logo: o escudo com as bandeiras dos
  EUA e do Canadá (`images/logo.svg`, redesenhado em vetor sem mudar o desenho).
- Cores (decisão do usuário): azul-meia-noite, azul-marinho, vermelho, dourado
  e papel; as variações de tom e proporção ficam livres.
- Voz: profissional e clara, em nome da empresa ("nós", "nossa equipe"), em
  português simples, sem jargão de consulado; nunca promete aprovação.
- Visual (decisão do usuário, dezembro de 2026): sóbrio, com cantos retos; nada
  infantil nem cheio de formas redondas. Detalhes no `DESIGN.md`.
- O visto americano é o carro-chefe e tem o lugar de honra.

## Evidence on Hand

- Prêmios: Empresa do Ano 2025 e Empresa Destaque 2026 (como texto; sem
  imagem do certificado).
- "Milhares de clientes" atendidos; Instagram com cerca de 55 mil seguidores.
- Fotos próprias: a sala no Centro de Manaus (`images/sobre.webp`), o banner do
  avião (`images/banner.webp`) e as fotos dos serviços
  (`images/produto-1.webp` a `produto-12.webp`).
- Fotos de coleções abertas, com crédito no rodapé: `assets/` (Ponte
  Rio Negro, vídeo das nuvens; o Teatro Amazonas está de reserva), fontes em `assets/credits.json`.
- Regras de entrada que mudam (conferir de tempos em tempos): China sem visto
  para brasileiros até 30 dias, até 31/12/2028; Peru sem visto a turismo; Canadá
  com eTA para quem já teve visto canadense ou tem visto americano válido.
- Ausentes, e que não se inventam: nomes da equipe, quem entregou os prêmios, depoimentos, taxa de aprovação, anos de
  mercado, número exato de clientes, preços, logos de parceiros.

## Product Principles

1. O contato vem primeiro: o site inteiro leva ao WhatsApp, e a análise inicial
   gratuita é a porta de entrada.
2. Honestidade acima da venda: ninguém garante aprovação, e o site diz isso.
3. O visto americano primeiro; os outros serviços logo depois, completos.
4. Tirar o peso da burocracia: mostrar o caminho claro, etapa por etapa.
5. Bilíngue de verdade: o cliente de língua espanhola tem o mesmo site.

## Accessibility & Inclusion

Muitos visitantes chegam pelo celular, com conexão móvel: leitura confortável
em telas pequenas, botões grandes, e movimento reduzido respeitado.
