import type { CSSProperties } from 'react'

/** Junta classes e ignora as vazias. */
export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}

/** Estilo que também aceita variáveis CSS, como '--fundo'. */
export function css(style: CSSProperties & Record<`--${string}`, string | number | undefined>): CSSProperties {
  return style
}

/** Contorno mostrado quando o foco chega pelo teclado. */
export const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(color:--ui-accent)'
