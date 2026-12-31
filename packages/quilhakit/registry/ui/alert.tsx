import type { ReactNode } from 'react'
import { Icon, renderIcon, type IconName, type IconProp } from '@/components/ui/icon'
import { cn, focusRing } from '@/lib/ui-utils'

const iconePorTom: Record<string, IconName> = { info: 'info', success: 'check', warning: 'warning', danger: 'warning' }

export interface AlertProps {
  /** Título do aviso */
  title: ReactNode
  /** Texto abaixo do título */
  children?: ReactNode
  /** Tom, que define as cores e o ícone */
  tone?: 'info' | 'success' | 'warning' | 'danger'
  /** Ícone à esquerda @default o do tom */
  icon?: IconProp
  /** Texto do botão à direita. Sem ele, o botão não aparece */
  action?: string
  /** Chamado ao clicar no botão */
  onAction?: () => void
  /** Mostra o botão de fechar e é chamado ao clicar nele */
  onClose?: () => void
  /** Largura, em px ou qualquer medida CSS */
  width?: number | string
  /** Cor de fundo @default a do tom */
  background?: string
  /** Cor do título, do ícone e do botão @default a do tom */
  color?: string
  /** Cor do texto */
  textColor?: string
  /** Arredondamento dos cantos, em px */
  radius?: number
  className?: string
}

export function Alert({
  title,
  children,
  tone = 'info',
  icon,
  action,
  onAction,
  onClose,
  width = 390,
  background,
  color,
  textColor = 'var(--ui-text)',
  radius = 7,
  className,
}: AlertProps) {
  const cor = color ?? `var(--ui-${tone}-text)`

  return (
    <div
      role={tone === 'danger' ? 'alert' : 'status'}
      className={cn('flex max-w-full items-start gap-[11px] px-3.5 py-3 text-left text-sm', className)}
      style={{ width, background: background ?? `var(--ui-${tone}-bg)`, borderRadius: radius }}
    >
      <span className="mt-px flex" style={{ color: cor }}>
        {renderIcon(icon ?? iconePorTom[tone], { size: 18 })}
      </span>
      <div className="min-w-0 flex-1" style={{ color: textColor }}>
        <div className="font-semibold" style={{ color: cor }}>
          {title}
        </div>
        {children}
      </div>
      {action && (
        <button
          type="button"
          onClick={onAction}
          className={cn('cursor-pointer border-0 bg-transparent p-0 font-semibold underline hover:no-underline', focusRing)}
          style={{ color: cor }}
        >
          {action}
        </button>
      )}
      {onClose && (
        <button
          type="button"
          aria-label="Fechar aviso"
          onClick={onClose}
          className={cn('mt-0.5 flex cursor-pointer border-0 bg-transparent p-0', focusRing)}
          style={{ color: cor }}
        >
          <Icon name="close" />
        </button>
      )}
    </div>
  )
}
