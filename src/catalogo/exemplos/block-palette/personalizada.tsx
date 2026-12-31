import { BlockPalette } from '@/components/ui/block-palette'

const passos = [
  { label: 'Mensagens', color: '#8fc2ff', items: [{ value: 'email', label: 'Enviar e-mail' }, { value: 'sms', label: 'Enviar SMS' }] },
  { label: 'Decisões', color: '#ffb84d', items: ['Se / senão', 'Esperar'] },
]

export default function Exemplo() {
  return <BlockPalette groups={passos} width={260} background="#16243a" borderColor="#4b6488" radius={14} />
}
