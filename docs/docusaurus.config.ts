import type * as Preset from '@docusaurus/preset-classic'
import type { Config } from '@docusaurus/types'
import { themes } from 'prism-react-renderer'

const config: Config = {
  title: 'quilhakit - Documentação Técnica',
  tagline: 'Componentes React para Next.js que você copia para o seu projeto e edita à vontade',
  favicon: 'img/favicon.ico',
  url: 'http://localhost:4200',
  baseUrl: '/',
  organizationName: 'Navegar Sistemas',
  projectName: 'quilhakit',
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  i18n: {
    defaultLocale: 'pt-BR',
    locales: ['pt-BR'],
  },
  presets: [
    [
      'classic',
      {
        docs: {
          id: 'guia',
          path: 'docs/guia',
          routeBasePath: 'guia',
          sidebarPath: './sidebars.ts',
          editUrl: undefined,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],
  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'contribuindo',
        path: 'docs/contribuindo',
        routeBasePath: 'contribuindo',
        sidebarPath: './sidebarsContribuindo.ts',
        editUrl: undefined,
      },
    ],
  ],
  markdown: {
    // As páginas são .md comuns, então < e { no texto não viram JSX.
    format: 'detect',
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
      onBrokenMarkdownImages: 'throw',
    },
  },
  themes: ['@docusaurus/theme-mermaid'],
  themeConfig: {
    navbar: {
      title: 'quilhakit',
      logo: {
        alt: 'Navegar Sistemas',
        src: 'img/logo-claro.png',
        srcDark: 'img/logo.png',
      },
      items: [
        { to: '/guia/introducao', label: 'Guia', position: 'left' },
        { to: '/guia/componentes/visao-geral', label: 'Componentes', position: 'left' },
        { to: '/contribuindo/desenvolvimento', label: 'Contribuindo', position: 'left' },
        { href: 'https://github.com/navegar-sistemas/quilhakit', label: 'GitHub', position: 'right' },
        { href: 'https://www.npmjs.com/package/quilhakit', label: 'npm', position: 'right' },
        { href: 'https://navegarsistemas.com.br/', label: 'Navegar Sistemas', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentação',
          items: [
            { label: 'Guia', to: '/guia/introducao' },
            { label: 'Componentes', to: '/guia/componentes/visao-geral' },
            { label: 'Contribuindo', to: '/contribuindo/desenvolvimento' },
          ],
        },
        {
          title: 'Links',
          items: [
            { label: 'GitHub', href: 'https://github.com/navegar-sistemas/quilhakit' },
            { label: 'npm', href: 'https://www.npmjs.com/package/quilhakit' },
          ],
        },
        {
          title: 'Institucional',
          items: [
            { label: 'Navegar Sistemas', href: 'https://navegarsistemas.com.br/' },
            { label: 'Contato', href: 'mailto:contato@navegarsistemas.com.br' },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Navegar Sistemas. Todos os direitos reservados.`,
    },
    prism: {
      theme: themes.github,
      darkTheme: themes.dracula,
      additionalLanguages: ['bash', 'json'],
    },
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
    },
  } satisfies Preset.ThemeConfig,
}

export default config
