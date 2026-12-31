'use client'

import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'

export function BotaoCopiar({ texto, rotulo = 'Copiar' }: { texto: string; rotulo?: string }) {
  const [aviso, setAviso] = useState<string>()
  const espera = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(espera.current), [])

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto)
      setAviso('Copiado')
    } catch {
      setAviso('Selecione o texto')
    }
    clearTimeout(espera.current)
    espera.current = setTimeout(() => setAviso(undefined), 1800)
  }

  return (
    <Button size="sm" variant="ghost" icon={aviso === 'Copiado' ? 'check' : 'copy'} color="var(--ui-text-soft)" onClick={copiar}>
      <span aria-live="polite">{aviso ?? rotulo}</span>
    </Button>
  )
}
