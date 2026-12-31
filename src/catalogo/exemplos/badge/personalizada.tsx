import { Badge } from '@/components/ui/badge'

export default function Exemplo() {
  return (
    <>
      <Badge background="#7c5cff" color="#fff">Novo</Badge>
      <Badge background="transparent" color="#8fc2ff" radius={4} fontSize={12} className="border border-[#8fc2ff]">
        Beta
      </Badge>
    </>
  )
}
