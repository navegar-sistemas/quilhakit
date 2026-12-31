---
title: Ícone
description: "Os nomes aceitos na propriedade \"icon\" dos outros componentes."
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Ícone

Os nomes aceitos na propriedade "icon" dos outros componentes.

```bash
npx quilhakit@latest add icon
```

```tsx
import { Icon } from '@/components/ui/icon'
```

## Exemplos

### Todos os ícones

![Ícone: Todos os ícones](../../../static/img/componentes/icon/todos.png)

```tsx
import { Icon, icons, type IconName } from '@/components/ui/icon'

export default function Exemplo() {
  return (
    <>
      {(Object.keys(icons) as IconName[]).map((nome) => (
        <span key={nome} className="flex w-28 flex-col items-center gap-2 py-2 text-xs">
          <Icon name={nome} size={22} />
          {nome}
        </span>
      ))}
    </>
  )
}
```

### Personalizado

![Ícone: Personalizado](../../../static/img/componentes/icon/personalizado.png)

```tsx
import { Icon } from '@/components/ui/icon'

export default function Exemplo() {
  return (
    <>
      <Icon name="database" size={40} color="#7fddb4" strokeWidth={1.2} />
      <Icon name="flow" size={40} color="#ffb84d" strokeWidth={2.6} />
      <Icon name="warning" size={40} color="#ff9c8f" label="Atenção" />
    </>
  )
}
```

## Propriedades de Icon

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `name` | `IconName` | **obrigatória** | Nome do ícone |
| `size` | `number` | `16` | Largura e altura, em px |
| `color` | `string` | `'currentColor'` | Cor do traço. Sem ela, usa a cor do texto em volta |
| `strokeWidth` | `number` | `1.9` | Espessura do traço |
| `label` | `string` | nenhum | Texto para leitores de tela. Sem ele, o ícone é tratado como decoração |
| `className` | `string` | nenhum | Classes extras, para margem e posição |

## Outros tipos

- `IconName`: `keyof typeof icons`
- `IconProp`: `IconName | ReactElement`

## O que é copiado

O comando copia `ui/icon.tsx`. Nenhum pacote npm é instalado.
