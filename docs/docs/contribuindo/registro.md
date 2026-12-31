---
title: Registro
sidebar_position: 3
---

# Registro

O `packages/quilhakit/registry.json` lista tudo o que a CLI sabe copiar.

```json
{
  "theme": "styles/theme.css",
  "base": ["ui-utils"],
  "items": []
}
```

| Campo | Descrição |
|---|---|
| `theme` | CSS do tema, colocado pelo `init` no CSS global |
| `base` | Itens que o `init` copia |
| `items` | Componentes, hooks e funções de apoio |

## Campos de um item

| Campo | Obrigatório | Descrição |
|---|---|---|
| `name` | sim | Nome usado na CLI, em minúsculas e com hífen |
| `type` | sim | `component`, `hook` ou `lib` |
| `title` | sim | Nome mostrado no menu e na documentação |
| `category` | nos componentes | Grupo no menu |
| `description` | sim | Uma frase que diz para que serve |
| `dependencies` | sim | Pacotes npm, com versão se precisar: `"date-fns@^4.0.0"` |
| `registryDependencies` | sim | Outros itens do registro que ele importa |
| `files` | sim | Arquivos dentro de `registry/` |
| `note` | não | Aviso mostrado depois do `add` |

A pasta do arquivo define o destino no projeto:

| Pasta | Tipo | Campo do `quilhakit.json` |
|---|---|---|
| `ui/` | `component` | `components` |
| `hooks/` | `hook` | `hooks` |
| `lib/` | `lib` | `lib` |

`react`, `react-dom` e `next` não entram em `dependencies`, porque o `init` já exige os três.

## Validação

```bash
npm run validar
```

Falha, com código de saída 1, quando:

- o registro cita um arquivo que não existe;
- um arquivo importa um item ou pacote que não foi declarado;
- uma dependência foi declarada e não é usada;
- há um arquivo em `registry/` fora do `registry.json`;
- falta um campo, um nome se repete ou um caminho foge do padrão;
- um componente não tem exemplos.
