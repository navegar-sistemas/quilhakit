import { Tabs } from '@/components/ui/tabs'

const abas = [
  { value: 'resumo', label: 'Resumo', content: <p>O serviço Ordens está na versão 2.3.</p> },
  { value: 'mudancas', label: 'Mudanças', content: <p>A conclusão agora avisa o serviço Equipe.</p> },
]

export default function Exemplo() {
  return <Tabs label="Versão" items={abas} />
}
