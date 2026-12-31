import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { itensPorNome } from './componentes'

const pastaDoRegistro = path.join(process.cwd(), 'packages/quilhakit/registry')
const pastaDeExemplos = path.join(process.cwd(), 'src/catalogo/exemplos')

export interface Arquivo {
  /** Caminho dentro do registro, como ui/button.tsx */
  nome: string
  codigo: string
}

export function lerExemplo(slug: string, arquivo: string) {
  return readFile(path.join(pastaDeExemplos, slug, `${arquivo}.tsx`), 'utf8')
}

export function lerTema() {
  return readFile(path.join(pastaDoRegistro, 'styles/theme.css'), 'utf8')
}

/** O arquivo do componente e todos os outros de que ele precisa, na ordem do registro. */
export function lerComponente(slug: string): Promise<Arquivo[]> {
  const nomes = new Set([slug])
  for (const nome of nomes) for (const dependencia of itensPorNome.get(nome)!.registryDependencies) nomes.add(dependencia)
  const arquivos = [...nomes].flatMap((nome) => itensPorNome.get(nome)!.files)
  return Promise.all(arquivos.map(async (nome) => ({ nome, codigo: await readFile(path.join(pastaDoRegistro, nome), 'utf8') })))
}
