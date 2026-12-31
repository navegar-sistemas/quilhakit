import { descricaoComum, type Tabela } from '../../scripts/propriedades.mjs'

export function TabelaDePropriedades({ tabela }: { tabela: Tabela }) {
  const props = tabela.nome.endsWith('Props')

  return (
    <section className="mt-7">
      <h2 className="text-base font-semibold">
        {props ? `Propriedades de ${tabela.nome.replace(/Props$/, '')}` : <>Formato de <span className="font-mono text-sm">{tabela.nome}</span></>}
      </h2>
      <div className="mt-1 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="text-[13px] text-(--ui-muted)">
              {['Propriedade', 'Tipo', 'Padrão', 'Para que serve'].map((titulo) => (
                <th key={titulo} scope="col" className="border-b border-(--ui-border) py-2 pr-4 font-semibold">
                  {titulo}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tabela.propriedades.map((item) => (
              <tr key={item.nome} className="align-top [&>td]:border-b [&>td]:border-(--ui-line) [&>td]:py-[9px] [&>td]:pr-4">
                <td className="font-mono text-[13px] whitespace-nowrap text-(--ui-accent)">{item.nome}</td>
                <td className="max-w-[300px] font-mono text-xs leading-5 break-words text-(--ui-text-soft)">{item.tipo}</td>
                <td className="max-w-[220px] text-xs leading-5 text-(--ui-text-soft)">
                  {item.padrao ? (
                    <span className={/^['"\d[{(]|^(true|false)$/.test(item.padrao) ? 'font-mono' : undefined}>{item.padrao}</span>
                  ) : item.obrigatoria ? (
                    'obrigatória'
                  ) : (
                    <span className="text-(--ui-muted)">nenhum</span>
                  )}
                </td>
                <td>{item.descricao || <span className="text-(--ui-muted)">{descricaoComum[item.nome]}</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {tabela.nativo && (
        <p className="mt-2.5 text-(--ui-text-soft)">
          Também aceita os atributos comuns de <code className="font-mono text-[13px]">&lt;{tabela.nativo}&gt;</code>, como{' '}
          <code className="font-mono text-[13px]">{tabela.nativo === 'button' ? 'onClick, type e disabled' : 'name, value, onChange e disabled'}</code>.
        </p>
      )}
    </section>
  )
}
