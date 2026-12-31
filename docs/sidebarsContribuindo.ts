import type { SidebarsConfig } from '@docusaurus/plugin-content-docs'

const doc = (id: string, label: string) => ({ type: 'doc' as const, id, label })

const sidebars: SidebarsConfig = {
  contribuindo: [
    doc('desenvolvimento', 'Desenvolvimento'),
    doc('criando-componentes', 'Criando Componentes'),
    doc('registro', 'Registro'),
    doc('testes', 'Testes'),
    doc('documentacao', 'Documentação'),
  ],
}

export default sidebars
