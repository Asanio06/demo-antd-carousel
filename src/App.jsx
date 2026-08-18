import { Card, Carousel, Typography } from 'antd'
import styles from './App.module.css'

const { Title, Paragraph } = Typography

const slideClassNames = [
  styles.slideOne,
  styles.slideTwo,
  styles.slideThree,
  styles.slideFour,
]

const slides = ['Slide 1', 'Slide 2', 'Slide 3', 'Slide 4']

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
        <Card className={styles.card} title="Carousel">
          <Carousel autoplay>
            {slides.map((slide, index) => (
              <div key={slide}>
                <div
                  className={`${styles.slide} ${slideClassNames[index]}`}
                  role="img"
                  aria-label={slide}
                >
                  {slide}
                </div>
              </div>
            ))}
          </Carousel>
        </Card>
      </main>
    </div>
  )
}

export default App
