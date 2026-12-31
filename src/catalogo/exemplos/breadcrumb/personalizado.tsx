import { Breadcrumb } from '@/components/ui/breadcrumb'

const paginas = [
  { label: 'Visão geral', href: '/' },
  { label: 'Ativos', href: '/ativos' },
  { label: 'Ordens' },
]

export default function Exemplo() {
  return <Breadcrumb items={paginas} separator={<span>/</span>} fontSize={16} activeColor="#ffb84d" />
}
