'use client'

import { useState } from 'react'
import { cn, focusRing } from '@/lib/ui-utils'

export interface SegmentedOption {
  /** Valor enviado ao escolher */
  value: string
  /** Texto do botão */
  label: string
  disabled?: boolean
}

export interface SegmentedProps {
  /** Opções mostradas, da esquerda para a direita */
  options: SegmentedOption[]
  /** Valor escolhido, quando quem controla é a sua tela */
  value?: string
  /** Valor inicial, quando o componente se controla sozinho @default a primeira opção */
  defaultValue?: string
  /** Recebe o valor escolhido */
  onChange?: (value: string) => void
  /** Nome do grupo para leitores de tela */
  label?: string
  /** Altura de cada opção, em px */
  height?: number
  /** Cor de fundo do grupo */
  background?: string
  /** Cor de fundo da opção escolhida */
  activeBackground?: string
  /** Cor do texto */
  color?: string
  /** Cor do texto da opção escolhida */
  activeColor?: string
  /** Arredondamento dos cantos, em px */
  radius?: number
  className?: string
}

export function Segmented({
  options,
  value,
  defaultValue,
  onChange,
  label = 'Opções',
  height = 30,
  background = 'var(--ui-panel)',
  activeBackground = 'var(--ui-active)',
  color = 'var(--ui-muted)',
  activeColor = 'var(--ui-text)',
  radius = 6,
  className,
}: SegmentedProps) {
  const [interno, setInterno] = useState(defaultValue ?? options[0]?.value)
  const atual = value ?? interno

  return (
    <div
      role="group"
      aria-label={label}
      className={cn('inline-flex max-w-full overflow-x-auto border border-solid border-(--ui-line) p-[3px]', className)}
      style={{ background, borderRadius: radius }}
    >
      {options.map((opcao) => {
        const ativa = opcao.value === atual
        return (
          <button
            key={opcao.value}
            type="button"
            aria-pressed={ativa}
            disabled={opcao.disabled}
            onClick={() => {
              setInterno(opcao.value)
              onChange?.(opcao.value)
            }}
            className={cn(
              'cursor-pointer border-0 px-3 text-[13px] whitespace-nowrap hover:brightness-125 disabled:cursor-not-allowed disabled:opacity-45',
              focusRing,
            )}
            style={{
              height,
              borderRadius: Math.max(0, radius - 2),
              background: ativa ? activeBackground : 'transparent',
              color: ativa ? activeColor : color,
              fontWeight: ativa ? 600 : 500,
            }}
          >
            {opcao.label}
          </button>
        )
      })}
    </div>
  )
}
