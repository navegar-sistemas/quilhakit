---
title: Estado vazio
description: "Explica por que não há nada e o que fazer."
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Estado vazio

Explica por que não há nada e o que fazer.

```bash
npx quilhakit@latest add empty-state
```

```tsx
import { EmptyState } from '@/components/ui/empty-state'
```

## Exemplos

### Com ação

![Estado vazio: Com ação](../../../static/img/componentes/empty-state/com-acao.png)

```tsx
import { EmptyState } from '@/components/ui/empty-state'

export default function Exemplo() {
  return (
    <EmptyState
      title="Nenhum ativo ainda"
      text="Crie um app ou serviço para começar."
      action="Novo ativo"
      actionHref="/novo-ativo"
    />
  )
}
```

### Personalizado

![Estado vazio: Personalizado](../../../static/img/componentes/empty-state/personalizado.png)

```tsx
import { EmptyState } from '@/components/ui/empty-state'

export default function Exemplo() {
  return (
    <EmptyState
      icon="search"
      iconSize={44}
      title="Nada por aqui"
      text="Tente outra palavra ou limpe os filtros."
      width={360}
      background="#16243a"
      borderStyle="none"
      radius={16}
    />
  )
}
```

## Propriedades de EmptyState

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `title` | `ReactNode` | **obrigatória** | O que está vazio |
| `text` | `ReactNode` | nenhum | O que fazer a seguir |
| `icon` | `IconProp` | `'box'` | Ícone acima do título |
| `iconSize` | `number` | `30` | Tamanho do ícone, em px |
| `action` | `string` | nenhum | Texto do botão. Sem ele, o botão não aparece |
| `onAction` | `() => void` | nenhum | Chamado ao clicar no botão |
| `actionHref` | `string` | nenhum | Endereço do botão, quando ele leva a outra página |
| `children` | `ReactNode` | nenhum | Conteúdo extra abaixo do botão |
| `width` | `number \| string` | `320` | Largura, em px ou qualquer medida CSS |
| `background` | `string` | `'transparent'` | Cor de fundo |
| `borderColor` | `string` | `'var(--ui-border-strong)'` | Cor da borda |
| `borderStyle` | `'dashed' \| 'solid' \| 'none'` | `'dashed'` | Estilo da borda |
| `radius` | `number` | `9` | Arredondamento dos cantos, em px |
| `className` | `string` | nenhum | Classes extras, para margem e posição |

## O que é copiado

O comando copia `ui/empty-state.tsx` e o que ele usa: [button](./button.md), [icon](./icon.md), `ui-utils`. Nenhum pacote npm é instalado.
