---
title: Ficha
description: "Resume um item em pares de nome e valor."
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Ficha

Resume um item em pares de nome e valor.

```bash
npx quilhakit@latest add record-card
```

```tsx
import { RecordCard } from '@/components/ui/record-card'
```

## Exemplos

### Com ação

![Ficha: Com ação](../../../static/img/componentes/record-card/com-acao.png)

```tsx
'use client'

import { RecordCard } from '@/components/ui/record-card'
import { toast } from '@/components/ui/toast'

const campos = [
  { label: 'id', value: 'uuid, chave' },
  { label: 'situacao', value: 'texto' },
  { label: 'concluida_em', value: 'data e hora' },
]

export default function Exemplo() {
  return (
    <RecordCard
      title="ordens"
      subtitle="Tabela"
      fields={campos}
      action="Editar tabela"
      onAction={() => toast({ message: 'Abrir a edição', tone: 'info' })}
    />
  )
}
```

### Personalizada

![Ficha: Personalizada](../../../static/img/componentes/record-card/personalizada.png)

```tsx
import { Badge } from '@/components/ui/badge'
import { RecordCard } from '@/components/ui/record-card'

const campos = [
  { label: 'E-mail', value: 'renata@exemplo.com.br' },
  { label: 'Plano', value: 'Anual' },
  { label: 'Situação', value: <Badge tone="success">Ativa</Badge> },
]

export default function Exemplo() {
  return (
    <RecordCard
      title="Renata Lopes"
      subtitle="Cliente"
      fields={campos}
      width={330}
      headerBackground="#1d4a3a"
      accentColor="#7fddb4"
      borderColor="#2f6b56"
      radius={14}
    />
  )
}
```

## Propriedades de RecordCard

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `title` | `ReactNode` | **obrigatória** | Título da ficha |
| `subtitle` | `ReactNode` | nenhum | Texto abaixo do título |
| `fields` | `RecordField[]` | **obrigatória** | Pares de nome e valor |
| `action` | `string` | nenhum | Texto do botão no fim da ficha. Sem ele, o botão não aparece |
| `actionIcon` | `IconProp` | `'edit'` | Ícone do botão |
| `onAction` | `() => void` | nenhum | Chamado ao clicar no botão |
| `width` | `number \| string` | `290` | Largura, em px ou qualquer medida CSS |
| `background` | `string` | `'var(--ui-surface)'` | Cor de fundo |
| `headerBackground` | `string` | `'var(--ui-surface-strong)'` | Cor de fundo do título |
| `accentColor` | `string` | `'var(--ui-accent)'` | Cor do texto abaixo do título e do botão |
| `borderColor` | `string` | `'var(--ui-border-strong)'` | Cor da borda |
| `radius` | `number` | `7` | Arredondamento dos cantos, em px |
| `className` | `string` | nenhum | Classes extras, para margem e posição |

## Formato de RecordField

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `label` | `string` | **obrigatória** | Nome do dado |
| `value` | `ReactNode` | **obrigatória** | Valor do dado |

## O que é copiado

O comando copia `ui/record-card.tsx` e o que ele usa: [icon](./icon.md), `ui-utils`. Nenhum pacote npm é instalado.
