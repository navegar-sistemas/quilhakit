'use client'

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { renderIcon, type IconProp } from '@/components/ui/icon'
import { cn, focusRing } from '@/lib/ui-utils'

export interface TabItem {
  /** Identificador da aba */
  value: string
  /** Texto da aba */
  label: string
  /** Conteúdo mostrado quando a aba está aberta */
  content?: ReactNode
  /** Número mostrado ao lado do texto, com `showCount` */
  count?: number
  icon?: IconProp
}

export interface TabsProps {
  /** Abas, da esquerda para a direita */
  items: TabItem[]
  /** Com linha embaixo ou com fundo */
  variant?: 'line' | 'pill'
  /** Aba aberta, quando quem controla é a sua tela */
  value?: string
  /** Aba inicial, quando o componente se controla sozinho @default a primeira */
  defaultValue?: string
  /** Recebe a aba aberta */
  onChange?: (value: string) => void
  /** Mostra a contagem de cada aba */
  showCount?: boolean
  /** Nome do grupo para leitores de tela */
  label?: string
  /** Cor da linha da aba aberta */
  accentColor?: string
  /** Cor de fundo da aba aberta, na variação com fundo */
  activeBackground?: string
  /** Cor do texto */
  color?: string
  /** Cor do texto da aba aberta */
  activeColor?: string
  className?: string
}

export function Tabs({
  items,
  variant = 'line',
  value,
  defaultValue,
  onChange,
  showCount = false,
  label = 'Abas',
  accentColor = 'var(--ui-accent)',
  activeBackground = 'var(--ui-active)',
  color = 'var(--ui-muted)',
  activeColor = 'var(--ui-text)',
  className,
}: TabsProps) {
  const id = useId()
  const lista = useRef<HTMLDivElement>(null)
  const [interno, setInterno] = useState(defaultValue ?? items[0]?.value)
  const atual = value ?? interno
  const aberta = items.find((item) => item.value === atual)
  const pill = variant === 'pill'

  function abrir(item: TabItem) {
    setInterno(item.value)
    onChange?.(item.value)
  }

  function teclado(event: KeyboardEvent) {
    const posicao = items.findIndex((item) => item.value === atual)
    const total = items.length
    const destino = { ArrowRight: (posicao + 1) % total, ArrowLeft: (posicao - 1 + total) % total, Home: 0, End: total - 1 }[event.key]
    const item = destino === undefined ? undefined : items[destino]
    if (!item || destino === undefined) return
    event.preventDefault()
    abrir(item)
    lista.current?.querySelectorAll<HTMLElement>('[role=tab]')[destino]?.focus()
  }

  return (
    <div className={cn('max-w-full text-left text-sm', className)}>
      <div
        ref={lista}
        role="tablist"
        aria-label={label}
        onKeyDown={teclado}
        className={cn('inline-flex max-w-full overflow-x-auto', pill ? 'gap-1' : 'gap-0.5 border-0 border-b border-solid border-(--ui-border)')}
      >
        {items.map((item) => {
          const ativa = item.value === atual
          return (
            <button
              key={item.value}
              type="button"
              role="tab"
              id={`${id}-${item.value}`}
              aria-selected={ativa}
              aria-controls={item.content !== undefined ? `${id}-painel` : undefined}
              tabIndex={ativa ? 0 : -1}
              onClick={() => abrir(item)}
              className={cn(
                'inline-flex cursor-pointer items-center gap-[7px] border-0 px-[13px] py-2 whitespace-nowrap hover:brightness-125 focus-visible:-outline-offset-2',
                focusRing,
              )}
              style={{
                color: ativa ? activeColor : color,
                fontWeight: ativa ? 600 : 500,
                borderRadius: pill ? 5 : 0,
                background: pill && ativa ? activeBackground : 'transparent',
                boxShadow: !pill && ativa ? `inset 0 -2px 0 ${accentColor}` : 'none',
              }}
            >
              {renderIcon(item.icon, { size: 16 })}
              {item.label}
              {showCount && item.count !== undefined && (
                <span className="text-xs font-normal text-(--ui-muted)">{item.count}</span>
              )}
            </button>
          )
        })}
      </div>
      {aberta?.content !== undefined && (
        <div role="tabpanel" id={`${id}-painel`} aria-labelledby={`${id}-${atual}`} className="pt-3.5 text-(--ui-text)">
          {aberta.content}
        </div>
      )}
    </div>
  )
}
