---
title: Botão
description: "Dispara uma ação. Use só um primário por tela."
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Botão

Dispara uma ação. Use só um primário por tela.

```bash
npx quilhakit@latest add button
```

```tsx
import { Button } from '@/components/ui/button'
```

## Exemplos

### Variações

![Botão: Variações](../../../static/img/componentes/button/variacoes.png)

```tsx
import { Button } from '@/components/ui/button'

export default function Exemplo() {
  return (
    <>
      <Button>Publicar</Button>
      <Button variant="secondary">Cancelar</Button>
      <Button variant="ghost">Desfazer</Button>
      <Button variant="danger">Excluir</Button>
    </>
  )
}
```

### Tamanhos

![Botão: Tamanhos](../../../static/img/componentes/button/tamanhos.png)

```tsx
import { Button } from '@/components/ui/button'

export default function Exemplo() {
  return (
    <>
      <Button size="sm">Publicar</Button>
      <Button>Publicar</Button>
      <Button size="lg">Publicar</Button>
    </>
  )
}
```

### Com ícone

![Botão: Com ícone](../../../static/img/componentes/button/com-icone.png)

```tsx
import { Button } from '@/components/ui/button'

export default function Exemplo() {
  return (
    <>
      <Button icon="upload">Publicar</Button>
      <Button variant="danger" icon="trash">Excluir</Button>
      <Button variant="secondary" icon="chevron-right" iconPosition="right">Continuar</Button>
    </>
  )
}
```

### Em andamento, desligado e link

![Botão: Em andamento, desligado e link](../../../static/img/componentes/button/estados.png)

```tsx
import { Button } from '@/components/ui/button'

export default function Exemplo() {
  return (
    <>
      <Button loading>Publicando</Button>
      <Button disabled>Publicar</Button>
      <Button variant="secondary" href="/ativos">Ir para Ativos</Button>
    </>
  )
}
```

### Personalizado

![Botão: Personalizado](../../../static/img/componentes/button/personalizado.png)

```tsx
import { Button } from '@/components/ui/button'

export default function Exemplo() {
  return (
    <>
      <Button background="#7c5cff" borderColor="#7c5cff" color="#fff" radius={99}>
        Assinar plano
      </Button>
      <Button variant="secondary" borderColor="#7fddb4" color="#7fddb4" icon="check" height={48}>
        Aprovar
      </Button>
    </>
  )
}
```

## Propriedades de Button

| Propriedade | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'danger'` | `'primary'` | Aparência |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Altura, espaço interno e tamanho do texto |
| `icon` | `IconProp` | nenhum | Nome de um ícone ou qualquer elemento |
| `iconPosition` | `'left' \| 'right'` | `'left'` | Lado em que o ícone aparece |
| `loading` | `boolean` | `false` | Mostra que a ação está em andamento e impede outro clique |
| `fullWidth` | `boolean` | `false` | Ocupa toda a largura disponível |
| `href` | `string` | nenhum | Transforma o botão em um link do Next.js |
| `background` | `string` | a da variação | Cor de fundo |
| `color` | `string` | a da variação | Cor do texto e do ícone |
| `borderColor` | `string` | a da variação | Cor da borda |
| `radius` | `number` | `5` | Arredondamento dos cantos, em px |
| `height` | `number` | a do tamanho | Altura, em px |

Também aceita os atributos comuns de `<button>`.

## O que é copiado

O comando copia `ui/button.tsx` e o que ele usa: [icon](./icon.md), `ui-utils`. Nenhum pacote npm é instalado.
