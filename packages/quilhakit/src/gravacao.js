import { lstatSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { ErroDaCli } from './erro.js'

const dentro = (pasta, caminho) => {
  const relativo = path.relative(pasta, caminho)
  return relativo !== '' && relativo !== '..' && !relativo.startsWith(`..${path.sep}`) && !path.isAbsolute(relativo)
}

const situacaoNoDisco = (caminho) => lstatSync(caminho, { throwIfNoEntry: false })

/** Devolve o caminho completo, ou para se ele sair da pasta permitida, inclusive por um link. */
export function caminhoSeguro(pasta, relativo, rotulo) {
  const caminho = path.resolve(pasta, relativo)
  if (path.isAbsolute(relativo) || path.win32.isAbsolute(relativo) || !dentro(pasta, caminho)) {
    throw new ErroDaCli(`${rotulo} sai da pasta permitida: ${relativo}`)
  }
  if (path.relative(pasta, caminho).split(path.sep).some((parte) => parte === 'node_modules' || parte === '.git')) {
    throw new ErroDaCli(`${rotulo} não pode ficar em node_modules nem em .git: ${relativo}`)
  }
  let existente = caminho
  while (!situacaoNoDisco(existente)) existente = path.dirname(existente)
  if (existente !== pasta && dentro(pasta, existente)) {
    let real
    try {
      real = realpathSync(existente)
    } catch {
      throw new ErroDaCli(`${rotulo} passa por um link quebrado: ${relativo}`)
    }
    if (!dentro(realpathSync(pasta), real)) throw new ErroDaCli(`${rotulo} passa por um link que sai da pasta permitida: ${relativo}`)
  }
  return caminho
}

const semRetorno = (texto) => texto.replaceAll('\r\n', '\n')

/** Compara os arquivos com o que há no projeto e diz o que fazer com cada um. Não grava nada. */
export function planejar(arquivos, trocar) {
  return arquivos.map((arquivo) => {
    const atual = situacaoNoDisco(arquivo.caminho)
    if (!atual) return { ...arquivo, situacao: 'criado' }
    if (!atual.isFile()) throw new ErroDaCli(`Não posso gravar em ${arquivo.nome}: já existe algo com esse nome que não é um arquivo comum. Nada foi alterado.`)
    if (semRetorno(readFileSync(arquivo.caminho, 'utf8')) === semRetorno(arquivo.conteudo)) return { ...arquivo, situacao: 'igual' }
    return { ...arquivo, situacao: trocar ? 'substituido' : 'mantido' }
  })
}

export function gravar(plano) {
  for (const { caminho, conteudo, situacao } of plano) {
    if (situacao !== 'criado' && situacao !== 'substituido') continue
    mkdirSync(path.dirname(caminho), { recursive: true })
    // Um arquivo criado por outra pessoa depois do planejamento não é sobrescrito.
    writeFileSync(caminho, conteudo, { flag: situacao === 'criado' ? 'wx' : 'w' })
  }
}

const titulos = {
  criado: 'Criados',
  substituido: 'Substituídos',
  igual: 'Já estavam iguais',
  mantido: 'Mantidos, porque já existiam com outro conteúdo',
}

export function relatar(plano) {
  for (const [situacao, titulo] of Object.entries(titulos)) {
    const nomes = plano.filter((item) => item.situacao === situacao).map((item) => item.nome)
    if (nomes.length > 0) console.log(`${titulo} (${nomes.length}):\n${nomes.map((nome) => `  ${nome}`).join('\n')}`)
  }
}
