import { existsSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { ErroDaCli } from './erro.js'

/** Tira comentários e vírgulas sobrando de um JSON, sem mexer no que está entre aspas. */
export function lerJsonComComentarios(texto) {
  const semComentarios = texto.replace(/^\uFEFF/, '').replace(/("(?:\\.|[^"\\])*")|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, (_, aspas) => aspas ?? '')
  return JSON.parse(semComentarios.replace(/("(?:\\.|[^"\\])*")|,(?=\s*[}\]])/g, (_, aspas) => aspas ?? ''))
}

/** Os atalhos de importação do projeto, como "@/*", com as pastas em caminho absoluto. */
export function lerAtalhos(raiz) {
  const { paths = {}, base } = lerOpcoes(path.join(raiz, 'tsconfig.json'), new Set())
  return Object.entries(paths).flatMap(([padrao, destinos]) =>
    Array.isArray(destinos) && typeof destinos[0] === 'string' ? [{ padrao, destino: path.resolve(base, destinos[0]) }] : [],
  )
}

function lerOpcoes(arquivo, vistos) {
  if (vistos.has(arquivo)) return {}
  vistos.add(arquivo)
  let config
  try {
    config = lerJsonComComentarios(readFileSync(arquivo, 'utf8'))
  } catch (erro) {
    throw new ErroDaCli(`Não consegui ler ${arquivo}: ${erro.message}`)
  }

  const pasta = path.dirname(arquivo)
  let herdado = {}
  for (const nome of [config.extends ?? []].flat()) {
    const outro = localizar(nome, pasta)
    if (outro) herdado = { ...herdado, ...lerOpcoes(outro, vistos) }
  }

  const { baseUrl, paths } = config.compilerOptions ?? {}
  const baseUrlCompleto = baseUrl === undefined ? herdado.baseUrl : path.resolve(pasta, baseUrl)
  if (paths) return { baseUrl: baseUrlCompleto, paths, base: baseUrlCompleto ?? pasta }
  return { ...herdado, baseUrl: baseUrlCompleto, base: baseUrlCompleto ?? herdado.base }
}

function localizar(nome, pasta) {
  if (nome.startsWith('.') || path.isAbsolute(nome)) {
    const caminho = path.resolve(pasta, nome)
    return [caminho, `${caminho}.json`].find((opcao) => opcao.endsWith('.json') && existsSync(opcao))
  }
  const require = createRequire(path.join(pasta, 'tsconfig.json'))
  for (const opcao of [nome, `${nome}.json`, `${nome}/tsconfig.json`]) {
    try {
      const caminho = require.resolve(opcao)
      if (caminho.endsWith('.json')) return caminho
    } catch {
      // tenta a próxima forma
    }
  }
}

/** Como importar um arquivo do projeto a partir de outro: pelo atalho, se houver um que sirva, ou pelo caminho relativo. */
export function comoImportar(atalhos, alvo, deOnde) {
  const opcoes = atalhos
    .flatMap(({ padrao, destino }) => {
      if (!padrao.endsWith('*') || !destino.endsWith('*')) return []
      const pasta = destino.slice(0, -1)
      return alvo.startsWith(pasta) ? [padrao.slice(0, -1) + alvo.slice(pasta.length).split(path.sep).join('/')] : []
    })
    .filter((importacao) => resolver(atalhos, importacao) === alvo)
    .sort((a, b) => a.length - b.length)
  if (opcoes.length > 0) return opcoes[0]
  const relativo = path.relative(path.dirname(deOnde), alvo).split(path.sep).join('/')
  return relativo.startsWith('.') ? relativo : `./${relativo}`
}

/** Para onde uma importação aponta. Vence o atalho mais específico, como no TypeScript. */
function resolver(atalhos, importacao) {
  const exato = atalhos.find(({ padrao }) => padrao === importacao)
  if (exato) return exato.destino
  const [melhor] = atalhos
    .filter(({ padrao }) => padrao.endsWith('*') && importacao.startsWith(padrao.slice(0, -1)))
    .sort((a, b) => b.padrao.length - a.padrao.length)
  return melhor?.destino.replace(/\*$/, () => importacao.slice(melhor.padrao.length - 1).split('/').join(path.sep))
}
