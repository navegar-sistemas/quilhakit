---
title: Abas
description: "Troca o conteúdo sem sair da página."
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Abas

Troca o conteúdo sem sair da página.

```bash
npx quilhakit@latest add tabs
```

```tsx
import { Tabs } from '@/components/ui/tabs'
```

## Exemplos

### Com linha

![Abas: Com linha](../../../static/img/componentes/tabs/com-linha.png)

```tsx
import { Tabs } from '@/components/ui/tabs'

const abas = [
  { value: 'passo', label: 'Passo' },
  { value: 'verificacao', label: 'Verificação' },
  { value: 'codigo', label: 'Código' },
]

export default function Exemplo() {
  return <Tabs items={abas} />
}
```

### Com fundo e contagem

![Abas: Com fundo e contagem](../../../static/img/componentes/tabs/com-fundo-e-contagem.png)

```tsx
import { Tabs } from '@/components/ui/tabs'

const abas = [
  { value: 'passo', label: 'Passo', count: 4 },
  { value: 'verificacao', label: 'Verificação', count: 0 },
  { value: 'codigo', label: 'Código', count: 28 },
]

export default function Exemplo() {
  return <Tabs variant="pill" items={abas} showCount />
}
```

### Com conteúdo

![Abas: Com conteúdo](../../../static/img/componentes/tabs/com-conteudo.png)

```tsx
import { Tabs } from '@/components/ui/tabs'

const abas = [
  { value: 'resumo', label: 'Resumo', content: <p>O serviço Ordens está na versão 2.3.</p> },
  { value: 'mudancas', label: 'Mudanças', content: <p>A conclusão agora avisa o serviço Equipe.</p> },
]

export default function Exemplo() {
  return <Tabs label="Versão" items={abas} />
}
```

### Personalizada

![Abas: Personalizada](../../../static/img/componentes/tabs/personalizada.png)

```tsx
import { Tabs } from '@/components/ui/tabs'

const abas = [
  { value: 'app', label: 'App', icon: 'phone' as const },
  { value: 'servico', label: 'Serviço', icon: 'server' as const },
  { value: 'banco', label: 'Banco', icon: 'database' as const },
]

export default function Exemplo() {
  return <Tabs items={abas} defaultValue="servico" accentColor="#7fddb4" activeColor="#7fddb4" />
}
```

## Propriedades de Tabs

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `items` | `TabItem[]` | **obrigatória** | Abas, da esquerda para a direita |
| `variant` | `'line' \| 'pill'` | `'line'` | Com linha embaixo ou com fundo |
| `value` | `string` | nenhum | Aba aberta, quando quem controla é a sua tela |
| `defaultValue` | `string` | a primeira | Aba inicial, quando o componente se controla sozinho |
| `onChange` | `(value: string) => void` | nenhum | Recebe a aba aberta |
| `showCount` | `boolean` | `false` | Mostra a contagem de cada aba |
| `label` | `string` | `'Abas'` | Nome do grupo para leitores de tela |
| `accentColor` | `string` | `'var(--ui-accent)'` | Cor da linha da aba aberta |
| `activeBackground` | `string` | `'var(--ui-active)'` | Cor de fundo da aba aberta, na variação com fundo |
| `color` | `string` | `'var(--ui-muted)'` | Cor do texto |
| `activeColor` | `string` | `'var(--ui-text)'` | Cor do texto da aba aberta |
| `className` | `string` | nenhum | Classes extras, para margem e posição |

## Formato de TabItem

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `value` | `string` | **obrigatória** | Identificador da aba |
| `label` | `string` | **obrigatória** | Texto da aba |
| `content` | `ReactNode` | nenhum | Conteúdo mostrado quando a aba está aberta |
| `count` | `number` | nenhum | Número mostrado ao lado do texto, com `showCount` |
| `icon` | `IconProp` | nenhum | Nome de um ícone ou qualquer elemento |

## O que é copiado

O comando copia `ui/tabs.tsx` e o que ele usa: [icon](./icon.md), `ui-utils`. Nenhum pacote npm é instalado.
