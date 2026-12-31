import { Segmented } from '@/components/ui/segmented'

const periodos = [
  { value: 'dia', label: 'Dia' },
  { value: 'semana', label: 'Semana' },
  { value: 'mes', label: 'Mês' },
]

export default function Exemplo() {
  return (
    <Segmented
      label="Período"
      options={periodos}
      defaultValue="semana"
      activeBackground="#ffb84d"
      activeColor="#0c1522"
      height={36}
      radius={99}
    />
  )
}
