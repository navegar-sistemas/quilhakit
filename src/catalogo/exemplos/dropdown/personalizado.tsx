'use client'

import { Dropdown } from '@/components/ui/dropdown'
import { toast } from '@/components/ui/toast'

const acoes = [
  { value: 'duplicar', label: 'Duplicar', icon: 'copy' as const },
  { value: 'baixar', label: 'Baixar', icon: 'download' as const },
  { value: 'excluir', label: 'Excluir', icon: 'trash' as const, iconColor: '#ff9c8f' },
]

export default function Exemplo() {
  return (
    <Dropdown
      trigger="Ações"
      items={acoes}
      onSelect={(acao) => toast({ message: `Você escolheu: ${acao}`, tone: 'info' })}
      width={180}
      background="#0c1522"
      radius={12}
    />
  )
}
