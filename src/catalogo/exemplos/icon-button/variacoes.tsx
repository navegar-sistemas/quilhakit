import { IconButton } from '@/components/ui/icon-button'

export default function Exemplo() {
  return (
    <>
      <IconButton icon="trash" label="Excluir" />
      <IconButton icon="trash" label="Excluir" variant="outline" />
      <IconButton icon="trash" label="Excluir" disabled />
    </>
  )
}
