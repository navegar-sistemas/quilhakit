---
title: Catálogo em JSON
sidebar_position: 2
---

# Catálogo em JSON

O pacote traz dois arquivos para ferramentas:

| Arquivo | O que tem |
|---|---|
| `registry.json` | O que a CLI usa para copiar: nome, descrição, dependências e arquivos |
| `catalog.json` | O que descreve o uso: propriedades, tipos, exemplos e nomes dos ícones |

O `catalog.json` é gerado do código dos componentes, sem lista mantida à mão.

## Pela CLI

```bash
npx quilhakit@latest list --json
npx quilhakit@latest info button --json
```

## Direto do pacote

Uma ferramenta que precisa do catálogo inteiro pode instalar o pacote e importar o JSON:

```bash
npm install -D quilhakit
```

```ts
import catalogo from 'quilhakit/catalog.json' with { type: 'json' }

const botao = catalogo.components.find((item) => item.name === 'button')
```

## Formato

```json
{
  "version": "0.1.0",
  "icons": ["box", "check"],
  "components": [
    {
      "name": "button",
      "title": "Botão",
      "category": "Ações",
      "description": "Dispara uma ação. Use só um primário por tela.",
      "import": "import { Button } from '@/components/ui/button'",
      "dependencies": [],
      "registryDependencies": ["icon", "ui-utils"],
      "files": ["ui/button.tsx"],
      "types": [
        {
          "name": "ButtonProps",
          "element": "button",
          "props": [
            {
              "name": "variant",
              "type": "'primary' | 'secondary' | 'ghost' | 'danger'",
              "required": false,
              "default": "'primary'",
              "description": "Aparência"
            }
          ]
        }
      ],
      "aliases": [],
      "examples": [{ "title": "Variações", "file": "variacoes", "code": "..." }]
    }
  ]
}
```

| Campo | Descrição |
|---|---|
| `types` | As interfaces exportadas. As que terminam em `Props` são de componentes, as outras são formatos de dados |
| `element` | Elemento HTML cujos atributos o componente também aceita |
| `aliases` | Outros tipos exportados, como `BadgeTone` |
| `note` | Aviso de instalação, quando há |
