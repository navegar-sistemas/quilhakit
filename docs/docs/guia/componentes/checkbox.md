---
title: Caixa de seleção
description: "Liga ou desliga uma opção dentro de um formulário."
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Caixa de seleção

Liga ou desliga uma opção dentro de um formulário.

```bash
npx quilhakit@latest add checkbox
```

```tsx
import { Checkbox } from '@/components/ui/checkbox'
```

## Exemplos

### Estados

![Caixa de seleção: Estados](../../../static/img/componentes/checkbox/estados.png)

```tsx
import { Checkbox } from '@/components/ui/checkbox'

export default function Exemplo() {
  return (
    <>
      <Checkbox label="Exigir login" defaultChecked />
      <Checkbox label="Registrar acessos" />
      <Checkbox label="Usar HTTPS" defaultChecked disabled />
    </>
  )
}
```

### Personalizada

![Caixa de seleção: Personalizada](../../../static/img/componentes/checkbox/personalizada.png)

```tsx
import { Checkbox } from '@/components/ui/checkbox'

export default function Exemplo() {
  return (
    <>
      <Checkbox label="Tarefa pronta" defaultChecked size={24} radius={99} color="#7fddb4" />
      <Checkbox label="Aceito os termos" defaultChecked color="#7c5cff" checkColor="#fff" />
    </>
  )
}
```

## Propriedades de Checkbox

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `label` | `ReactNode` | **obrigatória** | Texto ao lado da caixa |
| `size` | `number` | `18` | Largura e altura da caixa, em px |
| `color` | `string` | `'var(--ui-accent)'` | Cor da caixa marcada |
| `checkColor` | `string` | `'var(--ui-on-accent)'` | Cor do sinal de marcado |
| `borderColor` | `string` | `'var(--ui-border-strong)'` | Cor da borda da caixa desmarcada |
| `radius` | `number` | `4` | Arredondamento dos cantos, em px |

Também aceita os atributos comuns de `<input>`.

## O que é copiado

O comando copia `ui/checkbox.tsx` e o que ele usa: [icon](./icon.md), `ui-utils`. Nenhum pacote npm é instalado.
