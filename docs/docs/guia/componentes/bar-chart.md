---
title: Gráfico de barras
description: "Compara valores entre poucas categorias."
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Gráfico de barras

Compara valores entre poucas categorias.

```bash
npx quilhakit@latest add bar-chart
```

```tsx
import { BarChart } from '@/components/ui/bar-chart'
```

## Exemplos

### Com destaque

![Gráfico de barras: Com destaque](../../../static/img/componentes/bar-chart/com-destaque.png)

```tsx
import { BarChart } from '@/components/ui/bar-chart'

const execucoes = [
  { label: 'Seg', value: 62 },
  { label: 'Ter', value: 78 },
  { label: 'Qua', value: 54 },
  { label: 'Qui', value: 91 },
  { label: 'Sex', value: 84 },
  { label: 'Sáb', value: 30 },
  { label: 'Dom', value: 22 },
]

export default function Exemplo() {
  return <BarChart label="Execuções por dia" data={execucoes} highlight="max" showValues />
}
```

### Personalizado

![Gráfico de barras: Personalizado](../../../static/img/componentes/bar-chart/personalizado.png)

```tsx
'use client'

import { BarChart } from '@/components/ui/bar-chart'

const vendas = [
  { label: 'Out', value: 4200 },
  { label: 'Nov', value: 6100 },
  { label: 'Dez', value: 8420 },
]

export default function Exemplo() {
  return (
    <BarChart
      label="Vendas por mês"
      data={vendas}
      highlight="Dez"
      showValues
      formatValue={(valor) => `R$ ${valor.toLocaleString('pt-BR')}`}
      width={300}
      height={150}
      gap={20}
      color="#3a3260"
      highlightColor="#c9b8ff"
      radius={8}
    />
  )
}
```

## Propriedades de BarChart

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `data` | `BarChartPoint[]` | **obrigatória** | Barras, da esquerda para a direita |
| `highlight` | `string` | nenhum | Barra destacada: "max" para a maior ou o texto de uma barra |
| `showValues` | `boolean` | `false` | Mostra o valor acima de cada barra |
| `formatValue` | `(value: number) => string` | formato pt-BR | Como escrever cada valor |
| `label` | `string` | `'Gráfico de barras'` | Descrição do gráfico para leitores de tela |
| `width` | `number \| string` | `340` | Largura, em px ou qualquer medida CSS |
| `height` | `number` | `120` | Altura da maior barra, em px |
| `gap` | `number` | `9` | Espaço entre as barras, em px |
| `color` | `string` | `'var(--ui-chart)'` | Cor das barras |
| `highlightColor` | `string` | `'var(--ui-accent)'` | Cor da barra destacada |
| `radius` | `number` | `3` | Arredondamento do topo das barras, em px |
| `className` | `string` | nenhum | Classes extras, para margem e posição |

## Formato de BarChartPoint

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `label` | `string` | **obrigatória** | Texto abaixo da barra |
| `value` | `number` | **obrigatória** | Valor mostrado |

## O que é copiado

O comando copia `ui/bar-chart.tsx` e o que ele usa: `ui-utils`. Nenhum pacote npm é instalado.
