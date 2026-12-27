import './Amenities.css'
import { Waves, UtensilsCrossed, Flower2, Wifi, ConciergeBell, Luggage } from 'lucide-react'

const amenities = [
  { name: 'Infinity Pool', Icon: Waves },
  { name: 'Fine Dining', Icon: UtensilsCrossed },
  { name: 'Spa & Wellness', Icon: Flower2 },
  { name: 'Free Wi-Fi', Icon: Wifi },
  { name: 'Room Service', Icon: ConciergeBell },
  { name: 'Travel Assistance', Icon: Luggage },
]

export default function Amenities() {
  return (
    <section className="amenities" id="amenities">
      <div className="amenities-heading">
        <p>Our Amenities</p>
        <h2>Designed<br />Around You</h2>
      </div>

      <ul className="amenities-list">
        {amenities.map(({ name, Icon }) => (
          <li key={name}>
            <span className="amenity-icon">
              <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
            </span>
            {name}
          </li>
        ))}
      </ul>
    </section>
  )
}