---
title: Personalização
sidebar_position: 5
---

# Personalização

Há três jeitos, do mais pontual ao mais geral.

## Em um lugar só: pelas propriedades

Cores, medidas e textos são propriedades com valor padrão:

```tsx
<Button background="#7c5cff" color="#fff" radius={99} height={48}>
  Assinar plano
</Button>
```

A página de cada [componente](./componentes/visao-geral.md) lista todas. O `info` mostra a mesma lista no terminal.

## No projeto inteiro: pelo tema

Mude as variáveis `--ui-*` no CSS global e todos os componentes acompanham. Veja [Tema](./config/tema.md).

## O padrão de um componente: no arquivo dele

O arquivo é seu. Para todo botão do projeto ter cantos de 12 px, troque o valor na lista de parâmetros:

```tsx title="components/ui/button.tsx"
export function Button({
  variant = 'primary',
  size = 'md',
  // highlight-next-line
  radius = 12,
  // ...
```

Para uma variação nova, acrescente uma entrada no objeto `variants` do mesmo arquivo e o nome dela no tipo de `variant`.

## className e propriedades

Use `className` para margem e posição. Quando existe uma propriedade para a cor ou a medida, ela vence a classe, porque é aplicada como estilo no elemento:

```tsx
<Button className="mt-4 bg-red-500">Salvar</Button>       {/* a margem vale, a cor não */}
<Button className="mt-4" background="#ef4444">Salvar</Button>  {/* os dois valem */}
```

## Ícones

Propriedades de ícone aceitam um nome da [lista de ícones](./componentes/icon.md) ou qualquer elemento seu:

```tsx
<Button icon="upload">Publicar</Button>
<Button icon={<MeuIcone />}>Publicar</Button>
```

Para acrescentar um ícone à lista, inclua o desenho no objeto `icons` de `icon.tsx`. O TypeScript passa a aceitar o nome novo.
