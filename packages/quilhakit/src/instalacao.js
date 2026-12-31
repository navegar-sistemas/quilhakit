import { spawnSync } from 'node:child_process'
import { ErroDaCli } from './erro.js'
import { acharGerenciador, dependenciasDe, lerPacote } from './projeto.js'

const nomeValido = /^(?:@[a-z0-9][\w.-]*\/)?[a-z0-9][\w.-]*(?:@[\w.^~-]+)?$/i
const semVersao = (pacote) => pacote.replace(/(?!^)@.*$/, '')

/** Os pacotes npm que os itens usam e o projeto ainda não tem. */
export function pacotesQueFaltam(raiz, itens) {
  const declaradas = dependenciasDe(lerPacote(raiz))
  const pacotes = [...new Set(itens.flatMap((item) => item.dependencies))]
  const invalidos = pacotes.filter((pacote) => !nomeValido.test(pacote))
  if (invalidos.length > 0) throw new ErroDaCli(`O registry.json tem um nome de pacote inválido: ${invalidos.join(', ')}.`)
  return pacotes.filter((pacote) => !declaradas[semVersao(pacote)])
}

/** Instala com o gerenciador do projeto. Roda antes da cópia: se falhar, nenhum arquivo é gravado. */
export function instalar(raiz, pacotes, executar = spawnSync) {
  if (pacotes.length === 0) return
  const gerenciador = acharGerenciador(raiz)
  const argumentos = [gerenciador === 'npm' ? 'install' : 'add', ...pacotes]
  console.log(`Instalando com ${gerenciador}: ${pacotes.join(', ')}`)
  const { status, error } = executar(gerenciador, argumentos, { cwd: raiz, stdio: 'inherit', shell: process.platform === 'win32' })
  if (error || status !== 0) {
    throw new ErroDaCli(`A instalação falhou. Nenhum componente foi copiado. Tente à mão: ${gerenciador} ${argumentos.join(' ')}`)
  }
}
