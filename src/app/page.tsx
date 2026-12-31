import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { BarChart } from '@/components/ui/bar-chart'
import { Button } from '@/components/ui/button'
import { DataTable } from '@/components/ui/data-table'
import { Stat } from '@/components/ui/stat'
import { ativos, colunas, execucoes } from './dados'
import { AvisoDeFalha } from './aviso-de-falha'

export const metadata: Metadata = { title: 'Visão geral' }

function Quadro({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="min-w-0 rounded-[7px] border border-(--ui-border) bg-(--ui-surface) px-[18px] pt-4 pb-[18px]">
      <h2 className="mb-3.5 text-[15px] font-semibold">{titulo}</h2>
      {children}
    </section>
  )
}

export default function VisaoGeral() {
  return (
    <>
      <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Visão geral</h1>
        <Button icon="plus" href="/novo-ativo">
          Novo ativo
        </Button>
      </header>
      <div className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        <Stat width="100%" label="Ativos" value={ativos.length} trend="none" change="Sem mudança" />
        <Stat width="100%" label="Execuções hoje" value="12.480" change="8% a mais que ontem" />
        <Stat width="100%" label="Publicações no mês" value="14" change="2 a mais que em novembro" />
        <Stat width="100%" label="Falhas hoje" value="49" trend="down" goodWhen="down" change="3% a menos que ontem" />
      </div>
      <div className="mt-3.5 grid gap-3.5 xl:grid-cols-2">
        <Quadro titulo="Execuções por dia, em centenas">
          <BarChart label="Execuções por dia, em centenas" data={execucoes} highlight="max" showValues width="100%" height={150} />
        </Quadro>
        <Quadro titulo="Ativos recentes">
          <DataTable label="Ativos recentes" columns={colunas} rows={ativos.slice(0, 4)} statusKey="situacao" />
        </Quadro>
      </div>
      <div className="mt-3.5">
        <AvisoDeFalha />
      </div>
    </>
  )
}
