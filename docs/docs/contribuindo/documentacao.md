---
title: Documentação
sidebar_position: 5
---

# Documentação

O site usa [Docusaurus](https://docusaurus.io/) e fica em `docs/`, com o próprio `package.json`.

```bash
cd docs
npm install
npm run dev
```

Abre em http://localhost:4200.

## Páginas escritas e páginas geradas

| Pasta | Origem |
|---|---|
| `docs/docs/guia/` | Escrita à mão, menos os dois itens abaixo |
| `docs/docs/guia/componentes/` | Gerada por `npm run gerar`, na raiz |
| `docs/docs/guia/CHANGELOG.md` | Copiada do `CHANGELOG.md` da raiz por `npm run gerar` |
| `docs/docs/contribuindo/` | Escrita à mão |

Não edite as páginas geradas. Mude o componente, o `registry.json` ou o exemplo e gere de novo.

Para uma página nova, crie o arquivo e acrescente uma linha em `sidebars.ts` ou `sidebarsContribuindo.ts`. O build falha se houver link quebrado.

## Imagens dos componentes

São capturas da demonstração. O Playwright não é dependência do projeto, então instale antes:

```bash
npm install --no-save playwright
npx playwright install chromium
npm run build
npm run imagens
```

O último comando sobe a demonstração, fotografa cada exemplo e grava em `docs/static/img/componentes/`.
