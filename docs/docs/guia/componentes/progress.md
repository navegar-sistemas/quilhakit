---
title: Progresso
description: "Mostra quanto falta de uma tarefa demorada."
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Progresso

Mostra quanto falta de uma tarefa demorada.

```bash
npx quilhakit@latest add progress
```

```tsx
import { Progress } from '@/components/ui/progress'
```

## Exemplos

### Com rótulo

![Progresso: Com rótulo](../../../static/img/componentes/progress/com-rotulo.png)

```tsx
import { Progress } from '@/components/ui/progress'

export default function Exemplo() {
  return (
    <>
      <Progress label="Gerando versão" value={60} />
      <Progress label="Gerando versão" value={100} />
    </>
  )
}
```

### Personalizado

![Progresso: Personalizado](../../../static/img/componentes/progress/personalizado.png)

```tsx
import { Progress } from '@/components/ui/progress'

export default function Exemplo() {
  return <Progress label="Armazenamento" value={7.2} max={10} width={320} height={14} color="#c9b8ff" trackColor="#3a3260" />
}
```

## Propriedades de Progress

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `value` | `number` | **obrigatória** | Quanto já foi feito |
| `max` | `number` | `100` | Valor que representa a tarefa completa |
| `label` | `string` | nenhum | Texto acima da barra |
| `showValue` | `boolean` | `true` | Mostra a porcentagem ao lado do texto |
| `width` | `number \| string` | `280` | Largura, em px ou qualquer medida CSS |
| `height` | `number` | `8` | Altura da barra, em px |
| `color` | `string` | `'var(--ui-accent)'` | Cor da parte feita |
| `completeColor` | `string` | `'var(--ui-positive)'` | Cor da barra quando termina |
| `trackColor` | `string` | `'var(--ui-active)'` | Cor da parte que falta |
| `className` | `string` | nenhum | Classes extras, para margem e posição |

## O que é copiado

O comando copia `ui/progress.tsx` e o que ele usa: `ui-utils`. Nenhum pacote npm é instalado.
