---
title: Criando Componentes
sidebar_position: 2
---

# Criando Componentes

Exemplo com um componente chamado `avatar`.

## 1. O arquivo

```tsx title="packages/quilhakit/registry/ui/avatar.tsx"
import { cn } from '@/lib/ui-utils'

export interface AvatarProps {
  /** Nome da pessoa, usado nas iniciais e nos leitores de tela */
  name: string
  /** Largura e altura, em px */
  size?: number
  /** Cor de fundo */
  background?: string
  className?: string
}

export function Avatar({ name, size = 36, background = 'var(--ui-surface-strong)', className }: AvatarProps) {
  return (
    <span
      role="img"
      aria-label={name}
      className={cn('inline-flex items-center justify-center rounded-full font-semibold text-(--ui-text)', className)}
      style={{ width: size, height: size, background, fontSize: size * 0.4 }}
    >
      {name.slice(0, 1).toUpperCase()}
    </span>
  )
}
```

Regras:

- Exporte a interface com o nome `AvatarProps` e comente cada propriedade. O comentário vira a documentação.
- Coloque os valores padrão na lista de parâmetros. Eles viram a coluna "Padrão". Quando o valor é calculado, descreva com `@default`.
- Importe só de `@/components/ui`, `@/hooks`, `@/lib`, `react` e `next`. A CLI troca esses atalhos pelos do projeto.
- Use as cores do tema.
- Coloque `'use client'` só se houver estado, efeito ou evento interno.

## 2. O registro

```json title="packages/quilhakit/registry.json"
{
  "name": "avatar",
  "type": "component",
  "title": "Avatar",
  "category": "Dados",
  "description": "Mostra as iniciais de uma pessoa.",
  "dependencies": [],
  "registryDependencies": ["ui-utils"],
  "files": ["ui/avatar.tsx"]
}
```

Os campos estão em [Registro](./registro.md).

## 3. Os exemplos

Crie um arquivo por exemplo, com a função exportada como padrão, em `src/catalogo/exemplos/avatar/`. Depois liste em `src/catalogo/exemplos.json`:

```json
"avatar": [
  { "arquivo": "basico", "titulo": "Básico" },
  { "arquivo": "personalizado", "titulo": "Personalizado" }
]
```

O exemplo "Personalizado" mostra as propriedades de cor e medida.

## 4. Gerar e conferir

```bash
npm run validar
npm run gerar
npm run dev
```

Veja o componente em http://localhost:3000/componentes/avatar. Depois atualize as [imagens](./documentacao.md#imagens-dos-componentes) e registre a mudança no `CHANGELOG.md`.
