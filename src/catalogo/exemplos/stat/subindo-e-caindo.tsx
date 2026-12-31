import { Stat } from '@/components/ui/stat'

export default function Exemplo() {
  return (
    <>
      <Stat label="Execuções hoje" value="12.480" change="8% a mais que ontem" />
      <Stat label="Execuções hoje" value="11.190" trend="down" change="3% a menos que ontem" />
    </>
  )
}
