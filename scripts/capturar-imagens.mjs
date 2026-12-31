/**
 * Fotografa cada exemplo da demonstração para a documentação.
 *
 *   npm install --no-save playwright && npx playwright install chromium
 *   npm run build && npm run imagens
 *
 * Para usar um Chromium já instalado, indique o caminho em CHROMIUM.
 */
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const destino = path.join(raiz, 'docs/static/img/componentes')
const exemplos = JSON.parse(readFileSync(path.join(raiz, 'src/catalogo/exemplos.json'), 'utf8'))
const porta = 3987

const playwright = await import('playwright').catch(() => undefined)
if (!playwright) sair('Falta o Playwright. Rode: npm install --no-save playwright && npx playwright install chromium')
if (!existsSync(path.join(raiz, '.next/BUILD_ID'))) sair('Falta o build da demonstração. Rode: npm run build')

function sair(mensagem) {
  console.error(mensagem)
  process.exit(1)
}

// Estes aparecem sobre a página, depois de um clique. A foto é deles, sem o que há por trás.
const sobrepostos = { toast: '[role="region"][aria-live] > div', dialog: 'dialog[open]' }

const servidor = spawn(process.execPath, [path.join(raiz, 'node_modules/next/dist/bin/next'), 'start', '-p', String(porta)], { cwd: raiz, stdio: 'ignore' })
const navegador = await playwright.chromium.launch({ executablePath: process.env.CHROMIUM })
try {
  const endereco = `http://localhost:${porta}`
  for (let tentativa = 0; !(await fetch(endereco).then((resposta) => resposta.ok, () => false)); tentativa++) {
    if (tentativa > 60) throw new Error('A demonstração não respondeu.')
    await new Promise((resolver) => setTimeout(resolver, 500))
  }

  const pagina = await navegador.newPage({ viewport: { width: 900, height: 700 }, deviceScaleFactor: 2, reducedMotion: 'reduce' })
  rmSync(destino, { recursive: true, force: true })
  let total = 0
  for (const [componente, lista] of Object.entries(exemplos)) {
    mkdirSync(path.join(destino, componente), { recursive: true })
    for (const { arquivo } of lista) {
      await pagina.goto(`${endereco}/componentes/${componente}`, { waitUntil: 'networkidle' })
      const area = pagina.locator(`[data-exemplo="${arquivo}"]`)
      await area.scrollIntoViewIfNeeded()
      const caminho = path.join(destino, componente, `${arquivo}.png`)
      if (sobrepostos[componente]) {
        await area.getByRole('button').first().click()
        await pagina.addStyleTag({ content: `main * { visibility: hidden } ${sobrepostos[componente]}, ${sobrepostos[componente]} * { visibility: visible }` })
        await pagina.waitForTimeout(400)
        const { x, y, width, height } = await pagina.locator(sobrepostos[componente]).first().boundingBox()
        const largura = 840
        const clip = { x: Math.max(0, Math.min(900 - largura, x + width / 2 - largura / 2)), y: Math.max(0, y - 32), width: largura, height: height + 64 }
        await pagina.screenshot({ path: caminho, clip: { ...clip, height: Math.min(clip.height, 700 - clip.y) } })
      } else {
        await area.screenshot({ path: caminho })
      }
      total++
    }
  }
  console.log(`${total} imagens em ${path.relative(raiz, destino)}`)
} finally {
  await navegador.close()
  servidor.kill()
}
