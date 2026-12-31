import type { ReactNode } from 'react'
import { Icon } from '@/components/ui/icon'
import { cn } from '@/lib/ui-utils'

export interface StatProps {
  /** O que o número mede */
  label: string
  /** O número, já formatado */
  value: ReactNode
  /** Para onde o número foi */
  trend?: 'up' | 'down' | 'none'
  /** Texto que explica a mudança. Sem ele, a linha não aparece */
  change?: string
  /** Direção boa para este número. Em falhas, por exemplo, use "down" */
  goodWhen?: 'up' | 'down'
  /** Largura, em px ou qualquer medida CSS */
  width?: number | string
  /** Tamanho do número, em px */
  valueSize?: number
  /** Cor do número */
  color?: string
  /** Cor de fundo */
  background?: string
  /** Cor da borda */
  borderColor?: string
  /** Cor quando a mudança é boa */
  positiveColor?: string
  /** Cor quando a mudança é ruim */
  negativeColor?: string
  /** Arredondamento dos cantos, em px */
  radius?: number
  className?: string
}

export function Stat({
  label,
  value,
  trend = 'up',
  change,
  goodWhen = 'up',
  width = 200,
  valueSize = 27,
  color = 'var(--ui-text)',
  background = 'var(--ui-surface)',
  borderColor = 'var(--ui-border)',
  positiveColor = 'var(--ui-positive)',
  negativeColor = 'var(--ui-negative)',
  radius = 7,
  className,
}: StatProps) {
  const corDaMudanca = trend === 'none' ? 'var(--ui-muted)' : trend === goodWhen ? positiveColor : negativeColor

  return (
    <div
      className={cn('max-w-full border border-solid px-4 py-3.5 text-left text-sm', className)}
      style={{ width, background, borderColor, borderRadius: radius }}
    >
      <div className="text-(--ui-muted)">{label}</div>
      <div className="mt-[3px] mb-[5px] leading-tight font-semibold" style={{ fontSize: valueSize, color }}>
        {value}
      </div>
      {change && (
        <div className="flex items-center gap-1.5 text-[13px]" style={{ color: corDaMudanca }}>
          <Icon name={trend === 'none' ? 'minus' : trend === 'up' ? 'trend-up' : 'trend-down'} size={13} strokeWidth={3} />
          {change}
        </div>
      )}
    </div>
  )
}
