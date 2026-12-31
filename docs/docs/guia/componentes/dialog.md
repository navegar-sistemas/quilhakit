---
title: Diálogo
description: "Pede uma decisão antes de continuar."
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Diálogo

Pede uma decisão antes de continuar.

```bash
npx quilhakit@latest add dialog
```

```tsx
import { Dialog } from '@/components/ui/dialog'
```

## Exemplos

### Confirmar

![Diálogo: Confirmar](../../../static/img/componentes/dialog/confirmar.png)

```tsx
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'

export default function Exemplo() {
  const [aberto, setAberto] = useState(false)

  return (
    <>
      <Button onClick={() => setAberto(true)}>Publicar Ordens</Button>
      <Dialog
        open={aberto}
        onClose={() => setAberto(false)}
        onConfirm={() => setAberto(false)}
        title="Publicar Ordens?"
        confirm="Publicar"
      >
        A versão 2.3 substitui a que está no ar.
      </Dialog>
    </>
  )
}
```

### Ação sem volta

![Diálogo: Ação sem volta](../../../static/img/componentes/dialog/acao-sem-volta.png)

```tsx
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'

export default function Exemplo() {
  const [aberto, setAberto] = useState(false)

  return (
    <>
      <Button variant="danger" onClick={() => setAberto(true)}>Excluir Estoque</Button>
      <Dialog
        tone="danger"
        open={aberto}
        onClose={() => setAberto(false)}
        onConfirm={() => setAberto(false)}
        title="Excluir Estoque?"
        confirm="Excluir"
      >
        As tabelas e a API deste serviço serão apagadas.
      </Dialog>
    </>
  )
}
```

### Personalizado, com campo

![Diálogo: Personalizado, com campo](../../../static/img/componentes/dialog/personalizado.png)

```tsx
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'

export default function Exemplo() {
  const [aberto, setAberto] = useState(false)

  return (
    <>
      <Button variant="secondary" onClick={() => setAberto(true)}>Convidar pessoa</Button>
      <Dialog
        open={aberto}
        onClose={() => setAberto(false)}
        onConfirm={() => setAberto(false)}
        title="Convidar pessoa"
        confirm="Enviar convite"
        cancel="Agora não"
        width={440}
        radius={16}
        background="#0c1522"
        borderColor="#7fddb4"
      >
        <Input type="email" label="E-mail" placeholder="nome@empresa.com.br" width="100%" />
      </Dialog>
    </>
  )
}
```

## Propriedades de Dialog

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `open` | `boolean` | **obrigatória** | Mostra ou esconde o diálogo |
| `onClose` | `() => void` | **obrigatória** | Chamado ao cancelar, apertar Esc ou clicar fora |
| `title` | `ReactNode` | **obrigatória** | Pergunta ou título |
| `children` | `ReactNode` | nenhum | Conteúdo abaixo do título. Aceita texto ou campos |
| `confirm` | `string` | `'Confirmar'` | Texto do botão que confirma. Vazio esconde o botão |
| `cancel` | `string` | `'Cancelar'` | Texto do botão que cancela. Vazio esconde o botão |
| `onConfirm` | `() => void` | nenhum | Chamado ao confirmar. Quem fecha o diálogo é a sua tela |
| `tone` | `'default' \| 'danger'` | `'default'` | Use "danger" para ações sem volta |
| `loading` | `boolean` | `false` | Mostra que a confirmação está em andamento |
| `closeOnBackdrop` | `boolean` | `true` | Fecha ao clicar fora |
| `width` | `number \| string` | `350` | Largura, em px ou qualquer medida CSS |
| `background` | `string` | `'var(--ui-surface)'` | Cor de fundo |
| `borderColor` | `string` | `'var(--ui-border-strong)'` | Cor da borda |
| `radius` | `number` | `9` | Arredondamento dos cantos, em px |
| `className` | `string` | nenhum | Classes extras, para margem e posição |

## O que é copiado

O comando copia `ui/dialog.tsx` e o que ele usa: [button](./button.md), `ui-utils`. Nenhum pacote npm é instalado.
