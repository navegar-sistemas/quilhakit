'use client'

import { Button } from '@/components/ui/button'
import { toast } from '@/components/ui/toast'

export default function Exemplo() {
  return (
    <Button
      variant="secondary"
      onClick={() =>
        toast({
          tone: 'info',
          icon: 'download',
          message: 'Relatório pronto',
          action: 'Baixar',
          onAction: () => toast({ message: 'Download iniciado' }),
          duration: 10000,
        })
      }
    >
      Gerar relatório
    </Button>
  )
}
