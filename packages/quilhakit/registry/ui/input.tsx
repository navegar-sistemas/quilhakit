import { useId, type ComponentPropsWithoutRef } from 'react'
import { renderIcon, type IconProp } from '@/components/ui/icon'
import { cn, css } from '@/lib/ui-utils'

export interface InputProps extends Omit<ComponentPropsWithoutRef<'input'>, 'width' | 'height' | 'color'> {
  /** Texto acima do campo */
  label?: string
  /** Texto de ajuda abaixo do campo */
  hint?: string
  /** Mensagem de erro. Quando existe, substitui a ajuda e muda a borda */
  error?: string
  /** Ícone à esquerda */
  icon?: IconProp
  /** Largura do conjunto, em px ou qualquer medida CSS */
  width?: number | string
  /** Altura do campo, em px */
  height?: number
  /** Cor de fundo */
  background?: string
  /** Cor da borda */
  borderColor?: string
  /** Cor da borda quando o campo está em uso */
  focusColor?: string
  /** Cor do texto digitado */
  color?: string
  /** Arredondamento dos cantos, em px */
  radius?: number
}

export function Input({
  label,
  hint,
  error,
  icon,
  width = 260,
  height = 38,
  background = 'var(--ui-bg)',
  borderColor = 'var(--ui-border-strong)',
  focusColor = 'var(--ui-accent)',
  color = 'var(--ui-text)',
  radius = 5,
  id,
  className,
  style,
  disabled,
  ...rest
}: InputProps) {
  const automatico = useId()
  const campo = id ?? automatico
  const recado = error ?? hint

  return (
    <div className={cn('max-w-full text-left text-sm', className)} style={{ width, ...style }}>
      {label && (
        <label htmlFor={campo} className="mb-[5px] block font-semibold text-(--ui-text)">
          {label}
        </label>
      )}
      <div
        className={cn(
          'flex items-center gap-2 border border-solid px-3',
          'border-(--borda) focus-within:border-(--borda-foco)',
          disabled && 'opacity-60',
        )}
        style={css({
          '--borda': error ? 'var(--ui-negative)' : borderColor,
          '--borda-foco': error ? 'var(--ui-negative)' : focusColor,
          height,
          background,
          color,
          borderRadius: radius,
        })}
      >
        {renderIcon(icon, { size: 16, color: 'var(--ui-muted)' })}
        <input
          {...rest}
          id={campo}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={recado ? `${campo}-recado` : undefined}
          className="h-full w-full min-w-0 border-0 bg-transparent p-0 text-inherit outline-0 placeholder:text-(--ui-muted) disabled:cursor-not-allowed"
        />
      </div>
      {recado && (
        <div
          id={`${campo}-recado`}
          className="mt-[5px] text-[13px]"
          style={{ color: error ? 'var(--ui-negative)' : 'var(--ui-muted)' }}
        >
          {recado}
        </div>
      )}
    </div>
  )
}
