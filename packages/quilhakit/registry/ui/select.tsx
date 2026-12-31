'use client'

import { useCallback, useId, useRef, useState, type KeyboardEvent } from 'react'
import { Icon, renderIcon, type IconProp } from '@/components/ui/icon'
import { useDismiss } from '@/hooks/use-dismiss'
import { cn, focusRing } from '@/lib/ui-utils'

export interface SelectOption {
  /** Valor enviado ao escolher */
  value: string
  /** Texto da opção */
  label: string
  /** Ícone à esquerda do texto */
  icon?: IconProp
}

export interface SelectProps {
  /** Opções da lista */
  options: SelectOption[]
  /** Texto acima do campo */
  label?: string
  /** Texto mostrado enquanto nada foi escolhido */
  placeholder?: string
  /** Valor escolhido, quando quem controla é a sua tela */
  value?: string
  /** Valor inicial, quando o componente se controla sozinho */
  defaultValue?: string
  /** Recebe o valor escolhido */
  onChange?: (value: string) => void
  /** Começa com a lista aberta */
  defaultOpen?: boolean
  /** Nome do campo ao enviar um formulário */
  name?: string
  /** Mensagem de erro abaixo do campo */
  error?: string
  disabled?: boolean
  /** Largura, em px ou qualquer medida CSS */
  width?: number | string
  /** Altura do campo, em px */
  height?: number
  /** Altura máxima da lista antes de rolar, em px */
  maxListHeight?: number
  /** Cor de fundo do campo */
  background?: string
  /** Cor da borda */
  borderColor?: string
  /** Cor da borda com a lista aberta e do sinal de escolhido */
  accentColor?: string
  /** Cor de fundo da lista */
  listBackground?: string
  /** Arredondamento dos cantos, em px */
  radius?: number
  className?: string
}

export function Select({
  options,
  label,
  placeholder = 'Escolha uma opção',
  value,
  defaultValue,
  onChange,
  defaultOpen = false,
  name,
  error,
  disabled = false,
  width = 260,
  height = 38,
  maxListHeight = 240,
  background = 'var(--ui-bg)',
  borderColor = 'var(--ui-border-strong)',
  accentColor = 'var(--ui-accent)',
  listBackground = 'var(--ui-surface)',
  radius = 5,
  className,
}: SelectProps) {
  const id = useId()
  const caixa = useRef<HTMLDivElement>(null)
  const [interno, setInterno] = useState(defaultValue)
  const [aberta, setAberta] = useState(defaultOpen)
  const atual = value ?? interno
  const posicaoAtual = options.findIndex((opcao) => opcao.value === atual)
  const [marcada, setMarcada] = useState(Math.max(0, posicaoAtual))
  const escolhida = options[posicaoAtual]
  const fechar = useCallback(() => setAberta(false), [])
  useDismiss(caixa, aberta, fechar)

  function abrir() {
    setMarcada(Math.max(0, posicaoAtual))
    setAberta(true)
  }

  function escolher(opcao: SelectOption | undefined) {
    if (!opcao) return
    setInterno(opcao.value)
    onChange?.(opcao.value)
    fechar()
  }

  function teclado(event: KeyboardEvent) {
    const ultima = options.length - 1
    if (!aberta) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
        event.preventDefault()
        abrir()
      }
      return
    }
    const destino = { ArrowDown: Math.min(marcada + 1, ultima), ArrowUp: Math.max(marcada - 1, 0), Home: 0, End: ultima }[event.key]
    if (destino !== undefined) {
      event.preventDefault()
      setMarcada(destino)
      document.getElementById(`${id}-${destino}`)?.scrollIntoView({ block: 'nearest' })
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      escolher(options[marcada])
    } else if (event.key === 'Tab') {
      fechar()
    }
  }

  return (
    <div ref={caixa} className={cn('relative max-w-full text-left text-sm text-(--ui-text)', className)} style={{ width }}>
      {label && (
        <div id={`${id}-rotulo`} className="mb-[5px] font-semibold">
          {label}
        </div>
      )}
      <button
        type="button"
        role="combobox"
        id={`${id}-campo`}
        aria-labelledby={label ? `${id}-rotulo ${id}-campo` : undefined}
        aria-expanded={aberta}
        aria-controls={`${id}-lista`}
        aria-haspopup="listbox"
        aria-activedescendant={aberta ? `${id}-${marcada}` : undefined}
        disabled={disabled}
        onClick={() => (aberta ? fechar() : abrir())}
        onKeyDown={teclado}
        className={cn(
          'flex w-full cursor-pointer items-center gap-2 border border-solid px-3 text-left disabled:cursor-not-allowed disabled:opacity-60',
          focusRing,
        )}
        style={{
          height,
          background,
          borderRadius: radius,
          borderColor: error ? 'var(--ui-negative)' : aberta ? accentColor : borderColor,
        }}
      >
        {renderIcon(escolhida?.icon, { size: 16 })}
        <span className="min-w-0 flex-1 truncate" style={{ color: escolhida ? undefined : 'var(--ui-muted)' }}>
          {escolhida?.label ?? placeholder}
        </span>
        <Icon name="chevron-down" color="var(--ui-muted)" />
      </button>
      {name && <input type="hidden" name={name} value={atual ?? ''} />}
      {error && <div className="mt-[5px] text-[13px] text-(--ui-negative)">{error}</div>}
      {aberta && (
        <div
          role="listbox"
          id={`${id}-lista`}
          aria-label={label ?? placeholder}
          className="absolute top-full right-0 left-0 z-30 mt-[5px] overflow-y-auto border border-solid border-(--ui-border-strong) p-[5px] shadow-[0_12px_30px_rgba(0,0,0,.4)]"
          style={{ background: listBackground, borderRadius: radius + 2, maxHeight: maxListHeight }}
        >
          {options.map((opcao, posicao) => (
            <div
              key={opcao.value}
              id={`${id}-${posicao}`}
              role="option"
              aria-selected={opcao.value === atual}
              onPointerEnter={() => setMarcada(posicao)}
              onClick={() => escolher(opcao)}
              className="flex cursor-pointer items-center gap-2 px-[9px] py-[7px]"
              style={{ borderRadius: Math.max(0, radius - 1), background: posicao === marcada ? 'var(--ui-active)' : 'transparent' }}
            >
              {renderIcon(opcao.icon, { size: 16 })}
              <span className="flex-1">{opcao.label}</span>
              {opcao.value === atual && <Icon name="check" size={15} color={accentColor} />}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
