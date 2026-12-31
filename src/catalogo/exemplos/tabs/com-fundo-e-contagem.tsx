import { Tabs } from '@/components/ui/tabs'

const abas = [
  { value: 'passo', label: 'Passo', count: 4 },
  { value: 'verificacao', label: 'Verificação', count: 0 },
  { value: 'codigo', label: 'Código', count: 28 },
]

export default function Exemplo() {
  return <Tabs variant="pill" items={abas} showCount />
}
