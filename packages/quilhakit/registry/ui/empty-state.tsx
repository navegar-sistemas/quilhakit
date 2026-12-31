import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { renderIcon, type IconProp } from '@/components/ui/icon'
import { cn } from '@/lib/ui-utils'

export interface EmptyStateProps {
  /** O que está vazio */
  title: ReactNode
  /** O que fazer a seguir */
  text?: ReactNode
  /** Ícone acima do título */
  icon?: IconProp
  /** Tamanho do ícone, em px */
  iconSize?: number
  /** Texto do botão. Sem ele, o botão não aparece */
  action?: string
  /** Chamado ao clicar no botão */
  onAction?: () => void
  /** Endereço do botão, quando ele leva a outra página */
  actionHref?: string
  /** Conteúdo extra abaixo do botão */
  children?: ReactNode
  /** Largura, em px ou qualquer medida CSS */
  width?: number | string
  /** Cor de fundo */
  background?: string
  /** Cor da borda */
  borderColor?: string
  /** Estilo da borda */
  borderStyle?: 'dashed' | 'solid' | 'none'
  /** Arredondamento dos cantos, em px */
  radius?: number
  className?: string
}

export function EmptyState({
  title,
  text,
  icon = 'box',
  iconSize = 30,
  action,
  onAction,
  actionHref,
  children,
  width = 320,
  background = 'transparent',
  borderColor = 'var(--ui-border-strong)',
  borderStyle = 'dashed',
  radius = 9,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn('max-w-full px-5 py-6 text-center text-sm text-(--ui-text)', className)}
      style={{ width, background, border: borderStyle === 'none' ? 0 : `1px ${borderStyle} ${borderColor}`, borderRadius: radius }}
    >
      <div className="flex justify-center">{renderIcon(icon, { size: iconSize, color: 'var(--ui-muted)', strokeWidth: 1.5 })}</div>
      <div className="mt-[9px] text-base font-semibold">{title}</div>
      {text && <p className="mt-[3px] mb-0 text-(--ui-muted)">{text}</p>}
      {action && (
        <div className="mt-[15px]">
          <Button onClick={onAction} href={actionHref}>
            {action}
          </Button>
        </div>
      )}
      {children}
    </div>
  )
}
