import { cn } from '@/lib/ui-utils'

export interface BarChartPoint {
  /** Texto abaixo da barra */
  label: string
  value: number
}

export interface BarChartProps {
  /** Barras, da esquerda para a direita */
  data: BarChartPoint[]
  /** Barra destacada: "max" para a maior ou o texto de uma barra */
  highlight?: string
  /** Mostra o valor acima de cada barra */
  showValues?: boolean
  /** Como escrever cada valor @default formato pt-BR */
  formatValue?: (value: number) => string
  /** Descrição do gráfico para leitores de tela */
  label?: string
  /** Largura, em px ou qualquer medida CSS */
  width?: number | string
  /** Altura da maior barra, em px */
  height?: number
  /** Espaço entre as barras, em px */
  gap?: number
  /** Cor das barras */
  color?: string
  /** Cor da barra destacada */
  highlightColor?: string
  /** Arredondamento do topo das barras, em px */
  radius?: number
  className?: string
}

export function BarChart({
  data,
  highlight,
  showValues = false,
  formatValue = (valor) => valor.toLocaleString('pt-BR'),
  label = 'Gráfico de barras',
  width = 340,
  height = 120,
  gap = 9,
  color = 'var(--ui-chart)',
  highlightColor = 'var(--ui-accent)',
  radius = 3,
  className,
}: BarChartProps) {
  const maior = Math.max(...data.map((ponto) => ponto.value), 0)
  const destacada = highlight === 'max' ? data.find((ponto) => ponto.value === maior)?.label : highlight
  const resumo = data.map((ponto) => `${ponto.label}: ${formatValue(ponto.value)}`).join(', ')

  return (
    <div role="img" aria-label={`${label}. ${resumo}`} className={cn('flex max-w-full items-end', className)} style={{ width, gap }}>
      {data.map((ponto) => (
        <div key={ponto.label} className="min-w-0 flex-1 text-center text-xs text-(--ui-muted)">
          {showValues && <div className="mb-1 text-(--ui-text-soft)">{formatValue(ponto.value)}</div>}
          <div
            style={{
              height: maior > 0 ? Math.round((Math.max(0, ponto.value) / maior) * height) : 0,
              background: ponto.label === destacada ? highlightColor : color,
              borderRadius: `${radius}px ${radius}px 0 0`,
            }}
          />
          <div className="truncate border-0 border-t border-solid border-(--ui-border) pt-1.5">{ponto.label}</div>
        </div>
      ))}
    </div>
  )
}
