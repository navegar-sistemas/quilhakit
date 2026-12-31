---
title: Visão Geral
sidebar_position: 1
---

# Comandos

```bash
npx quilhakit@latest <comando> [opções]
```

| Comando | O que faz |
|---|---|
| [`init`](./init.md) | Prepara o projeto: configuração, tema e funções de apoio |
| [`add`](./add.md) | Copia componentes e tudo de que eles precisam |
| [`list`](./list.md) | Mostra os componentes disponíveis |
| [`info`](./info.md) | Mostra as propriedades, as dependências e os exemplos de um componente |
| [`guide`](./guide.md) | Mostra o guia de uso para IAs ou grava as regras no projeto |

## Opções de todos os comandos

| Opção | O que faz |
|---|---|
| `--cwd <pasta>` | Trabalha em outra pasta, em vez da atual |
| `-h`, `--help` | Mostra a ajuda |
| `-v`, `--version` | Mostra a versão |

## Garantias

- **Nada é sobrescrito sem pedir.** Um arquivo que existe com outro conteúdo é mantido e aparece no resumo. Só o `--overwrite` troca.
- **Tudo é conferido antes de gravar.** Se um nome não existe ou um caminho é inválido, nenhum arquivo é criado.
- **A CLI só grava dentro do projeto.** Caminhos que saem da pasta, inclusive por links, são recusados.
- **Erros têm código de saída 1**, com uma mensagem que diz o que fazer. Assim o comando funciona em scripts e no CI.
