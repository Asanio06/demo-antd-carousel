import { useCallback, useState } from 'react'
import { Carousel } from 'antd'
import DEFAULT_IMAGES from './imagesData'
import styles from './ImageCarousel.module.css'

const AUTOPLAY_SPEED_MS = 3000

/**
 * Carrousel d'images basé sur le Carousel Ant Design 6.
 *
 * Features (validées par le PO) : autoplay + pause au survol, flèches,
 * dots, loop, swipe tactile (draggable + touchMove). Responsive et
 * accessible (navigation clavier via `accessibility`, labels ARIA).
 */
function ImageCarousel({ images = DEFAULT_IMAGES }) {
  const [activeIndex, setActiveIndex] = useState(0)

  const handleAfterChange = useCallback((current) => {
    setActiveIndex(current)
  }, [])

  return (
    <div
      className={styles.carouselRegion}
      role="region"
      aria-roledescription="carrousel"
      aria-label="Carrousel d'images"
    >
      <Carousel
        autoplay
        autoplaySpeed={AUTOPLAY_SPEED_MS}
        pauseOnHover
        arrows
        dots
        dotPlacement="bottom"
        infinite
        draggable
        touchMove
        swipe
        accessibility
        swipeToSlide
        slidesToShow={1}
        slidesToScroll={1}
        afterChange={handleAfterChange}
      >
        {images.map((image) => (
          <div key={image.src} className={styles.slideShell}>
            <figure className={styles.figure}>
              <img
                className={styles.image}
                src={image.src}
                alt={image.alt}
                loading="lazy"
                draggable={false}
              />
              <figcaption className={styles.caption}>
                <span className={styles.captionText}>{image.caption}</span>
              </figcaption>
            </figure>
          </div>
        ))}
      </Carousel>

      {/* Point d'état vivant pour les lecteurs d'écran */}
      <p className={styles.srOnly} aria-live="polite">
        {`Image ${activeIndex + 1} sur ${images.length}`}
      </p>
    </div>
  )
}

export default ImageCarousel
