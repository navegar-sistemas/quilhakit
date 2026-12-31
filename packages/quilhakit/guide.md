# quilhakit: guia de uso para IAs

> Cole este arquivo como contexto ou system prompt em qualquer IA (Claude, GPT, Gemini)
> que vá escrever telas com o **quilhakit**. Ele descreve só o que existe no pacote.
> Não invente componentes nem propriedades. Se algo não estiver aqui, rode
> `npx quilhakit@latest info <componente>` ou pergunte.

Você é um engenheiro que escreve telas em Next.js usando os componentes do quilhakit. Siga estas regras à risca.

## O que é

Uma CLI que copia componentes React para dentro de um projeto Next.js. O código copiado passa a ser do projeto e pode ser editado. **Não é uma biblioteca:** nunca escreva `import { Button } from 'quilhakit'`.

O projeto precisa de Next.js 15, React 19, TypeScript 5 e Tailwind CSS 4, ou mais novos.

## Comandos

```bash
npx quilhakit@latest init                 # prepara o projeto, uma vez
npx quilhakit@latest list                 # componentes disponíveis
npx quilhakit@latest info button          # propriedades, dependências e exemplos
npx quilhakit@latest add button tabs      # copia os componentes e o que eles usam
npx quilhakit@latest add --all            # copia todos
```

`list` e `info` aceitam `--json`. O `init` cria o `quilhakit.json`, que diz onde ficam os componentes, os hooks, as funções de apoio e o CSS global. Leia esse arquivo antes de supor uma pasta.

## Regras

1. **Veja o que já existe antes de criar.** Se um componente da lista abaixo resolve, use-o. Se ele não está no projeto, rode `add`.
2. **Leia as propriedades antes de usar.** Rode `info <componente>` ou abra o arquivo copiado. Cada propriedade tem um comentário.
3. **Importe de cada arquivo**, pelo atalho do projeto: `import { Button } from '@/components/ui/button'`. Não existe um arquivo que reúna todos.
4. **Personalize pelas propriedades.** Cores e medidas (`background`, `color`, `radius`, `height`) são propriedades e vencem o `className`. Use `className` só para margem e posição.
5. **Cores do projeto ficam nas variáveis `--ui-*`**, no CSS global. Nas suas telas, use `text-(--ui-muted)` ou `bg-(--ui-panel)`, e não uma cor fixa.
6. **Nunca use `--overwrite` sem a pessoa pedir.** Ele apaga as mudanças feitas nos arquivos copiados.
7. **Funções só passam entre componentes do cliente.** Uma tela que usa `onClick`, `onChange` ou estado precisa de `'use client'` na primeira linha.
8. **Notificações precisam de um `<Toaster />`** no layout do projeto. Depois, chame `toast({ ... })` de qualquer componente do cliente.
9. **Ícones são nomes.** Uma propriedade do tipo `IconProp` aceita um dos nomes da lista de ícones ou o seu próprio elemento: `icon="upload"` ou `icon={<MeuIcone />}`.
10. **Não troque os elementos por outros sem acessibilidade.** Rótulos como `label` e `aria-label` são obrigatórios onde o tipo pede.

## Exemplo

```tsx
'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { toast } from '@/components/ui/toast'

export function NovoCliente() {
  return (
    <form
      className="flex max-w-md flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        toast({ message: 'Cliente criado' })
      }}
    >
      <Input label="Nome" name="nome" required />
      <Button type="submit" icon="check">Criar cliente</Button>
    </form>
  )
}
```

<!-- gerado: início. Atualize com npm run gerar -->

## Componentes (v0.1.1)

### Ações

**button** (Botão): Dispara uma ação. Use só um primário por tela.
- `import { Button } from '@/components/ui/button'`
- Button: `variant?: 'primary' | 'secondary' | 'ghost' | 'danger'`, `size?: 'sm' | 'md' | 'lg'`, `icon?: IconProp`, `iconPosition?: 'left' | 'right'`, `loading?: boolean`, `fullWidth?: boolean`, `href?: string`, `background?: string`, `color?: string`, `borderColor?: string`, `radius?: number`, `height?: number`, e os atributos de `<button>`

**icon-button** (Botão de ícone): Ação sem texto. O rótulo é obrigatório para leitores de tela.
- `import { IconButton } from '@/components/ui/icon-button'`
- IconButton: `icon: IconProp`, `label: string`, `variant?: 'ghost' | 'outline'`, `size?: number`, `iconSize?: number`, `color?: string`, `background?: string`, `hoverBackground?: string`, `borderColor?: string`, `radius?: number`, e os atributos de `<button>`

**segmented** (Seletor segmentado): Escolhe uma entre poucas opções, sempre à vista.
- `import { Segmented } from '@/components/ui/segmented'`
- Segmented: `options: SegmentedOption[]`, `value?: string`, `defaultValue?: string`, `onChange?: (value: string) => void`, `label?: string`, `height?: number`, `background?: string`, `activeBackground?: string`, `color?: string`, `activeColor?: string`, `radius?: number`, `className?: string`
- Formato SegmentedOption: `value: string`, `label: string`, `disabled?: boolean`

### Formulários

**input** (Campo de texto): Entrada de uma linha com rótulo, ajuda e erro.
- `import { Input } from '@/components/ui/input'`
- Input: `label?: string`, `hint?: string`, `error?: string`, `icon?: IconProp`, `width?: number | string`, `height?: number`, `background?: string`, `borderColor?: string`, `focusColor?: string`, `color?: string`, `radius?: number`, e os atributos de `<input>`

**select** (Seleção): Escolhe uma opção de uma lista.
- `import { Select } from '@/components/ui/select'`
- Select: `options: SelectOption[]`, `label?: string`, `placeholder?: string`, `value?: string`, `defaultValue?: string`, `onChange?: (value: string) => void`, `defaultOpen?: boolean`, `name?: string`, `error?: string`, `disabled?: boolean`, `width?: number | string`, `height?: number`, `maxListHeight?: number`, `background?: string`, `borderColor?: string`, `accentColor?: string`, `listBackground?: string`, `radius?: number`, `className?: string`
- Formato SelectOption: `value: string`, `label: string`, `icon?: IconProp`

**checkbox** (Caixa de seleção): Liga ou desliga uma opção dentro de um formulário.
- `import { Checkbox } from '@/components/ui/checkbox'`
- Checkbox: `label: ReactNode`, `size?: number`, `color?: string`, `checkColor?: string`, `borderColor?: string`, `radius?: number`, e os atributos de `<input>`

**switch** (Chave): Liga ou desliga na hora, sem precisar salvar.
- `import { Switch } from '@/components/ui/switch'`
- Switch: `label: ReactNode`, `size?: number`, `color?: string`, `offColor?: string`, `thumbColor?: string`, `offThumbColor?: string`, e os atributos de `<input>`

**search-input** (Busca): Filtra a lista enquanto a pessoa digita.
- `import { SearchInput } from '@/components/ui/search-input'`
- SearchInput: `placeholder?: string`, `onSearch?: (text: string) => void`, `value?: string`, `defaultValue?: string`, `delay?: number`, `shortcut?: string`, `label?: string`, `width?: number | string`, `height?: number`, `background?: string`, `borderColor?: string`, `focusColor?: string`, `radius?: number`, `className?: string`

### Navegação

**tabs** (Abas): Troca o conteúdo sem sair da página.
- `import { Tabs } from '@/components/ui/tabs'`
- Tabs: `items: TabItem[]`, `variant?: 'line' | 'pill'`, `value?: string`, `defaultValue?: string`, `onChange?: (value: string) => void`, `showCount?: boolean`, `label?: string`, `accentColor?: string`, `activeBackground?: string`, `color?: string`, `activeColor?: string`, `className?: string`
- Formato TabItem: `value: string`, `label: string`, `content?: ReactNode`, `count?: number`, `icon?: IconProp`

**side-nav** (Menu lateral): Leva às partes de uma área.
- `import { SideNav } from '@/components/ui/side-nav'`
- SideNav: `items: SideNavItem[]`, `variant?: 'icons' | 'list'`, `active?: string`, `defaultActive?: string`, `onSelect?: (value: string) => void`, `label?: string`, `width?: number | string`, `background?: string`, `activeBackground?: string`, `accentColor?: string`, `color?: string`, `activeColor?: string`, `radius?: number`, `className?: string`
- Formato SideNavItem: `value: string`, `label: string`, `icon?: IconProp`, `href?: string`

**dropdown** (Menu suspenso): Lista que abre sobre a página, como a troca de ativo.
- `import { Dropdown } from '@/components/ui/dropdown'`
- Dropdown: `items: DropdownItem[]`, `value?: string`, `onSelect?: (value: string) => void`, `trigger?: ReactNode`, `placeholder?: string`, `grouped?: boolean`, `defaultOpen?: boolean`, `align?: 'left' | 'right'`, `width?: number`, `background?: string`, `activeBackground?: string`, `radius?: number`, `className?: string`
- Formato DropdownItem: `value: string`, `label: string`, `icon?: IconProp`, `iconColor?: string`, `group?: string`, `disabled?: boolean`

**breadcrumb** (Caminho): Mostra onde a pessoa está e como voltar.
- `import { Breadcrumb } from '@/components/ui/breadcrumb'`
- Breadcrumb: `items: (string | BreadcrumbItem)[]`, `separator?: IconProp`, `label?: string`, `color?: string`, `activeColor?: string`, `fontSize?: number`, `className?: string`
- Formato BreadcrumbItem: `label: string`, `href?: string`

### Dados

**data-table** (Tabela): Lista registros em colunas.
- `import { DataTable } from '@/components/ui/data-table'`
- DataTable: `columns: Column<T>[]`, `rows: T[]`, `rowKey?: keyof T & string`, `statusKey?: keyof T & string`, `statusTones?: Record<string, BadgeTone>`, `density?: 'normal' | 'compact'`, `onRowClick?: (row: T) => void`, `empty?: ReactNode`, `label?: string`, `width?: number | string`, `background?: string`, `headerBackground?: string`, `borderColor?: string`, `radius?: number`, `className?: string`
- Formato Column: `key: keyof T & string`, `label: string`, `render?: (row: T) => ReactNode`, `align?: 'left' | 'center' | 'right'`, `width?: number | string`

**record-card** (Ficha): Resume um item em pares de nome e valor.
- `import { RecordCard } from '@/components/ui/record-card'`
- RecordCard: `title: ReactNode`, `subtitle?: ReactNode`, `fields: RecordField[]`, `action?: string`, `actionIcon?: IconProp`, `onAction?: () => void`, `width?: number | string`, `background?: string`, `headerBackground?: string`, `accentColor?: string`, `borderColor?: string`, `radius?: number`, `className?: string`
- Formato RecordField: `label: string`, `value: ReactNode`

**badge** (Etiqueta): Situação curta de um item.
- `import { Badge } from '@/components/ui/badge'`
- Badge: `children: ReactNode`, `tone?: 'neutral' | 'info' | 'success' | 'warning' | 'danger'`, `dot?: boolean`, `background?: string`, `color?: string`, `fontSize?: number`, `radius?: number`, `className?: string`
- Tipo BadgeTone: `'neutral' | 'info' | 'success' | 'warning' | 'danger'`

**stat** (Indicador): Um número importante e como ele mudou.
- `import { Stat } from '@/components/ui/stat'`
- Stat: `label: string`, `value: ReactNode`, `trend?: 'up' | 'down' | 'none'`, `change?: string`, `goodWhen?: 'up' | 'down'`, `width?: number | string`, `valueSize?: number`, `color?: string`, `background?: string`, `borderColor?: string`, `positiveColor?: string`, `negativeColor?: string`, `radius?: number`, `className?: string`

**bar-chart** (Gráfico de barras): Compara valores entre poucas categorias.
- `import { BarChart } from '@/components/ui/bar-chart'`
- BarChart: `data: BarChartPoint[]`, `highlight?: string`, `showValues?: boolean`, `formatValue?: (value: number) => string`, `label?: string`, `width?: number | string`, `height?: number`, `gap?: number`, `color?: string`, `highlightColor?: string`, `radius?: number`, `className?: string`
- Formato BarChartPoint: `label: string`, `value: number`

**icon** (Ícone): Os nomes aceitos na propriedade "icon" dos outros componentes.
- `import { Icon } from '@/components/ui/icon'`
- Icon: `name: IconName`, `size?: number`, `color?: string`, `strokeWidth?: number`, `label?: string`, `className?: string`
- Tipo IconName: `keyof typeof icons`
- Tipo IconProp: `IconName | ReactElement`

### Retorno

**alert** (Aviso): Informa algo sobre a página ou a ação.
- `import { Alert } from '@/components/ui/alert'`
- Alert: `title: ReactNode`, `children?: ReactNode`, `tone?: 'info' | 'success' | 'warning' | 'danger'`, `icon?: IconProp`, `action?: string`, `onAction?: () => void`, `onClose?: () => void`, `width?: number | string`, `background?: string`, `color?: string`, `textColor?: string`, `radius?: number`, `className?: string`

**dialog** (Diálogo): Pede uma decisão antes de continuar.
- `import { Dialog } from '@/components/ui/dialog'`
- Dialog: `open: boolean`, `onClose: () => void`, `title: ReactNode`, `children?: ReactNode`, `confirm?: string`, `cancel?: string`, `onConfirm?: () => void`, `tone?: 'default' | 'danger'`, `loading?: boolean`, `closeOnBackdrop?: boolean`, `width?: number | string`, `background?: string`, `borderColor?: string`, `radius?: number`, `className?: string`

**toast** (Notificação): Confirma uma ação e some sozinha.
- `import { toast, Toaster } from '@/components/ui/toast'`
- Toaster: `position?: 'bottom-right' | 'bottom-left' | 'bottom-center' | 'top-right' | 'top-left' | 'top-center'`, `background?: string`, `borderColor?: string`, `accentColor?: string`, `radius?: number`
- Formato ToastOptions: `message: string`, `tone?: 'success' | 'danger' | 'info'`, `action?: string`, `onAction?: () => void`, `duration?: number`, `icon?: IconProp`

**progress** (Progresso): Mostra quanto falta de uma tarefa demorada.
- `import { Progress } from '@/components/ui/progress'`
- Progress: `value: number`, `max?: number`, `label?: string`, `showValue?: boolean`, `width?: number | string`, `height?: number`, `color?: string`, `completeColor?: string`, `trackColor?: string`, `className?: string`

**empty-state** (Estado vazio): Explica por que não há nada e o que fazer.
- `import { EmptyState } from '@/components/ui/empty-state'`
- EmptyState: `title: ReactNode`, `text?: ReactNode`, `icon?: IconProp`, `iconSize?: number`, `action?: string`, `onAction?: () => void`, `actionHref?: string`, `children?: ReactNode`, `width?: number | string`, `background?: string`, `borderColor?: string`, `borderStyle?: 'dashed' | 'solid' | 'none'`, `radius?: number`, `className?: string`

### Editor de fluxo

**flow-node** (Bloco de fluxo): Um passo do fluxo. A cor mostra a camada.
- `import { FlowNode } from '@/components/ui/flow-node'`
- FlowNode: `title: string`, `subtitle?: string`, `layer?: 'entrada' | 'aplicacao' | 'dominio' | 'portas' | 'erro'`, `inputs?: FlowPin[]`, `outputs?: FlowPin[]`, `selected?: boolean`, `width?: number`, `headerBackground?: string`, `color?: string`, `background?: string`, `borderColor?: string`, `selectedColor?: string`, `radius?: number`, `className?: string`
- Formato FlowPin: `id: string`, `label?: string`, `kind?: 'flow' | 'data'`, `color?: string`

**flow-canvas** (Quadro de fluxo): Área onde os blocos são ligados. Arraste um bloco, ou selecione e use as setas.
- `import { FlowCanvas } from '@/components/ui/flow-canvas'`
- FlowCanvas: `nodes: FlowCanvasNode[]`, `edges?: FlowEdge[]`, `onNodesChange?: (nodes: FlowCanvasNode[]) => void`, `selected?: string`, `defaultSelected?: string`, `onSelect?: (id: string | undefined) => void`, `draggable?: boolean`, `grid?: boolean`, `gridSize?: number`, `width?: number | string`, `height?: number | string`, `background?: string`, `gridColor?: string`, `borderColor?: string`, `radius?: number`, `label?: string`, `className?: string`
- Formato FlowCanvasNode: `id: string`, `x: number`, `y: number`
- Formato FlowEdge: `from: string`, `to: string`, `color?: string`

**block-palette** (Paleta de blocos): Lista os passos que podem entrar no fluxo.
- `import { BlockPalette } from '@/components/ui/block-palette'`
- BlockPalette: `groups: PaletteGroup[]`, `onAdd?: (value: string) => void`, `searchable?: boolean`, `searchPlaceholder?: string`, `empty?: string`, `width?: number | string`, `maxHeight?: number`, `background?: string`, `borderColor?: string`, `radius?: number`, `className?: string`
- Formato PaletteItem: `value: string`, `label: string`
- Formato PaletteGroup: `label: string`, `color?: string`, `items: (string | PaletteItem)[]`

## Ícones

`box`, `check`, `chevron-down`, `chevron-right`, `close`, `components`, `copy`, `database`, `download`, `edit`, `external`, `flow`, `form`, `home`, `info`, `list`, `menu`, `minus`, `phone`, `plus`, `search`, `server`, `spinner`, `trash`, `trend-down`, `trend-up`, `undo`, `upload`, `warning`

<!-- gerado: fim -->
