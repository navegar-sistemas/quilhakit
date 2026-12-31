'use client'

import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { defaultInputs, defaultOutputs, flowMeasures, FlowNode, pinTop, type FlowNodeProps } from '@/components/ui/flow-node'
import { cn, focusRing } from '@/lib/ui-utils'

export interface FlowCanvasNode extends Omit<FlowNodeProps, 'selected' | 'className'> {
  /** Identificador do bloco */
  id: string
  /** Distância da esquerda, em px */
  x: number
  /** Distância do topo, em px */
  y: number
}

export interface FlowEdge {
  /** Saída de onde a ligação parte, no formato "bloco.pino" */
  from: string
  /** Entrada aonde a ligação chega, no formato "bloco.pino" */
  to: string
  /** Cor da ligação @default a do pino de saída */
  color?: string
}

export interface FlowCanvasProps {
  /** Blocos e a posição de cada um */
  nodes: FlowCanvasNode[]
  /** Ligações entre os pinos */
  edges?: FlowEdge[]
  /** Recebe os blocos com a posição nova. Com ele, quem guarda a posição é a sua tela */
  onNodesChange?: (nodes: FlowCanvasNode[]) => void
  /** Bloco selecionado, quando quem controla é a sua tela */
  selected?: string
  /** Bloco selecionado no início */
  defaultSelected?: string
  /** Recebe o bloco escolhido, ou nada ao clicar no fundo */
  onSelect?: (id: string | undefined) => void
  /** Permite arrastar os blocos */
  draggable?: boolean
  /** Mostra a grade no fundo */
  grid?: boolean
  /** Espaço entre as linhas da grade, em px */
  gridSize?: number
  /** Largura, em px ou qualquer medida CSS */
  width?: number | string
  /** Altura, em px ou qualquer medida CSS */
  height?: number | string
  /** Cor de fundo */
  background?: string
  /** Cor da grade */
  gridColor?: string
  /** Cor da borda */
  borderColor?: string
  /** Arredondamento dos cantos, em px */
  radius?: number
  /** Nome do quadro para leitores de tela */
  label?: string
  className?: string
}

export function FlowCanvas({
  nodes,
  edges = [],
  onNodesChange,
  selected,
  defaultSelected,
  onSelect,
  draggable = true,
  grid = true,
  gridSize = 22,
  width = 460,
  height = 170,
  background = 'var(--ui-bg)',
  gridColor = 'var(--ui-line)',
  borderColor = 'var(--ui-border)',
  radius = 7,
  label = 'Fluxo',
  className,
}: FlowCanvasProps) {
  const [internos, setInternos] = useState(nodes)
  const [selecionado, setSelecionado] = useState(defaultSelected)
  const arraste = useRef<{ id: string; x: number; y: number } | undefined>(undefined)
  const blocos = onNodesChange ? nodes : internos
  const atual = selected ?? selecionado

  function escolher(id: string | undefined) {
    setSelecionado(id)
    onSelect?.(id)
  }

  function mover(id: string, x: number, y: number) {
    const lista = blocos.map((bloco) => (bloco.id === id ? { ...bloco, x: Math.max(8, Math.round(x)), y: Math.max(8, Math.round(y)) } : bloco))
    setInternos(lista)
    onNodesChange?.(lista)
  }

  function pegar(event: PointerEvent, bloco: FlowCanvasNode) {
    event.stopPropagation()
    escolher(bloco.id)
    if (!draggable || event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    arraste.current = { id: bloco.id, x: event.clientX - bloco.x, y: event.clientY - bloco.y }
  }

  function arrastar(event: PointerEvent) {
    if (arraste.current) mover(arraste.current.id, event.clientX - arraste.current.x, event.clientY - arraste.current.y)
  }

  function teclado(event: KeyboardEvent, bloco: FlowCanvasNode) {
    const passo = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key]
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      escolher(bloco.id)
    } else if (passo && draggable) {
      event.preventDefault()
      mover(bloco.id, bloco.x + passo[0]! * 11, bloco.y + passo[1]! * 11)
    }
  }

  function ponta(endereco: string, lado: 'inputs' | 'outputs') {
    const corte = endereco.lastIndexOf('.')
    const bloco = blocos.find((item) => item.id === endereco.slice(0, corte))
    if (!bloco) return
    const pinos = bloco[lado] ?? (lado === 'inputs' ? defaultInputs : defaultOutputs)
    const linha = pinos.findIndex((item) => item.id === endereco.slice(corte + 1))
    const pino = pinos[linha]
    if (!pino) return
    const cor = pino.color ?? (pino.kind === 'data' ? (bloco.color ?? `var(--ui-layer-${bloco.layer ?? 'entrada'}-text)`) : '#fff')
    return { x: bloco.x + (lado === 'outputs' ? (bloco.width ?? flowMeasures.width) : 0), y: bloco.y + pinTop(linha), cor, dado: pino.kind === 'data' }
  }

  const largura = Math.max(0, ...blocos.map((bloco) => bloco.x + (bloco.width ?? flowMeasures.width) + 24))
  const altura = Math.max(
    0,
    ...blocos.map((bloco) => bloco.y + pinTop(Math.max((bloco.inputs ?? defaultInputs).length, (bloco.outputs ?? defaultOutputs).length)) + 12),
  )
  const linhas = `linear-gradient(${gridColor} 1px, transparent 1px), linear-gradient(90deg, ${gridColor} 1px, transparent 1px)`

  return (
    <div
      role="group"
      aria-label={label}
      onPointerDown={() => escolher(undefined)}
      className={cn('max-w-full overflow-auto border border-solid', className)}
      style={{ width, height, borderColor, borderRadius: radius, background }}
    >
      <div
        className="relative min-h-full min-w-full"
        style={{ width: largura, height: altura, backgroundImage: grid ? linhas : undefined, backgroundSize: `${gridSize}px ${gridSize}px` }}
      >
        <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
          {edges.map((ligacao) => {
            const de = ponta(ligacao.from, 'outputs')
            const para = ponta(ligacao.to, 'inputs')
            if (!de || !para) return null
            const curva = Math.max(28, Math.abs(para.x - de.x) / 2)
            return (
              <path
                key={`${ligacao.from}-${ligacao.to}`}
                d={`M${de.x} ${de.y}C${de.x + curva} ${de.y} ${para.x - curva} ${para.y} ${para.x} ${para.y}`}
                fill="none"
                stroke={ligacao.color ?? de.cor}
                strokeWidth={de.dado ? 2 : 2.5}
              />
            )
          })}
        </svg>
        {blocos.map(({ id, x, y, ...bloco }) => (
          <div
            key={id}
            role="button"
            tabIndex={0}
            aria-pressed={id === atual}
            aria-label={bloco.subtitle ? `${bloco.title}, ${bloco.subtitle}` : bloco.title}
            onPointerDown={(event) => pegar(event, { id, x, y, ...bloco })}
            onPointerMove={arrastar}
            onPointerUp={() => (arraste.current = undefined)}
            onPointerCancel={() => (arraste.current = undefined)}
            onKeyDown={(event) => teclado(event, { id, x, y, ...bloco })}
            className={cn('absolute touch-none rounded-[7px] select-none', draggable ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer', focusRing)}
            style={{ left: x, top: y }}
          >
            <FlowNode {...bloco} selected={id === atual} />
          </div>
        ))}
      </div>
    </div>
  )
}
