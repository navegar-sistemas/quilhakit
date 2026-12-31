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
