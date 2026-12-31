---
title: Menu lateral
description: "Leva às partes de uma área."
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Menu lateral

Leva às partes de uma área.

```bash
npx quilhakit@latest add side-nav
```

```tsx
import { SideNav } from '@/components/ui/side-nav'
```

## Exemplos

### Ícones e lista

![Menu lateral: Ícones e lista](../../../static/img/componentes/side-nav/icones-e-lista.png)

```tsx
import { SideNav } from '@/components/ui/side-nav'

const partes = [
  { value: 'casos', label: 'Casos de uso', icon: 'flow' as const },
  { value: 'api', label: 'API', icon: 'list' as const },
  { value: 'dominio', label: 'Domínio', icon: 'box' as const },
  { value: 'banco', label: 'Banco', icon: 'database' as const },
]

export default function Exemplo() {
  return (
    <>
      <SideNav items={partes} />
      <SideNav variant="list" items={partes} />
    </>
  )
}
```

### Personalizado

![Menu lateral: Personalizado](../../../static/img/componentes/side-nav/personalizado.png)

```tsx
import { SideNav } from '@/components/ui/side-nav'

const paginas = [
  { value: 'inicio', label: 'Visão geral', icon: 'home' as const, href: '/' },
  { value: 'ativos', label: 'Ativos', icon: 'list' as const, href: '/ativos' },
  { value: 'novo', label: 'Novo ativo', icon: 'plus' as const, href: '/novo-ativo' },
]

export default function Exemplo() {
  return (
    <SideNav
      variant="list"
      items={paginas}
      active="ativos"
      width={240}
      background="#f4f6fa"
      color="#4a5870"
      activeBackground="#7c5cff"
      activeColor="#fff"
      radius={12}
    />
  )
}
```

## Propriedades de SideNav

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `items` | `SideNavItem[]` | **obrigatória** | Itens, de cima para baixo |
| `variant` | `'icons' \| 'list'` | `'icons'` | Ícone em cima do texto ou lista em linha |
| `active` | `string` | nenhum | Item aberto, quando quem controla é a sua tela |
| `defaultActive` | `string` | o primeiro | Item inicial, quando o componente se controla sozinho |
| `onSelect` | `(value: string) => void` | nenhum | Recebe o item escolhido |
| `label` | `string` | `'Menu'` | Nome do menu para leitores de tela |
| `width` | `number \| string` | `84 com ícones, 210 em lista` | Largura, em px ou qualquer medida CSS |
| `background` | `string` | `'var(--ui-panel)'` | Cor de fundo do menu |
| `activeBackground` | `string` | `'var(--ui-selected)'` | Cor de fundo do item aberto |
| `accentColor` | `string` | `'var(--ui-accent)'` | Cor da marca lateral do item aberto, na variação com ícones |
| `color` | `string` | `'var(--ui-muted)'` | Cor do texto e do ícone |
| `activeColor` | `string` | `'var(--ui-text)'` | Cor do texto e do ícone do item aberto |
| `radius` | `number` | `7` | Arredondamento dos cantos, em px |
| `className` | `string` | nenhum | Classes extras, para margem e posição |

## Formato de SideNavItem

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `value` | `string` | **obrigatória** | Identificador do item |
| `label` | `string` | **obrigatória** | Texto do item |
| `icon` | `IconProp` | nenhum | Nome de um ícone ou qualquer elemento |
| `href` | `string` | nenhum | Endereço. Com ele, o item vira um link do Next.js |

## O que é copiado

O comando copia `ui/side-nav.tsx` e o que ele usa: [icon](./icon.md), `ui-utils`. Nenhum pacote npm é instalado.
