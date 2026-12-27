import './Contact.css'
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react'

// Placeholder: put the client's number here (country code, digits only)
const WHATSAPP = '910000000000'

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault()
    const data = new FormData(e.target)
    const text = `Enquiry from ${data.get('name')} (${data.get('email')})
Check-in: ${data.get('date')}
Guests: ${data.get('guests')}
${data.get('message')}`
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }

  return (
    <section className="contact" id="contact">
      <div>
        <h2>Your Next Escape Awaits</h2>
        <p>Book your stay or enquire now. Our team will be happy to assist you.</p>
        <ul>
          <li><MapPin size={18} /> 123 Serenity Lane, Manali, Himachal Pradesh</li>
          <li><Phone size={18} /> +91 00000 00000</li>
          <li><Mail size={18} /> hello@theaurelia.in</li>
        </ul>
        <a className="btn btn-ghost" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">
          <MessageCircle size={18} /> Chat on WhatsApp
        </a>
      </div>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Your Name" aria-label="Your name" required />
        <input name="email" type="email" placeholder="Your Email" aria-label="Your email" required />
        <input name="date" type="date" aria-label="Check-in date" required />
        <input name="guests" type="number" min="1" max="10" placeholder="Guests" aria-label="Guests" required />
        <textarea name="message" rows="3" placeholder="Message (Optional)" aria-label="Message" />
        <button type="submit" className="btn btn-solid">Send Enquiry →</button>
      </form>
    </section>
  )
}