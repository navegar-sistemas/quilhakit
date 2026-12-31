/** Dados de exemplo das páginas. Troque pela chamada à sua API. */
export type Ativo = { nome: string; tipo: string; versao: string; situacao: string }

export const ativos: Ativo[] = [
  { nome: 'Campo Técnico', tipo: 'App mobile', versao: '2.0', situacao: 'Em teste' },
  { nome: 'Ordens', tipo: 'Serviço', versao: '2.3', situacao: 'No ar' },
  { nome: 'Estoque', tipo: 'Serviço', versao: '1.1', situacao: 'No ar' },
  { nome: 'Padrão visual', tipo: 'Biblioteca', versao: '0.9', situacao: 'Rascunho' },
  { nome: 'Equipe', tipo: 'Serviço', versao: '1.6', situacao: 'No ar' },
  { nome: 'Campo Ativo', tipo: 'App web', versao: '1.4', situacao: 'Falhou' },
]

export const colunas = [
  { key: 'nome' as const, label: 'Ativo' },
  { key: 'tipo' as const, label: 'Tipo' },
  { key: 'versao' as const, label: 'Versão' },
  { key: 'situacao' as const, label: 'Situação' },
]

export const execucoes = [
  { label: 'Seg', value: 62 },
  { label: 'Ter', value: 78 },
  { label: 'Qua', value: 54 },
  { label: 'Qui', value: 91 },
  { label: 'Sex', value: 84 },
  { label: 'Sáb', value: 30 },
  { label: 'Dom', value: 22 },
]
