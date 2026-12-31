---
title: guide
sidebar_position: 6
---

# guide

Ajuda uma IA a usar os componentes direito.

```bash
npx quilhakit@latest guide                       # mostra o guia completo, para colar em um assistente
npx quilhakit@latest guide --write               # grava as regras no AGENTS.md do projeto
npx quilhakit@latest guide --write CLAUDE.md     # grava em outro arquivo .md ou .mdc
```

O `--write` escreve um bloco entre duas marcas, com as pastas e o atalho do seu projeto. O resto do arquivo não muda, e rodar de novo só atualiza o bloco.

Veja quando usar cada um em [Uso com IAs](../ia/visao-geral.md).
