import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { Icon } from '@/components/ui/icon'
import { cn, css } from '@/lib/ui-utils'

export interface CheckboxProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'size' | 'color'> {
  /** Texto ao lado da caixa */
  label: ReactNode
  /** Largura e altura da caixa, em px */
  size?: number
  /** Cor da caixa marcada */
  color?: string
  /** Cor do sinal de marcado */
  checkColor?: string
  /** Cor da borda da caixa desmarcada */
  borderColor?: string
  /** Arredondamento dos cantos, em px */
  radius?: number
}

export function Checkbox({
  label,
  size = 18,
  color = 'var(--ui-accent)',
  checkColor = 'var(--ui-on-accent)',
  borderColor = 'var(--ui-border-strong)',
  radius = 4,
  className,
  style,
  ...rest
}: CheckboxProps) {
  return (
    <label
      className={cn(
        'inline-flex cursor-pointer items-center gap-2.5 text-sm text-(--ui-text) has-disabled:cursor-not-allowed has-disabled:opacity-55',
        className,
      )}
      style={style}
    >
      <span className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }}>
        <input
          {...rest}
          type="checkbox"
          className="peer absolute inset-0 m-0 h-full w-full cursor-[inherit] appearance-none border-[1.5px] border-solid border-(--borda) bg-(--ui-bg) checked:border-(--cor) checked:bg-(--cor) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(color:--ui-accent)"
          style={css({ '--borda': borderColor, '--cor': color, borderRadius: radius })}
        />
        <span className="pointer-events-none relative hidden peer-checked:block" style={{ color: checkColor }}>
          <Icon name="check" size={Math.round(size * 0.72)} strokeWidth={3} />
        </span>
      </span>
      {label}
    </label>
  )
}
