import path from 'node:path'
import { parseArgs } from 'node:util'
import { add } from './comandos/add.js'
import { guide } from './comandos/guide.js'
import { info } from './comandos/info.js'
import { init } from './comandos/init.js'
import { list } from './comandos/list.js'
import { ErroDaCli } from './erro.js'
import { versao } from './registro.js'

const comandos = {
  init: { executar: init, opcoes: ['overwrite', 'css', 'components'], nomes: 0 },
  add: { executar: add, opcoes: ['all', 'overwrite'], nomes: Infinity },
  list: { executar: list, opcoes: ['json'], nomes: 0 },
  info: { executar: info, opcoes: ['json'], nomes: 1 },
  guide: { executar: guide, opcoes: ['write'], nomes: 1 },
}

const tipos = {
  all: { type: 'boolean' },
  overwrite: { type: 'boolean' },
  json: { type: 'boolean' },
  write: { type: 'boolean' },
  css: { type: 'string' },
  components: { type: 'string' },
  cwd: { type: 'string' },
  help: { type: 'boolean', short: 'h' },
  version: { type: 'boolean', short: 'v' },
}

const ajuda = `quilhakit ${versao}
Copia componentes React para o seu projeto Next.js. O código passa a ser seu.

Uso: npx quilhakit@latest <comando> [opções]

Comandos
  init                    prepara o projeto: configuração, tema e utilitários
  add <componente...>     copia componentes e tudo de que eles precisam
  add --all               copia todos os componentes
  list                    mostra os componentes disponíveis
  info <componente>       mostra propriedades, dependências e exemplos
  guide                   mostra o guia de uso para IAs

Opções
  --overwrite             substitui o que já existe (init e add)
  --css <arquivo>         CSS global do projeto (init)
  --components <pasta>    pasta dos componentes (init)
  --json                  resposta em JSON (list e info)
  --write [arquivo]       grava as regras de uso no AGENTS.md, ou no arquivo indicado (guide)
  --cwd <pasta>           pasta do projeto, se não for a atual
  -h, --help              mostra esta ajuda
  -v, --version           mostra a versão
`

/** Executa um comando e devolve o código de saída. */
export async function executar(argumentos) {
  try {
    const { values: opcoes, positionals } = lerArgumentos(argumentos)
    if (opcoes.version) return mostrar(versao)
    const [nome, ...nomes] = positionals
    if (opcoes.help || !nome) return mostrar(ajuda.trimEnd())

    if (!Object.hasOwn(comandos, nome)) throw new ErroDaCli(`Comando desconhecido: ${nome}. Use: ${Object.keys(comandos).join(', ')}.`)
    const comando = comandos[nome]
    const sobrando = Object.keys(opcoes).filter((opcao) => opcao !== 'cwd' && !comando.opcoes.includes(opcao))
    if (sobrando.length > 0) throw new ErroDaCli(`O comando ${nome} não aceita --${sobrando.join(', --')}.`)
    if (nomes.length > comando.nomes) throw new ErroDaCli(`Argumento a mais no comando ${nome}: ${nomes.slice(comando.nomes).join(', ')}.`)

    await comando.executar({ raiz: path.resolve(opcoes.cwd ?? '.'), nomes, opcoes })
    return 0
  } catch (erro) {
    console.error(erro instanceof ErroDaCli ? `Erro: ${erro.message}` : erro)
    return 1
  }
}

function mostrar(texto) {
  console.log(texto)
  return 0
}

function lerArgumentos(args) {
  try {
    return parseArgs({ args, options: tipos, allowPositionals: true })
  } catch (erro) {
    const opcao = erro.message.match(/'(-[^' ]*)/)?.[1] ?? ''
    if (erro.code === 'ERR_PARSE_ARGS_UNKNOWN_OPTION') throw new ErroDaCli(`Opção desconhecida: ${opcao}. Veja as opções com --help.`)
    throw new ErroDaCli(`Valor inválido ou faltando na opção ${opcao}. Veja as opções com --help.`)
  }
}
