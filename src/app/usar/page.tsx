import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Codigo } from '@/catalogo/codigo'
import { lerTema } from '@/catalogo/leitura'

export const metadata: Metadata = { title: 'Usar em outro projeto' }

function Passo({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="mt-8 max-w-[860px]">
      <h2 className="mb-1.5 text-lg font-semibold">{titulo}</h2>
      <div className="flex flex-col gap-3 text-[15px] leading-relaxed text-(--ui-text-soft)">{children}</div>
    </section>
  )
}

function Bloco({ titulo, codigo, altura }: { titulo: string; codigo: string; altura?: number }) {
  return (
    <div className="overflow-hidden rounded-[7px] border border-(--ui-border) text-(--ui-text)">
      <Codigo titulo={titulo} codigo={codigo} alturaMaxima={altura} />
    </div>
  )
}

export default async function Usar() {
  const tema = await lerTema()

  return (
    <>
      <h1 className="text-[26px] leading-tight font-bold">Usar em outro projeto</h1>
      <p className="mt-[5px] max-w-[70ch] text-[15px] text-(--ui-text-soft)">
        A CLI copia o código dos componentes para o seu projeto. Depois disso o código é seu: não há pacote para importar nem atualizar. O projeto
        precisa de Next.js 15, React 19, TypeScript e Tailwind CSS 4, ou mais novos.
      </p>

      <Passo titulo="1. Prepare o projeto">
        <p>
          Rode uma vez, na pasta do projeto. O comando cria o <code className="font-mono text-sm">quilhakit.json</code>, acrescenta as cores do tema
          ao CSS global e copia as funções de apoio.
        </p>
        <Bloco titulo="Terminal" codigo="npx quilhakit@latest init" />
        <p>
          As cores padrão foram feitas para fundo escuro. Para usar o mesmo fundo, coloque{' '}
          <code className="font-mono text-sm">background: var(--ui-bg)</code> no <code className="font-mono text-sm">body</code>.
        </p>
      </Passo>

      <Passo titulo="2. Copie os componentes">
        <Bloco
          titulo="Terminal"
          codigo={`# só alguns, com tudo de que eles precisam\nnpx quilhakit@latest add button data-table\n\n# todos os componentes\nnpx quilhakit@latest add --all`}
        />
        <p>
          Um arquivo que já existe e foi mudado nunca é trocado. Para voltar à versão do pacote, use{' '}
          <code className="font-mono text-sm">--overwrite</code>.
        </p>
      </Passo>

      <Passo titulo="3. Use">
        <Bloco
          titulo="Qualquer página"
          codigo={`import { Button } from '@/components/ui/button'

export default function Pagina() {
  return <Button icon="upload">Publicar</Button>
}`}
        />
        <p>
          Para as notificações, coloque o <code className="font-mono text-sm">Toaster</code> uma vez no layout do projeto.
        </p>
        <Bloco
          titulo="app/layout.tsx"
          codigo={`import './globals.css'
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
}`}
        />
      </Passo>

      <Passo titulo="Personalizar">
        <p>Há três jeitos, do mais pontual ao mais geral.</p>
        <Bloco
          titulo="Em um lugar só: pelos parâmetros"
          codigo={`<Button background="#7c5cff" color="#fff" radius={99} height={48}>
  Assinar plano
</Button>`}
        />
        <Bloco
          titulo="No projeto inteiro: pelas cores do tema, no CSS global"
          codigo={`:root {
  --ui-accent: #7c5cff;
  --ui-on-accent: #ffffff;
}`}
        />
        <p>
          Para mudar o padrão de um componente em todo o projeto, abra o arquivo dele e troque o valor na lista de parâmetros da função, como{' '}
          <code className="font-mono text-sm">radius = 5</code>.
        </p>
        <p>
          Use <code className="font-mono text-sm">className</code> para margem e posição. Cores e medidas que têm parâmetro próprio devem ser
          mudadas por ele, porque o parâmetro vence a classe.
        </p>
      </Passo>

      <Passo titulo="Usar com uma IA">
        <p>
          O primeiro comando mostra um guia para colar em qualquer assistente. O segundo grava as regras no{' '}
          <code className="font-mono text-sm">AGENTS.md</code> do projeto, que os assistentes de código leem sozinhos.
        </p>
        <Bloco titulo="Terminal" codigo={`npx quilhakit@latest guide\nnpx quilhakit@latest guide --write`} />
      </Passo>

      <Passo titulo="Cores do tema">
        <Bloco titulo="Acrescentado ao CSS global pelo init" codigo={tema} altura={420} />
      </Passo>
    </>
  )
}
