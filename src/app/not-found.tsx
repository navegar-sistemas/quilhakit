import { EmptyState } from '@/components/ui/empty-state'

export default function NaoEncontrada() {
  return (
    <div className="grid min-h-[60dvh] place-items-center">
      <EmptyState icon="search" title="Página não encontrada" text="O endereço pode ter mudado." action="Ir para a Visão geral" actionHref="/" />
    </div>
  )
}
