'use client'

import { RecordCard } from '@/components/ui/record-card'
import { toast } from '@/components/ui/toast'

const campos = [
  { label: 'id', value: 'uuid, chave' },
  { label: 'situacao', value: 'texto' },
  { label: 'concluida_em', value: 'data e hora' },
]

export default function Exemplo() {
  return (
    <RecordCard
      title="ordens"
      subtitle="Tabela"
      fields={campos}
      action="Editar tabela"
      onAction={() => toast({ message: 'Abrir a edição', tone: 'info' })}
    />
  )
}
