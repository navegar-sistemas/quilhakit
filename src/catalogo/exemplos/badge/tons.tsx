import { Badge } from '@/components/ui/badge'

export default function Exemplo() {
  return (
    <>
      <Badge>Rascunho</Badge>
      <Badge tone="info">Em teste</Badge>
      <Badge tone="success">No ar</Badge>
      <Badge tone="warning">Em campo</Badge>
      <Badge tone="danger">Falhou</Badge>
    </>
  )
}
