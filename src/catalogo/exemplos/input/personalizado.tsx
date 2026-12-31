import { Input } from '@/components/ui/input'

export default function Exemplo() {
  return (
    <Input
      type="email"
      label="E-mail"
      placeholder="nome@empresa.com.br"
      icon="external"
      width={320}
      height={46}
      radius={10}
      background="#16243a"
      focusColor="#7fddb4"
    />
  )
}
