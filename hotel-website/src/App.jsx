import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Rooms from './components/Room'
import Amenities from './components/Amenities'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
 
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Rooms />
        <Amenities />
        <Gallery />
        <Testimonials />
      </main>
    </>
  )
}