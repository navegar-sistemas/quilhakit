import { redirect } from 'next/navigation'
import { componentes } from '@/catalogo/componentes'

export default function Componentes() {
  redirect(`/componentes/${componentes[0]!.slug}`)
}
