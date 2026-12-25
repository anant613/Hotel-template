import { useState } from 'react'
import './Navbar.css'

const links = ['Home', 'Rooms', 'Amenities', 'Gallery', 'About', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Home')

  return (
    <header className="nav">
      <a href="#home" className="logo">
        The Aurelia
        <small>Boutique Retreat</small>
      </a>

      <button className="nav-toggle" onClick={() => setOpen(!open)} aria-expanded={open}>
        {open ? 'Close' : 'Menu'}
      </button>

      <nav className={open ? 'nav-links open' : 'nav-links'}>
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className={active === link ? 'active' : ''}
            onClick={() => { setActive(link); setOpen(false) }}
          >
            {link}
          </a>
        ))}
      </nav>

      <a href="#contact" className="btn btn-solid nav-cta">Book Your Stay →</a>
    </header>
  )
}