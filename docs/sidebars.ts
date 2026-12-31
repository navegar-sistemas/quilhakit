import type { SidebarsConfig } from '@docusaurus/plugin-content-docs'
import componentes from './componentes.json'

const doc = (id: string, label: string) => ({ type: 'doc' as const, id, label })

const sidebars: SidebarsConfig = {
  guia: [
    doc('CHANGELOG', 'Changelog'),
    doc('introducao', 'Introdução'),
    doc('instalacao', 'Instalação'),
    {
      type: 'category',
      label: 'Comandos',
      collapsed: true,
      items: [
        doc('comandos/visao-geral', 'Visão Geral'),
        doc('comandos/init', 'init'),
        doc('comandos/add', 'add'),
        doc('comandos/list', 'list'),
        doc('comandos/info', 'info'),
        doc('comandos/guide', 'guide'),
      ],
    },
    {
      type: 'category',
      label: 'Configuração',
      collapsed: true,
      items: [doc('config/quilhakit-json', 'quilhakit.json'), doc('config/tema', 'Tema')],
    },
    doc('personalizacao', 'Personalização'),
    doc('atualizacao', 'Atualização'),
    {
      type: 'category',
      label: 'Componentes',
      collapsed: true,
      items: [
        doc('componentes/visao-geral', 'Visão Geral'),
        // Gerado por scripts/gerar.mjs a partir do registry.json.
        ...componentes.map(({ label, items }) => ({ type: 'category' as const, label, collapsed: true, items: items.map((item) => doc(item.id, item.label)) })),
      ],
    },
    {
      type: 'category',
      label: 'Uso com IAs',
      collapsed: true,
      items: [doc('ia/visao-geral', 'Visão Geral'), doc('ia/catalogo', 'Catálogo em JSON')],
    },
    doc('problemas', 'Solução de Problemas'),
  ],
}

export default sidebars
