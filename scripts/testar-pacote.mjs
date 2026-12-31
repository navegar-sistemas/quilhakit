/**
 * Testa o pacote como ele vai para o npm: empacota, instala em projetos Next.js novos e faz o build de produção.
 *
 *   npm run testar:pacote
 *
 * Precisa de internet e leva alguns minutos. Os projetos ficam em uma pasta temporária, fora do repositório, e são apagados no fim.
 */
import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const pacote = path.join(raiz, 'packages/quilhakit')
const registro = JSON.parse(readFileSync(path.join(pacote, 'registry.json'), 'utf8'))
const catalogo = JSON.parse(readFileSync(path.join(pacote, 'catalog.json'), 'utf8'))
const pasta = mkdtempSync(path.join(tmpdir(), 'quilhakit-pacote-'))
const windows = process.platform === 'win32'

function rodar(cwd, comando, ...argumentos) {
  const { status, stdout, stderr } = spawnSync(comando, argumentos, { cwd, encoding: 'utf8', shell: windows, env: { ...process.env, CI: '1', NEXT_TELEMETRY_DISABLED: '1' } })
  if (status !== 0) throw new Error(`${comando} ${argumentos.join(' ')} falhou em ${cwd}:\n${stdout}\n${stderr}`)
  return stdout
}
function exigir(condicao, mensagem) {
  if (!condicao) throw new Error(mensagem)
}
const passou = (texto) => console.log(`ok   ${texto}`)

/** Os exemplos completos do guia para IAs, para garantir que o que ele ensina compila. */
const exemplosDoGuia = [...readFileSync(path.join(pacote, 'guide.md'), 'utf8').matchAll(/```tsx\n([\s\S]*?)```/g)].map(([, codigo]) => codigo).filter((codigo) => codigo.includes('export '))

try {
  const [{ filename, files }] = JSON.parse(rodar(pacote, 'npm', 'pack', '--json', '--pack-destination', pasta))
  const nomes = files.map((arquivo) => arquivo.path)
  // Lista fechada: qualquer arquivo de outro tipo faz o teste falhar.
  const permitido = /^(bin\/[\w-]+\.js|src\/([\w-]+\/)?[\w-]+\.js|registry\/(ui|hooks|lib|styles)\/[\w-]+\.(tsx?|css)|(registry|catalog|package)\.json|guide\.md|README(\.pt-BR)?\.md|LICENSE)$/
  const indevidos = nomes.filter((nome) => !permitido.test(nome))
  exigir(indevidos.length === 0, `Arquivos que não deveriam estar no pacote: ${indevidos.join(', ')}`)
  const esperados = ['LICENSE', 'README.md', 'guide.md', 'catalog.json', 'registry.json', `registry/${registro.theme}`, ...registro.items.flatMap((item) => item.files.map((arquivo) => `registry/${arquivo}`))]
  const faltando = esperados.filter((nome) => !nomes.includes(nome))
  exigir(faltando.length === 0, `Faltam arquivos no pacote: ${faltando.join(', ')}`)
  passou(`${filename} tem ${nomes.length} arquivos, só os esperados`)

  const tgz = path.join(pasta, filename)
  const cli = (projeto, ...argumentos) => rodar(projeto, 'npx', '--yes', `--package=${tgz}`, 'quilhakit', ...argumentos)

  for (const [nome, opcoes, base] of [
    ['com-src', ['--app', '--src-dir'], 'src/'],
    ['sem-src', ['--app', '--no-src-dir'], ''],
  ]) {
    rodar(pasta, 'npx', '--yes', 'create-next-app@latest', nome, '--ts', '--tailwind', '--no-eslint', '--import-alias', '@/*', '--use-npm', '--disable-git', '--yes', ...opcoes)
    const projeto = path.join(pasta, nome)
    const css = path.join(projeto, `${base}app/globals.css`)
    const cssOriginal = readFileSync(css, 'utf8')

    cli(projeto, 'init')
    const cssComTema = readFileSync(css, 'utf8')
    exigir(cssComTema.includes('--ui-accent') && cssOriginal.split('\n').every((linha) => cssComTema.includes(linha)), `${nome}: o init mudou o CSS que já existia`)
    cli(projeto, 'init')
    exigir(readFileSync(css, 'utf8') === cssComTema, `${nome}: o segundo init mudou o CSS`)
    passou(`${nome}: init, duas vezes`)

    cli(projeto, 'add', '--all')
    for (const arquivo of registro.items.flatMap((item) => item.files)) {
      exigir(existsSync(path.join(projeto, base, arquivo.replace(/^ui\//, 'components/ui/'))), `${nome}: faltou copiar ${arquivo}`)
    }
    passou(`${nome}: add --all`)

    // Uma página com todos os exemplos do catálogo, para o build passar por todos os componentes.
    cpSync(path.join(raiz, 'src/catalogo/exemplos'), path.join(projeto, base, 'exemplos'), { recursive: true })
    const usados = catalogo.components.flatMap((item) => item.examples.map((exemplo) => `${item.name}/${exemplo.file}`))
    exemplosDoGuia.forEach((codigo, i) => writeFileSync(path.join(projeto, base, `exemplos/guia-${i}.tsx`), codigo))
    // O layout da documentação. O original baixa fontes do Google, e o teste não deve depender disso.
    writeFileSync(
      path.join(projeto, base, 'app/layout.tsx'),
      `import './globals.css'
import { Toaster } from '@/components/ui/toast'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
`,
    )
    mkdirSync(path.join(projeto, base, 'app/tudo'))
    writeFileSync(
      path.join(projeto, base, 'app/tudo/page.tsx'),
      `${usados.map((exemplo, i) => `import E${i} from '@/exemplos/${exemplo}'`).join('\n')}\n${exemplosDoGuia.map((_, i) => `import * as guia${i} from '@/exemplos/guia-${i}'`).join('\n')}\n
export default function Tudo() {
  return (
    <>
      ${usados.map((_, i) => `<E${i} />`).join('\n      ')}
      ${exemplosDoGuia.map((_, i) => `{Object.keys(guia${i}).length}`).join('\n      ')}
    </>
  )
}
`,
    )
    rodar(projeto, 'npm', 'run', 'build')
    passou(`${nome}: build de produção com os ${usados.length} exemplos`)

    const botao = path.join(projeto, base, 'components/ui/button.tsx')
    writeFileSync(botao, readFileSync(botao, 'utf8').replace('radius = 5', 'radius = 12'))
    const saida = cli(projeto, 'add', 'button')
    exigir(readFileSync(botao, 'utf8').includes('radius = 12') && /Mantidos/.test(saida), `${nome}: o add apagou uma edição`)
    passou(`${nome}: add de novo manteve o botão editado`)
  }
  console.log('\nO pacote está pronto para publicar.')
} finally {
  if (process.env.MANTER) console.log(`Projetos mantidos em ${pasta}`)
  else rmSync(pasta, { recursive: true, force: true })
}
