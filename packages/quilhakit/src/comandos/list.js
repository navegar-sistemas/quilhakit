import { lerRegistro } from '../registro.js'

export function list({ opcoes }) {
  const componentes = lerRegistro().items.filter((item) => item.type === 'component')
  if (opcoes.json) {
    console.log(JSON.stringify(componentes, null, 2))
    return
  }
  const largura = Math.max(...componentes.map((item) => item.name.length)) + 2
  for (const categoria of new Set(componentes.map((item) => item.category))) {
    const itens = componentes.filter((item) => item.category === categoria)
    console.log(`${categoria}\n${itens.map((item) => `  ${item.name.padEnd(largura)}${item.description}`).join('\n')}\n`)
  }
  console.log(`${componentes.length} componentes. Para copiar: npx quilhakit@latest add <nome>. Para ver as propriedades: npx quilhakit@latest info <nome>`)
}
