---
title: Paleta de blocos
description: "Lista os passos que podem entrar no fluxo."
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Paleta de blocos

Lista os passos que podem entrar no fluxo.

```bash
npx quilhakit@latest add block-palette
```

```tsx
import { BlockPalette } from '@/components/ui/block-palette'
```

## Exemplos

### Com busca

![Paleta de blocos: Com busca](../../../static/img/componentes/block-palette/com-busca.png)

```tsx
'use client'

import { BlockPalette } from '@/components/ui/block-palette'
import { toast } from '@/components/ui/toast'

const passos = [
  { label: 'Portas', color: '#f3a0c8', items: ['Carregar ordem', 'Salvar ordem'] },
  { label: 'Domínio', color: '#7fddb4', items: ['Concluir', 'Reagendar'] },
]

export default function Exemplo() {
  return <BlockPalette searchable groups={passos} onAdd={(passo) => toast({ message: `${passo} adicionado` })} />
}
```

### Personalizada

![Paleta de blocos: Personalizada](../../../static/img/componentes/block-palette/personalizada.png)

```tsx
import { BlockPalette } from '@/components/ui/block-palette'

const passos = [
  { label: 'Mensagens', color: '#8fc2ff', items: [{ value: 'email', label: 'Enviar e-mail' }, { value: 'sms', label: 'Enviar SMS' }] },
  { label: 'Decisões', color: '#ffb84d', items: ['Se / senão', 'Esperar'] },
]

export default function Exemplo() {
  return <BlockPalette groups={passos} width={260} background="#16243a" borderColor="#4b6488" radius={14} />
}
```

## Propriedades de BlockPalette

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `groups` | `PaletteGroup[]` | **obrigatória** | Grupos de passos |
| `onAdd` | `(value: string) => void` | nenhum | Recebe o passo escolhido |
| `searchable` | `boolean` | `false` | Mostra o campo de busca |
| `searchPlaceholder` | `string` | `'Buscar passo'` | Texto do campo de busca vazio |
| `empty` | `string` | `'Nenhum passo com esse nome.'` | Texto mostrado quando a busca não acha nada |
| `width` | `number \| string` | `230` | Largura, em px ou qualquer medida CSS |
| `maxHeight` | `number` | nenhum | Altura máxima antes de rolar, em px |
| `background` | `string` | `'var(--ui-panel)'` | Cor de fundo |
| `borderColor` | `string` | `'var(--ui-line)'` | Cor da borda |
| `radius` | `number` | `7` | Arredondamento dos cantos, em px |
| `className` | `string` | nenhum | Classes extras, para margem e posição |

## Formato de PaletteItem

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `value` | `string` | **obrigatória** | Identificador do passo |
| `label` | `string` | **obrigatória** | Texto do passo |

## Formato de PaletteGroup

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `label` | `string` | **obrigatória** | Nome do grupo |
| `color` | `string` | a cor de destaque | Cor do nome e dos marcadores |
| `items` | `(string \| PaletteItem)[]` | **obrigatória** | Passos do grupo. Aceita só o nome ou identificador e nome |

## O que é copiado

O comando copia `ui/block-palette.tsx` e o que ele usa: [search-input](./search-input.md), `ui-utils`. Nenhum pacote npm é instalado.
