import './Gallery.css'
import dining from '../images/gallery-1.jpg'
import spa from '../images/gallery-2.jpg'
import lounge from '../images/gallery-3.jpg'
import pool from '../images/gallery-4.jpg'

const photos = [
  { src: dining, alt: 'Terrace dining with mountain view' },
  { src: spa, alt: 'Spa towels and candles' },
  { src: lounge, alt: 'Lounge with chandelier' },
  { src: pool, alt: 'Pool at dusk' },
]

export default function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <div className="gallery-heading">
        <p>Our Gallery</p>
        <h2>A Glimpse<br />of Aurelia</h2>
        <a href="#gallery">Explore Gallery →</a>
      </div>

      <div className="gallery-strip">
        {photos.map((photo) => (
          <figure key={photo.alt}>
            <img src={photo.src} alt={photo.alt} loading="lazy" />
          </figure>
        ))}
      </div>
    </section>
  )
}