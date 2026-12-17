import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CalendarDays, MapPin, Search, Tag } from 'lucide-react'

const today = new Date().toISOString().split('T')[0]
const popularCities = ['Kakkanad', 'Edappally', 'Marine Drive', 'Tripunithura']

const inputClass =
  'w-full rounded-2xl border border-primary/15 bg-white px-4 py-3 pl-11 text-sm text-primary placeholder:text-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage'

const labelClass = 'mb-1.5 block text-xs font-semibold text-primary'

function Hero() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [moveIn, setMoveIn] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const params = new URLSearchParams()
    if (search.trim()) params.set('search', search.trim())
    if (category !== 'All') params.set('category', category)
    if (moveIn) params.set('moveIn', moveIn)
    const query = params.toString()
    navigate(query ? `/properties?${query}` : '/properties')
  }

  return (
    <section className="relative overflow-hidden rounded-[2.5rem] bg-primary px-5 py-12 text-white shadow-xl sm:px-10 sm:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-sage/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-sage/10"
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-sage">
          StayNest Rentals
        </p>
        <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-5xl">
          Find apartments, villas and rooms in Kochi
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
          Browse homes by city, property type and move-in date. Enquire on a
          home you like and pay a small advance to lock it in.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="relative mx-auto mt-10 grid max-w-4xl gap-3 rounded-3xl bg-white p-4 shadow-lg md:grid-cols-[1.4fr_1fr_1fr_auto] md:items-end"
      >
        <div>
          <label htmlFor="hero-location" className={labelClass}>
            Location
          </label>
          <div className="relative">
            <MapPin
              size={18}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary"
            />
            <input
              id="hero-location"
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="City or area"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="hero-category" className={labelClass}>
            Property type
          </label>
          <div className="relative">
            <Tag
              size={18}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary"
            />
            <select
              id="hero-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className={inputClass}
            >
              <option value="All">Any type</option>
              <option value="Apartment">Apartment</option>
              <option value="Villa">Villa</option>
              <option value="Room">Room</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="hero-move-in" className={labelClass}>
            Move-in date
          </label>
          <div className="relative">
            <CalendarDays
              size={18}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary"
            />
            <input
              id="hero-move-in"
              type="date"
              min={today}
              value={moveIn}
              onChange={(event) => setMoveIn(event.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-primary px-6 text-sm font-semibold text-white transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
        >
          <Search size={18} />
          Search
        </button>
      </form>

      <div className="relative mt-6 flex flex-wrap items-center justify-center gap-2 text-sm text-white/70">
        <span>Popular:</span>
        {popularCities.map((city) => (
          <Link
            key={city}
            to={`/properties?search=${city}`}
            className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-4 font-medium text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
          >
            {city}
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Hero
