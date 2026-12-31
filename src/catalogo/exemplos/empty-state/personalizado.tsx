import { EmptyState } from '@/components/ui/empty-state'

export default function Exemplo() {
  return (
    <EmptyState
      icon="search"
      iconSize={44}
      title="Nada por aqui"
      text="Tente outra palavra ou limpe os filtros."
      width={360}
      background="#16243a"
      borderStyle="none"
      radius={16}
    />
  )
}
