'use client'

import { useState } from 'react'
import { Dropdown } from '@/components/ui/dropdown'

const ativos = [
  { value: 'campo-tecnico', label: 'Campo Técnico', group: 'Apps mobile', icon: 'phone' as const, iconColor: '#7fddb4' },
  { value: 'ordens', label: 'Ordens', group: 'Serviços', icon: 'server' as const, iconColor: '#ffb84d' },
  { value: 'estoque', label: 'Estoque', group: 'Serviços', icon: 'server' as const, iconColor: '#ffb84d' },
]

export default function Exemplo() {
  const [ativo, setAtivo] = useState('campo-tecnico')

  return <Dropdown items={ativos} value={ativo} onSelect={setAtivo} defaultOpen />
}
