---
title: Visão Geral
sidebar_position: 1
---

# Uso com IAs

Uma IA que não conhece os componentes inventa propriedades ou recria o que já existe. O quilhakit traz a informação no formato que ela lê.

| Situação | O que usar |
|---|---|
| Assistente que edita o projeto (Codex, Cursor, Claude Code, Copilot) | `npx quilhakit@latest guide --write` |
| Conversa em um chat, sem acesso ao projeto | `npx quilhakit@latest guide`, e cole o resultado |
| Script ou ferramenta própria | [Catálogo em JSON](./catalogo.md) |

## Regras no projeto

```bash
npx quilhakit@latest guide --write
```

Acrescenta ao `AGENTS.md` um bloco curto com as pastas e o atalho do seu projeto. Ele manda a IA:

- ver o que existe com `list` antes de criar um componente;
- ler as propriedades com `info` antes de usar;
- personalizar pelas propriedades e pelo tema, sem cores fixas;
- nunca usar `--overwrite` sem você pedir.

O bloco é curto porque a IA consulta os detalhes pela CLI, só dos componentes de que precisa.

### Claude Code

O Claude Code lê o `AGENTS.md` quando o projeto não tem um `CLAUDE.md`, a partir da versão 2.1.277. Se tiver, acrescente esta linha ao `CLAUDE.md`:

```md title="CLAUDE.md"
@AGENTS.md
```

### Cursor

O Cursor também lê o `AGENTS.md`. Se preferir as regras dele, crie a pasta e grave nela:

```bash
mkdir -p .cursor/rules
npx quilhakit@latest guide --write .cursor/rules/quilhakit.mdc
```

## Guia completo

```bash
npx quilhakit@latest guide > quilhakit.md
```

O guia tem as regras, um exemplo e todas as propriedades dos componentes. Cole como contexto ou anexe o arquivo. Ele é gerado do código, então combina com a versão da CLI que você rodou.

## Pedido de exemplo

```text
Crie a tela de clientes com busca, tabela e um botão "Novo cliente" que abre um diálogo.
Use os componentes do quilhakit. Antes, rode npx quilhakit@latest list e o info de cada um
que for usar. Se faltar algum no projeto, rode add.
```
