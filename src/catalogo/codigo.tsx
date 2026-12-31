import type { ReactNode } from 'react'
import { BotaoCopiar } from './botao-copiar'

const partes =
  /(?<comentario>\/\*[\s\S]*?\*\/|\/\/[^\n]*)|(?<texto>'[^'\n]*'|"[^"\n]*"|`[^`]*`)|(?<palavra>\b(?:import|from|export|default|const|let|return|function|if|else|type|interface|extends|as|new|await|async|true|false|undefined|null)\b)|(?<tag><\/?[A-Z][\w.]*|<\/?[a-z][\w-]*(?=[\s>/])|\/>)|(?<atributo>\b[\w-]+(?==["{]))/g

const cores: Record<string, string> = {
  comentario: 'var(--ui-muted)',
  texto: '#7fddb4',
  palavra: '#c9b8ff',
  tag: '#8fc2ff',
  atributo: '#ffb84d',
}

function colorir(codigo: string) {
  const saida: ReactNode[] = []
  let fim = 0
  for (const achado of codigo.matchAll(partes)) {
    const tipo = Object.keys(cores).find((nome) => achado.groups?.[nome] !== undefined)!
    saida.push(codigo.slice(fim, achado.index))
    saida.push(
      <span key={achado.index} style={{ color: cores[tipo] }}>
        {achado[0]}
      </span>,
    )
    fim = achado.index + achado[0].length
  }
  saida.push(codigo.slice(fim))
  return saida
}

export function Codigo({ codigo, titulo, alturaMaxima }: { codigo: string; titulo: string; alturaMaxima?: number }) {
  const texto = codigo.trimEnd()

  return (
    <div className="flex h-full min-w-0 flex-col bg-(--ui-surface)">
      <div className="flex items-center justify-between gap-2 border-b border-(--ui-border) py-[5px] pr-1.5 pl-[15px]">
        <span className="min-w-0 truncate text-[13px] text-(--ui-muted)">{titulo}</span>
        <BotaoCopiar texto={texto} />
      </div>
      <pre
        tabIndex={0}
        aria-label={titulo}
        className="flex-1 overflow-auto px-[15px] py-[13px] font-mono text-[13px] leading-[21px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(color:--ui-accent)"
        style={{ maxHeight: alturaMaxima, fontVariantLigatures: 'none' }}
      >
        <code>{colorir(texto)}</code>
      </pre>
    </div>
  )
}
