import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { inputClass, labelClass } from '../UI/FormField'
import { getToday } from '../../utils/helpers'

const today = getToday()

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
    <section className="rounded-xl border border-primary/10 bg-white px-5 py-8 sm:px-8 sm:py-10">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold text-secondary">StayNest Kochi</p>
        <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-primary sm:text-5xl">
          Find apartments, villas and rooms in Kochi
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-primary/70 sm:text-base">
          Browse homes by locality, property type and move-in date. Enquire
          on a home you like and pay an advance to lock it in.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-8 grid gap-3 rounded-xl border border-primary/10 bg-sage/20 p-4 md:grid-cols-[1.4fr_1fr_1fr_auto] md:items-end"
      >
        <div>
          <label htmlFor="hero-location" className={labelClass}>
            Location
          </label>
          <input
            id="hero-location"
            name="search"
            type="text"
            value={form.search}
            onChange={handleChange}
            placeholder="City or area"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="hero-category" className={labelClass}>
            Property type
          </label>
          <select
            id="hero-category"
            name="category"
            value={form.category}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="All">Any type</option>
            <option value="Apartment">Apartment</option>
            <option value="Villa">Villa</option>
            <option value="Room">Room</option>
          </select>
        </div>

        <div>
          <label htmlFor="hero-move-in" className={labelClass}>
            Move-in date
          </label>
          <input
            id="hero-move-in"
            name="moveIn"
            type="date"
            min={today}
            value={form.moveIn}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <button
          type="submit"
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-secondary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary"
        >
          Search
        </button>
      </form>
    </section>
  )
}

export default Hero
