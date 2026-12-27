import './Footer.css'

const links = ['Home', 'Rooms', 'Amenities', 'Gallery', 'About', 'Contact']
// Replace with the client's profile links
const socials = [
  { name: 'Instagram', url: 'https://instagram.com' },
  { name: 'Facebook', url: 'https://facebook.com' },
  { name: 'YouTube', url: 'https://youtube.com' },
  { name: 'X', url: 'https://x.com' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <a href="#home" className="footer-logo">
          The Aurelia
          <small>Boutique Retreat</small>
        </a>

        <nav>
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`}>{link}</a>
          ))}
        </nav>

        <div className="footer-socials">
          {socials.map((s) => (
            <a key={s.name} href={s.url} target="_blank" rel="noreferrer">{s.name}</a>
          ))}
        </div>

        <p className="footer-tagline">Stay. Unwind. Repeat.</p>
      </div>

      <p className="footer-copy">© {new Date().getFullYear()} The Aurelia. All rights reserved.</p>
    </footer>
  )
}