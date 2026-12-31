import path from 'node:path'
import { ErroDaCli } from './erro.js'
import { caminhoSeguro } from './gravacao.js'
import { lerFonte } from './registro.js'
import { comoImportar, lerAtalhos } from './tsconfig.js'

// Pasta do registro, campo do quilhakit.json e como o código-fonte importa dela.
const origens = [
  { pasta: 'ui', campo: 'components', importacao: '@/components/ui/' },
  { pasta: 'hooks', campo: 'hooks', importacao: '@/hooks/' },
  { pasta: 'lib', campo: 'lib', importacao: '@/lib/' },
]

/** Troca as importações do registro pelas do projeto. */
export function ajustarImportacoes(codigo, { raiz, config, atalhos, caminho }) {
  return codigo.replace(/(\bfrom\s*|\bimport\s*\(?\s*)(['"])(@\/[^'"]+)\2/g, (trecho, antes, aspas, importacao) => {
    const origem = origens.find((opcao) => importacao.startsWith(opcao.importacao))
    if (!origem) return trecho
    const alvo = path.join(raiz, config[origem.campo], importacao.slice(origem.importacao.length))
    return `${antes}${aspas}${comoImportar(atalhos, alvo, caminho)}${aspas}`
  })
}

/** Os arquivos dos itens, já com o destino conferido e as importações ajustadas ao projeto. */
export function montarArquivos(raiz, config, itens, ler = lerFonte) {
  const atalhos = lerAtalhos(raiz)
  return [...new Set(itens.flatMap((item) => item.files))].map((arquivo) => {
    const [pasta, ...resto] = arquivo.split('/')
    const origem = origens.find((opcao) => opcao.pasta === pasta)
    if (!origem) throw new ErroDaCli(`O registry.json tem um arquivo em uma pasta desconhecida: ${arquivo}. Isso é um defeito do pacote.`)
    const destino = caminhoSeguro(raiz, config[origem.campo], `O caminho "${origem.campo}"`)
    const caminho = caminhoSeguro(destino, resto.join('/'), `O arquivo ${arquivo}`)
    const conteudo = ajustarImportacoes(ler(arquivo), { raiz, config, atalhos, caminho })
    return { nome: path.relative(raiz, caminho).split(path.sep).join('/'), caminho, conteudo }
  })
}
