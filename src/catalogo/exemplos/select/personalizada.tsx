import { Select } from '@/components/ui/select'

const ambientes = [
  { value: 'dev', label: 'Desenvolvimento', icon: 'edit' as const },
  { value: 'homologacao', label: 'Homologação', icon: 'flow' as const },
  { value: 'producao', label: 'Produção', icon: 'server' as const },
]

export default function Exemplo() {
  return (
    <Select
      label="Ambiente"
      placeholder="Onde publicar?"
      options={ambientes}
      width={300}
      height={46}
      radius={10}
      accentColor="#7fddb4"
    />
  )
}
