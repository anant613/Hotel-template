import './Hero.css'
import heroImg from '../images/Testimage2.png'

export default function Hero() {
  return (
    <section
      className="hero"
      id="home"
      style={{ '--hero-bg': `url(${heroImg})` }}
    >
      <p className="hero-tags">Luxury • Comfort • Tranquility</p>
      <h1>
        An Escape
        <span>Beyond Ordinary.</span>
      </h1>
      <p className="hero-text">
        Experience timeless luxury, exceptional hospitality and breathtaking views at The Aurelia.
      </p>
      <div className="hero-actions">
        <a href="#rooms" className="btn btn-solid">Explore Rooms →</a>
        <a href="#gallery" className="btn btn-ghost">▶ Watch Tour</a>
      </div>
    </section>
  )
}