---
title: list
sidebar_position: 4
---

# list

Mostra os componentes disponíveis, por categoria.

```bash
npx quilhakit@latest list
```

```text
Ações
  button         Dispara uma ação. Use só um primário por tela.
  icon-button    Ação sem texto. O rótulo é obrigatório para leitores de tela.
  segmented      Escolhe uma entre poucas opções, sempre à vista.
...
```

Com `--json`, a resposta traz nome, título, categoria, descrição, dependências e arquivos de cada um. Serve para scripts e IAs.
