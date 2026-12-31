import { SideNav } from '@/components/ui/side-nav'

const partes = [
  { value: 'casos', label: 'Casos de uso', icon: 'flow' as const },
  { value: 'api', label: 'API', icon: 'list' as const },
  { value: 'dominio', label: 'Domínio', icon: 'box' as const },
  { value: 'banco', label: 'Banco', icon: 'database' as const },
]

export default function Exemplo() {
  return (
    <>
      <SideNav items={partes} />
      <SideNav variant="list" items={partes} />
    </>
  )
}
