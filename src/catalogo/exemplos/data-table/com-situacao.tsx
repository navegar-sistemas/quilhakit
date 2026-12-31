import { DataTable } from '@/components/ui/data-table'

const colunas = [
  { key: 'nome' as const, label: 'Ativo' },
  { key: 'tipo' as const, label: 'Tipo' },
  { key: 'versao' as const, label: 'Versão' },
  { key: 'situacao' as const, label: 'Situação' },
]

const ativos = [
  { nome: 'Campo Técnico', tipo: 'App mobile', versao: '2.0', situacao: 'Em teste' },
  { nome: 'Ordens', tipo: 'Serviço', versao: '2.3', situacao: 'No ar' },
  { nome: 'Estoque', tipo: 'Serviço', versao: '1.1', situacao: 'No ar' },
]

export default function Exemplo() {
  return <DataTable label="Ativos" columns={colunas} rows={ativos} statusKey="situacao" />
}
