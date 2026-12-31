---
title: Etiqueta
description: "Situação curta de um item."
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Etiqueta

Situação curta de um item.

```bash
npx quilhakit@latest add badge
```

```tsx
import { Badge } from '@/components/ui/badge'
```

## Exemplos

### Tons

![Etiqueta: Tons](../../../static/img/componentes/badge/tons.png)

```tsx
import { Badge } from '@/components/ui/badge'

export default function Exemplo() {
  return (
    <>
      <Badge>Rascunho</Badge>
      <Badge tone="info">Em teste</Badge>
      <Badge tone="success">No ar</Badge>
      <Badge tone="warning">Em campo</Badge>
      <Badge tone="danger">Falhou</Badge>
    </>
  )
}
```

### Com ponto

![Etiqueta: Com ponto](../../../static/img/componentes/badge/com-ponto.png)

```tsx
import { Badge } from '@/components/ui/badge'

export default function Exemplo() {
  return (
    <>
      <Badge tone="success" dot>No ar</Badge>
      <Badge tone="danger" dot>Falhou</Badge>
    </>
  )
}
```

### Personalizada

![Etiqueta: Personalizada](../../../static/img/componentes/badge/personalizada.png)

```tsx
import { Badge } from '@/components/ui/badge'

export default function Exemplo() {
  return (
    <>
      <Badge background="#7c5cff" color="#fff">Novo</Badge>
      <Badge background="transparent" color="#8fc2ff" radius={4} fontSize={12} className="border border-[#8fc2ff]">
        Beta
      </Badge>
    </>
  )
}
```

## Propriedades de Badge

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `children` | `ReactNode` | **obrigatória** | Texto da etiqueta |
| `tone` | `'neutral' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'neutral'` | Tom, que define as cores |
| `dot` | `boolean` | `false` | Mostra um ponto antes do texto |
| `background` | `string` | a do tom | Cor de fundo |
| `color` | `string` | a do tom | Cor do texto e do ponto |
| `fontSize` | `number` | `13` | Tamanho do texto, em px |
| `radius` | `number` | `99` | Arredondamento dos cantos, em px |
| `className` | `string` | nenhum | Classes extras, para margem e posição |

## Outros tipos

- `BadgeTone`: `'neutral' | 'info' | 'success' | 'warning' | 'danger'`

## O que é copiado

O comando copia `ui/badge.tsx` e o que ele usa: `ui-utils`. Nenhum pacote npm é instalado.
