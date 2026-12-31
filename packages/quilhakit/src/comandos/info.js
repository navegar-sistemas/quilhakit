import { lerConfig } from '../config.js'
import { ErroDaCli } from '../erro.js'
import { ajustarImportacoes } from '../itens.js'
import { lerCatalogo, lerRegistro, resolverItens } from '../registro.js'
import { lerAtalhos } from '../tsconfig.js'

const descreverPropriedade = ({ name, type, required, default: padrao, description }) =>
  `  ${name}${required ? ' (obrigatória)' : ''}: ${type}${padrao === undefined ? '' : ` = ${padrao}`}\n      ${description}`

export function info({ raiz, nomes, opcoes }) {
  if (nomes.length === 0) throw new ErroDaCli('Diga qual componente, como em: npx quilhakit info button')
  const [item, ...usados] = resolverItens(lerRegistro(), [nomes[0].toLowerCase()])
  const detalhes = lerCatalogo().components.find((componente) => componente.name === item.name)
  if (!detalhes) throw new ErroDaCli(`${item.name} é um arquivo de apoio, sem propriedades. Ele é copiado junto com os componentes que o usam.`)

  // Dentro de um projeto já preparado, os exemplos saem com as importações dele.
  const config = lerConfig(raiz)
  const contexto = config && { raiz, config, atalhos: lerAtalhos(raiz), caminho: `${raiz}/app/page.tsx` }
  const ajustar = (codigo) => (contexto ? ajustarImportacoes(codigo, contexto) : codigo)
  const examples = detalhes.examples.map((exemplo) => ({ ...exemplo, code: ajustar(exemplo.code) }))
  const importacao = ajustar(detalhes.import)

  if (opcoes.json) {
    console.log(JSON.stringify({ ...detalhes, import: importacao, examples }, null, 2))
    return
  }
  console.log(`${item.title} (${item.name})\n${item.description}\n\nCopiar:   npx quilhakit@latest add ${item.name}\nImportar: ${importacao}`)
  if (usados.length > 0) console.log(`Usa:      ${usados.map((usado) => usado.name).join(', ')}`)
  if (item.dependencies.length > 0) console.log(`Pacotes:  ${item.dependencies.join(', ')}`)
  if (item.note) console.log(`\n${ajustar(item.note)}`)
  for (const tipo of detalhes.types) {
    console.log(`\n${tipo.name}${tipo.element ? ` (aceita também os atributos de <${tipo.element}>)` : ''}\n${tipo.props.map(descreverPropriedade).join('\n')}`)
  }
  if (detalhes.aliases.length > 0) console.log(`\nOutros tipos\n${detalhes.aliases.map((tipo) => `  ${tipo.name} = ${tipo.type}`).join('\n')}`)
  for (const exemplo of examples) console.log(`\nExemplo: ${exemplo.title}\n\n${exemplo.code.trimEnd()}`)
}
