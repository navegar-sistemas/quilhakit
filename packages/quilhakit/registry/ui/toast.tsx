'use client'

import { useSyncExternalStore } from 'react'
import { renderIcon, type IconProp } from '@/components/ui/icon'
import { cn, focusRing } from '@/lib/ui-utils'

export interface ToastOptions {
  /** Texto da notificação */
  message: string
  /** Tom, que define o ícone e a cor dele */
  tone?: 'success' | 'danger' | 'info'
  /** Texto do botão. Sem ele, o botão não aparece */
  action?: string
  /** Chamado ao clicar no botão */
  onAction?: () => void
  /** Tempo na tela, em ms. Use 0 para não sumir sozinha @default 5000 */
  duration?: number
  /** Ícone à esquerda @default o do tom */
  icon?: IconProp
}

type Item = ToastOptions & { id: number }

let itens: Item[] = []
let proximo = 1
const vazio: Item[] = []
const ouvintes = new Set<() => void>()

function atualizar(lista: Item[]) {
  itens = lista
  ouvintes.forEach((avisar) => avisar())
}

function assinar(avisar: () => void) {
  ouvintes.add(avisar)
  return () => {
    ouvintes.delete(avisar)
  }
}

/** Fecha uma notificação antes da hora. */
export function dismissToast(id: number) {
  atualizar(itens.filter((item) => item.id !== id))
}

/** Mostra uma notificação. Precisa de um <Toaster /> no layout do projeto. */
export function toast(options: ToastOptions) {
  const id = proximo++
  const { duration = 5000 } = options
  atualizar([...itens, { ...options, id }])
  if (duration > 0) setTimeout(() => dismissToast(id), duration)
  return id
}

export interface ToasterProps {
  /** Canto da tela em que as notificações aparecem */
  position?: 'bottom-right' | 'bottom-left' | 'bottom-center' | 'top-right' | 'top-left' | 'top-center'
  /** Cor de fundo */
  background?: string
  /** Cor da borda */
  borderColor?: string
  /** Cor do botão */
  accentColor?: string
  /** Arredondamento dos cantos, em px */
  radius?: number
}

const tons = {
  success: { icone: 'check', cor: 'var(--ui-positive)' },
  danger: { icone: 'warning', cor: 'var(--ui-negative)' },
  info: { icone: 'info', cor: 'var(--ui-info-text)' },
} as const

const lados = { left: 'left-4 items-start', right: 'right-4 items-end', center: 'inset-x-4 items-center' }

export function Toaster({
  position = 'bottom-right',
  background = 'var(--ui-surface)',
  borderColor = 'var(--ui-border-strong)',
  accentColor = 'var(--ui-accent)',
  radius = 7,
}: ToasterProps) {
  const lista = useSyncExternalStore(assinar, () => itens, () => vazio)
  const [altura, lado] = position.split('-') as ['top' | 'bottom', 'left' | 'right' | 'center']

  return (
    <div
      role="region"
      aria-live="polite"
      aria-label="Notificações"
      className={cn('pointer-events-none fixed z-50 flex gap-2.5', altura === 'top' ? 'top-4 flex-col' : 'bottom-4 flex-col-reverse', lados[lado])}
    >
      {lista.map((item) => {
        const tom = tons[item.tone ?? 'success']
        return (
          <div
            key={item.id}
            className="pointer-events-auto inline-flex max-w-[calc(100vw-32px)] items-center gap-[11px] border border-solid px-[13px] py-2.5 text-sm text-(--ui-text) shadow-[0_10px_28px_rgba(0,0,0,.4)]"
            style={{ background, borderColor, borderRadius: radius }}
          >
            {renderIcon(item.icon ?? tom.icone, { size: 18, color: tom.cor })}
            <span className="font-semibold">{item.message}</span>
            {item.action && (
              <button
                type="button"
                onClick={() => {
                  item.onAction?.()
                  dismissToast(item.id)
                }}
                className={cn('cursor-pointer border-0 bg-transparent p-0 font-semibold hover:underline', focusRing)}
                style={{ color: accentColor }}
              >
                {item.action}
              </button>
            )}
          </div>
        )
      })}
    </div>
  )
}
