import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { MenuPrincipal } from '@/catalogo/menu-principal'
import { Toaster } from '@/components/ui/toast'
import './globals.css'

export const metadata: Metadata = {
  title: { default: 'quilhakit', template: '%s | quilhakit' },
  description: 'Componentes React para Next.js que você copia para o seu projeto e edita à vontade.',
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="font-sans antialiased">
        <div className="min-h-dvh lg:flex">
          <MenuPrincipal />
          <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 lg:px-[34px]">{children}</main>
        </div>
        <Toaster />
      </body>
    </html>
  )
}
