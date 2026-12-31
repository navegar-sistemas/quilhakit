import { Icon, icons, type IconName } from '@/components/ui/icon'

export default function Exemplo() {
  return (
    <>
      {(Object.keys(icons) as IconName[]).map((nome) => (
        <span key={nome} className="flex w-28 flex-col items-center gap-2 py-2 text-xs">
          <Icon name={nome} size={22} />
          {nome}
        </span>
      ))}
    </>
  )
}
