import type { Metadata } from 'next'
import { Button } from '@/components/ui/button'
import { ativos } from '../dados'
import { ListaDeAtivos } from './lista-de-ativos'

export const metadata: Metadata = { title: 'Ativos' }

export default function Ativos() {
  return (
    <>
      <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Ativos</h1>
        <Button href="/novo-ativo">Novo ativo</Button>
      </header>
      <ListaDeAtivos ativos={ativos} />
    </>
  )
}
