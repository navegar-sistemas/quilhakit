---
title: Seletor segmentado
description: "Escolhe uma entre poucas opções, sempre à vista."
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Seletor segmentado

Escolhe uma entre poucas opções, sempre à vista.

```bash
npx quilhakit@latest add segmented
```

```tsx
import { Segmented } from '@/components/ui/segmented'
```

## Exemplos

### Básico

![Seletor segmentado: Básico](../../../static/img/componentes/segmented/basico.png)

```tsx
'use client'

import { useState } from 'react'
import { Segmented } from '@/components/ui/segmented'

const cenarios = [
  { value: 'sucesso', label: 'Sucesso' },
  { value: 'falha', label: 'Falha' },
  { value: 'offline', label: 'Sem internet' },
]

export default function Exemplo() {
  const [cenario, setCenario] = useState('sucesso')

  return <Segmented label="Cenário" options={cenarios} value={cenario} onChange={setCenario} />
}
```

### Personalizado

![Seletor segmentado: Personalizado](../../../static/img/componentes/segmented/personalizado.png)

```tsx
import { Segmented } from '@/components/ui/segmented'

const periodos = [
  { value: 'dia', label: 'Dia' },
  { value: 'semana', label: 'Semana' },
  { value: 'mes', label: 'Mês' },
]

export default function Exemplo() {
  return (
    <Segmented
      label="Período"
      options={periodos}
      defaultValue="semana"
      activeBackground="#ffb84d"
      activeColor="#0c1522"
      height={36}
      radius={99}
    />
  )
}
```

## Propriedades de Segmented

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `options` | `SegmentedOption[]` | **obrigatória** | Opções mostradas, da esquerda para a direita |
| `value` | `string` | nenhum | Valor escolhido, quando quem controla é a sua tela |
| `defaultValue` | `string` | a primeira opção | Valor inicial, quando o componente se controla sozinho |
| `onChange` | `(value: string) => void` | nenhum | Recebe o valor escolhido |
| `label` | `string` | `'Opções'` | Nome do grupo para leitores de tela |
| `height` | `number` | `30` | Altura de cada opção, em px |
| `background` | `string` | `'var(--ui-panel)'` | Cor de fundo do grupo |
| `activeBackground` | `string` | `'var(--ui-active)'` | Cor de fundo da opção escolhida |
| `color` | `string` | `'var(--ui-muted)'` | Cor do texto |
| `activeColor` | `string` | `'var(--ui-text)'` | Cor do texto da opção escolhida |
| `radius` | `number` | `6` | Arredondamento dos cantos, em px |
| `className` | `string` | nenhum | Classes extras, para margem e posição |

## Formato de SegmentedOption

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `value` | `string` | **obrigatória** | Valor enviado ao escolher |
| `label` | `string` | **obrigatória** | Texto do botão |
| `disabled` | `boolean` | nenhum | Impede o uso |

## O que é copiado

O comando copia `ui/segmented.tsx` e o que ele usa: `ui-utils`. Nenhum pacote npm é instalado.
