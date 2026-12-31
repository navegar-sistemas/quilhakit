'use client'

import { useState } from 'react'
import { SearchInput } from '@/components/ui/search-input'
import { cn, focusRing } from '@/lib/ui-utils'

export interface PaletteItem {
  /** Identificador do passo */
  value: string
  /** Texto do passo */
  label: string
}

export interface PaletteGroup {
  /** Nome do grupo */
  label: string
  /** Cor do nome e dos marcadores @default a cor de destaque */
  color?: string
  /** Passos do grupo. Aceita só o nome ou identificador e nome */
  items: (string | PaletteItem)[]
}

export interface BlockPaletteProps {
  /** Grupos de passos */
  groups: PaletteGroup[]
  /** Recebe o passo escolhido */
  onAdd?: (value: string) => void
  /** Mostra o campo de busca */
  searchable?: boolean
  /** Texto do campo de busca vazio */
  searchPlaceholder?: string
  /** Texto mostrado quando a busca não acha nada */
  empty?: string
  /** Largura, em px ou qualquer medida CSS */
  width?: number | string
  /** Altura máxima antes de rolar, em px */
  maxHeight?: number
  /** Cor de fundo */
  background?: string
  /** Cor da borda */
  borderColor?: string
  /** Arredondamento dos cantos, em px */
  radius?: number
  className?: string
}

const semAcento = (texto: string) =>
  texto
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

export function BlockPalette({
  groups,
  onAdd,
  searchable = false,
  searchPlaceholder = 'Buscar passo',
  empty = 'Nenhum passo com esse nome.',
  width = 230,
  maxHeight,
  background = 'var(--ui-panel)',
  borderColor = 'var(--ui-line)',
  radius = 7,
  className,
}: BlockPaletteProps) {
  const [busca, setBusca] = useState('')
  const visiveis = groups
    .map((grupo) => ({
      ...grupo,
      items: grupo.items
        .map((item) => (typeof item === 'string' ? { value: item, label: item } : item))
        .filter((item) => semAcento(item.label).includes(semAcento(busca.trim()))),
    }))
    .filter((grupo) => grupo.items.length > 0)

  return (
    <div
      className={cn('max-w-full overflow-y-auto border border-solid p-[11px] text-left text-sm text-(--ui-text)', className)}
      style={{ width, maxHeight, background, borderColor, borderRadius: radius }}
    >
      {searchable && <SearchInput placeholder={searchPlaceholder} onSearch={setBusca} width="100%" className="mb-2" />}
      {visiveis.map((grupo) => (
        <div key={grupo.label} role="group" aria-label={grupo.label}>
          <div className="px-1 py-[3px] text-[13px] font-semibold" style={{ color: grupo.color ?? 'var(--ui-accent)' }}>
            {grupo.label}
          </div>
          {grupo.items.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => onAdd?.(item.value)}
              className={cn(
                'flex h-[29px] w-full cursor-pointer items-center gap-[9px] rounded-[4px] border-0 bg-transparent px-1 text-left hover:bg-(--ui-active)',
                focusRing,
              )}
            >
              <span className="size-[9px] shrink-0 rounded-[3px]" style={{ background: grupo.color ?? 'var(--ui-accent)' }} />
              {item.label}
            </button>
          ))}
        </div>
      ))}
      {visiveis.length === 0 && <p className="m-0 px-1 py-2 text-(--ui-muted)">{empty}</p>}
    </div>
  )
}
