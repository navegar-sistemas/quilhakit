import { Alert } from '@/components/ui/alert'

export default function Exemplo() {
  return (
    <>
      <Alert title="Versão 2.4 disponível">Atualize quando puder.</Alert>
      <Alert tone="success" title="Serviço publicado">A versão 2.3 está no ar.</Alert>
      <Alert tone="warning" title="Entrada sem ligação">O passo Salvar ordem não recebe a ordem.</Alert>
      <Alert tone="danger" title="A publicação falhou">O banco não respondeu.</Alert>
    </>
  )
}
