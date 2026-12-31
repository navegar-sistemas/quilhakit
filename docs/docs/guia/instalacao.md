---
title: Instalação
sidebar_position: 2
---

# Instalação

Não é preciso instalar o quilhakit no projeto. O `npx` baixa a CLI, roda o comando e pronto.

## 1. Tenha um projeto compatível

Se ainda não tem um, crie com as opções padrão do Next.js, que já trazem TypeScript e Tailwind CSS 4:

```bash
npx create-next-app@latest meu-projeto
cd meu-projeto
```

## 2. Prepare o projeto

```bash
npx quilhakit@latest init
```

O comando cria ou muda só isto:

| Arquivo | O que acontece |
|---|---|
| `quilhakit.json` | Criado, com as pastas dos componentes, hooks, funções de apoio e o CSS global |
| `lib/ui-utils.ts` | Criado, com as funções que os componentes usam |
| CSS global | Recebe o bloco do tema depois das importações. O que já existia continua igual |

Os caminhos seguem o seu projeto: com ou sem a pasta `src`.

## 3. Copie os componentes

```bash
npx quilhakit@latest add button data-table
```

Ou todos:

```bash
npx quilhakit@latest add --all
```

## 4. Ajuste o layout

As cores padrão foram feitas para fundo escuro. Para usar o mesmo fundo, mude o `body` no CSS global:

```css
body {
  background: var(--ui-bg);
  color: var(--ui-text);
}
```

Se for usar notificações, coloque o `<Toaster />` uma vez no layout:

```tsx title="app/layout.tsx"
import './globals.css'
import { Toaster } from '@/components/ui/toast'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
```

## Outros gerenciadores

A CLI é a mesma. Só muda quem a chama:

```bash
pnpm dlx quilhakit@latest init
yarn dlx quilhakit@latest init
bunx quilhakit@latest init
```

O `yarn dlx` existe a partir do Yarn 2. No Yarn 1, use o `npx`.
