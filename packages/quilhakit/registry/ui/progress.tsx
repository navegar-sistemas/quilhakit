import { cn } from '@/lib/ui-utils'

export interface ProgressProps {
  /** Quanto já foi feito */
  value: number
  /** Valor que representa a tarefa completa */
  max?: number
  /** Texto acima da barra */
  label?: string
  /** Mostra a porcentagem ao lado do texto */
  showValue?: boolean
  /** Largura, em px ou qualquer medida CSS */
  width?: number | string
  /** Altura da barra, em px */
  height?: number
  /** Cor da parte feita */
  color?: string
  /** Cor da barra quando termina */
  completeColor?: string
  /** Cor da parte que falta */
  trackColor?: string
  className?: string
}

export function Progress({
  value,
  max = 100,
  label,
  showValue = true,
  width = 280,
  height = 8,
  color = 'var(--ui-accent)',
  completeColor = 'var(--ui-positive)',
  trackColor = 'var(--ui-active)',
  className,
}: ProgressProps) {
  const parte = max > 0 ? Math.min(100, Math.max(0, Math.round((value / max) * 100))) : 0

  return (
    <div className={cn('max-w-full text-left text-sm text-(--ui-text)', className)} style={{ width }}>
      {label && (
        <div className="mb-[7px] flex justify-between gap-3">
          <span>{label}</span>
          {showValue && <span className="text-(--ui-text-soft)">{parte}%</span>}
        </div>
      )}
      <div
        role="progressbar"
        aria-label={label ?? 'Progresso'}
        aria-valuenow={parte}
        aria-valuemin={0}
        aria-valuemax={100}
        className="overflow-hidden rounded-full"
        style={{ height, background: trackColor }}
      >
        <div
          className="h-full rounded-full transition-[width] duration-300 motion-reduce:transition-none"
          style={{ width: `${parte}%`, background: parte === 100 ? completeColor : color }}
        />
      </div>
    </div>
  )
}
