---
title: quilhakit.json
sidebar_position: 1
---

# quilhakit.json

Fica na raiz do projeto e é criado pelo `init`. Diz à CLI onde gravar cada coisa. Guarde o arquivo no git.

```json title="quilhakit.json"
{
  "components": "src/components/ui",
  "hooks": "src/hooks",
  "lib": "src/lib",
  "css": "src/app/globals.css"
}
```

| Campo | O que é |
|---|---|
| `components` | Pasta dos componentes |
| `hooks` | Pasta dos hooks, como `use-dismiss.ts` |
| `lib` | Pasta das funções de apoio, como `ui-utils.ts` |
| `css` | CSS global que recebe o tema |

Todos os campos são obrigatórios. Os caminhos partem da raiz do projeto e não podem sair dela.

## Atalhos de importação

O atalho, como `@/`, não fica neste arquivo. A CLI lê o `paths` do `tsconfig.json`, inclusive o herdado por `extends`, e usa o que serve para cada pasta. Mudou o atalho? Os próximos `add` já saem com o novo.

## Mudar de pasta

Edite o arquivo e mova os componentes que já copiou. A CLI não move arquivos.
