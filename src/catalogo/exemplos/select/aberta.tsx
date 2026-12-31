import { Select } from '@/components/ui/select'

const tipos = [
  { value: 'mobile', label: 'App mobile' },
  { value: 'web', label: 'App web' },
  { value: 'servico', label: 'Serviço' },
]

export default function Exemplo() {
  return <Select label="Tipo" options={tipos} defaultValue="mobile" defaultOpen />
}
