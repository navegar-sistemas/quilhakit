import type { ReactNode } from 'react'
import { renderIcon, type IconProp } from '@/components/ui/icon'
import { cn, focusRing } from '@/lib/ui-utils'

export interface RecordField {
  /** Nome do dado */
  label: string
  /** Valor do dado */
  value: ReactNode
}

export interface RecordCardProps {
  /** Título da ficha */
  title: ReactNode
  /** Texto abaixo do título */
  subtitle?: ReactNode
  /** Pares de nome e valor */
  fields: RecordField[]
  /** Texto do botão no fim da ficha. Sem ele, o botão não aparece */
  action?: string
  /** Ícone do botão */
  actionIcon?: IconProp
  /** Chamado ao clicar no botão */
  onAction?: () => void
  /** Largura, em px ou qualquer medida CSS */
  width?: number | string
  /** Cor de fundo */
  background?: string
  /** Cor de fundo do título */
  headerBackground?: string
  /** Cor do texto abaixo do título e do botão */
  accentColor?: string
  /** Cor da borda */
  borderColor?: string
  /** Arredondamento dos cantos, em px */
  radius?: number
  className?: string
}

export function RecordCard({
  title,
  subtitle,
  fields,
  action,
  actionIcon = 'edit',
  onAction,
  width = 290,
  background = 'var(--ui-surface)',
  headerBackground = 'var(--ui-surface-strong)',
  accentColor = 'var(--ui-accent)',
  borderColor = 'var(--ui-border-strong)',
  radius = 7,
  className,
}: RecordCardProps) {
  return (
    <article
      className={cn('max-w-full overflow-hidden border border-solid text-left text-sm text-(--ui-text)', className)}
      style={{ width, background, borderColor, borderRadius: radius }}
    >
      <header className="px-3.5 pt-[9px] pb-2.5" style={{ background: headerBackground }}>
        <div className="text-[15px] font-semibold">{title}</div>
        {subtitle && (
          <div className="text-[13px]" style={{ color: accentColor }}>
            {subtitle}
          </div>
        )}
      </header>
      <div className="px-3.5 pt-[5px] pb-[9px]">
        <dl className="m-0">
          {fields.map((campo) => (
            <div key={campo.label} className="flex justify-between gap-3 border-0 border-b border-solid border-(--ui-border) py-[7px]">
              <dt className="text-(--ui-muted)">{campo.label}</dt>
              <dd className="m-0 text-right">{campo.value}</dd>
            </div>
          ))}
        </dl>
        {action && (
          <button
            type="button"
            onClick={onAction}
            className={cn('mt-[5px] inline-flex min-h-8 cursor-pointer items-center gap-[7px] border-0 bg-transparent p-0 font-semibold hover:brightness-112', focusRing)}
            style={{ color: accentColor }}
          >
            {renderIcon(actionIcon, { size: 15 })}
            {action}
          </button>
        )}
      </div>
    </article>
  )
}
