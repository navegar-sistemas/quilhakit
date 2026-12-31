---
title: add
sidebar_position: 3
---

# add

Copia componentes para o projeto.

```bash
npx quilhakit@latest add button tabs
npx quilhakit@latest add --all
```

| Opção | O que faz |
|---|---|
| `--all` | Copia todos os componentes |
| `--overwrite` | Troca os arquivos que já existem pela versão do pacote |

## Dependências

Cada componente leva junto tudo o que usa. Por exemplo, `add dropdown` cria:

```text
src/components/ui/dropdown.tsx
src/components/ui/icon.tsx
src/hooks/use-dismiss.ts
```

O `lib/ui-utils.ts`, que ele também usa, já foi criado pelo `init`.

Se um componente precisar de um pacote npm, a CLI instala com o gerenciador do projeto (npm, pnpm, yarn ou bun), antes de copiar. Hoje nenhum precisa.

## Importações

O código sai pronto para o seu projeto. Se o atalho do `tsconfig.json` é `~/*`, as importações usam `~/`. Se não há atalho para a pasta, usam o caminho relativo.

## O resumo

| Situação | O que quer dizer |
|---|---|
| Criados | O arquivo não existia |
| Já estavam iguais | O arquivo é idêntico ao do pacote |
| Mantidos | O arquivo existe com outro conteúdo, quase sempre porque você editou. Não foi tocado |
| Substituídos | O arquivo foi trocado, porque você usou `--overwrite` |

:::warning

O `--overwrite` vale também para as dependências. `add button --overwrite` troca o `button.tsx` e o `icon.tsx`. Salve seu trabalho no git antes.

:::
