import ts from 'typescript'

/**
 * @typedef {{ nome: string, tipo: string, padrao?: string, obrigatoria: boolean, descricao: string }} Propriedade
 * @typedef {{ nome: string, propriedades: Propriedade[], nativo?: string }} Tabela `nome` é o do tipo, como ButtonProps. `nativo` é o elemento HTML cujos atributos também são aceitos
 */

/** Descrição das propriedades que aparecem em vários componentes e não têm comentário próprio. */
export const descricaoComum = /** @type {Record<string, string>} */ ({
  className: 'Classes extras, para margem e posição',
  disabled: 'Impede o uso',
  icon: 'Nome de um ícone ou qualquer elemento',
  align: 'Alinhamento do conteúdo',
  value: 'Valor mostrado',
})

/** @param {string} codigo */
const abrir = (codigo) => ts.createSourceFile('componente.tsx', codigo, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)

/** @param {ts.HasModifiers} no */
const exportado = (no) => Boolean(no.modifiers?.some((item) => item.kind === ts.SyntaxKind.ExportKeyword))

/**
 * Monta as tabelas de propriedades a partir das interfaces, dos comentários e dos valores padrão do próprio código.
 * @param {string} codigo
 * @returns {Tabela[]}
 */
export function lerPropriedades(codigo) {
  const fonte = abrir(codigo)
  /** @type {Map<string, Map<string, string>>} */
  const padroes = new Map()
  /** @type {Tabela[]} */
  const tabelas = []

  fonte.forEachChild((no) => {
    if (!ts.isFunctionDeclaration(no)) return
    const parametro = no.parameters[0]
    const tipo = parametro?.type
    if (!parametro || !tipo || !ts.isTypeReferenceNode(tipo) || !ts.isObjectBindingPattern(parametro.name)) return
    const valores = new Map()
    for (const item of parametro.name.elements) {
      if (item.initializer) valores.set((item.propertyName ?? item.name).getText(), item.initializer.getText())
    }
    padroes.set(tipo.typeName.getText(), valores)
  })

  fonte.forEachChild((no) => {
    if (!ts.isInterfaceDeclaration(no) || !exportado(no)) return
    const nome = no.name.text
    const propriedades = no.members.filter(ts.isPropertySignature).map((membro) => {
      const comentario = ts.getJSDocCommentsAndTags(membro).find(ts.isJSDoc)
      const etiqueta = comentario?.tags?.find((item) => item.tagName.text === 'default')
      const texto = (/** @type {Parameters<typeof ts.getTextOfJSDocComment>[0]} */ valor) => (ts.getTextOfJSDocComment(valor) ?? '').trim()
      const chave = membro.name.getText()
      return {
        nome: chave,
        tipo: membro.type?.getText().replace(/\s+/g, ' ') ?? '',
        padrao: etiqueta ? texto(etiqueta.comment) : padroes.get(nome)?.get(chave)?.replace(/\s+/g, ' '),
        obrigatoria: !membro.questionToken,
        descricao: texto(comentario?.comment),
      }
    })
    const nativo = no.heritageClauses?.[0]?.getText().match(/ComponentPropsWithoutRef<'(\w+)'>/)?.[1]
    tabelas.push({ nome, propriedades, nativo })
  })

  // Primeiro as propriedades dos componentes, depois os formatos que elas usam.
  return tabelas.sort((a, b) => Number(b.nome.endsWith('Props')) - Number(a.nome.endsWith('Props')))
}

/**
 * Os nomes que uma página importa: os componentes e a função com o nome do arquivo, como `toast`.
 * @param {string} codigo
 * @param {string} arquivo
 */
export function lerExportacoes(codigo, arquivo) {
  /** @type {string[]} */
  const nomes = []
  abrir(codigo).forEachChild((no) => {
    if (ts.isFunctionDeclaration(no) && exportado(no) && no.name && (/^[A-Z]/.test(no.name.text) || no.name.text === arquivo)) nomes.push(no.name.text)
  })
  return nomes
}

/**
 * As chaves de um objeto exportado, como os nomes dos ícones.
 * @param {string} codigo
 * @param {string} constante
 */
export function lerChaves(codigo, constante) {
  /** @type {string[]} */
  const chaves = []
  abrir(codigo).forEachChild((no) => {
    if (!ts.isVariableStatement(no)) return
    for (const { name, initializer } of no.declarationList.declarations) {
      const valor = initializer && (ts.isAsExpression(initializer) || ts.isSatisfiesExpression(initializer)) ? initializer.expression : initializer
      if (name.getText() !== constante || !valor || !ts.isObjectLiteralExpression(valor)) continue
      for (const item of valor.properties) if (item.name) chaves.push(item.name.getText().replace(/^['"]|['"]$/g, ''))
    }
  })
  return chaves
}

/**
 * Os tipos exportados com `type`, como BadgeTone, que as propriedades usam.
 * @param {string} codigo
 */
export function lerTipos(codigo) {
  /** @type {{ nome: string, tipo: string }[]} */
  const tipos = []
  abrir(codigo).forEachChild((no) => {
    if (ts.isTypeAliasDeclaration(no) && exportado(no)) tipos.push({ nome: no.name.text, tipo: no.type.getText().replace(/\s+/g, ' ') })
  })
  return tipos
}

/**
 * Tudo o que um arquivo importa, inclusive com `import()`.
 * @param {string} codigo
 */
export const lerImportacoes = (codigo) => ts.preProcessFile(codigo, true, true).importedFiles.map((item) => item.fileName)
