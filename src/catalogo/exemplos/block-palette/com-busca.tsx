'use client'

import { BlockPalette } from '@/components/ui/block-palette'
import { toast } from '@/components/ui/toast'

const passos = [
  { label: 'Portas', color: '#f3a0c8', items: ['Carregar ordem', 'Salvar ordem'] },
  { label: 'Domínio', color: '#7fddb4', items: ['Concluir', 'Reagendar'] },
]

export default function Exemplo() {
  return <BlockPalette searchable groups={passos} onAdd={(passo) => toast({ message: `${passo} adicionado` })} />
}
