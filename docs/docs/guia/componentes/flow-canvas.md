---
title: Quadro de fluxo
description: "Área onde os blocos são ligados. Arraste um bloco, ou selecione e use as setas."
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Quadro de fluxo

Área onde os blocos são ligados. Arraste um bloco, ou selecione e use as setas.

```bash
npx quilhakit@latest add flow-canvas
```

```tsx
import { FlowCanvas } from '@/components/ui/flow-canvas'
```

## Exemplos

### Com grade

![Quadro de fluxo: Com grade](../../../static/img/componentes/flow-canvas/com-grade.png)

```tsx
import { FlowCanvas, type FlowCanvasNode } from '@/components/ui/flow-canvas'

const blocos: FlowCanvasNode[] = [
  {
    id: 'concluir',
    layer: 'dominio',
    title: 'Concluir',
    subtitle: 'Ordem',
    x: 32,
    y: 28,
    outputs: [{ id: 'out' }, { id: 'ordem', label: 'ordem', kind: 'data' }],
  },
  {
    id: 'salvar',
    layer: 'portas',
    title: 'Salvar ordem',
    subtitle: 'OrdemRepository',
    x: 270,
    y: 28,
    inputs: [{ id: 'in' }, { id: 'ordem', label: 'ordem', kind: 'data', color: '#7fddb4' }],
  },
]

const ligacoes = [
  { from: 'concluir.out', to: 'salvar.in' },
  { from: 'concluir.ordem', to: 'salvar.ordem' },
]

export default function Exemplo() {
  return <FlowCanvas nodes={blocos} edges={ligacoes} defaultSelected="salvar" />
}
```

### Personalizado

![Quadro de fluxo: Personalizado](../../../static/img/componentes/flow-canvas/personalizado.png)

```tsx
'use client'

import { useState } from 'react'
import { FlowCanvas, type FlowCanvasNode } from '@/components/ui/flow-canvas'

const inicio: FlowCanvasNode[] = [
  { id: 'pedido', layer: 'entrada', title: 'Pedido recebido', subtitle: 'POST /pedidos', x: 20, y: 24 },
  { id: 'cobrar', layer: 'portas', title: 'Cobrar', subtitle: 'Pagamentos', x: 230, y: 90 },
  { id: 'avisar', layer: 'aplicacao', title: 'Avisar cliente', subtitle: 'E-mail', x: 440, y: 24 },
]

export default function Exemplo() {
  const [blocos, setBlocos] = useState(inicio)

  return (
    <FlowCanvas
      label="Fluxo do pedido"
      nodes={blocos}
      onNodesChange={setBlocos}
      edges={[
        { from: 'pedido.out', to: 'cobrar.in' },
        { from: 'cobrar.out', to: 'avisar.in', color: '#7fddb4' },
      ]}
      width="100%"
      height={230}
      gridSize={40}
      gridColor="#1a2a40"
      background="#0c1522"
      radius={14}
    />
  )
}
```

## Propriedades de FlowCanvas

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `nodes` | `FlowCanvasNode[]` | **obrigatória** | Blocos e a posição de cada um |
| `edges` | `FlowEdge[]` | `[]` | Ligações entre os pinos |
| `onNodesChange` | `(nodes: FlowCanvasNode[]) => void` | nenhum | Recebe os blocos com a posição nova. Com ele, quem guarda a posição é a sua tela |
| `selected` | `string` | nenhum | Bloco selecionado, quando quem controla é a sua tela |
| `defaultSelected` | `string` | nenhum | Bloco selecionado no início |
| `onSelect` | `(id: string \| undefined) => void` | nenhum | Recebe o bloco escolhido, ou nada ao clicar no fundo |
| `draggable` | `boolean` | `true` | Permite arrastar os blocos |
| `grid` | `boolean` | `true` | Mostra a grade no fundo |
| `gridSize` | `number` | `22` | Espaço entre as linhas da grade, em px |
| `width` | `number \| string` | `460` | Largura, em px ou qualquer medida CSS |
| `height` | `number \| string` | `170` | Altura, em px ou qualquer medida CSS |
| `background` | `string` | `'var(--ui-bg)'` | Cor de fundo |
| `gridColor` | `string` | `'var(--ui-line)'` | Cor da grade |
| `borderColor` | `string` | `'var(--ui-border)'` | Cor da borda |
| `radius` | `number` | `7` | Arredondamento dos cantos, em px |
| `label` | `string` | `'Fluxo'` | Nome do quadro para leitores de tela |
| `className` | `string` | nenhum | Classes extras, para margem e posição |

## Formato de FlowCanvasNode

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `id` | `string` | **obrigatória** | Identificador do bloco |
| `x` | `number` | **obrigatória** | Distância da esquerda, em px |
| `y` | `number` | **obrigatória** | Distância do topo, em px |

## Formato de FlowEdge

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `from` | `string` | **obrigatória** | Saída de onde a ligação parte, no formato "bloco.pino" |
| `to` | `string` | **obrigatória** | Entrada aonde a ligação chega, no formato "bloco.pino" |
| `color` | `string` | a do pino de saída | Cor da ligação |

## O que é copiado

O comando copia `ui/flow-canvas.tsx` e o que ele usa: [flow-node](./flow-node.md), `ui-utils`. Nenhum pacote npm é instalado.
