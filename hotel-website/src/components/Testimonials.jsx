import { useState } from 'react'
import './Testimonials.css'

// Sample text only: replace with real guest reviews before going live
const stories = [
  { quote: 'An unforgettable experience! The hospitality, ambience and attention to detail were simply outstanding.', author: 'Sample Guest, Delhi' },
  { quote: 'Sample review: a second guest story about the rooms and the mountain views goes here.', author: 'Sample Guest, Mumbai' },
  { quote: 'Sample review: a third guest story about the food and service goes here.', author: 'Sample Guest, Pune' },
]

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const move = (step) => setIndex((i) => (i + step + stories.length) % stories.length)
  const { quote, author } = stories[index]

  return (
    <section className="stories" id="about">
      <div className="stories-heading">
        <p>Guest Stories</p>
        <h2>Memories<br />That Last</h2>
      </div>

      <blockquote aria-live="polite">
        <p>“{quote}”</p>
        <footer>— {author}</footer>
      </blockquote>

      <div className="stories-controls">
        <button onClick={() => move(-1)} aria-label="Previous story">←</button>
        <button onClick={() => move(1)} aria-label="Next story">→</button>
      </div>
    </section>
  )
}