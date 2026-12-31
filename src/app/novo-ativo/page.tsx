import type { Metadata } from 'next'
import { FormularioDeAtivo } from './formulario-de-ativo'

export const metadata: Metadata = { title: 'Novo ativo' }

export default function NovoAtivo() {
  return (
    <>
      <h1 className="mb-5 text-2xl font-bold">Novo ativo</h1>
      <FormularioDeAtivo />
    </>
  )
}
