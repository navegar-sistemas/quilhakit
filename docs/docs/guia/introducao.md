---
id: introducao
title: Introdução
sidebar_position: 1
---

# quilhakit: componentes editáveis para Next.js

O **quilhakit** é uma CLI que copia componentes React para dentro de um projeto Next.js. Ele é desenvolvido pela [Navegar Sistemas](https://github.com/navegar-sistemas).

Você não importa os componentes de `node_modules`. O código-fonte vai para o seu projeto, passa a ser seu e pode ser editado sem limite.

## Início rápido

Na pasta de um projeto Next.js com Tailwind CSS 4:

```bash
npx quilhakit@latest init
npx quilhakit@latest add button
```

```tsx
import { Button } from '@/components/ui/button'

export default function Pagina() {
  return <Button icon="upload">Publicar</Button>
}
```

![Botões com ícone](../../static/img/componentes/button/com-icone.png)

## Como funciona

```mermaid
flowchart LR
  npm["Pacote quilhakit no npm"] --> cli["CLI (npx)"]
  cli -->|init| config["quilhakit.json, tema e utilitários"]
  cli -->|add| codigo["Componentes no seu projeto"]
  codigo --> edicao["Você edita à vontade"]
```

1. O `init` confere se o projeto é compatível, cria o `quilhakit.json` e acrescenta as cores do tema ao CSS global.
2. O `add` copia o componente pedido e tudo de que ele precisa, e ajusta as importações ao atalho do seu projeto.
3. A partir daí não há vínculo com o pacote. Uma versão nova do quilhakit não muda o seu código.

## O que vem no pacote

| Parte | Descrição |
|---|---|
| **26 componentes** | Ações, formulários, navegação, dados, avisos e editor de fluxo. Veja a [lista completa](./componentes/visao-geral.md) |
| **Tema** | Cores em variáveis CSS, `--ui-*`, feitas para fundo escuro |
| **CLI** | `init`, `add`, `list`, `info` e `guide` |
| **Material para IAs** | Guia de uso, regras para o `AGENTS.md` e catálogo em JSON |

## Requisitos

| Item | Versão |
|---|---|
| Next.js | 15 ou mais nova, com App Router ou Pages Router |
| React | 19 ou mais nova |
| TypeScript | 5 ou mais nova |
| Tailwind CSS | 4 ou mais nova |
| Node.js | 20.9 ou mais nova |

## Próximos passos

- [Instalação](./instalacao.md)
- [Comandos](./comandos/visao-geral.md)
- [Personalização](./personalizacao.md)
- [Componentes](./componentes/visao-geral.md)
- [Uso com IAs](./ia/visao-geral.md)
