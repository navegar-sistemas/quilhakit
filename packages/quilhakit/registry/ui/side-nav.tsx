'use client'

import Link from 'next/link'
import { useState } from 'react'
import { renderIcon, type IconProp } from '@/components/ui/icon'
import { cn, css, focusRing } from '@/lib/ui-utils'

export interface SideNavItem {
  /** Identificador do item */
  value: string
  /** Texto do item */
  label: string
  icon?: IconProp
  /** Endereço. Com ele, o item vira um link do Next.js */
  href?: string
}

export interface SideNavProps {
  /** Itens, de cima para baixo */
  items: SideNavItem[]
  /** Ícone em cima do texto ou lista em linha */
  variant?: 'icons' | 'list'
  /** Item aberto, quando quem controla é a sua tela */
  active?: string
  /** Item inicial, quando o componente se controla sozinho @default o primeiro */
  defaultActive?: string
  /** Recebe o item escolhido */
  onSelect?: (value: string) => void
  /** Nome do menu para leitores de tela */
  label?: string
  /** Largura, em px ou qualquer medida CSS @default 84 com ícones, 210 em lista */
  width?: number | string
  /** Cor de fundo do menu */
  background?: string
  /** Cor de fundo do item aberto */
  activeBackground?: string
  /** Cor da marca lateral do item aberto, na variação com ícones */
  accentColor?: string
  /** Cor do texto e do ícone */
  color?: string
  /** Cor do texto e do ícone do item aberto */
  activeColor?: string
  /** Arredondamento dos cantos, em px */
  radius?: number
  className?: string
}

export function SideNav({
  items,
  variant = 'icons',
  active,
  defaultActive,
  onSelect,
  label = 'Menu',
  width,
  background = 'var(--ui-panel)',
  activeBackground = 'var(--ui-selected)',
  accentColor = 'var(--ui-accent)',
  color = 'var(--ui-muted)',
  activeColor = 'var(--ui-text)',
  radius = 7,
  className,
}: SideNavProps) {
  const [interno, setInterno] = useState(defaultActive ?? items[0]?.value)
  const atual = active ?? interno
  const lista = variant === 'list'

  return (
    <nav
      aria-label={label}
      className={cn('max-w-full overflow-hidden border border-solid border-(--ui-line)', lista && 'p-[7px]', className)}
      style={{ width: width ?? (lista ? 210 : 84), background, borderRadius: radius }}
    >
      {items.map((item) => {
        const aberto = item.value === atual
        const props = {
          'aria-current': aberto ? ('page' as const) : undefined,
          onClick: () => {
            setInterno(item.value)
            onSelect?.(item.value)
          },
          className: cn(
            'flex w-full cursor-pointer items-center border-0 bg-(--fundo) no-underline hover:bg-(--ui-active) focus-visible:-outline-offset-2',
            lista ? 'h-[34px] gap-2.5 rounded-[5px] px-2.5 text-left text-sm' : 'flex-col gap-[5px] px-0.5 py-2.5 text-center text-xs',
            focusRing,
          ),
          style: css({
            '--fundo': aberto ? activeBackground : 'transparent',
            color: aberto ? activeColor : color,
            fontWeight: aberto && lista ? 600 : 500,
            boxShadow: aberto && !lista ? `inset 3px 0 0 ${accentColor}` : 'none',
          }),
          children: (
            <>
              {renderIcon(item.icon, { size: lista ? 17 : 18 })}
              {item.label}
            </>
          ),
        }
        return item.href ? <Link key={item.value} href={item.href} {...props} /> : <button key={item.value} type="button" {...props} />
      })}
    </nav>
  )
}
