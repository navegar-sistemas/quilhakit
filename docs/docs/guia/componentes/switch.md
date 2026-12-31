---
title: Chave
description: "Liga ou desliga na hora, sem precisar salvar."
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Chave

Liga ou desliga na hora, sem precisar salvar.

```bash
npx quilhakit@latest add switch
```

```tsx
import { Switch } from '@/components/ui/switch'
```

## Exemplos

### Estados

![Chave: Estados](../../../static/img/componentes/switch/estados.png)

```tsx
import { Switch } from '@/components/ui/switch'

export default function Exemplo() {
  return (
    <>
      <Switch label="Publicar sozinho" defaultChecked />
      <Switch label="Modo de manutenção" />
    </>
  )
}
```

### Personalizada

![Chave: Personalizada](../../../static/img/componentes/switch/personalizada.png)

```tsx
import { Switch } from '@/components/ui/switch'

export default function Exemplo() {
  return <Switch label="Notificações" defaultChecked size={30} color="#7fddb4" thumbColor="#fff" />
}
```

## Propriedades de Switch

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `label` | `ReactNode` | **obrigatória** | Texto ao lado da chave |
| `size` | `number` | `22` | Altura da chave, em px. A largura acompanha |
| `color` | `string` | `'var(--ui-accent)'` | Cor de fundo quando ligada |
| `offColor` | `string` | `'var(--ui-border)'` | Cor de fundo quando desligada |
| `thumbColor` | `string` | `'var(--ui-on-accent)'` | Cor do círculo quando ligada |
| `offThumbColor` | `string` | `'var(--ui-text-soft)'` | Cor do círculo quando desligada |

Também aceita os atributos comuns de `<input>`.

## O que é copiado

O comando copia `ui/switch.tsx` e o que ele usa: `ui-utils`. Nenhum pacote npm é instalado.
