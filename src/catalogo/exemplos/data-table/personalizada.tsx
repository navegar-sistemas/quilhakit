'use client'

import { DataTable, type Column } from '@/components/ui/data-table'
import { Progress } from '@/components/ui/progress'
import { toast } from '@/components/ui/toast'

type Pedido = { numero: string; cliente: string; pago: number; etapa: string }

const pedidos: Pedido[] = [
  { numero: '1047', cliente: 'Clínica Vértice', pago: 100, etapa: 'Entregue' },
  { numero: '1048', cliente: 'Padaria Aurora', pago: 40, etapa: 'Atrasado' },
]

const colunas: Column<Pedido>[] = [
  { key: 'numero', label: 'Pedido' },
  { key: 'cliente', label: 'Cliente' },
  { key: 'pago', label: 'Pago', render: (pedido) => <Progress value={pedido.pago} width={70} /> },
  { key: 'etapa', label: 'Etapa' },
]

export default function Exemplo() {
  return (
    <DataTable
      label="Pedidos"
      columns={colunas}
      rows={pedidos}
      statusKey="etapa"
      statusTones={{ Entregue: 'success', Atrasado: 'danger' }}
      onRowClick={(pedido) => toast({ message: `Pedido ${pedido.numero}`, tone: 'info' })}
      headerBackground="#3a3260"
      borderColor="#5a4f8f"
      radius={12}
    />
  )
}
