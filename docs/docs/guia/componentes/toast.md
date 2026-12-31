---
title: Notificação
description: "Confirma uma ação e some sozinha."
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Notificação

Confirma uma ação e some sozinha.

```bash
npx quilhakit@latest add toast
```

```tsx
import { toast, Toaster } from '@/components/ui/toast'
```

:::note

Coloque `<Toaster />` uma vez no layout do projeto:

```tsx
import { Toaster } from '@/components/ui/toast'
```

:::

## Exemplos

### Sucesso e erro

![Notificação: Sucesso e erro](../../../static/img/componentes/toast/sucesso-e-erro.png)

```tsx
'use client'

import { Button } from '@/components/ui/button'
import { toast } from '@/components/ui/toast'

export default function Exemplo() {
  return (
    <>
      <Button onClick={() => toast({ message: 'Alterações salvas', action: 'Desfazer' })}>Salvar</Button>
      <Button
        variant="secondary"
        onClick={() => toast({ tone: 'danger', message: 'Não foi possível salvar', action: 'Tentar de novo' })}
      >
        Simular erro
      </Button>
    </>
  )
}
```

### Personalizada

![Notificação: Personalizada](../../../static/img/componentes/toast/personalizada.png)

```tsx
'use client'

import { Button } from '@/components/ui/button'
import { toast } from '@/components/ui/toast'

export default function Exemplo() {
  return (
    <Button
      variant="secondary"
      onClick={() =>
        toast({
          tone: 'info',
          icon: 'download',
          message: 'Relatório pronto',
          action: 'Baixar',
          onAction: () => toast({ message: 'Download iniciado' }),
          duration: 10000,
        })
      }
    >
      Gerar relatório
    </Button>
  )
}
```

## Propriedades de Toaster

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `position` | `'bottom-right' \| 'bottom-left' \| 'bottom-center' \| 'top-right' \| 'top-left' \| 'top-center'` | `'bottom-right'` | Canto da tela em que as notificações aparecem |
| `background` | `string` | `'var(--ui-surface)'` | Cor de fundo |
| `borderColor` | `string` | `'var(--ui-border-strong)'` | Cor da borda |
| `accentColor` | `string` | `'var(--ui-accent)'` | Cor do botão |
| `radius` | `number` | `7` | Arredondamento dos cantos, em px |

## Formato de ToastOptions

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `message` | `string` | **obrigatória** | Texto da notificação |
| `tone` | `'success' \| 'danger' \| 'info'` | nenhum | Tom, que define o ícone e a cor dele |
| `action` | `string` | nenhum | Texto do botão. Sem ele, o botão não aparece |
| `onAction` | `() => void` | nenhum | Chamado ao clicar no botão |
| `duration` | `number` | `5000` | Tempo na tela, em ms. Use 0 para não sumir sozinha |
| `icon` | `IconProp` | o do tom | Ícone à esquerda |

## O que é copiado

O comando copia `ui/toast.tsx` e o que ele usa: [icon](./icon.md), `ui-utils`. Nenhum pacote npm é instalado.
