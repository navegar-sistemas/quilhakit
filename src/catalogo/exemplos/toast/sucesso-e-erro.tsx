'use client'

import { Button } from '@/components/ui/button'
import { toast } from '@/components/ui/toast'

export default function Exemplo() {
  return (
    <>
      <Button onClick={() => toast({ message: 'Alterações salvas', action: 'Desfazer' })}>Salvar</Button>
      <Button
        variant="secondary"
        onClick={() => toast({ tone: 'danger', message: 'Não foi possível salvar', action: 'Tentar de novo' })}
      >
        Simular erro
      </Button>
    </>
  )
}
