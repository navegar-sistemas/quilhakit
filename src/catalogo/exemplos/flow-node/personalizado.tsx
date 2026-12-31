import { FlowNode } from '@/components/ui/flow-node'

export default function Exemplo() {
  return (
    <FlowNode
      title="Gerar resumo"
      subtitle="Modelo de IA"
      headerBackground="#7c5cff"
      color="#d9d0ff"
      radius={12}
      width={200}
      inputs={[{ id: 'in' }, { id: 'texto', label: 'texto', kind: 'data', color: '#8fc2ff' }]}
      outputs={[{ id: 'out' }, { id: 'resumo', label: 'resumo', kind: 'data' }]}
    />
  )
}
