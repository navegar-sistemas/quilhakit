---
title: Tema
sidebar_position: 2
---

# Tema

As cores são variáveis CSS com o prefixo `--ui-`. O `init` coloca o bloco no CSS global, entre duas marcas:

```css title="app/globals.css"
@import "tailwindcss";

/* quilhakit: início do tema. Mude os valores à vontade */
:root {
  --ui-bg: #0a121d;
  --ui-accent: #ffb84d;
  /* ... */
}
/* quilhakit: fim do tema */
```

## Mudar as cores

Mude os valores dentro do bloco, ou repita a variável depois dele. As duas formas sobrevivem a um novo `init`. Só o `init --overwrite` volta o bloco ao original.

```css
:root {
  --ui-accent: #7c5cff;
  --ui-on-accent: #ffffff;
}
```

## Usar nas suas telas

As variáveis funcionam em qualquer classe do Tailwind:

```tsx
<p className="rounded-md bg-(--ui-panel) p-4 text-(--ui-text-soft)">Texto</p>
```

## Variáveis

| Grupo | Variáveis |
|---|---|
| Fundos | `--ui-bg`, `--ui-panel`, `--ui-surface`, `--ui-surface-strong`, `--ui-selected`, `--ui-active` |
| Linhas | `--ui-line`, `--ui-border`, `--ui-border-strong` |
| Textos | `--ui-text`, `--ui-text-soft`, `--ui-muted` |
| Destaque | `--ui-accent`, `--ui-on-accent` (texto sobre o destaque) |
| Tons, com `-bg` e `-text` | `--ui-neutral`, `--ui-info`, `--ui-success`, `--ui-warning`, `--ui-danger`, e também `--ui-danger-border` |
| Sinais | `--ui-positive`, `--ui-negative`, `--ui-chart` |
| Camadas do editor de fluxo, com `-bg` e `-text` | `--ui-layer-entrada`, `--ui-layer-aplicacao`, `--ui-layer-dominio`, `--ui-layer-portas`, `--ui-layer-erro` |

:::note

O tema tem só a versão escura. Para uma versão clara, defina os seus valores para as mesmas variáveis, por exemplo dentro de `@media (prefers-color-scheme: light)`.

:::
