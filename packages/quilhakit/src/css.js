import { ErroDaCli } from './erro.js'

const inicio = '/* quilhakit: início do tema. Mude os valores à vontade */'
const fim = '/* quilhakit: fim do tema */'

/** As instruções @import de um CSS e onde cada uma termina. Ignora comentários, textos e blocos. */
function importacoes(css) {
  const achadas = []
  let comeco = 0
  let nivel = 0
  const partes = /\/\*[\s\S]*?(?:\*\/|$)|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|url\([^)]*\)|[{};]/g
  for (const { 0: parte, index } of css.matchAll(partes)) {
    if (parte.startsWith('/*')) {
      if (css.slice(comeco, index).trim() === '') comeco = index + parte.length
    } else if (parte === '{') {
      nivel++
    } else if (parte === '}' || (parte === ';' && nivel === 0)) {
      if (parte === '}') nivel = Math.max(0, nivel - 1)
      if (nivel > 0) continue
      const instrucao = css.slice(comeco, index).trim()
      if (parte === ';' && instrucao.startsWith('@import')) achadas.push({ instrucao, fim: index + 1 })
      comeco = index + 1
    }
  }
  return achadas
}

export const importaTailwind = (css) => importacoes(css).some(({ instrucao }) => /^@import\s+(?:url\()?\s*["']?tailwindcss/.test(instrucao))

const montarBloco = (tema) => `${inicio}\n${tema.replace(/^\s*\/\*[\s\S]*?\*\/\s*/, '').trim()}\n${fim}`

/**
 * Coloca o tema logo depois das importações, para que as regras do projeto continuem valendo por cima dele.
 * Se o tema já estiver lá, só mexe nele quando `trocar` for verdadeiro.
 */
export function inserirTema(css, tema, trocar) {
  const quebra = css.includes('\r\n') ? '\r\n' : '\n'
  const bloco = montarBloco(tema).replaceAll('\n', quebra)
  const de = css.indexOf(inicio)
  const ate = css.indexOf(fim)
  if (de >= 0 || ate >= 0) {
    if (de < 0 || ate < de || css.indexOf(inicio, de + 1) >= 0 || css.indexOf(fim, ate + 1) >= 0) {
      throw new ErroDaCli('As marcas do tema do quilhakit no CSS global estão incompletas ou repetidas. Apague o bloco inteiro e rode init de novo.')
    }
    const atual = css.slice(de, ate + fim.length)
    if (atual === bloco) return { css, situacao: 'igual' }
    if (!trocar) return { css, situacao: 'mantido' }
    return { css: css.slice(0, de) + bloco + css.slice(ate + fim.length), situacao: 'substituido' }
  }

  const posicao = importacoes(css).at(-1)?.fim ?? 0
  const antes = css.slice(0, posicao)
  const depois = css.slice(posicao).replace(/^[ \t]*(\r?\n)*/, '')
  const separador = quebra + quebra
  return { css: (antes ? antes + separador : '') + bloco + (depois ? separador + depois : quebra), situacao: 'criado' }
}
