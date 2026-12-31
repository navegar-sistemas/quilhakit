'use client'

import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { toast } from '@/components/ui/toast'

const tipos = [
  { value: 'mobile', label: 'App mobile', icon: 'phone' as const },
  { value: 'web', label: 'App web', icon: 'components' as const },
  { value: 'servico', label: 'Serviço', icon: 'server' as const },
]

export function FormularioDeAtivo() {
  const [erro, setErro] = useState<string>()

  function enviar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const dados = Object.fromEntries(new FormData(event.currentTarget))
    const nome = String(dados.nome).trim()
    if (!nome) return setErro('Informe um nome.')
    setErro(undefined)
    // Envie `dados` para a sua API aqui.
    toast({ message: `${nome} criado` })
  }

  return (
    <form onSubmit={enviar} noValidate className="flex max-w-[560px] flex-col items-start gap-[18px]">
      <Input
        name="nome"
        label="Nome do ativo"
        hint="Aparece no topo do editor."
        error={erro}
        onChange={() => setErro(undefined)}
        width="100%"
      />
      <Select name="tipo" label="Tipo" options={tipos} defaultValue="mobile" width="100%" />
      <Checkbox name="login" label="Exigir login" defaultChecked />
      <Switch name="publicar" label="Publicar sozinho" />
      <div className="flex gap-2.5 pt-1.5">
        <Button type="submit">Criar ativo</Button>
        <Button variant="secondary" href="/ativos">
          Cancelar
        </Button>
      </div>
    </form>
  )
}
