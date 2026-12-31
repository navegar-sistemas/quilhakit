'use client'

import { useState } from 'react'
import { SearchInput } from '@/components/ui/search-input'

const ativos = ['Campo Técnico', 'Ordens', 'Estoque', 'Equipe']

export default function Exemplo() {
  const [busca, setBusca] = useState('')
  const achados = ativos.filter((nome) => nome.toLowerCase().includes(busca.toLowerCase()))

  return (
    <div>
      <SearchInput placeholder="Buscar ativo" onSearch={setBusca} />
      <p>{achados.join(', ') || 'Nada encontrado.'}</p>
    </div>
  )
}
