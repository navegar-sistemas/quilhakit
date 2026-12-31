import { Badge } from '@/components/ui/badge'
import { RecordCard } from '@/components/ui/record-card'

const campos = [
  { label: 'E-mail', value: 'renata@exemplo.com.br' },
  { label: 'Plano', value: 'Anual' },
  { label: 'Situação', value: <Badge tone="success">Ativa</Badge> },
]

export default function Exemplo() {
  return (
    <RecordCard
      title="Renata Lopes"
      subtitle="Cliente"
      fields={campos}
      width={330}
      headerBackground="#1d4a3a"
      accentColor="#7fddb4"
      borderColor="#2f6b56"
      radius={14}
    />
  )
}
