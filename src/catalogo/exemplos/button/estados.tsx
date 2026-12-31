import { Button } from '@/components/ui/button'

export default function Exemplo() {
  return (
    <>
      <Button loading>Publicando</Button>
      <Button disabled>Publicar</Button>
      <Button variant="secondary" href="/ativos">Ir para Ativos</Button>
    </>
  )
}
