import { DataTable } from '@/components/ui/data-table'

const colunas = [
  { key: 'nome' as const, label: 'Ativo' },
  { key: 'tipo' as const, label: 'Tipo' },
  { key: 'versao' as const, label: 'Versão' },
]

const ativos = [
  { nome: 'Campo Técnico', tipo: 'App mobile', versao: '2.0' },
  { nome: 'Ordens', tipo: 'Serviço', versao: '2.3' },
  { nome: 'Estoque', tipo: 'Serviço', versao: '1.1' },
]

export default function Exemplo() {
  return <DataTable label="Ativos" density="compact" columns={colunas} rows={ativos} />
}
