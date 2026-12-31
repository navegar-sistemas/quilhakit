/**
 * Gera, a partir do código dos componentes, tudo o que os descreve:
 * o catalog.json e o guide.md do pacote, a lista do guia para IAs e as páginas de componentes da documentação.
 *
 *   npm run gerar             grava os arquivos
 *   npm run gerar:conferir    só confere se estão em dia, sem gravar
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { descricaoComum, lerChaves, lerExportacoes, lerPropriedades, lerTipos } from './propriedades.mjs'

const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const conferir = process.argv.includes('--conferir')
const ler = (arquivo) => readFileSync(path.join(raiz, arquivo), 'utf8').replaceAll('\r\n', '\n')

const { version } = JSON.parse(ler('packages/quilhakit/package.json'))
const registro = JSON.parse(ler('packages/quilhakit/registry.json'))
const exemplos = JSON.parse(ler('src/catalogo/exemplos.json'))
const itens = registro.items.filter((item) => item.type === 'component')

// ---------- catálogo ----------

const componentes = itens.map((item) => {
  const codigo = ler(`packages/quilhakit/registry/${item.files[0]}`)
  const modulo = path.basename(item.files[0], '.tsx')
  return {
    name: item.name,
    title: item.title,
    category: item.category,
    description: item.description,
    ...(item.note && { note: item.note }),
    import: `import { ${lerExportacoes(codigo, modulo).join(', ')} } from '@/components/ui/${modulo}'`,
    dependencies: item.dependencies,
    registryDependencies: item.registryDependencies,
    files: item.files,
    types: lerPropriedades(codigo).map((tabela) => ({
      name: tabela.nome,
      ...(tabela.nativo && { element: tabela.nativo }),
      props: tabela.propriedades.map((propriedade) => ({
        name: propriedade.nome,
        type: propriedade.tipo,
        required: propriedade.obrigatoria,
        ...(propriedade.padrao !== undefined && { default: propriedade.padrao }),
        description: propriedade.descricao || descricaoComum[propriedade.nome] || '',
      })),
    })),
    aliases: lerTipos(codigo).map(({ nome, tipo }) => ({ name: nome, type: tipo })),
    examples: exemplos[item.name].map(({ arquivo, titulo }) => ({ title: titulo, file: arquivo, code: ler(`src/catalogo/exemplos/${item.name}/${arquivo}.tsx`) })),
  }
})
const semDescricao = componentes.flatMap((item) => item.types.flatMap((tipo) => tipo.props.filter((prop) => !prop.description).map((prop) => `${tipo.name}.${prop.name}`)))
if (semDescricao.length > 0) {
  console.error(`Falta o comentário /** */ em: ${semDescricao.join(', ')}`)
  process.exit(1)
}
const icones = lerChaves(ler('packages/quilhakit/registry/ui/icon.tsx'), 'icons')
const categorias = [...new Set(itens.map((item) => item.category))].map((nome) => ({ nome, componentes: componentes.filter((item) => item.category === nome) }))

// ---------- textos ----------

const marcaDePagina = '<!-- Página gerada por scripts/gerar.mjs. Não edite: mude o componente, o registry.json ou os exemplos -->'
const celula = (texto) => texto.replaceAll('|', '\\|').replaceAll('\n', ' ')
const codigoOuTexto = (texto) => (/^['"\d[{(]|^(true|false)$/.test(texto) ? `\`${celula(texto)}\`` : celula(texto))

const tabelaDeTipo = (tipo) =>
  [
    '| Propriedade | Tipo | Padrão | Para que serve |',
    '|---|---|---|---|',
    ...tipo.props.map(
      (prop) => `| \`${prop.name}\` | \`${celula(prop.type)}\` | ${prop.default ? codigoOuTexto(prop.default) : prop.required ? '**obrigatória**' : 'nenhum'} | ${celula(prop.description)} |`,
    ),
    ...(tipo.element ? ['', `Também aceita os atributos comuns de \`<${tipo.element}>\`.`] : []),
  ].join('\n')

const secaoDeTipos = (item) =>
  item.types.map((tipo) => `## ${tipo.name.endsWith('Props') ? `Propriedades de ${tipo.name.slice(0, -5)}` : `Formato de ${tipo.name}`}\n\n${tabelaDeTipo(tipo)}`).join('\n\n')

const paginaDeComponente = (item) => `---
title: ${item.title}
description: ${JSON.stringify(item.description)}
---

${marcaDePagina}

# ${item.title}

${item.description}

\`\`\`bash
npx quilhakit@latest add ${item.name}
\`\`\`

\`\`\`tsx
${item.import}
\`\`\`
${item.note ? `\n:::note\n\n${item.note.replace(/<\w+ \/>/g, '`$&`').replace(/: (import .*)$/, ':\n\n```tsx\n$1\n```')}\n\n:::\n` : ''}
## Exemplos

${item.examples.map((exemplo) => `### ${exemplo.title}\n\n![${item.title}: ${exemplo.title}](../../../static/img/componentes/${item.name}/${exemplo.file}.png)\n\n\`\`\`tsx\n${exemplo.code.trimEnd()}\n\`\`\``).join('\n\n')}

${secaoDeTipos(item)}
${item.aliases.length > 0 ? `\n## Outros tipos\n\n${item.aliases.map((tipo) => `- \`${tipo.name}\`: \`${tipo.type}\``).join('\n')}\n` : ''}
## O que é copiado

O comando copia \`${item.files.join('`, `')}\`${
  item.registryDependencies.length > 0
    ? ` e o que ele usa: ${item.registryDependencies.map((nome) => (itens.some((outro) => outro.name === nome) ? `[${nome}](./${nome}.md)` : `\`${nome}\``)).join(', ')}`
    : ''
}. ${item.dependencies.length > 0 ? `Também instala: \`${item.dependencies.join('`, `')}\`.` : 'Nenhum pacote npm é instalado.'}
`

const paginaGeral = `---
title: Visão Geral
sidebar_position: 1
---

${marcaDePagina}

# Componentes

São ${componentes.length} componentes. Cada página mostra os exemplos, o código e todas as propriedades. Para copiar todos de uma vez:

\`\`\`bash
npx quilhakit@latest add --all
\`\`\`

${categorias
  .map(({ nome, componentes: grupo }) => `## ${nome}\n\n| Componente | Nome na CLI | Para que serve |\n|---|---|---|\n${grupo.map((item) => `| [${item.title}](./${item.name}.md) | \`${item.name}\` | ${celula(item.description)} |`).join('\n')}`)
  .join('\n\n')}
`

const listaDoGuia = `## Componentes (v${version})

${categorias
  .map(
    ({ nome, componentes: grupo }) =>
      `### ${nome}\n\n${grupo
        .map((item) => {
          const props = item.types.filter((tipo) => tipo.name.endsWith('Props'))
          const descrever = (tipo) => tipo.props.map((prop) => `\`${prop.name}${prop.required ? '' : '?'}: ${prop.type}\``).join(', ')
          const formatos = item.types.filter((tipo) => !tipo.name.endsWith('Props'))
          return [
            `**${item.name}** (${item.title}): ${item.description}`,
            `- \`${item.import}\``,
            ...props.map((tipo) => `- ${tipo.name.slice(0, -5)}: ${descrever(tipo)}${tipo.element ? `, e os atributos de \`<${tipo.element}>\`` : ''}`),
            ...formatos.map((tipo) => `- Formato ${tipo.name}: ${descrever(tipo)}`),
            ...item.aliases.map((tipo) => `- Tipo ${tipo.name}: \`${tipo.type}\``),
          ].join('\n')
        })
        .join('\n\n')}`,
  )
  .join('\n\n')}

## Ícones

${icones.map((nome) => `\`${nome}\``).join(', ')}`

function trocarGerado(texto, conteudo) {
  const partes = texto.match(/^([\s\S]*<!-- gerado: início[^\n]*-->\n)[\s\S]*?(<!-- gerado: fim -->[\s\S]*)$/)
  if (!partes) throw new Error('Faltam as marcas "gerado: início" e "gerado: fim" em packages/quilhakit/guide.md')
  return `${partes[1]}\n${conteudo}\n\n${partes[2]}`
}
const guia = trocarGerado(ler('packages/quilhakit/guide.md'), listaDoGuia)

const menu = categorias.map(({ nome, componentes: grupo }) => ({ label: nome, items: grupo.map((item) => ({ id: `componentes/${item.name}`, label: item.title })) }))

// ---------- arquivos ----------

const pastaDePaginas = 'docs/docs/guia/componentes'
const saida = {
  'packages/quilhakit/catalog.json': `${JSON.stringify({ version, icons: icones, components: componentes }, null, 2)}\n`,
  'packages/quilhakit/guide.md': guia,
  'docs/componentes.json': `${JSON.stringify(menu, null, 2)}\n`,
  'docs/docs/guia/CHANGELOG.md': `---\nid: CHANGELOG\ntitle: Changelog\nsidebar_position: 0\n---\n\n<!-- Cópia do CHANGELOG.md da raiz, feita por scripts/gerar.mjs -->\n\n${ler('CHANGELOG.md')}`,
  [`${pastaDePaginas}/visao-geral.md`]: paginaGeral,
  ...Object.fromEntries(componentes.map((item) => [`${pastaDePaginas}/${item.name}.md`, paginaDeComponente(item)])),
}

const sobrando = existsSync(path.join(raiz, pastaDePaginas)) ? readdirSync(path.join(raiz, pastaDePaginas)).map((arquivo) => `${pastaDePaginas}/${arquivo}`).filter((arquivo) => !(arquivo in saida)) : []
const mudados = Object.entries(saida).filter(([arquivo, texto]) => !existsSync(path.join(raiz, arquivo)) || ler(arquivo) !== texto)

if (conferir) {
  const pendentes = [...mudados.map(([arquivo]) => arquivo), ...sobrando]
  if (pendentes.length > 0) {
    console.error(`Arquivos gerados desatualizados. Rode npm run gerar:\n${pendentes.map((arquivo) => `  - ${arquivo}`).join('\n')}`)
    process.exit(1)
  }
  console.log('Arquivos gerados em dia.')
} else {
  for (const [arquivo, texto] of mudados) {
    mkdirSync(path.dirname(path.join(raiz, arquivo)), { recursive: true })
    writeFileSync(path.join(raiz, arquivo), texto)
  }
  for (const arquivo of sobrando) rmSync(path.join(raiz, arquivo))
  console.log(`${mudados.length} ${mudados.length === 1 ? 'arquivo atualizado' : 'arquivos atualizados'}${sobrando.length > 0 ? `, ${sobrando.length} removidos` : ''}.`)
}
