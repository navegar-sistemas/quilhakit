import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { lerConfig, nomeDaConfig, validarConfig } from '../config.js'
import { importaTailwind, inserirTema } from '../css.js'
import { ErroDaCli } from '../erro.js'
import { caminhoSeguro, gravar, planejar, relatar } from '../gravacao.js'
import { instalar, pacotesQueFaltam } from '../instalacao.js'
import { montarArquivos } from '../itens.js'
import { acharCss, lerBase, verificarCompatibilidade } from '../projeto.js'
import { lerFonte, lerRegistro, resolverItens } from '../registro.js'

/** A pasta components/ui, ou components/quilhakit se lá já houver componentes com os mesmos nomes. */
function escolherPasta(raiz, base, registro) {
  const padrao = `${base}components/ui`
  const pasta = path.join(raiz, padrao)
  if (!existsSync(pasta)) return padrao
  const nossos = registro.items.flatMap((item) => item.files).map((arquivo) => path.basename(arquivo))
  return readdirSync(pasta).some((arquivo) => nossos.includes(arquivo.toLowerCase())) ? `${base}components/quilhakit` : padrao
}

export function init({ raiz, opcoes }) {
  verificarCompatibilidade(raiz)
  const registro = lerRegistro()
  const existente = lerConfig(raiz)
  const novo = !existente || opcoes.css !== undefined || opcoes.components !== undefined
  if (existente && novo && !opcoes.overwrite) {
    throw new ErroDaCli(`O projeto já tem um ${nomeDaConfig}. Edite o arquivo, ou repita com --overwrite para trocar os caminhos. Nada foi alterado.`)
  }

  let config = existente
  if (novo) {
    const base = lerBase(raiz)
    config = validarConfig(raiz, {
      components: opcoes.components ?? existente?.components ?? escolherPasta(raiz, base, registro),
      hooks: existente?.hooks ?? `${base}hooks`,
      lib: existente?.lib ?? `${base}lib`,
      css: opcoes.css ?? existente?.css ?? acharCss(raiz, base),
    })
  }

  const css = caminhoSeguro(raiz, config.css, 'O CSS global')
  if (!existsSync(css)) throw new ErroDaCli(`Não encontrei o CSS global em ${config.css}. Nada foi alterado.`)
  const cssAtual = readFileSync(css, 'utf8')
  if (!importaTailwind(cssAtual)) throw new ErroDaCli(`O arquivo ${config.css} não tem @import 'tailwindcss'. Nada foi alterado.`)
  const tema = inserirTema(cssAtual, lerFonte(registro.theme), opcoes.overwrite)

  const itens = resolverItens(registro, registro.base)
  const plano = [
    ...(novo ? planejar([{ nome: nomeDaConfig, caminho: path.join(raiz, nomeDaConfig), conteudo: `${JSON.stringify(config, null, 2)}\n` }], true) : []),
    ...planejar(montarArquivos(raiz, config, itens), opcoes.overwrite),
  ]

  instalar(raiz, pacotesQueFaltam(raiz, itens))
  gravar([...plano, { caminho: css, conteudo: tema.css, situacao: tema.situacao === 'criado' ? 'substituido' : tema.situacao }])

  relatar(plano)
  console.log(
    {
      criado: `Tema acrescentado a ${config.css}. O resto do arquivo não mudou.`,
      substituido: `Tema trocado pelo original em ${config.css}.`,
      mantido: `Tema mantido em ${config.css}, com as suas mudanças.`,
      igual: `O tema já estava em ${config.css}.`,
    }[tema.situacao],
  )
  if (!existente && !opcoes.components && config.components.endsWith('/quilhakit')) {
    console.log(`\nA pasta components/ui já tem componentes com os mesmos nomes. Os do quilhakit vão para ${config.components}.`)
  }
  console.log(`\nPronto. Próximo passo: npx quilhakit@latest add button`)
  if (tema.situacao === 'criado') console.log('As cores foram feitas para fundo escuro. Para usar o mesmo fundo, coloque background: var(--ui-bg) no body.')
}
