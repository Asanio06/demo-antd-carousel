import { Card, Typography } from 'antd'
import ImageCarousel from './components/ImageCarousel/ImageCarousel'
import styles from './App.module.css'

const { Title, Paragraph, Text } = Typography

function App() {
  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <Typography>
          <Title level={2} className={styles.title}>
            Demo AntD Carousel
          </Title>
          <Paragraph className={styles.subtitle}>
            React 19 + Ant Design 6 + Vite + CSS Modules
          </Paragraph>
        </Typography>
      </header>

      <main className={styles.content}>
        <Card className={styles.card} title="Carrousel d'images">
          <Paragraph className={styles.cardDescription}>
            <Text type="secondary">
              Autoplay, flèches, dots, loop, swipe tactile, pause au survol — le tout
              responsive et accessible.
            </Text>
          </Paragraph>
          <ImageCarousel />
        </Card>
      </main>
    </div>
  )
}

export default App
