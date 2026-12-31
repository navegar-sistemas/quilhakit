import { Button } from '@/components/ui/button'

export default function Exemplo() {
  return (
    <>
      <Button background="#7c5cff" borderColor="#7c5cff" color="#fff" radius={99}>
        Assinar plano
      </Button>
      <Button variant="secondary" borderColor="#7fddb4" color="#7fddb4" icon="check" height={48}>
        Aprovar
      </Button>
    </>
  )
}
