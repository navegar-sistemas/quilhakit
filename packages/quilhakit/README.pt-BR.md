# quilhakit

[English](https://github.com/navegar-sistemas/quilhakit/blob/main/packages/quilhakit/README.md)

Componentes React editáveis para Next.js e Tailwind CSS 4. A CLI copia o código-fonte para o seu projeto, e a partir daí ele é seu.

**Não é uma biblioteca.** Você não importa componentes de `node_modules`, e uma versão nova nunca quebra as suas telas.

## Início rápido

```bash
npx quilhakit@latest init
npx quilhakit@latest add button data-table
```

```tsx
import { Button } from '@/components/ui/button'

export default function Pagina() {
  return <Button icon="upload">Publicar</Button>
}
```

Precisa de Next.js 15 (App Router ou Pages Router), React 19, TypeScript 5, Tailwind CSS 4 e Node.js 20.9, ou mais novos.

## Comandos

| Comando | O que faz |
|---|---|
| `init` | Confere o projeto, cria o `quilhakit.json` e acrescenta o tema ao CSS global |
| `add <componente...>` | Copia componentes e tudo de que eles precisam |
| `add --all` | Copia os 26 componentes |
| `list` | Mostra os componentes |
| `info <componente>` | Mostra propriedades, dependências e exemplos |
| `guide` | Mostra o guia de uso para IAs. Com `--write`, grava as regras no `AGENTS.md` |

O `add` nunca troca um arquivo que você mudou, a não ser com `--overwrite`. O `list` e o `info` aceitam `--json`.

## O que o `init` muda

- cria o `quilhakit.json`, com as pastas dos componentes, hooks, funções de apoio e o CSS global;
- acrescenta um bloco de variáveis `--ui-*` ao CSS global, depois das importações. Rodar de novo não muda nada;
- copia o `lib/ui-utils.ts`.

Ele detecta a pasta `src/` e o atalho de importação do `tsconfig.json`. Se `components/ui` já tem arquivos com os mesmos nomes, usa `components/quilhakit`.

## Personalizar

- **Em um lugar só:** pelas propriedades, como `<Button background="#7c5cff" radius={99}>`.
- **No projeto inteiro:** pelas variáveis `--ui-*`.
- **O padrão de um componente:** no arquivo dele.

## Para IAs

```bash
npx quilhakit@latest guide            # guia completo, para colar em qualquer assistente
npx quilhakit@latest guide --write    # regras curtas no AGENTS.md do projeto
npx quilhakit@latest info button --json
```

O pacote traz também o `catalog.json`, com as propriedades, os tipos e os exemplos de cada componente.

## Licença

MIT
