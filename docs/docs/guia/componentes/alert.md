---
title: Aviso
description: "Informa algo sobre a página ou a ação."
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Aviso

Informa algo sobre a página ou a ação.

```bash
npx quilhakit@latest add alert
```

```tsx
import { Alert } from '@/components/ui/alert'
```

## Exemplos

### Tons

![Aviso: Tons](../../../static/img/componentes/alert/tons.png)

```tsx
import { Alert } from '@/components/ui/alert'

export default function Exemplo() {
  return (
    <>
      <Alert title="Versão 2.4 disponível">Atualize quando puder.</Alert>
      <Alert tone="success" title="Serviço publicado">A versão 2.3 está no ar.</Alert>
      <Alert tone="warning" title="Entrada sem ligação">O passo Salvar ordem não recebe a ordem.</Alert>
      <Alert tone="danger" title="A publicação falhou">O banco não respondeu.</Alert>
    </>
  )
}
```

### Com ação e botão de fechar

![Aviso: Com ação e botão de fechar](../../../static/img/componentes/alert/com-acao.png)

```tsx
'use client'

import { useState } from 'react'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { toast } from '@/components/ui/toast'

export default function Exemplo() {
  const [visivel, setVisivel] = useState(true)

  if (!visivel) return <Button onClick={() => setVisivel(true)}>Mostrar de novo</Button>

  return (
    <Alert
      tone="warning"
      title="Entrada sem ligação"
      action="Ver"
      onAction={() => toast({ message: 'Abrir o passo', tone: 'info' })}
      onClose={() => setVisivel(false)}
    >
      O passo Salvar ordem não recebe a ordem.
    </Alert>
  )
}
```

### Personalizado

![Aviso: Personalizado](../../../static/img/componentes/alert/personalizado.png)

```tsx
import { Alert } from '@/components/ui/alert'

export default function Exemplo() {
  return (
    <Alert title="Plantão de fim de ano" icon="home" background="#3a3260" color="#c9b8ff" radius={14} width={420}>
      O atendimento volta no dia 4 de janeiro.
    </Alert>
  )
}
```

## Propriedades de Alert

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `title` | `ReactNode` | **obrigatória** | Título do aviso |
| `children` | `ReactNode` | nenhum | Texto abaixo do título |
| `tone` | `'info' \| 'success' \| 'warning' \| 'danger'` | `'info'` | Tom, que define as cores e o ícone |
| `icon` | `IconProp` | o do tom | Ícone à esquerda |
| `action` | `string` | nenhum | Texto do botão à direita. Sem ele, o botão não aparece |
| `onAction` | `() => void` | nenhum | Chamado ao clicar no botão |
| `onClose` | `() => void` | nenhum | Mostra o botão de fechar e é chamado ao clicar nele |
| `width` | `number \| string` | `390` | Largura, em px ou qualquer medida CSS |
| `background` | `string` | a do tom | Cor de fundo |
| `color` | `string` | a do tom | Cor do título, do ícone e do botão |
| `textColor` | `string` | `'var(--ui-text)'` | Cor do texto |
| `radius` | `number` | `7` | Arredondamento dos cantos, em px |
| `className` | `string` | nenhum | Classes extras, para margem e posição |

## O que é copiado

O comando copia `ui/alert.tsx` e o que ele usa: [icon](./icon.md), `ui-utils`. Nenhum pacote npm é instalado.
