import { Stat } from '@/components/ui/stat'

export default function Exemplo() {
  return (
    <>
      <Stat label="Falhas hoje" value="49" trend="down" goodWhen="down" change="3% a menos que ontem" />
      <Stat label="Receita do mês" value="R$ 8.420" width={240} valueSize={34} color="#7fddb4" background="#0c1522" radius={14} />
    </>
  )
}
