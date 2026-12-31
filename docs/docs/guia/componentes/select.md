---
title: Seleção
description: "Escolhe uma opção de uma lista."
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Seleção

Escolhe uma opção de uma lista.

```bash
npx quilhakit@latest add select
```

```tsx
import { Select } from '@/components/ui/select'
```

## Exemplos

### Fechada

![Seleção: Fechada](../../../static/img/componentes/select/fechada.png)

```tsx
import { Select } from '@/components/ui/select'

const tipos = [
  { value: 'mobile', label: 'App mobile' },
  { value: 'web', label: 'App web' },
  { value: 'servico', label: 'Serviço' },
]

export default function Exemplo() {
  return <Select label="Tipo" options={tipos} defaultValue="mobile" />
}
```

### Aberta

![Seleção: Aberta](../../../static/img/componentes/select/aberta.png)

```tsx
import { Select } from '@/components/ui/select'

const tipos = [
  { value: 'mobile', label: 'App mobile' },
  { value: 'web', label: 'App web' },
  { value: 'servico', label: 'Serviço' },
]

export default function Exemplo() {
  return <Select label="Tipo" options={tipos} defaultValue="mobile" defaultOpen />
}
```

### Personalizada

![Seleção: Personalizada](../../../static/img/componentes/select/personalizada.png)

```tsx
import { Select } from '@/components/ui/select'

const ambientes = [
  { value: 'dev', label: 'Desenvolvimento', icon: 'edit' as const },
  { value: 'homologacao', label: 'Homologação', icon: 'flow' as const },
  { value: 'producao', label: 'Produção', icon: 'server' as const },
]

export default function Exemplo() {
  return (
    <Select
      label="Ambiente"
      placeholder="Onde publicar?"
      options={ambientes}
      width={300}
      height={46}
      radius={10}
      accentColor="#7fddb4"
    />
  )
}
```

## Propriedades de Select

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `options` | `SelectOption[]` | **obrigatória** | Opções da lista |
| `label` | `string` | nenhum | Texto acima do campo |
| `placeholder` | `string` | `'Escolha uma opção'` | Texto mostrado enquanto nada foi escolhido |
| `value` | `string` | nenhum | Valor escolhido, quando quem controla é a sua tela |
| `defaultValue` | `string` | nenhum | Valor inicial, quando o componente se controla sozinho |
| `onChange` | `(value: string) => void` | nenhum | Recebe o valor escolhido |
| `defaultOpen` | `boolean` | `false` | Começa com a lista aberta |
| `name` | `string` | nenhum | Nome do campo ao enviar um formulário |
| `error` | `string` | nenhum | Mensagem de erro abaixo do campo |
| `disabled` | `boolean` | `false` | Impede o uso |
| `width` | `number \| string` | `260` | Largura, em px ou qualquer medida CSS |
| `height` | `number` | `38` | Altura do campo, em px |
| `maxListHeight` | `number` | `240` | Altura máxima da lista antes de rolar, em px |
| `background` | `string` | `'var(--ui-bg)'` | Cor de fundo do campo |
| `borderColor` | `string` | `'var(--ui-border-strong)'` | Cor da borda |
| `accentColor` | `string` | `'var(--ui-accent)'` | Cor da borda com a lista aberta e do sinal de escolhido |
| `listBackground` | `string` | `'var(--ui-surface)'` | Cor de fundo da lista |
| `radius` | `number` | `5` | Arredondamento dos cantos, em px |
| `className` | `string` | nenhum | Classes extras, para margem e posição |

## Formato de SelectOption

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `value` | `string` | **obrigatória** | Valor enviado ao escolher |
| `label` | `string` | **obrigatória** | Texto da opção |
| `icon` | `IconProp` | nenhum | Ícone à esquerda do texto |

## O que é copiado

O comando copia `ui/select.tsx` e o que ele usa: [icon](./icon.md), `ui-utils`, `use-dismiss`. Nenhum pacote npm é instalado.
