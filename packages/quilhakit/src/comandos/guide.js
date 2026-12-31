import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { lerConfig, nomeDaConfig } from '../config.js'
import { ErroDaCli } from '../erro.js'
import { caminhoSeguro } from '../gravacao.js'
import { ajustarImportacoes } from '../itens.js'
import { lerGuia } from '../registro.js'
import { lerAtalhos } from '../tsconfig.js'

const inicio = '<!-- quilhakit: início -->'
const fim = '<!-- quilhakit: fim -->'

const regras = (config, importacao) => `${inicio}
## Componentes de interface: quilhakit

Os componentes ficam em \`${config.components}\` e são código deste projeto, copiado pela CLI do quilhakit. Não existe pacote para importar de \`node_modules\`.

- Antes de criar um componente de interface, veja se já existe: \`npx quilhakit@latest list\`.
- Antes de usar um componente, leia as propriedades e os exemplos: \`npx quilhakit@latest info <nome>\`. Não invente propriedades.
- Para trazer um que falta: \`npx quilhakit@latest add <nome>\`. Não use \`--overwrite\` sem a pessoa pedir, porque ele apaga as mudanças feitas nos arquivos.
- Importe de cada arquivo: \`${importacao}\`.
- Cores e medidas: use as propriedades do componente (\`background\`, \`radius\`, \`height\`). Elas vencem o \`className\`, que serve para margem e posição.
- Para mudar as cores no projeto inteiro, mude as variáveis \`--ui-*\` em \`${config.css}\`. Não escreva cores fixas quando houver uma variável.
- Para mudar o padrão de um componente, edite o arquivo dele.
${fim}`

export function guide({ raiz, nomes, opcoes }) {
  if (!opcoes.write) {
    if (nomes.length > 0) throw new ErroDaCli('Para gravar as regras em um arquivo, use: npx quilhakit guide --write <arquivo>')
    console.log(lerGuia().trimEnd())
    return
  }

  const nome = nomes[0] ?? 'AGENTS.md'
  if (!/\.mdc?$/.test(nome)) throw new ErroDaCli(`O arquivo precisa terminar em .md ou .mdc: ${nome}`)
  const config = lerConfig(raiz)
  if (!config) throw new ErroDaCli(`Falta o ${nomeDaConfig}. Rode antes: npx quilhakit@latest init`)
  const arquivo = caminhoSeguro(raiz, nome, 'O arquivo do guia')
  if (!existsSync(path.dirname(arquivo))) throw new ErroDaCli(`A pasta de ${nome} não existe.`)

  const contexto = { raiz, config, atalhos: lerAtalhos(raiz), caminho: `${raiz}/app/page.tsx` }
  const bloco = regras(config, ajustarImportacoes(`import { Button } from '@/components/ui/button'`, contexto))
  const atual = existsSync(arquivo) ? readFileSync(arquivo, 'utf8') : ''
  const de = atual.indexOf(inicio)
  const ate = atual.indexOf(fim)
  if (de >= 0 !== ate >= 0 || ate < de) throw new ErroDaCli(`As marcas do quilhakit em ${nome} estão incompletas. Apague o bloco inteiro e repita.`)
  const texto = de >= 0 ? atual.slice(0, de) + bloco + atual.slice(ate + fim.length) : `${atual.trimEnd()}${atual.trim() ? '\n\n' : ''}${bloco}\n`
  writeFileSync(arquivo, texto)
  console.log(`Regras do quilhakit ${de >= 0 ? 'atualizadas' : 'gravadas'} em ${nome}. O resto do arquivo não mudou.`)

  const claude = path.join(raiz, 'CLAUDE.md')
  if (nome === 'AGENTS.md' && existsSync(claude) && !readFileSync(claude, 'utf8').includes('@AGENTS.md')) {
    console.log('O projeto também tem um CLAUDE.md. Para o Claude Code ler estas regras, acrescente nele a linha: @AGENTS.md')
  }
}
