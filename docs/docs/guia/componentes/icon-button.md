---
title: Botão de ícone
description: "Ação sem texto. O rótulo é obrigatório para leitores de tela."
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Botão de ícone

Ação sem texto. O rótulo é obrigatório para leitores de tela.

```bash
npx quilhakit@latest add icon-button
```

```tsx
import { IconButton } from '@/components/ui/icon-button'
```

## Exemplos

### Variações

![Botão de ícone: Variações](../../../static/img/componentes/icon-button/variacoes.png)

```tsx
import { IconButton } from '@/components/ui/icon-button'

export default function Exemplo() {
  return (
    <>
      <IconButton icon="trash" label="Excluir" />
      <IconButton icon="trash" label="Excluir" variant="outline" />
      <IconButton icon="trash" label="Excluir" disabled />
    </>
  )
}
```

### Personalizado

![Botão de ícone: Personalizado](../../../static/img/componentes/icon-button/personalizado.png)

```tsx
import { IconButton } from '@/components/ui/icon-button'

export default function Exemplo() {
  return (
    <>
      <IconButton icon="plus" label="Adicionar" size={48} iconSize={22} radius={99} background="#ffb84d" hoverBackground="#ffcb7a" color="#0c1522" />
      <IconButton icon="edit" label="Editar" variant="outline" color="#8fc2ff" borderColor="#8fc2ff" />
    </>
  )
}
```

## Propriedades de IconButton

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `icon` | `IconProp` | **obrigatória** | Nome de um ícone ou qualquer elemento |
| `label` | `string` | **obrigatória** | Texto lido por leitores de tela e mostrado ao parar o mouse |
| `variant` | `'ghost' \| 'outline'` | `'ghost'` | Sem borda ou com borda |
| `size` | `number` | `36` | Largura e altura do botão, em px |
| `iconSize` | `number` | `17` | Tamanho do ícone, em px |
| `color` | `string` | `'var(--ui-text)'` | Cor do ícone |
| `background` | `string` | `'transparent'` | Cor de fundo |
| `hoverBackground` | `string` | `'var(--ui-active)'` | Cor de fundo ao passar o mouse |
| `borderColor` | `string` | a da variação | Cor da borda |
| `radius` | `number` | `5` | Arredondamento dos cantos, em px |

Também aceita os atributos comuns de `<button>`.

## O que é copiado

O comando copia `ui/icon-button.tsx` e o que ele usa: [icon](./icon.md), `ui-utils`. Nenhum pacote npm é instalado.
