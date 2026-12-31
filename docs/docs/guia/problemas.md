---
title: Solução de Problemas
sidebar_position: 9
---

# Solução de Problemas

## "Este projeto não é compatível"

A mensagem lista o que falta. O caso mais comum é o Tailwind CSS 3: o quilhakit usa recursos do Tailwind 4. Siga o [guia de atualização do Tailwind](https://tailwindcss.com/docs/upgrade-guide) e rode o `init` de novo.

## "Não encontrei um CSS com @import 'tailwindcss'"

O CSS global precisa importar o Tailwind 4 desta forma:

```css
@import "tailwindcss";
```

Se o arquivo existe em um lugar diferente, indique:

```bash
npx quilhakit@latest init --css src/estilos/global.css
```

## Os componentes aparecem sem cor

- O bloco do tema está no CSS global? Procure por `quilhakit: início do tema`. Se não estiver, rode `init`.
- Esse CSS é importado no layout?

## As cores ficam estranhas em fundo claro

O tema foi feito para fundo escuro. Use `background: var(--ui-bg)` no `body`, ou defina as suas cores. Veja [Tema](./config/tema.md).

## A cor do className não funciona

A propriedade vence a classe. Use `background`, `color` e as outras. Veja [Personalização](./personalizacao.md#classname-e-propriedades).

## toast() não mostra nada

Falta o `<Toaster />` no layout. Veja [Notificação](./componentes/toast.md).

## "Event handlers cannot be passed to Client Component props"

A página que passa um `onClick` está rodando no servidor. Coloque `'use client'` na primeira linha dela, ou mova o trecho para um componente que tenha.

## Erro de tipo depois do add

Provavelmente um arquivo foi mantido porque já existia, e ele não é o do quilhakit. Isso acontece com um `button.tsx` de outra biblioteca na mesma pasta. O resumo do `add` mostra quais foram mantidos.

Para separar, aponte `components` para outra pasta no [`quilhakit.json`](./config/quilhakit-json.md) e rode o `add` de novo.

## Os tipos ou o build não acham o @/

O atalho das importações vem do `tsconfig.json` no momento da cópia. Se você mudou o `paths` depois, ajuste as importações dos arquivos já copiados.
