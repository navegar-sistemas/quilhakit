import { EmptyState } from '@/components/ui/empty-state'

export default function Exemplo() {
  return (
    <EmptyState
      title="Nenhum ativo ainda"
      text="Crie um app ou serviço para começar."
      action="Novo ativo"
      actionHref="/novo-ativo"
    />
  )
}
