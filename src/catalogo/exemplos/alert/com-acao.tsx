'use client'

import { useState } from 'react'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { toast } from '@/components/ui/toast'

export default function Exemplo() {
  const [visivel, setVisivel] = useState(true)

  if (!visivel) return <Button onClick={() => setVisivel(true)}>Mostrar de novo</Button>

  return (
    <Alert
      tone="warning"
      title="Entrada sem ligação"
      action="Ver"
      onAction={() => toast({ message: 'Abrir o passo', tone: 'info' })}
      onClose={() => setVisivel(false)}
    >
      O passo Salvar ordem não recebe a ordem.
    </Alert>
  )
}
