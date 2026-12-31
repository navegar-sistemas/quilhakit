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
