import { Checkbox } from '@/components/ui/checkbox'

export default function Exemplo() {
  return (
    <>
      <Checkbox label="Exigir login" defaultChecked />
      <Checkbox label="Registrar acessos" />
      <Checkbox label="Usar HTTPS" defaultChecked disabled />
    </>
  )
}
