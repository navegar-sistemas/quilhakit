import { FlowNode } from '@/components/ui/flow-node'

const ordem = { id: 'ordem', label: 'ordem', kind: 'data' as const }
const fluxo = { id: 'out' }

export default function Exemplo() {
  return (
    <>
      <FlowNode layer="entrada" title="ConcluirOrdem" subtitle="POST /ordens/:id" outputs={[fluxo, ordem]} />
      <FlowNode layer="aplicacao" title="Publicar eventos" subtitle="EventBus" outputs={[fluxo, ordem]} />
      <FlowNode layer="dominio" title="Concluir" subtitle="Ordem" outputs={[fluxo, ordem]} />
      <FlowNode layer="portas" title="Salvar ordem" subtitle="OrdemRepository" outputs={[fluxo, ordem]} />
      <FlowNode layer="erro" title="Retornar erro" subtitle="OrdemNaoEmCampo" outputs={[]} />
    </>
  )
}
