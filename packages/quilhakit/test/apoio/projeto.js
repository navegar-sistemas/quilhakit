import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const bin = fileURLToPath(new URL('../../bin/quilhakit.js', import.meta.url))

const pacotePadrao = {
  name: 'teste',
  dependencies: { next: '^16.0.0', react: '^19.0.0' },
  devDependencies: { typescript: '^5.9.0', tailwindcss: '^4.0.0' },
}

/** Cria um projeto Next.js mínimo em uma pasta temporária, apagada no fim do teste. */
export function criarProjeto(t, { src = true, pacote = pacotePadrao, tsconfig, arquivos = {} } = {}) {
  const raiz = mkdtempSync(path.join(tmpdir(), 'quilhakit-'))
  t.after(() => rmSync(raiz, { recursive: true, force: true }))
  const base = src ? 'src/' : ''
  const projeto = {
    raiz,
    escrever(nome, texto) {
      mkdirSync(path.dirname(path.join(raiz, nome)), { recursive: true })
      writeFileSync(path.join(raiz, nome), texto)
    },
    ler: (nome) => readFileSync(path.join(raiz, nome), 'utf8'),
    existe: (nome) => existsSync(path.join(raiz, nome)),
    rodar(...argumentos) {
      const { status, stdout, stderr } = spawnSync(process.execPath, [bin, ...argumentos], { cwd: raiz, encoding: 'utf8' })
      return { status, saida: stdout, erro: stderr }
    },
  }
  projeto.escrever('package.json', JSON.stringify(pacote))
  projeto.escrever('tsconfig.json', tsconfig ?? JSON.stringify({ compilerOptions: { paths: { '@/*': [src ? './src/*' : './*'] } } }))
  projeto.escrever(`${base}app/globals.css`, '@import "tailwindcss";\n\nbody {\n  color: red;\n}\n')
  for (const [nome, texto] of Object.entries(arquivos)) projeto.escrever(nome, texto)
  return projeto
}
