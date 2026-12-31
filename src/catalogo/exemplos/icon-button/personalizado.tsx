import { IconButton } from '@/components/ui/icon-button'

export default function Exemplo() {
  return (
    <>
      <IconButton icon="plus" label="Adicionar" size={48} iconSize={22} radius={99} background="#ffb84d" hoverBackground="#ffcb7a" color="#0c1522" />
      <IconButton icon="edit" label="Editar" variant="outline" color="#8fc2ff" borderColor="#8fc2ff" />
    </>
  )
}
