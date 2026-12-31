import { BarChart } from '@/components/ui/bar-chart'

const execucoes = [
  { label: 'Seg', value: 62 },
  { label: 'Ter', value: 78 },
  { label: 'Qua', value: 54 },
  { label: 'Qui', value: 91 },
  { label: 'Sex', value: 84 },
  { label: 'Sáb', value: 30 },
  { label: 'Dom', value: 22 },
]

export default function Exemplo() {
  return <BarChart label="Execuções por dia" data={execucoes} highlight="max" showValues />
}
