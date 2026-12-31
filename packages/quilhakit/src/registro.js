import { readFileSync } from 'node:fs'
import { ErroDaCli } from './erro.js'

const pacote = new URL('../', import.meta.url)
const ler = (arquivo) => readFileSync(new URL(arquivo, pacote), 'utf8')

export const { version: versao } = JSON.parse(ler('package.json'))
export const lerRegistro = () => JSON.parse(ler('registry.json'))
export const lerCatalogo = () => JSON.parse(ler('catalog.json'))
export const lerGuia = () => ler('guide.md')
export const lerFonte = (arquivo) => ler(`registry/${arquivo}`)

/** Os itens pedidos e tudo de que eles precisam, cada um uma vez só, mesmo que haja ciclo. */
export function resolverItens(registro, nomes) {
  const porNome = new Map(registro.items.map((item) => [item.name, item]))
  const desconhecidos = nomes.filter((nome) => !porNome.has(nome))
  if (desconhecidos.length > 0) {
    const proximos = desconhecidos.flatMap((nome) => parecidos(nome, [...porNome.keys()]))
    const sugestao = proximos.length > 0 ? ` Você quis dizer ${[...new Set(proximos)].join(', ')}?` : ''
    throw new ErroDaCli(`Não existe: ${desconhecidos.join(', ')}.${sugestao} Veja todos com: npx quilhakit list`)
  }

  const escolhidos = new Set()
  const fila = [...nomes]
  while (fila.length > 0) {
    const nome = fila.shift()
    if (escolhidos.has(nome)) continue
    if (!porNome.has(nome)) throw new ErroDaCli(`O registry.json cita "${nome}", que não existe. Isso é um defeito do pacote.`)
    escolhidos.add(nome)
    fila.push(...porNome.get(nome).registryDependencies)
  }
  return [...escolhidos].map((nome) => porNome.get(nome))
}

function parecidos(nome, nomes) {
  const limpar = (texto) => texto.toLowerCase().replace(/[^a-z]/g, '')
  const alvo = limpar(nome)
  if (alvo.length < 3) return []
  return nomes.filter((outro) => {
    const candidato = limpar(outro)
    return candidato.includes(alvo) || alvo.includes(candidato) || distancia(candidato, alvo) <= 2
  })
}

/** Quantas letras é preciso trocar, tirar ou pôr para um texto virar o outro. */
function distancia(a, b) {
  let anterior = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const atual = [i]
    for (let j = 1; j <= b.length; j++) {
      atual[j] = Math.min(anterior[j] + 1, atual[j - 1] + 1, anterior[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    }
    anterior = atual
  }
  return anterior[b.length]
}
