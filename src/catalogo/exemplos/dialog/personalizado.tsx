'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'

export default function Exemplo() {
  const [aberto, setAberto] = useState(false)

  return (
    <>
      <Button variant="secondary" onClick={() => setAberto(true)}>Convidar pessoa</Button>
      <Dialog
        open={aberto}
        onClose={() => setAberto(false)}
        onConfirm={() => setAberto(false)}
        title="Convidar pessoa"
        confirm="Enviar convite"
        cancel="Agora não"
        width={440}
        radius={16}
        background="#0c1522"
        borderColor="#7fddb4"
      >
        <Input type="email" label="E-mail" placeholder="nome@empresa.com.br" width="100%" />
      </Dialog>
    </>
  )
}
