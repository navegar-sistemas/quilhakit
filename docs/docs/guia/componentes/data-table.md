---
title: Tabela
description: "Lista registros em colunas."
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Tabela

Lista registros em colunas.

```bash
npx quilhakit@latest add data-table
```

```tsx
import { DataTable } from '@/components/ui/data-table'
```

## Exemplos

### Com situação

![Tabela: Com situação](../../../static/img/componentes/data-table/com-situacao.png)

```tsx
import { DataTable } from '@/components/ui/data-table'

const colunas = [
  { key: 'nome' as const, label: 'Ativo' },
  { key: 'tipo' as const, label: 'Tipo' },
  { key: 'versao' as const, label: 'Versão' },
  { key: 'situacao' as const, label: 'Situação' },
]

const ativos = [
  { nome: 'Campo Técnico', tipo: 'App mobile', versao: '2.0', situacao: 'Em teste' },
  { nome: 'Ordens', tipo: 'Serviço', versao: '2.3', situacao: 'No ar' },
  { nome: 'Estoque', tipo: 'Serviço', versao: '1.1', situacao: 'No ar' },
]

export default function Exemplo() {
  return <DataTable label="Ativos" columns={colunas} rows={ativos} statusKey="situacao" />
}
```

### Compacta

![Tabela: Compacta](../../../static/img/componentes/data-table/compacta.png)

```tsx
import { DataTable } from '@/components/ui/data-table'

const colunas = [
  { key: 'nome' as const, label: 'Ativo' },
  { key: 'tipo' as const, label: 'Tipo' },
  { key: 'versao' as const, label: 'Versão' },
]

const ativos = [
  { nome: 'Campo Técnico', tipo: 'App mobile', versao: '2.0' },
  { nome: 'Ordens', tipo: 'Serviço', versao: '2.3' },
  { nome: 'Estoque', tipo: 'Serviço', versao: '1.1' },
]

export default function Exemplo() {
  return <DataTable label="Ativos" density="compact" columns={colunas} rows={ativos} />
}
```

### Personalizada, com clique na linha

![Tabela: Personalizada, com clique na linha](../../../static/img/componentes/data-table/personalizada.png)

```tsx
'use client'

import { DataTable, type Column } from '@/components/ui/data-table'
import { Progress } from '@/components/ui/progress'
import { toast } from '@/components/ui/toast'

type Pedido = { numero: string; cliente: string; pago: number; etapa: string }

const pedidos: Pedido[] = [
  { numero: '1047', cliente: 'Clínica Vértice', pago: 100, etapa: 'Entregue' },
  { numero: '1048', cliente: 'Padaria Aurora', pago: 40, etapa: 'Atrasado' },
]

const colunas: Column<Pedido>[] = [
  { key: 'numero', label: 'Pedido' },
  { key: 'cliente', label: 'Cliente' },
  { key: 'pago', label: 'Pago', render: (pedido) => <Progress value={pedido.pago} width={70} /> },
  { key: 'etapa', label: 'Etapa' },
]

export default function Exemplo() {
  return (
    <DataTable
      label="Pedidos"
      columns={colunas}
      rows={pedidos}
      statusKey="etapa"
      statusTones={{ Entregue: 'success', Atrasado: 'danger' }}
      onRowClick={(pedido) => toast({ message: `Pedido ${pedido.numero}`, tone: 'info' })}
      headerBackground="#3a3260"
      borderColor="#5a4f8f"
      radius={12}
    />
  )
}
```

## Propriedades de DataTable

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `columns` | `Column<T>[]` | **obrigatória** | Colunas, da esquerda para a direita |
| `rows` | `T[]` | **obrigatória** | Registros da página atual |
| `rowKey` | `keyof T & string` | a primeira coluna | Campo que identifica cada registro |
| `statusKey` | `keyof T & string` | nenhum | Campo mostrado como etiqueta colorida |
| `statusTones` | `Record<string, BadgeTone>` | No ar, Em teste, Em campo, Falhou e Rascunho | Tom da etiqueta para cada valor de situação |
| `density` | `'normal' \| 'compact'` | `'normal'` | Altura das linhas |
| `onRowClick` | `(row: T) => void` | nenhum | Chamado ao clicar em uma linha |
| `empty` | `ReactNode` | `'Nenhum registro encontrado.'` | Conteúdo mostrado quando não há registros |
| `label` | `string` | nenhum | Descrição da tabela para leitores de tela |
| `width` | `number \| string` | `'100%'` | Largura, em px ou qualquer medida CSS |
| `background` | `string` | `'var(--ui-panel)'` | Cor de fundo das linhas |
| `headerBackground` | `string` | `'var(--ui-surface)'` | Cor de fundo do cabeçalho |
| `borderColor` | `string` | `'var(--ui-border)'` | Cor da borda externa |
| `radius` | `number` | `7` | Arredondamento dos cantos, em px |
| `className` | `string` | nenhum | Classes extras, para margem e posição |

## Formato de Column

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `key` | `keyof T & string` | **obrigatória** | Campo do registro mostrado na coluna |
| `label` | `string` | **obrigatória** | Título da coluna |
| `render` | `(row: T) => ReactNode` | nenhum | Desenha a célula do seu jeito |
| `align` | `'left' \| 'center' \| 'right'` | nenhum | Alinhamento do conteúdo |
| `width` | `number \| string` | nenhum | Largura, em px ou qualquer medida CSS |

## O que é copiado

O comando copia `ui/data-table.tsx` e o que ele usa: [badge](./badge.md), `ui-utils`. Nenhum pacote npm é instalado.
