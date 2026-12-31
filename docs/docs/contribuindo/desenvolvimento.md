---
title: Desenvolvimento
sidebar_position: 1
---

# Desenvolvimento

## Pré-requisitos

- Node.js 20.9 ou mais novo
- npm

## Preparar

```bash
git clone https://github.com/navegar-sistemas/quilhakit.git
cd quilhakit
npm install
npm run dev
```

A demonstração abre em http://localhost:3000, com uma página por componente.

## Comandos

| Comando | Descrição |
|---|---|
| `npm run dev` | Demonstração em modo de desenvolvimento |
| `npm run build` | Build de produção da demonstração |
| `npm run tipos` | Verificação de tipos |
| `npm run validar` | Confere o `registry.json` com os arquivos |
| `npm run gerar` | Atualiza o catálogo, o guia para IAs e as páginas de componentes |
| `npm test` | Testes da CLI |
| `npm run verificar` | `validar`, confere os gerados e roda os testes |
| `npm run testar:pacote` | Instala o pacote em projetos Next.js novos e faz o build |
| `npm run imagens` | Recria as imagens dos componentes deste site |

## Rodar a CLI sem publicar

Em qualquer projeto Next.js:

```bash
node /caminho/do/quilhakit/packages/quilhakit/bin/quilhakit.js init
```

Ou como ela chega do npm, a partir do pacote:

```bash
npm pack --workspace quilhakit
npx --package=/caminho/do/quilhakit-0.1.0.tgz quilhakit init
```

## Convenções

- Propriedades e nomes de componentes em inglês. Comentários, mensagens e variáveis internas em português.
- Sem ponto e vírgula, aspas simples e dois espaços.
- Todo componente tem valores padrão na lista de parâmetros da função e aceita `className`.
