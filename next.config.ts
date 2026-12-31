import type { NextConfig } from 'next'

const config: NextConfig = {
  // Lido só durante o build, para montar as tabelas de propriedades.
  serverExternalPackages: ['typescript'],
}

export default config
