import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { ComponentType } from 'react'
import { Codigo } from '@/catalogo/codigo'
import { componentes } from '@/catalogo/componentes'
import { lerComponente, lerExemplo } from '@/catalogo/leitura'
import { TabelaDePropriedades } from '@/catalogo/tabela-de-propriedades'
import { lerPropriedades } from '../../../../scripts/propriedades.mjs'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return componentes.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  return { title: componentes.find((item) => item.slug === slug)?.nome }
}

export default async function PaginaDoComponente({ params }: Props) {
  const { slug } = await params
  const componente = componentes.find((item) => item.slug === slug)
  if (!componente) notFound()

  const arquivos = await lerComponente(slug)
  const [principal, ...dependencias] = arquivos
  const tabelas = lerPropriedades(principal!.codigo)
  const exemplos = await Promise.all(
    componente.exemplos.map(async (exemplo) => {
      const modulo = (await import(`@/catalogo/exemplos/${slug}/${exemplo.arquivo}.tsx`)) as { default: ComponentType }
      return { ...exemplo, Demonstracao: modulo.default, codigo: await lerExemplo(slug, exemplo.arquivo) }
    }),
  )

  return (
    <>
      <h1 className="text-[26px] leading-tight font-bold">{componente.nome}</h1>
      <p className="mt-[5px] text-[15px] text-(--ui-text-soft)">{componente.descricao}</p>
      {componente.aviso && <p className="mt-1 text-[15px] text-(--ui-text-soft)">{componente.aviso}</p>}

      {exemplos.map(({ arquivo, titulo, altura = 150, codigo, Demonstracao }) => (
        <section key={arquivo} className="mt-[22px]">
          <h2 className="mb-[9px] text-base font-semibold">{titulo}</h2>
          <div className="grid rounded-[7px] border border-(--ui-border) xl:grid-cols-2">
            <div
              data-exemplo={arquivo}
              className="flex min-w-0 flex-wrap items-center justify-center gap-3.5 px-4 py-5"
              style={altura > 150 ? { minHeight: altura, alignItems: 'flex-start' } : { minHeight: altura }}
            >
              <Demonstracao />
            </div>
            <div className="min-w-0 overflow-hidden max-xl:border-t max-xl:border-(--ui-border) xl:rounded-r-[6px]">
              <Codigo titulo="Exemplo de uso" codigo={codigo} alturaMaxima={420} />
            </div>
          </div>
        </section>
      ))}

      {tabelas.map((tabela) => (
        <TabelaDePropriedades key={tabela.nome} tabela={tabela} />
      ))}

      <section className="mt-9">
        <h2 className="text-base font-semibold">Levar para outro projeto</h2>
        <p className="mt-1 mb-3 max-w-[70ch] text-(--ui-text-soft)">
          {dependencias.length === 0
            ? 'O comando copia o arquivo abaixo.'
            : `O comando copia estes ${arquivos.length} arquivos. Os que já estiverem no projeto não são trocados.`}{' '}
          Antes do primeiro componente, prepare o projeto como explica a página{' '}
          <a href="/usar" className="font-semibold text-(--ui-accent) underline">
            Usar em outro projeto
          </a>
          .
        </p>
        <div className="mb-3 overflow-hidden rounded-[7px] border border-(--ui-border)">
          <Codigo titulo="Terminal, na pasta do outro projeto" codigo={`npx quilhakit@latest add ${slug}`} />
        </div>
        <div className="flex flex-col gap-2">
          {arquivos.map((arquivo) => (
            <details key={arquivo.nome} className="overflow-hidden rounded-[7px] border border-(--ui-border)">
              <summary className="cursor-pointer bg-(--ui-panel) px-[15px] py-2.5 font-mono text-[13px] hover:bg-(--ui-active) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(color:--ui-accent)">
                {arquivo.nome}
              </summary>
              <Codigo titulo={`registry/${arquivo.nome}`} codigo={arquivo.codigo} alturaMaxima={520} />
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
