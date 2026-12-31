import { Alert } from '@/components/ui/alert'

export default function Exemplo() {
  return (
    <Alert title="Plantão de fim de ano" icon="home" background="#3a3260" color="#c9b8ff" radius={14} width={420}>
      O atendimento volta no dia 4 de janeiro.
    </Alert>
  )
}
