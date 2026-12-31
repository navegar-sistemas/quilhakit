import type { ReactNode } from 'react'
import { cn } from '@/lib/ui-utils'

export type BadgeTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger'

export interface BadgeProps {
  /** Texto da etiqueta */
  children: ReactNode
  /** Tom, que define as cores */
  tone?: 'neutral' | 'info' | 'success' | 'warning' | 'danger'
  /** Mostra um ponto antes do texto */
  dot?: boolean
  /** Cor de fundo @default a do tom */
  background?: string
  /** Cor do texto e do ponto @default a do tom */
  color?: string
  /** Tamanho do texto, em px */
  fontSize?: number
  /** Arredondamento dos cantos, em px */
  radius?: number
  className?: string
}

export function Badge({ children, tone = 'neutral', dot = false, background, color, fontSize = 13, radius = 99, className }: BadgeProps) {
  return (
    <span
      className={cn('inline-flex items-center gap-1.5 px-2.5 py-[3px] font-semibold whitespace-nowrap', className)}
      style={{
        background: background ?? `var(--ui-${tone}-bg)`,
        color: color ?? `var(--ui-${tone}-text)`,
        fontSize,
        borderRadius: radius,
      }}
    >
      {dot && <span className="size-[7px] rounded-full bg-current" />}
      {children}
    </span>
  )
}
