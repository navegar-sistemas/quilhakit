import { Checkbox } from '@/components/ui/checkbox'

export default function Exemplo() {
  return (
    <>
      <Checkbox label="Tarefa pronta" defaultChecked size={24} radius={99} color="#7fddb4" />
      <Checkbox label="Aceito os termos" defaultChecked color="#7c5cff" checkColor="#fff" />
    </>
  )
}
