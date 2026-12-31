---
title: Visão Geral
sidebar_position: 1
---

<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->

# Componentes

São 26 componentes. Cada página mostra os exemplos, o código e todas as propriedades. Para copiar todos de uma vez:

```bash
npx quilhakit@latest add --all
```

## Ações

| Componente | Nome na CLI | Para que serve |
|---|---|---|
| [Botão](./button.md) | `button` | Dispara uma ação. Use só um primário por tela. |
| [Botão de ícone](./icon-button.md) | `icon-button` | Ação sem texto. O rótulo é obrigatório para leitores de tela. |
| [Seletor segmentado](./segmented.md) | `segmented` | Escolhe uma entre poucas opções, sempre à vista. |

## Formulários

| Componente | Nome na CLI | Para que serve |
|---|---|---|
| [Campo de texto](./input.md) | `input` | Entrada de uma linha com rótulo, ajuda e erro. |
| [Seleção](./select.md) | `select` | Escolhe uma opção de uma lista. |
| [Caixa de seleção](./checkbox.md) | `checkbox` | Liga ou desliga uma opção dentro de um formulário. |
| [Chave](./switch.md) | `switch` | Liga ou desliga na hora, sem precisar salvar. |
| [Busca](./search-input.md) | `search-input` | Filtra a lista enquanto a pessoa digita. |

## Navegação

| Componente | Nome na CLI | Para que serve |
|---|---|---|
| [Abas](./tabs.md) | `tabs` | Troca o conteúdo sem sair da página. |
| [Menu lateral](./side-nav.md) | `side-nav` | Leva às partes de uma área. |
| [Menu suspenso](./dropdown.md) | `dropdown` | Lista que abre sobre a página, como a troca de ativo. |
| [Caminho](./breadcrumb.md) | `breadcrumb` | Mostra onde a pessoa está e como voltar. |

## Dados

| Componente | Nome na CLI | Para que serve |
|---|---|---|
| [Tabela](./data-table.md) | `data-table` | Lista registros em colunas. |
| [Ficha](./record-card.md) | `record-card` | Resume um item em pares de nome e valor. |
| [Etiqueta](./badge.md) | `badge` | Situação curta de um item. |
| [Indicador](./stat.md) | `stat` | Um número importante e como ele mudou. |
| [Gráfico de barras](./bar-chart.md) | `bar-chart` | Compara valores entre poucas categorias. |
| [Ícone](./icon.md) | `icon` | Os nomes aceitos na propriedade "icon" dos outros componentes. |

## Retorno

| Componente | Nome na CLI | Para que serve |
|---|---|---|
| [Aviso](./alert.md) | `alert` | Informa algo sobre a página ou a ação. |
| [Diálogo](./dialog.md) | `dialog` | Pede uma decisão antes de continuar. |
| [Notificação](./toast.md) | `toast` | Confirma uma ação e some sozinha. |
| [Progresso](./progress.md) | `progress` | Mostra quanto falta de uma tarefa demorada. |
| [Estado vazio](./empty-state.md) | `empty-state` | Explica por que não há nada e o que fazer. |

## Editor de fluxo

| Componente | Nome na CLI | Para que serve |
|---|---|---|
| [Bloco de fluxo](./flow-node.md) | `flow-node` | Um passo do fluxo. A cor mostra a camada. |
| [Quadro de fluxo](./flow-canvas.md) | `flow-canvas` | Área onde os blocos são ligados. Arraste um bloco, ou selecione e use as setas. |
| [Paleta de blocos](./block-palette.md) | `block-palette` | Lista os passos que podem entrar no fluxo. |
