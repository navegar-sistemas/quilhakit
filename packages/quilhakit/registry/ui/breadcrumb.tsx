import Link from 'next/link'
import { Fragment } from 'react'
import { renderIcon, type IconProp } from '@/components/ui/icon'
import { cn, focusRing } from '@/lib/ui-utils'

export interface BreadcrumbItem {
  /** Nome da página */
  label: string
  /** Endereço. Sem ele, o nome aparece como texto */
  href?: string
}

export interface BreadcrumbProps {
  /** Páginas, do início até a atual. Aceita só o nome ou nome e endereço */
  items: (string | BreadcrumbItem)[]
  /** Ícone entre as páginas */
  separator?: IconProp
  /** Nome para leitores de tela */
  label?: string
  /** Cor das páginas anteriores */
  color?: string
  /** Cor da página atual */
  activeColor?: string
  /** Tamanho do texto, em px */
  fontSize?: number
  className?: string
}

export function Breadcrumb({
  items,
  separator = 'chevron-right',
  label = 'Caminho',
  color = 'var(--ui-muted)',
  activeColor = 'var(--ui-text)',
  fontSize = 14,
  className,
}: BreadcrumbProps) {
  return (
    <nav aria-label={label} className={className} style={{ fontSize }}>
      <ol className="m-0 flex list-none flex-wrap items-center gap-[7px] p-0">
        {items.map((entrada, posicao) => {
          const item = typeof entrada === 'string' ? { label: entrada, href: undefined } : entrada
          const ultimo = posicao === items.length - 1
          return (
            <Fragment key={`${posicao}-${item.label}`}>
              {posicao > 0 && (
                <li aria-hidden className="flex">
                  {renderIcon(separator, { size: 14, color: 'var(--ui-muted)' })}
                </li>
              )}
              <li aria-current={ultimo ? 'page' : undefined} style={{ color: ultimo ? activeColor : color, fontWeight: ultimo ? 600 : 400 }}>
                {item.href && !ultimo ? (
                  <Link href={item.href} className={cn('text-inherit no-underline hover:underline', focusRing)}>
                    {item.label}
                  </Link>
                ) : (
                  item.label
                )}
              </li>
            </Fragment>
          )
        })}
      </ol>
    </nav>
  )
}
