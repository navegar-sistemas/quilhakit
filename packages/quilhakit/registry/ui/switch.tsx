import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { cn, css } from '@/lib/ui-utils'

export interface SwitchProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'size' | 'color'> {
  /** Texto ao lado da chave */
  label: ReactNode
  /** Altura da chave, em px. A largura acompanha */
  size?: number
  /** Cor de fundo quando ligada */
  color?: string
  /** Cor de fundo quando desligada */
  offColor?: string
  /** Cor do círculo quando ligada */
  thumbColor?: string
  /** Cor do círculo quando desligada */
  offThumbColor?: string
}

export function Switch({
  label,
  size = 22,
  color = 'var(--ui-accent)',
  offColor = 'var(--ui-border)',
  thumbColor = 'var(--ui-on-accent)',
  offThumbColor = 'var(--ui-text-soft)',
  className,
  style,
  ...rest
}: SwitchProps) {
  const circulo = size - 6
  const largura = size + 16

  return (
    <label
      className={cn(
        'inline-flex cursor-pointer items-center gap-2.5 text-sm text-(--ui-text) has-disabled:cursor-not-allowed has-disabled:opacity-55',
        className,
      )}
      style={style}
    >
      <span className="relative shrink-0" style={{ width: largura, height: size }}>
        <input
          {...rest}
          type="checkbox"
          role="switch"
          className="peer absolute inset-0 m-0 h-full w-full cursor-[inherit] appearance-none rounded-full border-0 bg-(--desligada) transition-colors checked:bg-(--ligada) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(color:--ui-accent)"
          style={css({ '--ligada': color, '--desligada': offColor })}
        />
        <span
          className="pointer-events-none absolute top-[3px] left-[3px] rounded-full bg-(--desligado) transition-transform peer-checked:translate-x-(--desvio) peer-checked:bg-(--ligado)"
          style={css({
            '--ligado': thumbColor,
            '--desligado': offThumbColor,
            '--desvio': `${largura - circulo - 6}px`,
            width: circulo,
            height: circulo,
          })}
        />
      </span>
      {label}
    </label>
  )
}
