import { Tabs } from '@/components/ui/tabs'

const abas = [
  { value: 'app', label: 'App', icon: 'phone' as const },
  { value: 'servico', label: 'Serviço', icon: 'server' as const },
  { value: 'banco', label: 'Banco', icon: 'database' as const },
]

export default function Exemplo() {
  return <Tabs items={abas} defaultValue="servico" accentColor="#7fddb4" activeColor="#7fddb4" />
}
