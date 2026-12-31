import { Tabs } from '@/components/ui/tabs'

const abas = [
  { value: 'passo', label: 'Passo' },
  { value: 'verificacao', label: 'Verificação' },
  { value: 'codigo', label: 'Código' },
]

export default function Exemplo() {
  return <Tabs items={abas} />
}
