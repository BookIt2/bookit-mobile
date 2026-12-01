import { useState } from 'react'
import './App.css'

const services = [
  { id: 'classic-cut', name: 'Classic cut', minutes: 30, price: 38 },
  { id: 'skin-fade', name: 'Skin fade', minutes: 45, price: 45 },
  { id: 'beard-trim', name: 'Beard trim', minutes: 20, price: 22 },
  { id: 'cut-and-beard', name: 'Cut & beard', minutes: 45, price: 58 },
  { id: 'kids-cut', name: 'Kids cut', minutes: 30, price: 28 },
]

export default function App() {
  const [selectedId, setSelectedId] = useState('skin-fade')
  const selectedService = services.find((service) => service.id === selectedId)

  return (
    <main className="booking-screen">
      <header className="shop-header">
        <p>BookIt · Barbershop</p>
        <h1>Marlowe Barber Co.</h1>
        <p>214 Hollis St.</p>
      </header>

      <fieldset>
        <legend>Choose a service</legend>

        {services.map((service) => (
        <p key={service.id}>
        <label>
        <input
        type="radio"
        name="service"
        value={service.id}
        checked={selectedId === service.id}
       onChange={() => setSelectedId(service.id)}
       />
        {' '}{service.name} · {service.minutes} min · ${service.price}
        </label>
          </p>
        ))}
      </fieldset>

      <p aria-live="polite">
        <strong>Your selection:</strong> {selectedService.name} ·{' '}
        {selectedService.minutes} min · ${selectedService.price}
      </p>
    </main>
  )
}