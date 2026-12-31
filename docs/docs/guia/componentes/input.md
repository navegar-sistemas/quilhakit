---
title: Campo de texto
description: "Entrada de uma linha com rótulo, ajuda e erro."
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Campo de texto

Entrada de uma linha com rótulo, ajuda e erro.

```bash
npx quilhakit@latest add input
```

```tsx
import { Input } from '@/components/ui/input'
```

## Exemplos

### Com ajuda

![Campo de texto: Com ajuda](../../../static/img/componentes/input/com-ajuda.png)

```tsx
import { Input } from '@/components/ui/input'

export default function Exemplo() {
  return <Input label="Nome do ativo" defaultValue="Campo Técnico" hint="Aparece no topo do editor." />
}
```

### Com erro

![Campo de texto: Com erro](../../../static/img/componentes/input/com-erro.png)

```tsx
import { Input } from '@/components/ui/input'

export default function Exemplo() {
  return <Input label="Nome do ativo" error="Informe um nome." />
}
```

### Personalizado

![Campo de texto: Personalizado](../../../static/img/componentes/input/personalizado.png)

```tsx
import { Input } from '@/components/ui/input'

export default function Exemplo() {
  return (
    <Input
      type="email"
      label="E-mail"
      placeholder="nome@empresa.com.br"
      icon="external"
      width={320}
      height={46}
      radius={10}
      background="#16243a"
      focusColor="#7fddb4"
    />
  )
}
```

## Propriedades de Input

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `label` | `string` | nenhum | Texto acima do campo |
| `hint` | `string` | nenhum | Texto de ajuda abaixo do campo |
| `error` | `string` | nenhum | Mensagem de erro. Quando existe, substitui a ajuda e muda a borda |
| `icon` | `IconProp` | nenhum | Ícone à esquerda |
| `width` | `number \| string` | `260` | Largura do conjunto, em px ou qualquer medida CSS |
| `height` | `number` | `38` | Altura do campo, em px |
| `background` | `string` | `'var(--ui-bg)'` | Cor de fundo |
| `borderColor` | `string` | `'var(--ui-border-strong)'` | Cor da borda |
| `focusColor` | `string` | `'var(--ui-accent)'` | Cor da borda quando o campo está em uso |
| `color` | `string` | `'var(--ui-text)'` | Cor do texto digitado |
| `radius` | `number` | `5` | Arredondamento dos cantos, em px |

Também aceita os atributos comuns de `<input>`.

## O que é copiado

O comando copia `ui/input.tsx` e o que ele usa: [icon](./icon.md), `ui-utils`. Nenhum pacote npm é instalado.
