import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { importaTailwind } from './css.js'
import { ErroDaCli } from './erro.js'

const exigencias = [
  { pacote: 'next', nome: 'Next.js', minima: 15 },
  { pacote: 'react', nome: 'React', minima: 19 },
  { pacote: 'typescript', nome: 'TypeScript', minima: 5 },
  { pacote: 'tailwindcss', nome: 'Tailwind CSS', minima: 4 },
]

export function lerPacote(raiz) {
  const arquivo = path.join(raiz, 'package.json')
  if (!existsSync(arquivo)) throw new ErroDaCli(`Não encontrei um projeto em ${raiz} (falta o package.json).`)
  try {
    return JSON.parse(readFileSync(arquivo, 'utf8'))
  } catch (erro) {
    throw new ErroDaCli(`O package.json do projeto não é um JSON válido: ${erro.message}`)
  }
}

export const dependenciasDe = (pacote) => ({ ...pacote.peerDependencies, ...pacote.devDependencies, ...pacote.dependencies })

/** Confere se o projeto tem o que os componentes usam. Lista todos os problemas de uma vez. */
export function verificarCompatibilidade(raiz) {
  const declaradas = dependenciasDe(lerPacote(raiz))
  const problemas = []
  for (const { pacote, nome, minima } of exigencias) {
    if (!declaradas[pacote]) {
      problemas.push(`${nome} não está no package.json (precisa da versão ${minima} ou mais nova)`)
      continue
    }
    const versao = versaoInstalada(raiz, pacote) ?? declaradas[pacote]
    const principal = Number(versao.match(/^[\^~>=v\s]*(\d+)/)?.[1] ?? NaN)
    if (Number.isNaN(principal)) problemas.push(`não consegui descobrir a versão do ${nome} ("${versao}"). Instale as dependências do projeto antes`)
    else if (principal < minima) problemas.push(`${nome} está na versão ${versao} (precisa da ${minima} ou mais nova)`)
  }
  if (!existsSync(path.join(raiz, 'tsconfig.json'))) problemas.push('falta o tsconfig.json')
  if (problemas.length > 0) throw new ErroDaCli(`Este projeto não é compatível:\n  - ${problemas.join('\n  - ')}\nNada foi alterado.`)
}

/** A versão instalada no projeto ou na raiz do monorepo. Não olha as instalações globais. */
function versaoInstalada(raiz, pacote) {
  for (let pasta = raiz; ; pasta = path.dirname(pasta)) {
    const arquivo = path.join(pasta, 'node_modules', pacote, 'package.json')
    if (existsSync(arquivo)) return JSON.parse(readFileSync(arquivo, 'utf8')).version
    if (pasta === path.dirname(pasta)) return undefined
  }
}

/** "src/" quando as páginas ficam dentro de src, ou "" quando ficam na raiz. */
export function lerBase(raiz) {
  const base = ['src/', ''].find((opcao) => ['app', 'pages'].some((pasta) => existsSync(path.join(raiz, opcao, pasta))))
  if (base === undefined) throw new ErroDaCli('Não encontrei a pasta app nem a pages, na raiz ou dentro de src. Nada foi alterado.')
  return base
}

/** O arquivo CSS do projeto que importa o Tailwind. */
export function acharCss(raiz, base) {
  const comuns = ['app/globals.css', 'styles/globals.css', 'app/global.css', 'styles/global.css'].map((arquivo) => base + arquivo)
  const achado = [...comuns, ...listarCss(raiz)].find((arquivo) => {
    const caminho = path.join(raiz, arquivo)
    return existsSync(caminho) && importaTailwind(readFileSync(caminho, 'utf8'))
  })
  if (!achado) {
    throw new ErroDaCli(`Não encontrei um CSS com @import 'tailwindcss'. Se ele existe em outro lugar, indique com --css <arquivo>. Nada foi alterado.`)
  }
  return achado
}

function listarCss(raiz) {
  const achados = []
  const fila = ['']
  while (fila.length > 0) {
    const pasta = fila.shift()
    for (const item of readdirSync(path.join(raiz, pasta), { withFileTypes: true })) {
      if (item.name === 'node_modules' || item.name.startsWith('.')) continue
      const caminho = path.posix.join(pasta, item.name)
      if (item.isDirectory()) fila.push(caminho)
      else if (item.name.endsWith('.css')) achados.push(caminho)
    }
  }
  return achados
}

const travas = {
  'package-lock.json': 'npm',
  'npm-shrinkwrap.json': 'npm',
  'pnpm-lock.yaml': 'pnpm',
  'yarn.lock': 'yarn',
  'bun.lock': 'bun',
  'bun.lockb': 'bun',
}

/** Descobre o gerenciador pelo arquivo de trava mais próximo, pelo package.json ou por quem chamou a CLI. */
export function acharGerenciador(raiz, agente = process.env.npm_config_user_agent) {
  for (let pasta = raiz; ; pasta = path.dirname(pasta)) {
    const trava = Object.keys(travas).find((arquivo) => existsSync(path.join(pasta, arquivo)))
    if (trava) return travas[trava]
    const pacote = path.join(pasta, 'package.json')
    if (existsSync(pacote)) {
      const declarado = JSON.parse(readFileSync(pacote, 'utf8')).packageManager?.split('@')[0]
      if (Object.values(travas).includes(declarado)) return declarado
    }
    if (pasta === path.dirname(pasta)) break
  }
  const chamador = agente?.split('/')[0]
  return Object.values(travas).includes(chamador) ? chamador : 'npm'
}
