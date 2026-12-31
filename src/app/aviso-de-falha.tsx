'use client'

import { useRouter } from 'next/navigation'
import { Alert } from '@/components/ui/alert'

export function AvisoDeFalha() {
  const router = useRouter()

  return (
    <Alert tone="warning" title="Campo Ativo falhou na última publicação" action="Ver ativos" onAction={() => router.push('/ativos')} width="100%">
      A versão 1.3 continua no ar.
    </Alert>
  )
}
