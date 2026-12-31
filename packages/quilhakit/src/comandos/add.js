import { lerConfig, nomeDaConfig } from '../config.js'
import { ErroDaCli } from '../erro.js'
import { gravar, planejar, relatar } from '../gravacao.js'
import { instalar, pacotesQueFaltam } from '../instalacao.js'
import { ajustarImportacoes, montarArquivos } from '../itens.js'
import { lerPacote } from '../projeto.js'
import { lerRegistro, resolverItens } from '../registro.js'
import { lerAtalhos } from '../tsconfig.js'

export function add({ raiz, nomes, opcoes }) {
  if (opcoes.all && nomes.length > 0) throw new ErroDaCli('Use --all ou os nomes dos componentes, não os dois.')
  if (!opcoes.all && nomes.length === 0) throw new ErroDaCli('Diga quais componentes copiar, como em: npx quilhakit add button tabs. Ou use --all.')
  lerPacote(raiz)
  const registro = lerRegistro()
  const pedidos = opcoes.all ? registro.items.map((item) => item.name) : nomes.map((nome) => nome.toLowerCase())
  const itens = resolverItens(registro, pedidos)
  const config = lerConfig(raiz)
  if (!config) throw new ErroDaCli(`Falta o ${nomeDaConfig}. Rode antes: npx quilhakit@latest init`)

  const plano = planejar(montarArquivos(raiz, config, itens), opcoes.overwrite)
  instalar(raiz, pacotesQueFaltam(raiz, itens))
  gravar(plano)

  relatar(plano)
  if (plano.some((item) => item.situacao === 'mantido')) console.log('\nPara trocar os mantidos pela versão do pacote, repita com --overwrite. Suas mudanças neles serão perdidas.')
  const contexto = { raiz, config, atalhos: lerAtalhos(raiz), caminho: `${raiz}/app/layout.tsx` }
  for (const { note } of itens) if (note) console.log(`\n${ajustarImportacoes(note, contexto)}`)
}
