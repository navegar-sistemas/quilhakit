---
title: Busca
description: "Filtra a lista enquanto a pessoa digita."
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Busca

Filtra a lista enquanto a pessoa digita.

```bash
npx quilhakit@latest add search-input
```

```tsx
import { SearchInput } from '@/components/ui/search-input'
```

## Exemplos

### Com atalho

![Busca: Com atalho](../../../static/img/componentes/search-input/com-atalho.png)

```tsx
import { SearchInput } from '@/components/ui/search-input'

export default function Exemplo() {
  return <SearchInput placeholder="Buscar ativo" shortcut="K" />
}
```

### Filtrando uma lista

![Busca: Filtrando uma lista](../../../static/img/componentes/search-input/filtrando.png)

```tsx
'use client'

import { useState } from 'react'
import { SearchInput } from '@/components/ui/search-input'

const ativos = ['Campo Técnico', 'Ordens', 'Estoque', 'Equipe']

export default function Exemplo() {
  const [busca, setBusca] = useState('')
  const achados = ativos.filter((nome) => nome.toLowerCase().includes(busca.toLowerCase()))

  return (
    <div>
      <SearchInput placeholder="Buscar ativo" onSearch={setBusca} />
      <p>{achados.join(', ') || 'Nada encontrado.'}</p>
    </div>
  )
}
```

### Personalizada

![Busca: Personalizada](../../../static/img/componentes/search-input/personalizada.png)

```tsx
import { SearchInput } from '@/components/ui/search-input'

export default function Exemplo() {
  return <SearchInput placeholder="Buscar em tudo" width={340} height={46} radius={99} background="#16243a" focusColor="#8fc2ff" />
}
```

## Propriedades de SearchInput

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `placeholder` | `string` | `'Buscar'` | Texto mostrado com o campo vazio |
| `onSearch` | `(text: string) => void` | nenhum | Recebe o texto a cada letra, ou depois da espera definida em `delay` |
| `value` | `string` | nenhum | Texto digitado, quando quem controla é a sua tela |
| `defaultValue` | `string` | `''` | Texto inicial, quando o componente se controla sozinho |
| `delay` | `number` | `0` | Espera, em ms, antes de chamar onSearch |
| `shortcut` | `string` | nenhum | Tecla que, junto com Ctrl ou Command, leva o cursor ao campo. Ex.: "K" |
| `label` | `string` | o placeholder | Nome para leitores de tela |
| `width` | `number \| string` | `260` | Largura, em px ou qualquer medida CSS |
| `height` | `number` | `38` | Altura, em px |
| `background` | `string` | `'var(--ui-bg)'` | Cor de fundo |
| `borderColor` | `string` | `'var(--ui-border-strong)'` | Cor da borda |
| `focusColor` | `string` | `'var(--ui-accent)'` | Cor da borda quando o campo está em uso |
| `radius` | `number` | `5` | Arredondamento dos cantos, em px |
| `className` | `string` | nenhum | Classes extras, para margem e posição |

## O que é copiado

O comando copia `ui/search-input.tsx` e o que ele usa: [icon](./icon.md), `ui-utils`. Nenhum pacote npm é instalado.
