# quilhakit

Componentes React editáveis para Next.js e Tailwind CSS 4, copiados para outros projetos por uma CLI. Este repositório tem o pacote, a demonstração e a documentação.

| Pasta | O que tem |
|---|---|
| `packages/quilhakit` | O pacote do npm: a CLI e o código dos componentes. Veja o [README do pacote](packages/quilhakit/README.pt-BR.md) |
| `src` | A demonstração em Next.js. Usa os mesmos arquivos que a CLI distribui |
| `docs` | O site de documentação, em Docusaurus |
| `scripts` | Validação do registro, geração do catálogo e teste do pacote |

## Usar em outro projeto

```bash
npx quilhakit@latest init
npx quilhakit@latest add button data-table
npx quilhakit@latest add --all
npx quilhakit@latest list
npx quilhakit@latest info button
```

## Trabalhar neste repositório

Precisa de Node.js 20.9 ou mais novo.

```bash
npm install
npm run dev                        # demonstração, em http://localhost:3000

cd docs && npm install
npm run dev                        # documentação, em http://localhost:4200
```

| Comando, na raiz | O que faz |
|---|---|
| `npm run build` | Build de produção da demonstração |
| `npm run tipos` | Verificação de tipos |
| `npm run validar` | Confere o `registry.json` com os arquivos dos componentes |
| `npm run gerar` | Atualiza o catálogo, o guia para IAs e as páginas de componentes |
| `npm test` | Testes da CLI |
| `npm run verificar` | Validação, conferência dos gerados e testes |
| `npm run testar:pacote` | Instala o pacote em projetos Next.js novos e faz o build |

## Acrescentar um componente

1. Crie `packages/quilhakit/registry/ui/meu-componente.tsx`, com a interface `MeuComponenteProps` exportada e um comentário `/** */` em cada propriedade. Importe só de `@/components/ui`, `@/hooks`, `@/lib`, `react` e `next`.
2. Acrescente o item em `packages/quilhakit/registry.json`, com as dependências.
3. Crie os exemplos em `src/catalogo/exemplos/meu-componente/` e liste em `src/catalogo/exemplos.json`.
4. Rode `npm run validar` e `npm run gerar`.

Passo a passo completo: [Criando Componentes](docs/docs/contribuindo/criando-componentes.md).

## Licença

[MIT](LICENSE)
