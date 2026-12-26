---
name: Amazon Visto
description: Um escritório de assessoria de vistos, sóbrio, claro e direto.
colors:
  noite: "#070b2e"
  tinta: "#0f1862"
  papel: "#f3f4f1"
  branco: "#ffffff"
  ouro: "#c9a45c"
  vermelho: "#b3121f"
  vermelho-escuro: "#8c0d18"
  tinta-suave: "#434b70"
  fio: "#cdd0da"
  claro-suave: "#cfd3e6"
typography:
  capa:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.125rem, 1.35rem + 3vw, 3.875rem)"
    fontWeight: 600
  titulo:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.875rem, 1.35rem + 2vw, 3rem)"
    fontWeight: 600
  item:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.1875rem, 1.1rem + 0.35vw, 1.375rem)"
    fontWeight: 600
  texto:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
rounded:
  canto: "3px"
spacing:
  margem: "20px / 40px / 80px"
  conteudo: "1280px"
  entre: "clamp(64px, 8vw, 120px)"
  altura-barra: "68px / 76px"
---

# Design System: Amazon Visto

## Overview

O site se apresenta como um escritório de assessoria: letra firme, cantos
retos, fotos inteiras e informação em linhas, como num contrato bem escrito.

Decisão do usuário (dezembro de 2026): a versão anterior, com balões de
conversa, carimbos, cartão de embarque e cartão-postal, pareceu infantil e com
formas redondas demais. **Não volte a esses elementos.** O logo e as cores
ficaram.

## Colors

- **Noite e Tinta** (azuis): capa, "Como funciona", contato e rodapé; Tinta é
  também a cor dos títulos no claro.
- **Branco e Papel**: os fundos claros, alternados entre as seções.
- **Vermelho**: só ações (botões) e os sinais de conferido das listas; no mapa,
  a rota de Brasília.
- **Ouro**: só detalhe pequeno (números das etapas, ponto de Manaus no mapa).
- **Fio**: linhas de 1px que separam a informação.

## Typography

Uma família só: Archivo variável (`fonts/archivo.woff2`, licença OFL ao lado).
Títulos em 600 com espaçamento levemente fechado; texto em 400. Sem texto todo
em maiúsculas e sem letra decorativa.

## Layout

- `--lado` centraliza o conteúdo em 1280px e dá a margem da página.
- Texto alinhado à esquerda. Seções separadas por espaço e cor de fundo.
- Informação em linhas de rótulo e valor (`.linhas`), não em cartões iguais.
- No computador a margem de 80px deixa o botão flutuante ao lado do conteúdo.

## Shapes & Elevation

- Botões e campos: 3px. Fotos, caixas e campos de cor: cantos retos.
- Sem sombra nas seções; só o botão flutuante tem uma, para se soltar do fundo.

## Components

- **Barra**: branca, fixa, com os links e o botão "Falar no WhatsApp". Abaixo de
  1240px vira menu.
- **Capa**: o avião à esquerda (foto espelhada no CSS) e o texto à direita,
  sobre azul; embaixo, a faixa `.fatos`. Escolha do usuário (dezembro de 2026):
  a primeira tela não volta a ter texto à esquerda e imagem à direita, e o
  resto da página não muda junto.
- **Serviços**: lista (`.servico`) e ficha (`.ficha`). No celular a lista é uma
  grade de 3 por 2 que fica grudada no topo durante a seção.
- **Como funciona**: quatro linhas, com uma frase em cada.
- **Céu**: o vídeo das nuvens, de ponta a ponta, com a frase da empresa.
- **Onde atendemos**: dados do escritório, Manaus vista do alto, mapa do Google.
- **O consulado é longe**: o mapa do Brasil com as cinco cidades de entrevista.
- **Dúvidas**: sanfona com linhas; uma aberta por vez.
- **Contato**: formulário branco que mostra a mensagem antes de enviar.
- **Botão flutuante**: quadrado, some na capa, no céu, no contato e no rodapé.

## Movimento

Entradas curtas ao rolar e resposta ao passar o mouse. Com "reduzir movimento"
ligado, nada se mexe e o vídeo fica parado. Sem JavaScript, tudo aparece.

## Do's and Don'ts

- Faça: pouco texto (pedido do usuário, dezembro de 2026). Uma ideia por seção,
  frases curtas, e cada informação num lugar só. O resto vai na conversa.
- Faça: escrever como empresa ("nós", "nossa equipe"), em frases curtas.
- Faça: mostrar fotos reais, inteiras e retas.
- Não faça: balões, carimbos, papéis tortos, recortes redondos, letra arredondada.
- Não faça: fileiras de cartões iguais ou ícones genéricos.
- Não faça: colocar o logo em lugares ou objetos que a empresa não tem.
- Não faça: prometer aprovação ou publicar dado que a empresa não confirmou.
