import './Room.css'

import roomImg from '../images/room-main.jpg'
import deluxeImg from '../images/deluxe.jpg'
import premiumImg from '../images/premium.jpg'
import presidentialImg from '../images/presidential.jpg'

const rooms = [
  { name: 'Deluxe Room', guests: 2, price: '₹7,999', image: deluxeImg },
  { name: 'Premium Suite', guests: 3, price: '₹11,999', image: premiumImg },
  { name: 'Presidential Suite', guests: 4, price: '₹15,999', image: presidentialImg },
]

export default function Rooms() {
  return (
    <section className="rooms" id="rooms">
      <img className="rooms-photo" src={roomImg} alt="Bedroom with a mountain view" />

      <div className="rooms-content">
        <div className="rooms-intro">
          <p className="rooms-label">Our Rooms</p>
          <h2>Stay in Comfort</h2>
          <p>Elegant rooms, curated for your perfect stay. From cozy retreats to luxurious suites.</p>
          <a href="#contact" className="btn btn-solid">View All Rooms →</a>
        </div>

        <div className="room-list">
          {rooms.map((room) => (
            <article className="room-card" key={room.name}>
              <img src={room.image} alt={room.name} loading="lazy" />
              <div className="room-info">
                <h3>{room.name}</h3>
                <p>{room.guests} Guests</p>
                <p className="room-price">{room.price} / night</p>
                <a href="#contact" className="room-arrow" aria-label={`Enquire about ${room.name}`}>→</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}