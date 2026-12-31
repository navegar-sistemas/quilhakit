---
id: CHANGELOG
title: Changelog
sidebar_position: 0
---

<!-- Cópia do CHANGELOG.md da raiz, feita por scripts/gerar.mjs -->

# Changelog

Todas as mudanças do quilhakit ficam registradas neste arquivo.

O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e as versões seguem o [SemVer](https://semver.org/lang/pt-BR/).

## [0.1.1] - 2026-12-31

### Changed
- E-mail de contato no `package.json`

## [0.1.0] - 2026-12-31

Primeira versão.

### Added
- CLI com os comandos `init`, `add`, `list`, `info` e `guide`
- 26 componentes para Next.js e Tailwind CSS 4, copiados como código para o projeto
- `registry.json`, com a descrição, as dependências e os arquivos de cada item
- `catalog.json`, com as propriedades e os exemplos de cada componente, gerado a partir do código
- Guia de uso para IAs (`npx quilhakit guide`) e regras para o `AGENTS.md` do projeto (`npx quilhakit guide --write`)
- Documentação em Docusaurus, na pasta `docs`
