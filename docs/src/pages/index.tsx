import Link from '@docusaurus/Link'
import Layout from '@theme/Layout'
import type { ReactNode } from 'react'
import styles from './index.module.css'

function HomepageHeader() {
  return (
    <header className={styles.heroBanner}>
      <div className={styles.heroGrid} />
      <div className={styles.heroGlow} />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <span className={styles.heroLabel}>Componentes para Next.js e Tailwind CSS 4</span>
        <h1 className={styles.heroTitle}>quilhakit</h1>
        <p className={styles.heroSubtitle}>Uma CLI que copia componentes React para o seu projeto. O código passa a ser seu, para editar à vontade.</p>
        <code className={styles.heroInstall}>npx quilhakit@latest init</code>
        <div className={styles.heroButtons}>
          <Link className={styles.btnPrimary} to="/guia/introducao">
            Ver Documentação
          </Link>
          <Link className={styles.btnOutline} to="/guia/componentes/visao-geral">
            Componentes
          </Link>
        </div>
      </div>
    </header>
  )
}

const features = [
  { title: 'O código é seu', description: 'Os arquivos vão para dentro do projeto. Não há pacote para importar de node_modules nem versão que quebre a sua tela.' },
  { title: 'Personalização por parâmetros', description: 'Cor, medida e texto são propriedades com valor padrão. Mude em um lugar, no tema inteiro ou no arquivo do componente.' },
  { title: 'Sem dependências extras', description: 'Os componentes usam só o que o projeto já tem: Next.js, React e Tailwind CSS 4.' },
  { title: 'Suas edições ficam', description: 'A CLI nunca troca um arquivo que você mudou, a não ser que você peça com --overwrite.' },
  { title: 'Editor de fluxo', description: 'Blocos, ligações e paleta para montar editores visuais, além de formulários, navegação, dados e avisos.' },
  { title: 'Pronto para IAs', description: 'Guia para colar em qualquer assistente, regras para o AGENTS.md e catálogo em JSON.' },
]

export default function Home(): ReactNode {
  return (
    <Layout title="Navegar Sistemas" description="Documentação técnica do quilhakit: componentes React editáveis para Next.js e Tailwind CSS 4, copiados por uma CLI.">
      <HomepageHeader />
      <main className={styles.mainSection}>
        <div className="container">
          <div className={styles.featuresGrid}>
            {features.map((feature) => (
              <div key={feature.title} className={styles.featureCard}>
                <h2 className={styles.featureTitle}>{feature.title}</h2>
                <p className={styles.featureDescription}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </Layout>
  )
}
