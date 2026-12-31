import Link from 'next/link'
import type { ComponentPropsWithoutRef, MouseEventHandler } from 'react'
import { Icon, renderIcon, type IconProp } from '@/components/ui/icon'
import { cn, focusRing } from '@/lib/ui-utils'

/** Cores de cada variação. Mude aqui para mudar em todo o projeto. */
const variants = {
  primary: { background: 'var(--ui-accent)', color: 'var(--ui-on-accent)', borderColor: 'var(--ui-accent)' },
  secondary: { background: 'transparent', color: 'var(--ui-text)', borderColor: 'var(--ui-border-strong)' },
  ghost: { background: 'transparent', color: 'var(--ui-text)', borderColor: 'transparent' },
  danger: { background: 'var(--ui-danger-bg)', color: 'var(--ui-danger-text)', borderColor: 'var(--ui-danger-border)' },
}

const sizes = {
  sm: { height: 30, paddingX: 11, fontSize: 13 },
  md: { height: 38, paddingX: 16, fontSize: 14 },
  lg: { height: 46, paddingX: 22, fontSize: 16 },
}

export interface ButtonProps extends Omit<ComponentPropsWithoutRef<'button'>, 'color'> {
  /** Aparência */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  /** Altura, espaço interno e tamanho do texto */
  size?: 'sm' | 'md' | 'lg'
  /** Nome de um ícone ou qualquer elemento */
  icon?: IconProp
  /** Lado em que o ícone aparece */
  iconPosition?: 'left' | 'right'
  /** Mostra que a ação está em andamento e impede outro clique */
  loading?: boolean
  /** Ocupa toda a largura disponível */
  fullWidth?: boolean
  /** Transforma o botão em um link do Next.js */
  href?: string
  /** Cor de fundo @default a da variação */
  background?: string
  /** Cor do texto e do ícone @default a da variação */
  color?: string
  /** Cor da borda @default a da variação */
  borderColor?: string
  /** Arredondamento dos cantos, em px */
  radius?: number
  /** Altura, em px @default a do tamanho */
  height?: number
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  loading = false,
  fullWidth = false,
  href,
  background,
  color,
  borderColor,
  radius = 5,
  height,
  type = 'button',
  disabled,
  className,
  style,
  children,
  onClick,
  ...rest
}: ButtonProps) {
  const cores = variants[variant]
  const medida = sizes[size]
  const parado = disabled || loading
  const classes = cn(
    'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 border border-solid font-semibold whitespace-nowrap no-underline',
    'hover:brightness-112 disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:brightness-100',
    focusRing,
    className,
  )
  const estilo = {
    background: background ?? cores.background,
    color: color ?? cores.color,
    borderColor: borderColor ?? cores.borderColor,
    borderRadius: radius,
    height: height ?? medida.height,
    padding: `0 ${medida.paddingX}px`,
    fontSize: medida.fontSize,
    width: fullWidth ? '100%' : undefined,
    ...style,
  }
  const desenho = loading ? <Icon name="spinner" size={15} className="animate-spin" /> : renderIcon(icon, { size: 15 })
  const conteudo = (
    <>
      {iconPosition === 'left' && desenho}
      {children}
      {iconPosition === 'right' && desenho}
    </>
  )

  if (href && !parado) {
    return (
      <Link
        href={href}
        className={classes}
        style={estilo}
        onClick={onClick as unknown as MouseEventHandler<HTMLAnchorElement>}
        aria-label={rest['aria-label']}
      >
        {conteudo}
      </Link>
    )
  }

  return (
    <button {...rest} type={type} disabled={parado} aria-busy={loading || undefined} onClick={onClick} className={classes} style={estilo}>
      {conteudo}
    </button>
  )
}
