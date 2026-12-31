import assert from 'node:assert/strict'
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { describe, it } from 'node:test'
import { fileURLToPath } from 'node:url'
import { validarRegistro } from '../../../scripts/validar-registro.mjs'

const repositorio = fileURLToPath(new URL('../../../', import.meta.url))

/** Copia o registro e os exemplos, estraga alguma coisa e devolve os problemas achados. */
function problemasAoMudar(t, mudar) {
  const raiz = mkdtempSync(path.join(tmpdir(), 'quilhakit-registro-'))
  t.after(() => rmSync(raiz, { recursive: true, force: true }))
  for (const pasta of ['packages/quilhakit/registry', 'packages/quilhakit/registry.json', 'src/catalogo']) cpSync(path.join(repositorio, pasta), path.join(raiz, pasta), { recursive: true })
  const pacote = path.join(raiz, 'packages/quilhakit')
  const registro = JSON.parse(readFileSync(path.join(pacote, 'registry.json'), 'utf8'))
  mudar({ registro, pacote, item: (nome) => registro.items.find((item) => item.name === nome) })
  writeFileSync(path.join(pacote, 'registry.json'), JSON.stringify(registro))
  return validarRegistro(raiz).join('\n')
}

describe('validação do registro', () => {
  it('o registro do pacote está certo', () => assert.deepEqual(validarRegistro(), []))

  it('acha um arquivo que não existe', (t) => {
    const problemas = problemasAoMudar(t, ({ pacote }) => rmSync(path.join(pacote, 'registry/ui/button.tsx')))
    assert.match(problemas, /button: falta o arquivo registry\/ui\/button\.tsx/)
  })

  it('acha uma importação não declarada', (t) => {
    assert.match(
      problemasAoMudar(t, ({ item }) => (item('button').registryDependencies = ['ui-utils'])),
      /button: usa "icon", mas não está em registryDependencies/,
    )
    const comPacote = problemasAoMudar(t, ({ pacote }) => {
      const arquivo = path.join(pacote, 'registry/ui/badge.tsx')
      writeFileSync(arquivo, `import { x } from 'clsx/lite'\n${readFileSync(arquivo, 'utf8')}`)
    })
    assert.match(comPacote, /badge: usa o pacote "clsx", mas não está em dependencies/)
  })

  it('acha sobras e caminhos fora do padrão', (t) => {
    const problemas = problemasAoMudar(t, ({ pacote, item }) => {
      item('badge').registryDependencies.push('tabs')
      item('stat').files = ['ui/../stat.tsx']
      writeFileSync(path.join(pacote, 'registry/ui/perdido.tsx'), '')
    })
    assert.match(problemas, /badge: "tabs" está em registryDependencies, mas não é usado/)
    assert.match(problemas, /stat: o arquivo "ui\/\.\.\/stat\.tsx" deveria estar em ui\//)
    assert.match(problemas, /registry\/ui\/perdido\.tsx não está no registry\.json/)
  })
})
