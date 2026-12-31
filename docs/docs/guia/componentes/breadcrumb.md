---
title: Caminho
description: "Mostra onde a pessoa está e como voltar."
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Caminho

Mostra onde a pessoa está e como voltar.

```bash
npx quilhakit@latest add breadcrumb
```

```tsx
import { Breadcrumb } from '@/components/ui/breadcrumb'
```

## Exemplos

### Básico

![Caminho: Básico](../../../static/img/componentes/breadcrumb/basico.png)

```tsx
import { Breadcrumb } from '@/components/ui/breadcrumb'

export default function Exemplo() {
  return <Breadcrumb items={['Ativos', 'Ordens', 'ConcluirOrdem']} />
}
```

### Personalizado, com links

![Caminho: Personalizado, com links](../../../static/img/componentes/breadcrumb/personalizado.png)

```tsx
import { Breadcrumb } from '@/components/ui/breadcrumb'

const paginas = [
  { label: 'Visão geral', href: '/' },
  { label: 'Ativos', href: '/ativos' },
  { label: 'Ordens' },
]

export default function Exemplo() {
  return <Breadcrumb items={paginas} separator={<span>/</span>} fontSize={16} activeColor="#ffb84d" />
}
```

## Propriedades de Breadcrumb

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `items` | `(string \| BreadcrumbItem)[]` | **obrigatória** | Páginas, do início até a atual. Aceita só o nome ou nome e endereço |
| `separator` | `IconProp` | `'chevron-right'` | Ícone entre as páginas |
| `label` | `string` | `'Caminho'` | Nome para leitores de tela |
| `color` | `string` | `'var(--ui-muted)'` | Cor das páginas anteriores |
| `activeColor` | `string` | `'var(--ui-text)'` | Cor da página atual |
| `fontSize` | `number` | `14` | Tamanho do texto, em px |
| `className` | `string` | nenhum | Classes extras, para margem e posição |

## Formato de BreadcrumbItem

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `label` | `string` | **obrigatória** | Nome da página |
| `href` | `string` | nenhum | Endereço. Sem ele, o nome aparece como texto |

## O que é copiado

O comando copia `ui/breadcrumb.tsx` e o que ele usa: [icon](./icon.md), `ui-utils`. Nenhum pacote npm é instalado.
