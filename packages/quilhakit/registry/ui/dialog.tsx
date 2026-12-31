'use client'

import { useEffect, useId, useRef, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/ui-utils'

export interface DialogProps {
  /** Mostra ou esconde o diálogo */
  open: boolean
  /** Chamado ao cancelar, apertar Esc ou clicar fora */
  onClose: () => void
  /** Pergunta ou título */
  title: ReactNode
  /** Conteúdo abaixo do título. Aceita texto ou campos */
  children?: ReactNode
  /** Texto do botão que confirma. Vazio esconde o botão */
  confirm?: string
  /** Texto do botão que cancela. Vazio esconde o botão */
  cancel?: string
  /** Chamado ao confirmar. Quem fecha o diálogo é a sua tela */
  onConfirm?: () => void
  /** Use "danger" para ações sem volta */
  tone?: 'default' | 'danger'
  /** Mostra que a confirmação está em andamento */
  loading?: boolean
  /** Fecha ao clicar fora */
  closeOnBackdrop?: boolean
  /** Largura, em px ou qualquer medida CSS */
  width?: number | string
  /** Cor de fundo */
  background?: string
  /** Cor da borda */
  borderColor?: string
  /** Arredondamento dos cantos, em px */
  radius?: number
  className?: string
}

export function Dialog({
  open,
  onClose,
  title,
  children,
  confirm = 'Confirmar',
  cancel = 'Cancelar',
  onConfirm,
  tone = 'default',
  loading = false,
  closeOnBackdrop = true,
  width = 350,
  background = 'var(--ui-surface)',
  borderColor = 'var(--ui-border-strong)',
  radius = 9,
  className,
}: DialogProps) {
  const id = useId()
  const janela = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const atual = janela.current
    if (!atual) return
    if (open && !atual.open) atual.showModal()
    if (!open && atual.open) atual.close()
  }, [open])

  return (
    <dialog
      ref={janela}
      aria-labelledby={id}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (closeOnBackdrop && event.target === event.currentTarget) onClose()
      }}
      className={cn(
        'fixed inset-0 m-auto h-fit max-h-[90dvh] max-w-[calc(100vw-32px)] border border-solid p-0 text-left text-sm text-(--ui-text) shadow-[0_16px_40px_rgba(0,0,0,.45)] backdrop:bg-black/60',
        className,
      )}
      style={{ width, background, borderColor, borderRadius: radius }}
    >
      <div className="px-5 py-[18px]">
        <h2 id={id} className="m-0 text-[17px] font-semibold">
          {title}
        </h2>
        {children && <div className="mt-1.5 text-(--ui-text-soft)">{children}</div>}
        {(cancel || confirm) && (
          <div className="mt-[18px] flex flex-wrap justify-end gap-[9px]">
            {cancel && (
              <Button variant="secondary" onClick={onClose}>
                {cancel}
              </Button>
            )}
            {confirm && (
              <Button variant={tone === 'danger' ? 'danger' : 'primary'} loading={loading} onClick={onConfirm}>
                {confirm}
              </Button>
            )}
          </div>
        )}
      </div>
    </dialog>
  )
}
