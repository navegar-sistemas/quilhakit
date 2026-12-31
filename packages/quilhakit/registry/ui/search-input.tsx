'use client'

import { useEffect, useRef, useState } from 'react'
import { Icon } from '@/components/ui/icon'
import { cn, css } from '@/lib/ui-utils'

export interface SearchInputProps {
  /** Texto mostrado com o campo vazio */
  placeholder?: string
  /** Recebe o texto a cada letra, ou depois da espera definida em `delay` */
  onSearch?: (text: string) => void
  /** Texto digitado, quando quem controla é a sua tela */
  value?: string
  /** Texto inicial, quando o componente se controla sozinho */
  defaultValue?: string
  /** Espera, em ms, antes de chamar onSearch */
  delay?: number
  /** Tecla que, junto com Ctrl ou Command, leva o cursor ao campo. Ex.: "K" */
  shortcut?: string
  /** Nome para leitores de tela @default o placeholder */
  label?: string
  /** Largura, em px ou qualquer medida CSS */
  width?: number | string
  /** Altura, em px */
  height?: number
  /** Cor de fundo */
  background?: string
  /** Cor da borda */
  borderColor?: string
  /** Cor da borda quando o campo está em uso */
  focusColor?: string
  /** Arredondamento dos cantos, em px */
  radius?: number
  className?: string
}

export function SearchInput({
  placeholder = 'Buscar',
  onSearch,
  value,
  defaultValue = '',
  delay = 0,
  shortcut,
  label,
  width = 260,
  height = 38,
  background = 'var(--ui-bg)',
  borderColor = 'var(--ui-border-strong)',
  focusColor = 'var(--ui-accent)',
  radius = 5,
  className,
}: SearchInputProps) {
  const campo = useRef<HTMLInputElement>(null)
  const espera = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [interno, setInterno] = useState(defaultValue)

  useEffect(() => () => clearTimeout(espera.current), [])

  useEffect(() => {
    if (!shortcut) return
    const tecla = (event: globalThis.KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === shortcut.toLowerCase()) {
        event.preventDefault()
        campo.current?.focus()
      }
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [shortcut])

  function digitar(texto: string) {
    setInterno(texto)
    clearTimeout(espera.current)
    if (delay > 0) espera.current = setTimeout(() => onSearch?.(texto), delay)
    else onSearch?.(texto)
  }

  return (
    <div
      className={cn(
        'flex max-w-full items-center gap-[9px] border border-solid border-(--borda) px-[11px] text-sm text-(--ui-text) focus-within:border-(--borda-foco)',
        className,
      )}
      style={css({ '--borda': borderColor, '--borda-foco': focusColor, width, height, background, borderRadius: radius })}
    >
      <Icon name="search" color="var(--ui-muted)" />
      <input
        ref={campo}
        type="search"
        aria-label={label ?? placeholder}
        placeholder={placeholder}
        value={value ?? interno}
        onChange={(event) => digitar(event.target.value)}
        className="h-full min-w-0 flex-1 appearance-none border-0 bg-transparent p-0 text-inherit outline-0 placeholder:text-(--ui-muted) [&::-webkit-search-cancel-button]:hidden"
      />
      {shortcut && (
        <kbd className="rounded-[4px] border border-solid border-(--ui-border) px-[7px] py-px font-[inherit] text-xs text-(--ui-muted)">
          Ctrl {shortcut.toUpperCase()}
        </kbd>
      )}
    </div>
  )
}
