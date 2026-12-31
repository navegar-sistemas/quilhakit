---
title: Bloco de fluxo
description: "Um passo do fluxo. A cor mostra a camada."
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Bloco de fluxo

Um passo do fluxo. A cor mostra a camada.

```bash
npx quilhakit@latest add flow-node
```

```tsx
import { FlowNode } from '@/components/ui/flow-node'
```

## Exemplos

### Camadas

![Bloco de fluxo: Camadas](../../../static/img/componentes/flow-node/camadas.png)

```tsx
import { FlowNode } from '@/components/ui/flow-node'

const ordem = { id: 'ordem', label: 'ordem', kind: 'data' as const }
const fluxo = { id: 'out' }

export default function Exemplo() {
  return (
    <>
      <FlowNode layer="entrada" title="ConcluirOrdem" subtitle="POST /ordens/:id" outputs={[fluxo, ordem]} />
      <FlowNode layer="aplicacao" title="Publicar eventos" subtitle="EventBus" outputs={[fluxo, ordem]} />
      <FlowNode layer="dominio" title="Concluir" subtitle="Ordem" outputs={[fluxo, ordem]} />
      <FlowNode layer="portas" title="Salvar ordem" subtitle="OrdemRepository" outputs={[fluxo, ordem]} />
      <FlowNode layer="erro" title="Retornar erro" subtitle="OrdemNaoEmCampo" outputs={[]} />
    </>
  )
}
```

### Selecionado

![Bloco de fluxo: Selecionado](../../../static/img/componentes/flow-node/selecionado.png)

```tsx
import { FlowNode } from '@/components/ui/flow-node'

export default function Exemplo() {
  return <FlowNode layer="portas" title="Salvar ordem" subtitle="OrdemRepository" selected />
}
```

### Personalizado

![Bloco de fluxo: Personalizado](../../../static/img/componentes/flow-node/personalizado.png)

```tsx
import { FlowNode } from '@/components/ui/flow-node'

export default function Exemplo() {
  return (
    <FlowNode
      title="Gerar resumo"
      subtitle="Modelo de IA"
      headerBackground="#7c5cff"
      color="#d9d0ff"
      radius={12}
      width={200}
      inputs={[{ id: 'in' }, { id: 'texto', label: 'texto', kind: 'data', color: '#8fc2ff' }]}
      outputs={[{ id: 'out' }, { id: 'resumo', label: 'resumo', kind: 'data' }]}
    />
  )
}
```

## Propriedades de FlowNode

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `title` | `string` | **obrigatória** | Nome do passo |
| `subtitle` | `string` | nenhum | De onde o passo vem: classe, rota ou serviço |
| `layer` | `'entrada' \| 'aplicacao' \| 'dominio' \| 'portas' \| 'erro'` | `'entrada'` | Camada da arquitetura, que define as cores |
| `inputs` | `FlowPin[]` | um pino de fluxo | Pinos da esquerda, de cima para baixo |
| `outputs` | `FlowPin[]` | um pino de fluxo | Pinos da direita, de cima para baixo |
| `selected` | `boolean` | `false` | Mostra o contorno de seleção |
| `width` | `number` | `158` | Largura, em px |
| `headerBackground` | `string` | a da camada | Cor de fundo do título |
| `color` | `string` | a da camada | Cor do texto abaixo do título e dos pinos de dados |
| `background` | `string` | `'var(--ui-surface)'` | Cor de fundo do corpo |
| `borderColor` | `string` | `'var(--ui-border)'` | Cor do contorno |
| `selectedColor` | `string` | `'var(--ui-accent)'` | Cor do contorno de seleção |
| `radius` | `number` | `7` | Arredondamento dos cantos, em px |
| `className` | `string` | nenhum | Classes extras, para margem e posição |

## Formato de FlowPin

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `id` | `string` | **obrigatória** | Identificador do pino dentro do bloco |
| `label` | `string` | nenhum | Texto ao lado do pino |
| `kind` | `'flow' \| 'data'` | nenhum | "flow" para a ordem dos passos, "data" para um valor |
| `color` | `string` | branca no fluxo, a da camada nos dados | Cor do pino e da ligação |

## O que é copiado

O comando copia `ui/flow-node.tsx` e o que ele usa: `ui-utils`. Nenhum pacote npm é instalado.
