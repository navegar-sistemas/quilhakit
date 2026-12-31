import { cn } from '@/lib/ui-utils'

/** Medidas do bloco, em px. O FlowCanvas usa as mesmas para achar os pinos. */
export const flowMeasures = { width: 158, header: 48, padding: 6, row: 24 }

/** Distância do topo do bloco até o centro do pino de uma linha. */
export function pinTop(row: number) {
  return flowMeasures.header + flowMeasures.padding + row * flowMeasures.row + flowMeasures.row / 2
}

export interface FlowPin {
  /** Identificador do pino dentro do bloco */
  id: string
  /** Texto ao lado do pino */
  label?: string
  /** "flow" para a ordem dos passos, "data" para um valor */
  kind?: 'flow' | 'data'
  /** Cor do pino e da ligação @default branca no fluxo, a da camada nos dados */
  color?: string
}

export interface FlowNodeProps {
  /** Nome do passo */
  title: string
  /** De onde o passo vem: classe, rota ou serviço */
  subtitle?: string
  /** Camada da arquitetura, que define as cores */
  layer?: 'entrada' | 'aplicacao' | 'dominio' | 'portas' | 'erro'
  /** Pinos da esquerda, de cima para baixo @default um pino de fluxo */
  inputs?: FlowPin[]
  /** Pinos da direita, de cima para baixo @default um pino de fluxo */
  outputs?: FlowPin[]
  /** Mostra o contorno de seleção */
  selected?: boolean
  /** Largura, em px @default 158 */
  width?: number
  /** Cor de fundo do título @default a da camada */
  headerBackground?: string
  /** Cor do texto abaixo do título e dos pinos de dados @default a da camada */
  color?: string
  /** Cor de fundo do corpo */
  background?: string
  /** Cor do contorno */
  borderColor?: string
  /** Cor do contorno de seleção */
  selectedColor?: string
  /** Arredondamento dos cantos, em px */
  radius?: number
  className?: string
}

export const defaultInputs: FlowPin[] = [{ id: 'in', kind: 'flow' }]
export const defaultOutputs: FlowPin[] = [{ id: 'out', kind: 'flow' }]

export function FlowNode({
  title,
  subtitle,
  layer = 'entrada',
  inputs = defaultInputs,
  outputs = defaultOutputs,
  selected = false,
  width = flowMeasures.width,
  headerBackground,
  color,
  background = 'var(--ui-surface)',
  borderColor = 'var(--ui-border)',
  selectedColor = 'var(--ui-accent)',
  radius = 7,
  className,
}: FlowNodeProps) {
  const cor = color ?? `var(--ui-layer-${layer}-text)`
  const linhas = Math.max(inputs.length, outputs.length)

  function pino(item: FlowPin, linha: number, lado: 'left' | 'right') {
    const dado = item.kind === 'data'
    const corDoPino = item.color ?? (dado ? cor : '#fff')
    return (
      <div
        key={`${lado}-${item.id}`}
        className={cn('absolute flex items-center gap-1.5 text-xs leading-none', lado === 'right' && 'flex-row-reverse')}
        style={{ [lado]: -5, top: pinTop(linha), transform: 'translateY(-50%)', color: dado ? corDoPino : 'var(--ui-text)' }}
      >
        {dado ? (
          <span className="size-[9px] shrink-0 rounded-full" style={{ background: corDoPino }} />
        ) : (
          <svg width="11" height="11" viewBox="0 0 11 11" aria-hidden className="shrink-0">
            <path d="M1 1h5l4 4.500-4 4.500H1z" fill={corDoPino} />
          </svg>
        )}
        {item.label}
      </div>
    )
  }

  return (
    <div
      className={cn('relative text-left text-(--ui-text)', className)}
      style={{
        width,
        height: flowMeasures.header + flowMeasures.padding * 2 + linhas * flowMeasures.row,
        background,
        borderRadius: radius,
        boxShadow: `0 0 0 1.5px ${selected ? selectedColor : borderColor}, 0 6px 16px rgba(0, 0, 0, .35)`,
      }}
    >
      <div
        className="flex flex-col justify-center px-[11px]"
        style={{
          height: flowMeasures.header,
          background: headerBackground ?? `var(--ui-layer-${layer}-bg)`,
          borderRadius: `${radius}px ${radius}px 0 0`,
        }}
      >
        <div className="truncate text-[13px] leading-[18px] font-semibold">{title}</div>
        {subtitle && (
          <div className="truncate text-xs leading-4" style={{ color: cor }}>
            {subtitle}
          </div>
        )}
      </div>
      {inputs.map((item, linha) => pino(item, linha, 'left'))}
      {outputs.map((item, linha) => pino(item, linha, 'right'))}
    </div>
  )
}
