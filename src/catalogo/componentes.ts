import registro from '../../packages/quilhakit/registry.json'
import exemplos from './exemplos.json'

/*
 * Menu "Componentes". O nome, a categoria e a descrição vêm do registry.json do pacote.
 * Os exemplos de cada componente estão listados em exemplos.json.
 */
export interface Exemplo {
  /** Nome do arquivo em `exemplos/<slug>/`, sem extensão */
  arquivo: string
  titulo: string
  /** Altura mínima da área de demonstração, em px */
  altura?: number
}

export interface Componente {
  /** Nome no registro. Também é o endereço da página */
  slug: string
  nome: string
  descricao: string
  aviso?: string
  exemplos: Exemplo[]
}

export interface Item {
  name: string
  type: string
  title: string
  category?: string
  description: string
  dependencies: string[]
  registryDependencies: string[]
  files: string[]
  note?: string
}

const itens: Item[] = registro.items
const exemplosPorNome: Record<string, Exemplo[]> = exemplos

export const itensPorNome = new Map(itens.map((item) => [item.name, item]))

const doMenu = itens.filter((item) => item.type === 'component')

export const categorias = [...new Set(doMenu.map((item) => item.category!))].map((nome) => ({
  nome,
  componentes: doMenu
    .filter((item) => item.category === nome)
    .map(
      (item): Componente => ({
        slug: item.name,
        nome: item.title,
        descricao: item.description,
        aviso: item.note,
        exemplos: exemplosPorNome[item.name] ?? [],
      }),
    ),
}))

export const componentes = categorias.flatMap((categoria) => categoria.componentes)
