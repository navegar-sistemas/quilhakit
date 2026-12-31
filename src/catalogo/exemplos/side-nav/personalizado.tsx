import { SideNav } from '@/components/ui/side-nav'

const paginas = [
  { value: 'inicio', label: 'Visão geral', icon: 'home' as const, href: '/' },
  { value: 'ativos', label: 'Ativos', icon: 'list' as const, href: '/ativos' },
  { value: 'novo', label: 'Novo ativo', icon: 'plus' as const, href: '/novo-ativo' },
]

export default function Exemplo() {
  return (
    <SideNav
      variant="list"
      items={paginas}
      active="ativos"
      width={240}
      background="#f4f6fa"
      color="#4a5870"
      activeBackground="#7c5cff"
      activeColor="#fff"
      radius={12}
    />
  )
}
