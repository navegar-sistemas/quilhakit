/**
 * Confere se o registry.json combina com os arquivos dos componentes.
 *
 *   npm run validar
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { lerImportacoes } from './propriedades.mjs'

const raizDoRepositorio = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')

// Pacotes que o init exige do projeto. Não entram em "dependencies".
const doProjeto = ['react', 'react-dom', 'next']
const pastas = { component: 'ui', hook: 'hooks', lib: 'lib' }
const nomeDoPacote = (importacao) => importacao.split('/').slice(0, importacao.startsWith('@') ? 2 : 1).join('/')
const nomeSemVersao = (pacote) => pacote.replace(/(?!^)@.*$/, '')

/** Devolve a lista de problemas. Vazia quer dizer que está tudo certo. */
export function validarRegistro(raiz = raizDoRepositorio) {
  const problemas = []
  const pacote = path.join(raiz, 'packages/quilhakit')
  const pastaDoRegistro = path.join(pacote, 'registry')
  const pastaDeExemplos = path.join(raiz, 'src/catalogo/exemplos')
  const registro = JSON.parse(readFileSync(path.join(pacote, 'registry.json'), 'utf8'))
  const exemplos = JSON.parse(readFileSync(path.join(raiz, 'src/catalogo/exemplos.json'), 'utf8'))
  const nomes = registro.items.map((item) => item.name)
  const donos = new Map(registro.items.flatMap((item) => (item.files ?? []).map((arquivo) => [arquivo.replace(/\.tsx?$/, ''), item.name])))

  for (const nome of nomes.filter((item, i) => nomes.indexOf(item) !== i)) problemas.push(`${nome}: aparece mais de uma vez`)
  for (const nome of registro.base) if (!nomes.includes(nome)) problemas.push(`base: "${nome}" não existe`)
  if (!existsSync(path.join(pastaDoRegistro, registro.theme))) problemas.push(`theme: falta o arquivo registry/${registro.theme}`)

  for (const item of registro.items) {
    const avisar = (texto) => problemas.push(`${item.name}: ${texto}`)
    if (!/^[a-z][a-z0-9-]*$/.test(item.name)) avisar('o nome só pode ter letras minúsculas, números e hífen')
    if (!pastas[item.type]) avisar(`tipo desconhecido "${item.type}"`)
    for (const campo of item.type === 'component' ? ['title', 'category', 'description'] : ['title', 'description']) {
      if (typeof item[campo] !== 'string' || !item[campo]) avisar(`falta "${campo}"`)
    }
    const incompletos = ['dependencies', 'registryDependencies', 'files'].filter((campo) => !Array.isArray(item[campo]))
    if (incompletos.length > 0) {
      avisar(`faltam as listas ${incompletos.join(', ')}`)
      continue
    }
    if (item.files.length === 0) avisar('não tem nenhum arquivo')
    for (const nome of item.registryDependencies) if (!nomes.includes(nome)) avisar(`depende de "${nome}", que não existe`)

    const pacotes = new Set()
    const itens = new Set()
    for (const arquivo of item.files) {
      if (!new RegExp(`^${pastas[item.type]}/[a-z0-9-]+\\.tsx?$`).test(arquivo)) avisar(`o arquivo "${arquivo}" deveria estar em ${pastas[item.type]}/`)
      const caminho = path.join(pastaDoRegistro, arquivo)
      if (!existsSync(caminho)) {
        avisar(`falta o arquivo registry/${arquivo}`)
        continue
      }
      for (const importacao of lerImportacoes(readFileSync(caminho, 'utf8'))) {
        const interno = importacao.match(/^@\/(components\/ui|hooks|lib)\/(.+)$/)
        if (interno) {
          const dono = donos.get(`${interno[1] === 'components/ui' ? 'ui' : interno[1]}/${interno[2]}`)
          if (!dono) avisar(`${arquivo} importa "${importacao}", que não está no registro`)
          else if (dono !== item.name) itens.add(dono)
        } else if (importacao.startsWith('.') || importacao.startsWith('@/')) {
          avisar(`${arquivo} importa "${importacao}". Use @/components/ui, @/hooks ou @/lib`)
        } else if (!doProjeto.includes(nomeDoPacote(importacao))) {
          pacotes.add(nomeDoPacote(importacao))
        }
      }
    }
    const declarados = item.dependencies.map(nomeSemVersao)
    for (const nome of itens) if (!item.registryDependencies.includes(nome)) avisar(`usa "${nome}", mas não está em registryDependencies`)
    for (const nome of item.registryDependencies) if (nomes.includes(nome) && !itens.has(nome)) avisar(`"${nome}" está em registryDependencies, mas não é usado`)
    for (const nome of pacotes) if (!declarados.includes(nome)) avisar(`usa o pacote "${nome}", mas não está em dependencies`)
    for (const nome of declarados) if (!pacotes.has(nome)) avisar(`"${nome}" está em dependencies, mas não é usado`)

    if (item.type === 'component') {
      if (!exemplos[item.name]?.length) avisar('não tem exemplos em src/catalogo/exemplos.json')
      for (const { arquivo } of exemplos[item.name] ?? []) {
        if (!existsSync(path.join(pastaDeExemplos, item.name, `${arquivo}.tsx`))) avisar(`falta o exemplo src/catalogo/exemplos/${item.name}/${arquivo}.tsx`)
      }
    }
  }

  for (const pasta of Object.values(pastas)) {
    for (const arquivo of readdirSync(path.join(pastaDoRegistro, pasta))) {
      if (!donos.has(`${pasta}/${arquivo.replace(/\.tsx?$/, '')}`)) problemas.push(`registry/${pasta}/${arquivo} não está no registry.json`)
    }
  }
  for (const nome of Object.keys(exemplos)) if (!nomes.includes(nome)) problemas.push(`exemplos.json: "${nome}" não está no registry.json`)
  return problemas
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const problemas = validarRegistro()
  if (problemas.length > 0) {
    console.error(`O registro tem ${problemas.length} ${problemas.length === 1 ? 'problema' : 'problemas'}:\n${problemas.map((texto) => `  - ${texto}`).join('\n')}`)
    process.exit(1)
  }
  console.log('Registro válido.')
}
