---
title: init
sidebar_position: 2
---

# init

Prepara o projeto. Rode uma vez, antes do primeiro `add`.

```bash
npx quilhakit@latest init
```

| Opção | Padrão | O que faz |
|---|---|---|
| `--css <arquivo>` | o CSS que importa o Tailwind | CSS global que recebe o tema |
| `--components <pasta>` | `components/ui` | Pasta dos componentes |
| `--overwrite` | desligado | Volta o tema e as funções de apoio ao original e aceita caminhos novos |

## O que ele faz

1. **Confere o projeto.** Next.js, React, TypeScript e Tailwind CSS nas versões mínimas, o `tsconfig.json` e a pasta `app` ou `pages`. Se faltar algo, lista tudo o que falta e para, sem mudar nada.
2. **Descobre a organização.** Vê se o projeto usa a pasta `src` e qual CSS importa o Tailwind.
3. **Cria o [`quilhakit.json`](../config/quilhakit-json.md).**
4. **Acrescenta o [tema](../config/tema.md) ao CSS global**, entre duas marcas e depois das importações.
5. **Copia `ui-utils.ts`**, com as funções que todos os componentes usam.

## Rodar de novo

Pode rodar quantas vezes quiser. O tema não é repetido, e as cores que você mudou continuam lá.

## Quando já existe uma pasta components/ui

Se a pasta já tem componentes com os mesmos nomes dos do quilhakit, como um `button.tsx` de outra biblioteca, o `init` escolhe `components/quilhakit`. Assim os dois convivem. Para outra pasta, use `--components`.
