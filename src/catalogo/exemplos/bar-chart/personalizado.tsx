'use client'

import { BarChart } from '@/components/ui/bar-chart'

const vendas = [
  { label: 'Out', value: 4200 },
  { label: 'Nov', value: 6100 },
  { label: 'Dez', value: 8420 },
]

export default function Exemplo() {
  return (
    <BarChart
      label="Vendas por mês"
      data={vendas}
      highlight="Dez"
      showValues
      formatValue={(valor) => `R$ ${valor.toLocaleString('pt-BR')}`}
      width={300}
      height={150}
      gap={20}
      color="#3a3260"
      highlightColor="#c9b8ff"
      radius={8}
    />
  )
}
