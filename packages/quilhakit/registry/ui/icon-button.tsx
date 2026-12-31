import type { ComponentPropsWithoutRef } from 'react'
import { renderIcon, type IconProp } from '@/components/ui/icon'
import { cn, css, focusRing } from '@/lib/ui-utils'

export interface IconButtonProps extends Omit<ComponentPropsWithoutRef<'button'>, 'color' | 'aria-label'> {
  /** Nome de um ícone ou qualquer elemento */
  icon: IconProp
  /** Texto lido por leitores de tela e mostrado ao parar o mouse */
  label: string
  /** Sem borda ou com borda */
  variant?: 'ghost' | 'outline'
  /** Largura e altura do botão, em px */
  size?: number
  /** Tamanho do ícone, em px */
  iconSize?: number
  /** Cor do ícone */
  color?: string
  /** Cor de fundo */
  background?: string
  /** Cor de fundo ao passar o mouse */
  hoverBackground?: string
  /** Cor da borda @default a da variação */
  borderColor?: string
  /** Arredondamento dos cantos, em px */
  radius?: number
}

export function IconButton({
  icon,
  label,
  variant = 'ghost',
  size = 36,
  iconSize = 17,
  color = 'var(--ui-text)',
  background = 'transparent',
  hoverBackground = 'var(--ui-active)',
  borderColor,
  radius = 5,
  type = 'button',
  className,
  style,
  ...rest
}: IconButtonProps) {
  return (
    <button
      title={label}
      {...rest}
      type={type}
      aria-label={label}
      className={cn(
        'grid shrink-0 cursor-pointer place-items-center border border-solid bg-(--fundo) p-0 enabled:hover:bg-(--fundo-mouse)',
        'disabled:cursor-not-allowed disabled:opacity-45',
        focusRing,
        className,
      )}
      style={css({
        '--fundo': background,
        '--fundo-mouse': hoverBackground,
        width: size,
        height: size,
        color,
        borderColor: borderColor ?? (variant === 'outline' ? 'var(--ui-border-strong)' : 'transparent'),
        borderRadius: radius,
        ...style,
      })}
    >
      {renderIcon(icon, { size: iconSize })}
    </button>
  )
}
