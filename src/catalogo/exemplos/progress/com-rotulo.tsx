import { Progress } from '@/components/ui/progress'

export default function Exemplo() {
  return (
    <>
      <Progress label="Gerando versão" value={60} />
      <Progress label="Gerando versão" value={100} />
    </>
  )
}
