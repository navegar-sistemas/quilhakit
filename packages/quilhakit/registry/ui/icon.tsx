import type { ReactElement } from 'react'

/** Desenhos em uma grade de 22 x 22. Para criar um ícone novo, acrescente uma linha. */
export const icons = {
  box: 'M3 7l8-4 8 4v8l-8 4-8-4zM3 7l8 4 8-4M11 11v8',
  check: 'M4 11l5 5 9-10',
  'chevron-down': 'M6 9l5 5 5-5',
  'chevron-right': 'M9 6l5 5-5 5',
  close: 'M5 5l12 12M17 5L5 17',
  components: 'M3 3h7v7H3zM12 3h7v7h-7zM3 12h7v7H3zM15.500 12v7M12 15.500h7',
  copy: 'M7 7h11v11H7zM4 14V4h10',
  database: 'M3 6c0-4 16-4 16 0v10c0 4-16 4-16 0zM3 6c0 4 16 4 16 0',
  download: 'M11 4v11M7 11l4 4 4-4M4 18h14',
  edit: 'M4 18l1-4L15 4l3 3L8 17z',
  external: 'M9 5H4v13h13v-5M12 4h6v6M18 4l-8 8',
  flow: 'M3 3h6v5H3zM13 14h6v5h-6zM6 8v8.500h7',
  form: 'M3 4h16v14H3zM6 8h10v3H6zM6 14.500h5',
  home: 'M3 10l8-7 8 7v9H3zM9 19v-6h4v6',
  info: 'M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM11 10v5M11 7v.500',
  list: 'M7 6h12M7 11h12M7 16h12M3 6h1M3 11h1M3 16h1',
  menu: 'M3 6h16M3 11h16M3 16h16',
  minus: 'M5 11h12',
  phone: 'M6 2h10v18H6zM9.500 17h3',
  plus: 'M11 4v14M4 11h14',
  search: 'M9.500 3a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM14.500 14.500L19 19',
  server: 'M3 4h16v6H3zM3 12h16v6H3zM6 7h1M6 15h1',
  spinner: 'M11 3a8 8 0 1 1-8 8',
  trash: 'M4 6h14M8 6V3h6v3M6 6l1 13h8l1-13',
  'trend-down': 'M5 8l6 7 6-7',
  'trend-up': 'M5 14l6-7 6 7',
  undo: 'M8 5L4 9l4 4M4 9h9a5 5 0 0 1 0 10h-3',
  upload: 'M11 15V4M7 8l4-4 4 4M4 18h14',
  warning: 'M11 3l9 16H2zM11 9v5M11 16v.500',
} as const

export type IconName = keyof typeof icons

/** O nome de um ícone desta lista ou qualquer elemento, como o ícone de outra biblioteca. */
export type IconProp = IconName | ReactElement

export interface IconProps {
  /** Nome do ícone */
  name: IconName
  /** Largura e altura, em px */
  size?: number
  /** Cor do traço. Sem ela, usa a cor do texto em volta */
  color?: string
  /** Espessura do traço */
  strokeWidth?: number
  /** Texto para leitores de tela. Sem ele, o ícone é tratado como decoração */
  label?: string
  className?: string
}

export function Icon({ name, size = 16, color = 'currentColor', strokeWidth = 1.9, label, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 22 22"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      strokeLinecap="round"
      className={className}
      style={{ flex: 'none' }}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      <path d={icons[name]} />
    </svg>
  )
}

/** Usado pelos componentes que recebem `icon`: aceita um nome ou um elemento pronto. */
export function renderIcon(icon: IconProp | undefined, props?: Omit<IconProps, 'name'>) {
  if (!icon) return null
  return typeof icon === 'string' ? <Icon name={icon} {...props} /> : icon
}
