'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'

export default function Exemplo() {
  const [aberto, setAberto] = useState(false)

  return (
    <>
      <Button onClick={() => setAberto(true)}>Publicar Ordens</Button>
      <Dialog
        open={aberto}
        onClose={() => setAberto(false)}
        onConfirm={() => setAberto(false)}
        title="Publicar Ordens?"
        confirm="Publicar"
      >
        A versão 2.3 substitui a que está no ar.
      </Dialog>
    </>
  )
}
