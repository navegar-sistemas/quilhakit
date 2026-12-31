---
title: Indicador
description: "Um número importante e como ele mudou."
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Indicador

Um número importante e como ele mudou.

```bash
npx quilhakit@latest add stat
```

```tsx
import { Stat } from '@/components/ui/stat'
```

## Exemplos

### Subindo e caindo

![Indicador: Subindo e caindo](../../../static/img/componentes/stat/subindo-e-caindo.png)

```tsx
import { Stat } from '@/components/ui/stat'

export default function Exemplo() {
  return (
    <>
      <Stat label="Execuções hoje" value="12.480" change="8% a mais que ontem" />
      <Stat label="Execuções hoje" value="11.190" trend="down" change="3% a menos que ontem" />
    </>
  )
}
```

### Personalizado

![Indicador: Personalizado](../../../static/img/componentes/stat/personalizado.png)

```tsx
import { Stat } from '@/components/ui/stat'

export default function Exemplo() {
  return (
    <>
      <Stat label="Falhas hoje" value="49" trend="down" goodWhen="down" change="3% a menos que ontem" />
      <Stat label="Receita do mês" value="R$ 8.420" width={240} valueSize={34} color="#7fddb4" background="#0c1522" radius={14} />
    </>
  )
}
```

## Propriedades de Stat

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `label` | `string` | **obrigatória** | O que o número mede |
| `value` | `ReactNode` | **obrigatória** | O número, já formatado |
| `trend` | `'up' \| 'down' \| 'none'` | `'up'` | Para onde o número foi |
| `change` | `string` | nenhum | Texto que explica a mudança. Sem ele, a linha não aparece |
| `goodWhen` | `'up' \| 'down'` | `'up'` | Direção boa para este número. Em falhas, por exemplo, use "down" |
| `width` | `number \| string` | `200` | Largura, em px ou qualquer medida CSS |
| `valueSize` | `number` | `27` | Tamanho do número, em px |
| `color` | `string` | `'var(--ui-text)'` | Cor do número |
| `background` | `string` | `'var(--ui-surface)'` | Cor de fundo |
| `borderColor` | `string` | `'var(--ui-border)'` | Cor da borda |
| `positiveColor` | `string` | `'var(--ui-positive)'` | Cor quando a mudança é boa |
| `negativeColor` | `string` | `'var(--ui-negative)'` | Cor quando a mudança é ruim |
| `radius` | `number` | `7` | Arredondamento dos cantos, em px |
| `className` | `string` | nenhum | Classes extras, para margem e posição |

## O que é copiado

O comando copia `ui/stat.tsx` e o que ele usa: [icon](./icon.md), `ui-utils`. Nenhum pacote npm é instalado.
