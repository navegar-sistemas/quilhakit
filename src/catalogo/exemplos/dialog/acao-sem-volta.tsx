'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'

export default function Exemplo() {
  const [aberto, setAberto] = useState(false)

  return (
    <>
      <Button variant="danger" onClick={() => setAberto(true)}>Excluir Estoque</Button>
      <Dialog
        tone="danger"
        open={aberto}
        onClose={() => setAberto(false)}
        onConfirm={() => setAberto(false)}
        title="Excluir Estoque?"
        confirm="Excluir"
      >
        As tabelas e a API deste serviço serão apagadas.
      </Dialog>
    </>
  )
}
