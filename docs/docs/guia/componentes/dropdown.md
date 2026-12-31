---
title: Menu suspenso
description: "Lista que abre sobre a página, como a troca de ativo."
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Menu suspenso

Lista que abre sobre a página, como a troca de ativo.

```bash
npx quilhakit@latest add dropdown
```

```tsx
import { Dropdown } from '@/components/ui/dropdown'
```

## Exemplos

### Com grupos

![Menu suspenso: Com grupos](../../../static/img/componentes/dropdown/com-grupos.png)

```tsx
'use client'

import { useState } from 'react'
import { Dropdown } from '@/components/ui/dropdown'

const ativos = [
  { value: 'campo-tecnico', label: 'Campo Técnico', group: 'Apps mobile', icon: 'phone' as const, iconColor: '#7fddb4' },
  { value: 'ordens', label: 'Ordens', group: 'Serviços', icon: 'server' as const, iconColor: '#ffb84d' },
  { value: 'estoque', label: 'Estoque', group: 'Serviços', icon: 'server' as const, iconColor: '#ffb84d' },
]

export default function Exemplo() {
  const [ativo, setAtivo] = useState('campo-tecnico')

  return <Dropdown items={ativos} value={ativo} onSelect={setAtivo} defaultOpen />
}
```

### Personalizado

![Menu suspenso: Personalizado](../../../static/img/componentes/dropdown/personalizado.png)

```tsx
'use client'

import { Dropdown } from '@/components/ui/dropdown'
import { toast } from '@/components/ui/toast'

const acoes = [
  { value: 'duplicar', label: 'Duplicar', icon: 'copy' as const },
  { value: 'baixar', label: 'Baixar', icon: 'download' as const },
  { value: 'excluir', label: 'Excluir', icon: 'trash' as const, iconColor: '#ff9c8f' },
]

export default function Exemplo() {
  return (
    <Dropdown
      trigger="Ações"
      items={acoes}
      onSelect={(acao) => toast({ message: `Você escolheu: ${acao}`, tone: 'info' })}
      width={180}
      background="#0c1522"
      radius={12}
    />
  )
}
```

## Propriedades de Dropdown

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `items` | `DropdownItem[]` | **obrigatória** | Itens do menu |
| `value` | `string` | nenhum | Item destacado |
| `onSelect` | `(value: string) => void` | nenhum | Recebe o item escolhido |
| `trigger` | `ReactNode` | o texto do item destacado | Conteúdo do botão que abre o menu |
| `placeholder` | `string` | `'Escolher'` | Texto do botão quando nada está destacado |
| `grouped` | `boolean` | `true` | Separa os itens pelos títulos dos grupos |
| `defaultOpen` | `boolean` | `false` | Começa aberto |
| `align` | `'left' \| 'right'` | `'left'` | Lado do botão com que o menu se alinha |
| `width` | `number` | `230` | Largura do menu, em px |
| `background` | `string` | `'var(--ui-surface)'` | Cor de fundo do menu |
| `activeBackground` | `string` | `'var(--ui-active)'` | Cor de fundo do item destacado |
| `radius` | `number` | `9` | Arredondamento dos cantos, em px |
| `className` | `string` | nenhum | Classes extras, para margem e posição |

## Formato de DropdownItem

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `value` | `string` | **obrigatória** | Identificador do item |
| `label` | `string` | **obrigatória** | Texto do item |
| `icon` | `IconProp` | nenhum | Nome de um ícone ou qualquer elemento |
| `iconColor` | `string` | nenhum | Cor do ícone |
| `group` | `string` | nenhum | Título do grupo em que o item aparece |
| `disabled` | `boolean` | nenhum | Impede o uso |

## O que é copiado

O comando copia `ui/dropdown.tsx` e o que ele usa: [icon](./icon.md), `ui-utils`, `use-dismiss`. Nenhum pacote npm é instalado.
