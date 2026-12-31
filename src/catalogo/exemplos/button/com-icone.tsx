import { Button } from '@/components/ui/button'

export default function Exemplo() {
  return (
    <>
      <Button icon="upload">Publicar</Button>
      <Button variant="danger" icon="trash">Excluir</Button>
      <Button variant="secondary" icon="chevron-right" iconPosition="right">Continuar</Button>
    </>
  )
}
