---
title: Atualização
sidebar_position: 6
---

# Atualização

O código copiado não se atualiza sozinho. Isso é proposital: uma versão nova nunca quebra o que já funciona.

## Trazer a versão nova de um componente

1. Salve tudo no git.
2. Leia o [Changelog](./CHANGELOG.md) para saber o que mudou.
3. Copie por cima:

   ```bash
   npx quilhakit@latest add button --overwrite
   ```

4. Veja a diferença com `git diff` e recupere as suas edições.

:::warning

O `--overwrite` troca também os arquivos de que o componente depende, como `icon.tsx` e `ui-utils.ts`.

:::

## Componentes que você nunca editou

Rode `add` sem `--overwrite`. Os que estão iguais ao pacote aparecem como "Já estavam iguais". Os que mudaram, por você ou pelo pacote, aparecem como "Mantidos".

## Fixar uma versão

Para todos da equipe copiarem a mesma versão, troque `latest` pelo número:

```bash
npx quilhakit@0.1.0 add button
```
