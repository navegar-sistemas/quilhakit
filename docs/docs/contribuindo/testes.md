---
title: Testes
sidebar_position: 4
---

# Testes

## Testes da CLI

```bash
npm test
```

Usam o test runner do Node.js (`node:test`), sem outras dependências. Cada teste cria um projeto mínimo em uma pasta temporária e roda a CLI de verdade.

| Arquivo em `packages/quilhakit/test/` | O que cobre |
|---|---|
| `comandos.test.js` | Os cinco comandos, do jeito que a pessoa usa |
| `partes.test.js` | Dependências com ciclos, `tsconfig.json`, CSS, limites de gravação e gerenciadores de pacotes |
| `registro.test.js` | A validação acha os erros que deveria achar |

## Teste do pacote

```bash
npm run testar:pacote
```

Testa o que vai para o npm:

1. roda `npm pack` e confere a lista de arquivos;
2. cria dois projetos com `create-next-app`, com e sem `src/`, em uma pasta temporária fora do repositório;
3. roda `init`, duas vezes, e `add --all` a partir do `.tgz`;
4. monta uma página com todos os exemplos e com o código do guia para IAs e faz o build de produção;
5. edita um componente, roda `add` de novo e confere se a edição ficou.

Precisa de internet e leva alguns minutos. Para olhar os projetos depois, use `MANTER=1 npm run testar:pacote`.

## No CI

O `.github/workflows/ci.yml` roda `validar`, `gerar:conferir`, os testes, a verificação de tipos, o build da demonstração, o teste do pacote e o build deste site.
