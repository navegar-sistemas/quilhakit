'use client'

import { useCallback, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Icon, renderIcon, type IconProp } from '@/components/ui/icon'
import { useDismiss } from '@/hooks/use-dismiss'
import { cn, css, focusRing } from '@/lib/ui-utils'

export interface DropdownItem {
  /** Identificador do item */
  value: string
  /** Texto do item */
  label: string
  icon?: IconProp
  /** Cor do ícone */
  iconColor?: string
  /** Título do grupo em que o item aparece */
  group?: string
  disabled?: boolean
}

export interface DropdownProps {
  /** Itens do menu */
  items: DropdownItem[]
  /** Item destacado */
  value?: string
  /** Recebe o item escolhido */
  onSelect?: (value: string) => void
  /** Conteúdo do botão que abre o menu @default o texto do item destacado */
  trigger?: ReactNode
  /** Texto do botão quando nada está destacado */
  placeholder?: string
  /** Separa os itens pelos títulos dos grupos */
  grouped?: boolean
  /** Começa aberto */
  defaultOpen?: boolean
  /** Lado do botão com que o menu se alinha */
  align?: 'left' | 'right'
  /** Largura do menu, em px */
  width?: number
  /** Cor de fundo do menu */
  background?: string
  /** Cor de fundo do item destacado */
  activeBackground?: string
  /** Arredondamento dos cantos, em px */
  radius?: number
  className?: string
}

export function Dropdown({
  items,
  value,
  onSelect,
  trigger,
  placeholder = 'Escolher',
  grouped = true,
  defaultOpen = false,
  align = 'left',
  width = 230,
  background = 'var(--ui-surface)',
  activeBackground = 'var(--ui-active)',
  radius = 9,
  className,
}: DropdownProps) {
  const caixa = useRef<HTMLDivElement>(null)
  const [aberto, setAberto] = useState(defaultOpen)
  const fechar = useCallback(() => setAberto(false), [])
  useDismiss(caixa, aberto, fechar)
  const destacado = items.find((item) => item.value === value)

  function teclado(event: KeyboardEvent) {
    if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return
    event.preventDefault()
    if (!aberto) return setAberto(true)
    const botoes = [...(caixa.current?.querySelectorAll<HTMLElement>('[role=menuitem]:not(:disabled)') ?? [])]
    const posicao = botoes.indexOf(document.activeElement as HTMLElement)
    const passo = event.key === 'ArrowDown' ? 1 : -1
    botoes[(posicao + passo + botoes.length) % botoes.length]?.focus()
  }

  return (
    <div ref={caixa} onKeyDown={teclado} className={cn('relative inline-block text-left text-sm text-(--ui-text)', className)}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={aberto}
        onClick={() => setAberto(!aberto)}
        className={cn(
          'inline-flex h-[38px] cursor-pointer items-center gap-2.5 rounded-[5px] border border-solid border-(--ui-border-strong) bg-transparent px-3 font-semibold hover:bg-(--ui-active)',
          focusRing,
        )}
      >
        {trigger ?? (
          <>
            {renderIcon(destacado?.icon, { size: 17, color: destacado?.iconColor })}
            {destacado?.label ?? placeholder}
          </>
        )}
        <Icon name="chevron-down" color="var(--ui-muted)" />
      </button>
      {aberto && (
        <div
          role="menu"
          className="absolute top-full z-30 mt-1.5 max-w-[calc(100vw-24px)] border border-solid border-(--ui-border-strong) p-[7px] shadow-[0_12px_30px_rgba(0,0,0,.4)]"
          style={{ width, background, borderRadius: radius, [align]: 0 }}
        >
          {items.map((item, posicao) => (
            <div key={item.value} role="none">
              {grouped && item.group && item.group !== items[posicao - 1]?.group && (
                <div role="presentation" className="px-[9px] pt-[5px] pb-[3px] text-xs text-(--ui-muted)">
                  {item.group}
                </div>
              )}
              <button
                type="button"
                role="menuitem"
                disabled={item.disabled}
                aria-current={item.value === value || undefined}
                onClick={() => {
                  onSelect?.(item.value)
                  fechar()
                }}
                className={cn(
                  'flex h-[34px] w-full cursor-pointer items-center gap-2.5 rounded-[5px] border-0 bg-(--fundo) px-[9px] text-left font-semibold hover:bg-(--ui-active) disabled:cursor-not-allowed disabled:opacity-45',
                  focusRing,
                )}
                style={css({ '--fundo': item.value === value ? activeBackground : 'transparent' })}
              >
                {renderIcon(item.icon, { size: 17, color: item.iconColor })}
                {item.label}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
