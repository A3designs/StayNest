import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CalendarDays, MapPin, Search, Tag } from 'lucide-react'
import { inputClass, labelClass } from '../UI/FormField'
import { getToday } from '../../utils/format'

const today = getToday()
const popularCities = ['Kakkanad', 'Edappally', 'Marine Drive', 'Tripunithura']

const heroInputClass = `${inputClass} pl-11`

function Hero() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ search: '', category: 'All', moveIn: '' })

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const params = new URLSearchParams()
    if (form.search.trim()) params.set('search', form.search.trim())
    if (form.category !== 'All') params.set('category', form.category)
    if (form.moveIn) params.set('moveIn', form.moveIn)
    const query = params.toString()
    navigate(query ? `/properties?${query}` : '/properties')
  }

  return (
    <section className="relative overflow-hidden rounded-[2.5rem] bg-primary px-5 py-10 text-white shadow-xl sm:px-10 sm:py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-sage/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-sage/10"
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <h1 className="text-3xl font-bold leading-tight tracking-tight text-balance sm:text-5xl">
          Find apartments, villas and rooms in Kochi
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
          Browse homes by locality, property type and move-in date. Enquire
          on a home you like and pay an advance to lock it in.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="relative mx-auto mt-10 grid max-w-4xl gap-3 rounded-3xl bg-white p-4 shadow-panel md:grid-cols-[1.4fr_1fr_1fr_auto] md:items-end"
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
              name="search"
              type="text"
              value={form.search}
              onChange={handleChange}
              placeholder="City or area"
              className={heroInputClass}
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
              name="category"
              value={form.category}
              onChange={handleChange}
              className={heroInputClass}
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
              name="moveIn"
              type="date"
              min={today}
              value={form.moveIn}
              onChange={handleChange}
              className={heroInputClass}
            />
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-primary px-6 text-sm font-semibold text-white transition-[color,background-color,transform] duration-150 ease-out-strong active:scale-[0.96] motion-reduce:transition-none motion-reduce:active:scale-100 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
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
