import assert from 'node:assert/strict'
import { mkdirSync, symlinkSync } from 'node:fs'
import path from 'node:path'
import { describe, it } from 'node:test'
import { lerCatalogo, lerFonte, lerRegistro, versao } from '../src/registro.js'
import { criarProjeto } from './apoio/projeto.js'

const registro = lerRegistro()
const ok = (resultado) => (assert.equal(resultado.status, 0, resultado.erro), resultado)
const falha = (resultado, mensagem) => {
  assert.equal(resultado.status, 1)
  assert.match(resultado.erro, mensagem)
}

describe('init', () => {
  for (const src of [true, false]) {
    it(`prepara um projeto ${src ? 'com' : 'sem'} a pasta src`, (t) => {
      const projeto = criarProjeto(t, { src })
      const base = src ? 'src/' : ''
      ok(projeto.rodar('init'))
      assert.deepEqual(JSON.parse(projeto.ler('quilhakit.json')), {
        components: `${base}components/ui`,
        hooks: `${base}hooks`,
        lib: `${base}lib`,
        css: `${base}app/globals.css`,
      })
      assert.ok(projeto.existe(`${base}lib/ui-utils.ts`))
      const css = projeto.ler(`${base}app/globals.css`)
      assert.ok(css.startsWith('@import "tailwindcss";\n\n/* quilhakit'))
      assert.ok(css.endsWith('\n\nbody {\n  color: red;\n}\n'))
      assert.ok(css.includes('--ui-accent: #ffb84d;'))
    })
  }

  it('pode rodar várias vezes sem mudar nada', (t) => {
    const projeto = criarProjeto(t)
    ok(projeto.rodar('init'))
    projeto.escrever('src/app/globals.css', projeto.ler('src/app/globals.css').replace('#ffb84d', '#7c5cff'))
    const antes = ['quilhakit.json', 'src/app/globals.css', 'src/lib/ui-utils.ts'].map(projeto.ler)
    const { saida } = ok(projeto.rodar('init'))
    assert.match(saida, /Tema mantido/)
    assert.deepEqual(['quilhakit.json', 'src/app/globals.css', 'src/lib/ui-utils.ts'].map(projeto.ler), antes)
  })

  it('lista tudo o que falta e não grava nada', (t) => {
    const projeto = criarProjeto(t, { pacote: { dependencies: { next: '14.2.0', react: '^18.3.0' }, devDependencies: { tailwindcss: '^3.4.0' } } })
    const resultado = projeto.rodar('init')
    falha(resultado, /Next\.js está na versão 14/)
    for (const texto of [/React está na versão/, /TypeScript não está/, /Tailwind CSS está na versão/]) assert.match(resultado.erro, texto)
    assert.ok(!projeto.existe('quilhakit.json') && !projeto.existe('src/lib'))
  })

  it('para sem um CSS que importe o Tailwind', (t) => {
    const projeto = criarProjeto(t)
    projeto.escrever('src/app/globals.css', 'body {}\n')
    falha(projeto.rodar('init'), /Não encontrei um CSS/)
    projeto.escrever('src/estilo/tudo.css', "@import 'tailwindcss';\n")
    ok(projeto.rodar('init'))
    assert.equal(JSON.parse(projeto.ler('quilhakit.json')).css, 'src/estilo/tudo.css')
  })

  it('usa outra pasta quando components/ui já tem componentes com os mesmos nomes', (t) => {
    const projeto = criarProjeto(t, { arquivos: { 'src/components/ui/button.tsx': 'export const Button = 1\n' } })
    assert.match(ok(projeto.rodar('init')).saida, /src\/components\/quilhakit/)
    ok(projeto.rodar('add', 'button'))
    assert.equal(projeto.ler('src/components/ui/button.tsx'), 'export const Button = 1\n')
    assert.match(projeto.ler('src/components/quilhakit/button.tsx'), /from '@\/components\/quilhakit\/icon'/)
  })

  it('aceita caminhos próprios e recusa os de fora', (t) => {
    const projeto = criarProjeto(t)
    falha(projeto.rodar('init', '--components', '../fora'), /sai da pasta permitida/)
    ok(projeto.rodar('init', '--components', 'src/ds'))
    falha(projeto.rodar('init', '--components', 'src/outra'), /já tem um quilhakit\.json/)
    ok(projeto.rodar('init', '--components', 'src/outra', '--overwrite'))
    assert.equal(JSON.parse(projeto.ler('quilhakit.json')).components, 'src/outra')
  })
})

describe('add', () => {
  it('copia o componente e tudo de que ele precisa, com as importações do projeto', (t) => {
    const projeto = criarProjeto(t, { tsconfig: '{ "compilerOptions": { "paths": { "~/*": ["./src/*"] } } }' })
    ok(projeto.rodar('init'))
    ok(projeto.rodar('add', 'dropdown'))
    for (const arquivo of ['components/ui/dropdown.tsx', 'components/ui/icon.tsx', 'hooks/use-dismiss.ts', 'lib/ui-utils.ts']) assert.ok(projeto.existe(`src/${arquivo}`), arquivo)
    assert.ok(!projeto.existe('src/components/ui/button.tsx'))
    const codigo = projeto.ler('src/components/ui/dropdown.tsx')
    assert.ok(codigo.startsWith("'use client'"))
    assert.match(codigo, /from '~\/hooks\/use-dismiss'/)
    assert.ok(!codigo.includes("'@/"))
  })

  it('copia todos', (t) => {
    const projeto = criarProjeto(t)
    ok(projeto.rodar('init'))
    ok(projeto.rodar('add', '--all'))
    for (const arquivo of registro.items.flatMap((item) => item.files)) {
      const destino = arquivo.replace(/^ui\//, 'components/ui/')
      assert.equal(projeto.ler(`src/${destino}`), lerFonte(arquivo), destino)
    }
  })

  it('mantém o que foi editado e só troca com --overwrite', (t) => {
    const projeto = criarProjeto(t)
    ok(projeto.rodar('init'))
    ok(projeto.rodar('add', 'button'))
    const original = projeto.ler('src/components/ui/button.tsx')
    projeto.escrever('src/components/ui/button.tsx', `${original}// meu\n`)
    const { saida } = ok(projeto.rodar('add', 'button', 'badge'))
    assert.match(saida, /Mantidos[^\n]*\n {2}src\/components\/ui\/button\.tsx/)
    assert.match(saida, /Criados \(1\):\n {2}src\/components\/ui\/badge\.tsx/)
    assert.ok(projeto.ler('src/components/ui/button.tsx').endsWith('// meu\n'))
    assert.match(ok(projeto.rodar('add', 'button', '--overwrite')).saida, /Substituídos \(1\)/)
    assert.equal(projeto.ler('src/components/ui/button.tsx'), original)
  })

  it('confere tudo antes de gravar', (t) => {
    const projeto = criarProjeto(t)
    ok(projeto.rodar('init'))
    falha(projeto.rodar('add', 'button', 'nao-existe'), /Não existe: nao-existe/)
    mkdirSync(path.join(projeto.raiz, 'src/components/ui/icon.tsx'), { recursive: true })
    falha(projeto.rodar('add', 'button'), /não é um arquivo comum/)
    assert.ok(!projeto.existe('src/components/ui/button.tsx'))
  })

  it('não segue um link no lugar do arquivo nem uma configuração adulterada', (t) => {
    const projeto = criarProjeto(t, { arquivos: { 'segredo.txt': 'x' } })
    ok(projeto.rodar('init'))
    mkdirSync(path.join(projeto.raiz, 'src/components/ui'), { recursive: true })
    symlinkSync(path.join(projeto.raiz, 'segredo.txt'), path.join(projeto.raiz, 'src/components/ui/badge.tsx'))
    falha(projeto.rodar('add', 'badge', '--overwrite'), /link que sai|não é um arquivo comum/)
    assert.equal(projeto.ler('segredo.txt'), 'x')
    projeto.escrever('quilhakit.json', JSON.stringify({ ...JSON.parse(projeto.ler('quilhakit.json')), components: '../../fora' }))
    falha(projeto.rodar('add', 'button'), /sai da pasta permitida/)
  })

  it('pede o init antes e recusa pedidos sem sentido', (t) => {
    const projeto = criarProjeto(t)
    falha(projeto.rodar('add', 'button'), /Rode antes: npx quilhakit@latest init/)
    falha(projeto.rodar('add'), /Diga quais componentes/)
    falha(projeto.rodar('add', '--all', 'button'), /não os dois/)
    falha(projeto.rodar('add', 'button', '--cwd', 'nao-existe'), /Não encontrei um projeto/)
  })
})

describe('list, info e guide', () => {
  it('list mostra os componentes, em texto e em JSON', (t) => {
    const projeto = criarProjeto(t)
    const componentes = registro.items.filter((item) => item.type === 'component')
    assert.match(ok(projeto.rodar('list')).saida, new RegExp(`${componentes.length} componentes`))
    assert.deepEqual(JSON.parse(ok(projeto.rodar('list', '--json')).saida), componentes)
  })

  it('info mostra as propriedades com as importações do projeto', (t) => {
    const projeto = criarProjeto(t, { tsconfig: '{ "compilerOptions": { "paths": { "#/*": ["./src/*"] } } }' })
    assert.match(ok(projeto.rodar('info', 'button')).saida, /from '@\/components\/ui\/button'/)
    ok(projeto.rodar('init'))
    const detalhes = JSON.parse(ok(projeto.rodar('info', 'button', '--json')).saida)
    assert.equal(detalhes.import, "import { Button } from '#/components/ui/button'")
    assert.ok(detalhes.types[0].props.some((prop) => prop.name === 'variant'))
    assert.ok(detalhes.examples.every((exemplo) => !exemplo.code.includes("'@/")))
    falha(projeto.rodar('info', 'ui-utils'), /arquivo de apoio/)
  })

  it('guide mostra o guia e grava as regras sem apagar o resto', (t) => {
    const projeto = criarProjeto(t, { arquivos: { 'AGENTS.md': '# Regras da casa\n', 'CLAUDE.md': '# Só do Claude\n' } })
    assert.match(ok(projeto.rodar('guide')).saida, /guia de uso para IAs/)
    falha(projeto.rodar('guide', '--write'), /Rode antes/)
    ok(projeto.rodar('init'))
    assert.match(ok(projeto.rodar('guide', '--write')).saida, /@AGENTS\.md/)
    const texto = projeto.ler('AGENTS.md')
    assert.ok(texto.startsWith('# Regras da casa\n\n<!-- quilhakit'))
    ok(projeto.rodar('guide', '--write'))
    assert.equal(projeto.ler('AGENTS.md'), texto)
    falha(projeto.rodar('guide', '--write', 'src/app/page.tsx'), /\.md ou \.mdc/)
  })

  it('o catálogo combina com o registro e com a versão', () => {
    const catalogo = lerCatalogo()
    assert.equal(catalogo.version, versao)
    assert.deepEqual(
      catalogo.components.map((item) => item.name),
      registro.items.filter((item) => item.type === 'component').map((item) => item.name),
    )
  })
})

describe('linha de comando', () => {
  it('mostra ajuda e versão e recusa o que não conhece', (t) => {
    const projeto = criarProjeto(t)
    assert.match(ok(projeto.rodar('--help')).saida, /npx quilhakit@latest <comando>/)
    assert.equal(ok(projeto.rodar('--version')).saida.trim(), versao)
    falha(projeto.rodar('publicar'), /Comando desconhecido/)
    falha(projeto.rodar('toString'), /Comando desconhecido/)
    falha(projeto.rodar('list', '--forca'), /Opção desconhecida: --forca/)
    falha(projeto.rodar('list', '--all'), /não aceita --all/)
    falha(projeto.rodar('init', 'button'), /Argumento a mais/)
  })
})
