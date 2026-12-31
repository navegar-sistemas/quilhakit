import assert from 'node:assert/strict'
import { mkdirSync, symlinkSync } from 'node:fs'
import path from 'node:path'
import { describe, it } from 'node:test'
import { importaTailwind, inserirTema } from '../src/css.js'
import { caminhoSeguro } from '../src/gravacao.js'
import { instalar, pacotesQueFaltam } from '../src/instalacao.js'
import { ajustarImportacoes, montarArquivos } from '../src/itens.js'
import { acharGerenciador } from '../src/projeto.js'
import { resolverItens } from '../src/registro.js'
import { comoImportar, lerAtalhos, lerJsonComComentarios } from '../src/tsconfig.js'
import { criarProjeto } from './apoio/projeto.js'

const item = (name, registryDependencies = [], extra = {}) => ({ name, registryDependencies, dependencies: [], files: [`ui/${name}.tsx`], ...extra })
const nomes = (itens) => itens.map(({ name }) => name)

describe('dependências entre itens', () => {
  it('resolve em cadeia, sem repetir', () => {
    const registro = { items: [item('a', ['b', 'c']), item('b', ['c']), item('c'), item('d')] }
    assert.deepEqual(nomes(resolverItens(registro, ['a', 'b'])).sort(), ['a', 'b', 'c'])
  })

  it('aceita ciclos', () => {
    const registro = { items: [item('a', ['b']), item('b', ['c']), item('c', ['a'])] }
    assert.deepEqual(nomes(resolverItens(registro, ['a'])).sort(), ['a', 'b', 'c'])
  })

  it('sugere o nome parecido', () => {
    assert.throws(() => resolverItens({ items: [item('button'), item('tabs')] }, ['buton']), /Não existe: buton\. Você quis dizer button\?/)
  })
})

describe('tsconfig', () => {
  it('lê comentários e vírgulas sobrando sem mexer nos textos', () => {
    assert.deepEqual(lerJsonComComentarios('{ // um\n "a": "http://x/*", /* dois */ "b": [1, 2,], "c": ",}", }'), { a: 'http://x/*', b: [1, 2], c: ',}' })
  })

  it('segue o extends e respeita o baseUrl', (t) => {
    const projeto = criarProjeto(t, {
      tsconfig: '{ "extends": "./config/base" }',
      arquivos: { 'config/base.json': '{ "compilerOptions": { "baseUrl": "..", "paths": { "~/*": ["src/*"] } } }' },
    })
    const atalhos = lerAtalhos(projeto.raiz)
    assert.equal(comoImportar(atalhos, path.join(projeto.raiz, 'src/lib/x'), path.join(projeto.raiz, 'src/app/page.tsx')), '~/lib/x')
  })

  it('não usa um atalho que levaria a outro arquivo', () => {
    const atalhos = [
      { padrao: '@/*', destino: '/p/src/*' },
      { padrao: '@/lib/*', destino: '/p/outra/*' },
    ]
    assert.equal(comoImportar(atalhos, '/p/src/lib/x', '/p/src/components/ui/a.tsx'), '../../lib/x')
    assert.equal(comoImportar(atalhos, '/p/src/hooks/x', '/p/src/components/ui/a.tsx'), '@/hooks/x')
  })

  it('usa o caminho relativo quando não há atalho', () => {
    assert.equal(comoImportar([], '/p/components/ui/icon', '/p/components/ui/button.tsx'), './icon')
  })
})

describe('importações', () => {
  const contexto = {
    raiz: '/p',
    config: { components: 'src/ds', hooks: 'src/ganchos', lib: 'src/util' },
    atalhos: [{ padrao: '~/*', destino: '/p/src/*' }],
    caminho: '/p/src/ds/a.tsx',
  }

  it('troca todas as formas de importar do registro e deixa as outras', () => {
    const codigo = `import { a } from '@/components/ui/icon'\nimport {\n  b,\n} from "@/lib/ui-utils"\nimport '@/hooks/x'\nconst c = import('@/components/ui/tabs')\nimport d from 'next/link'\nimport e from '@/outra/coisa'`
    assert.equal(
      ajustarImportacoes(codigo, contexto),
      `import { a } from '~/ds/icon'\nimport {\n  b,\n} from "~/util/ui-utils"\nimport '~/ganchos/x'\nconst c = import('~/ds/tabs')\nimport d from 'next/link'\nimport e from '@/outra/coisa'`,
    )
  })
})

describe('CSS global', () => {
  const tema = '/* apresentação */\n:root {\n  --ui-bg: #000;\n}\n'

  it('reconhece o Tailwind 4 e ignora comentários', () => {
    assert.equal(importaTailwind('@import "tailwindcss" source("../src");'), true)
    assert.equal(importaTailwind("@layer base, components;\n@import url('tailwindcss/theme.css') layer(theme);"), true)
    assert.equal(importaTailwind('/* @import "tailwindcss"; */\n@tailwind base;'), false)
  })

  it('põe o tema depois da última importação e mantém o resto', () => {
    const css = `/* topo; */\n@import url(https://fontes.exemplo/css?a=1;2);\n@import 'tailwindcss';\n@plugin "x";\n\nbody { color: red; }\n`
    const { css: novo, situacao } = inserirTema(css, tema)
    assert.equal(situacao, 'criado')
    assert.ok(novo.startsWith(`/* topo; */\n@import url(https://fontes.exemplo/css?a=1;2);\n@import 'tailwindcss';\n\n/* quilhakit`))
    assert.ok(novo.endsWith('\n\n@plugin "x";\n\nbody { color: red; }\n'))
  })

  it('não repete, não apaga mudanças e só troca quando pedido', () => {
    const { css } = inserirTema('@import "tailwindcss";\n', tema)
    assert.deepEqual(inserirTema(css, tema), { css, situacao: 'igual' })
    const mudado = css.replace('#000', '#fff')
    assert.deepEqual(inserirTema(mudado, tema), { css: mudado, situacao: 'mantido' })
    assert.deepEqual(inserirTema(mudado, tema, true), { css, situacao: 'substituido' })
  })

  it('para se as marcas estiverem quebradas', () => {
    const { css } = inserirTema('@import "tailwindcss";\n', tema)
    assert.throws(() => inserirTema(css.replace('/* quilhakit: fim do tema */', ''), tema), /incompletas/)
  })
})

describe('limites de gravação', () => {
  it('recusa caminhos fora da pasta', (t) => {
    const { raiz } = criarProjeto(t)
    for (const caminho of ['../fora', '/etc/x', 'C:\\x', 'a/../../fora', '.', 'node_modules/x', '.git/hooks/x']) {
      assert.throws(() => caminhoSeguro(raiz, caminho, 'O caminho'), /O caminho/, caminho)
    }
    assert.equal(caminhoSeguro(raiz, 'src/..nome/x', 'O caminho'), path.join(raiz, 'src/..nome/x'))
  })

  it('recusa um link que sai do projeto', (t) => {
    const projeto = criarProjeto(t)
    const fora = criarProjeto(t)
    symlinkSync(fora.raiz, path.join(projeto.raiz, 'src/components'), 'junction')
    assert.throws(() => caminhoSeguro(projeto.raiz, 'src/components/ui/a.tsx', 'O caminho'), /link que sai/)
  })

  it('recusa um registro que tenta sair da pasta configurada', (t) => {
    const { raiz } = criarProjeto(t)
    const config = { components: 'src/components/ui', hooks: 'src/hooks', lib: 'src/lib', css: 'src/app/globals.css' }
    assert.throws(() => montarArquivos(raiz, config, [item('x', [], { files: ['ui/../../app/page.tsx'] })], () => ''), /sai da pasta permitida/)
    assert.throws(() => montarArquivos(raiz, config, [item('x', [], { files: ['outra/x.tsx'] })], () => ''), /pasta desconhecida/)
  })
})

describe('pacotes npm', () => {
  it('só instala o que falta, com a versão do registro', (t) => {
    const { raiz } = criarProjeto(t)
    const itens = [item('a', [], { dependencies: ['react', '@escopo/x@^2.0.0'] }), item('b', [], { dependencies: ['@escopo/x@^2.0.0'] })]
    assert.deepEqual(pacotesQueFaltam(raiz, itens), ['@escopo/x@^2.0.0'])
    assert.throws(() => pacotesQueFaltam(raiz, [item('a', [], { dependencies: ['x; rm -rf /'] })]), /inválido/)
  })

  it('reconhece npm, pnpm, yarn e bun', (t) => {
    const travas = { 'package-lock.json': 'npm', 'pnpm-lock.yaml': 'pnpm', 'yarn.lock': 'yarn', 'bun.lock': 'bun' }
    for (const [arquivo, gerenciador] of Object.entries(travas)) {
      const { raiz } = criarProjeto(t, { arquivos: { [arquivo]: '' } })
      assert.equal(acharGerenciador(raiz), gerenciador)
      const chamadas = []
      t.mock.method(console, 'log', () => {})
      instalar(raiz, ['x'], (...chamada) => (chamadas.push(chamada), { status: 0 }))
      assert.deepEqual(chamadas[0].slice(0, 2), [gerenciador, [gerenciador === 'npm' ? 'install' : 'add', 'x']])
    }
  })

  it('acha a trava na raiz de um monorepo e usa quem chamou como último recurso', (t) => {
    const { raiz } = criarProjeto(t, { arquivos: { 'pnpm-lock.yaml': '', 'apps/web/package.json': '{}' } })
    assert.equal(acharGerenciador(path.join(raiz, 'apps/web')), 'pnpm')
    const outro = criarProjeto(t)
    mkdirSync(path.join(outro.raiz, 'vazia'))
    assert.equal(acharGerenciador(outro.raiz, 'bun/1.2.0 npm/?'), 'bun')
    assert.equal(acharGerenciador(outro.raiz, ''), 'npm')
  })

  it('explica quando a instalação falha', (t) => {
    const { raiz } = criarProjeto(t, { arquivos: { 'yarn.lock': '' } })
    t.mock.method(console, 'log', () => {})
    assert.throws(() => instalar(raiz, ['x'], () => ({ status: 1 })), /Nenhum componente foi copiado.*yarn add x/)
  })
})
