'use client'

import { useState } from 'react'
import { Segmented } from '@/components/ui/segmented'

const cenarios = [
  { value: 'sucesso', label: 'Sucesso' },
  { value: 'falha', label: 'Falha' },
  { value: 'offline', label: 'Sem internet' },
]

export default function Exemplo() {
  const [cenario, setCenario] = useState('sucesso')

  return <Segmented label="Cenário" options={cenarios} value={cenario} onChange={setCenario} />
}
