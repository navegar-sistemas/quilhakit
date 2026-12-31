'use client'

import { useState } from 'react'
import { DataTable } from '@/components/ui/data-table'
import { SearchInput } from '@/components/ui/search-input'
import { Tabs } from '@/components/ui/tabs'
import { colunas, type Ativo } from '../dados'

const filtros = [
  { value: 'Todos', label: 'Todos' },
  { value: 'No ar', label: 'No ar' },
  { value: 'Em teste', label: 'Em teste' },
  { value: 'Rascunho', label: 'Rascunhos' },
  { value: 'Falhou', label: 'Com falha' },
]

const semAcento = (texto: string) =>
  texto
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

export function ListaDeAtivos({ ativos }: { ativos: Ativo[] }) {
  const [busca, setBusca] = useState('')
  const [filtro, setFiltro] = useState('Todos')
  const naSituacao = (situacao: string) => ativos.filter((ativo) => situacao === 'Todos' || ativo.situacao === situacao)
  const visiveis = naSituacao(filtro).filter((ativo) => semAcento(`${ativo.nome} ${ativo.tipo}`).includes(semAcento(busca.trim())))

  return (
    <>
      <div className="mb-3.5 flex flex-wrap items-center gap-3">
        <SearchInput placeholder="Buscar ativo" shortcut="K" width={300} onSearch={setBusca} />
        <Tabs
          variant="pill"
          label="Situação"
          showCount
          items={filtros.map((item) => ({ ...item, count: naSituacao(item.value).length }))}
          value={filtro}
          onChange={setFiltro}
        />
      </div>
      <DataTable label="Ativos" columns={colunas} rows={visiveis} statusKey="situacao" empty="Nenhum ativo com esses filtros." />
    </>
  )
}
