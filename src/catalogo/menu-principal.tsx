'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Icon, type IconName } from '@/components/ui/icon'
import { IconButton } from '@/components/ui/icon-button'
import { SearchInput } from '@/components/ui/search-input'
import { cn, focusRing } from '@/lib/ui-utils'
import { categorias } from './componentes'
import { Logo } from './logo'

const paginas: { nome: string; href: string; icone: IconName }[] = [
  { nome: 'Visão geral', href: '/', icone: 'home' },
  { nome: 'Ativos', href: '/ativos', icone: 'list' },
  { nome: 'Novo ativo', href: '/novo-ativo', icone: 'form' },
]

const semAcento = (texto: string) =>
  texto
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

export function MenuPrincipal() {
  const atual = usePathname()
  const [aberto, setAberto] = useState(false)
  const [busca, setBusca] = useState('')
  const termo = semAcento(busca.trim())
  const grupos = categorias
    .map((categoria) => ({
      ...categoria,
      componentes: categoria.componentes.filter((item) => semAcento(`${item.nome} ${item.slug.replaceAll('-', '')} ${item.slug}`).includes(termo)),
    }))
    .filter((categoria) => categoria.componentes.length > 0)

  function link(nome: string, href: string, icone?: IconName) {
    const ativo = atual === href
    return (
      <Link
        key={href}
        href={href}
        aria-current={ativo ? 'page' : undefined}
        onClick={() => setAberto(false)}
        className={cn(
          'flex items-center gap-2.5 px-5 hover:bg-(--ui-active) focus-visible:-outline-offset-2',
          icone ? 'h-8 font-medium' : 'h-7',
          ativo ? 'bg-(--ui-selected) font-semibold text-(--ui-text) shadow-[inset_3px_0_0_var(--ui-accent)]' : 'text-(--ui-text-soft)',
          focusRing,
        )}
      >
        {icone && <Icon name={icone} size={17} />}
        {nome}
      </Link>
    )
  }

  return (
    <div className="border-(--ui-line) bg-(--ui-panel) max-lg:border-b lg:sticky lg:top-0 lg:h-dvh lg:w-[236px] lg:shrink-0 lg:overflow-y-auto lg:border-r">
      <div className="flex items-center gap-[11px] px-5 py-[15px]">
        <Logo />
        <strong className="flex-1 text-base">quilhakit</strong>
        <IconButton
          icon={aberto ? 'close' : 'menu'}
          label={aberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={aberto}
          onClick={() => setAberto(!aberto)}
          className="lg:hidden"
        />
      </div>
      <nav aria-label="Menu principal" className={cn('pb-5 lg:block', !aberto && 'max-lg:hidden')}>
        <div className="px-5 pb-[3px] text-xs text-(--ui-muted)">Páginas de exemplo</div>
        {paginas.map((pagina) => link(pagina.nome, pagina.href, pagina.icone))}
        <div className="mt-3.5 border-t border-(--ui-line) pt-3.5">{link('Usar em outro projeto', '/usar', 'copy')}</div>
        <div className="flex items-center gap-2.5 px-5 pt-3.5 pb-[9px] font-semibold">
          <Icon name="components" size={17} color="var(--ui-accent)" />
          Componentes
        </div>
        <div className="px-3.5">
          <SearchInput placeholder="Buscar componente" height={36} width="100%" onSearch={setBusca} />
        </div>
        {grupos.map((grupo) => (
          <div key={grupo.nome} className="mt-[11px]">
            <div className="px-5 pb-[3px] text-xs text-(--ui-muted)">{grupo.nome}</div>
            {grupo.componentes.map((item) => link(item.nome, `/componentes/${item.slug}`))}
          </div>
        ))}
        {grupos.length === 0 && <p className="px-5 pt-3.5 text-(--ui-muted)">Nenhum componente com esse nome.</p>}
      </nav>
    </div>
  )
}
