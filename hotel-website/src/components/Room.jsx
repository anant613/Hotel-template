import './Room.css'

const rooms = [
  { name: 'Deluxe Room', guests: 2, price: '₹7,999', image: '/images/deluxe.jpg' },
  { name: 'Premium Suite', guests: 3, price: '₹11,999', image: '/images/premium.jpg' },
  { name: 'Presidential Suite', guests: 4, price: '₹15,999', image: '/images/presidential.jpg' },
]

export default function Rooms() {
  return (
    <section className="rooms" id="rooms">
      <div className="rooms-photo" />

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