import type { ReactNode } from 'react'
import { Badge, type BadgeTone } from '@/components/ui/badge'
import { cn, focusRing } from '@/lib/ui-utils'

export interface Column<T> {
  /** Campo do registro mostrado na coluna */
  key: keyof T & string
  /** Título da coluna */
  label: string
  /** Desenha a célula do seu jeito */
  render?: (row: T) => ReactNode
  align?: 'left' | 'center' | 'right'
  /** Largura, em px ou qualquer medida CSS */
  width?: number | string
}

export interface DataTableProps<T extends object> {
  /** Colunas, da esquerda para a direita */
  columns: Column<T>[]
  /** Registros da página atual */
  rows: T[]
  /** Campo que identifica cada registro @default a primeira coluna */
  rowKey?: keyof T & string
  /** Campo mostrado como etiqueta colorida */
  statusKey?: keyof T & string
  /** Tom da etiqueta para cada valor de situação @default No ar, Em teste, Em campo, Falhou e Rascunho */
  statusTones?: Record<string, BadgeTone>
  /** Altura das linhas */
  density?: 'normal' | 'compact'
  /** Chamado ao clicar em uma linha */
  onRowClick?: (row: T) => void
  /** Conteúdo mostrado quando não há registros */
  empty?: ReactNode
  /** Descrição da tabela para leitores de tela */
  label?: string
  /** Largura, em px ou qualquer medida CSS */
  width?: number | string
  /** Cor de fundo das linhas */
  background?: string
  /** Cor de fundo do cabeçalho */
  headerBackground?: string
  /** Cor da borda externa */
  borderColor?: string
  /** Arredondamento dos cantos, em px */
  radius?: number
  className?: string
}

const tonsPadrao: Record<string, BadgeTone> = {
  'No ar': 'success',
  'Em teste': 'info',
  'Em campo': 'warning',
  Falhou: 'danger',
  Rascunho: 'neutral',
}

export function DataTable<T extends object>({
  columns,
  rows,
  rowKey,
  statusKey,
  statusTones = tonsPadrao,
  density = 'normal',
  onRowClick,
  empty = 'Nenhum registro encontrado.',
  label,
  width = '100%',
  background = 'var(--ui-panel)',
  headerBackground = 'var(--ui-surface)',
  borderColor = 'var(--ui-border)',
  radius = 7,
  className,
}: DataTableProps<T>) {
  const chave = rowKey ?? columns[0]?.key

  function celula(linha: T, coluna: Column<T>) {
    if (coluna.render) return coluna.render(linha)
    const valor = String(linha[coluna.key] ?? '')
    return coluna.key === statusKey ? <Badge tone={statusTones[valor] ?? 'neutral'}>{valor}</Badge> : valor
  }

  return (
    <div
      className={cn('max-w-full overflow-x-auto border border-solid text-sm text-(--ui-text)', className)}
      style={{ width, background, borderColor, borderRadius: radius }}
    >
      <table aria-label={label} className="w-full border-collapse text-left">
        <thead>
          <tr style={{ background: headerBackground }}>
            {columns.map((coluna) => (
              <th
                key={coluna.key}
                scope="col"
                className="h-[34px] px-3 text-[13px] font-semibold whitespace-nowrap text-(--ui-muted)"
                style={{ textAlign: coluna.align ?? 'left', width: coluna.width }}
              >
                {coluna.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((linha, posicao) => (
            <tr
              key={chave ? String(linha[chave]) : posicao}
              className={cn(onRowClick && 'cursor-pointer hover:bg-(--ui-selected) focus-visible:-outline-offset-2', onRowClick && focusRing)}
              {...(onRowClick && {
                tabIndex: 0,
                onClick: () => onRowClick(linha),
                onKeyDown: (event) => {
                  if (event.key === 'Enter' && event.target === event.currentTarget) onRowClick(linha)
                },
              })}
            >
              {columns.map((coluna, numero) => (
                <td
                  key={coluna.key}
                  className={cn(
                    'border-0 border-t border-solid border-(--ui-line) px-3 whitespace-nowrap',
                    numero === 0 ? 'font-semibold' : 'text-(--ui-text-soft)',
                  )}
                  style={{ height: density === 'compact' ? 34 : 44, textAlign: coluna.align ?? 'left' }}
                >
                  {celula(linha, coluna)}
                </td>
              ))}
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="border-0 border-t border-solid border-(--ui-line) px-3 py-6 text-center text-(--ui-muted)">
                {empty}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
