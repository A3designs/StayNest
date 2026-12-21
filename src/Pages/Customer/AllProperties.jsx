import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { X } from 'lucide-react'
import PropertyCard from '../../Components/Customer/PropertyCard'
import Button from '../../Components/Common/Button'
import EmptyState from '../../Components/Common/EmptyState'
import Pagination from '../../Components/Common/Pagination'
import { inputClass } from '../../Components/Common/FormField'
import { pageContainerClass } from '../../Components/Common/uiClasses'
import { useAppSelector } from '../../store/store'
import { selectAllProperties } from '../../store/properties'
import { selectSavedPropertyIds } from '../../store/wishlist'

const categories = ['All', 'Apartment', 'Villa', 'Room']
const PAGE_SIZE = 6

function getFilters(sp) {
  return {
    search: sp.get('search') ?? '',
    category: sp.get('category') ?? 'All',
    wishlistOnly: sp.get('wishlist') === 'true',
  }
}

function applyFilters(properties, filters, savedPropertyIds) {
  const { search, category, wishlistOnly } = filters
  const q = search.trim().toLowerCase()

  return properties.filter((p) => {
    if (category !== 'All' && p.category !== category) return false
    if (wishlistOnly && !savedPropertyIds.includes(p.id)) return false
    if (q) {
      const hay = `${p.title} ${p.city} ${p.area} ${p.category} ${p.configuration}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
}

function getCurrentPage(sp, totalPages) {
  const n = Number(sp.get('page') ?? 1)
  return Number.isInteger(n) && n >= 1 ? Math.min(n, totalPages) : 1
}

function AllProperties() {
  const [searchParams, setSearchParams] = useSearchParams()
  const allProperties = useAppSelector(selectAllProperties)
  const savedPropertyIds = useAppSelector(selectSavedPropertyIds)

  const filters = getFilters(searchParams)
  const { search, category, wishlistOnly } = filters
  const [searchInput, setSearchInput] = useState(search)

  const updateParams = (updates) => {
    const params = new URLSearchParams(searchParams)
    if (!('page' in updates)) params.delete('page')
    Object.entries(updates).forEach(([key, value]) => {
      if (value) params.set(key, value)
      else params.delete(key)
    })
    setSearchParams(params)
  }

  const buildCategoryUrl = (value) => {
    const params = new URLSearchParams(searchParams)
    params.delete('page')
    if (value === 'All') params.delete('category')
    else params.set('category', value)
    const query = params.toString()
    return query ? `/properties?${query}` : '/properties'
  }

  const filtered = applyFilters(allProperties, filters, savedPropertyIds)
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = getCurrentPage(searchParams, totalPages)
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const buildPageHref = (page) => {
    const params = new URLSearchParams(searchParams)
    if (page <= 1) params.delete('page')
    else params.set('page', String(page))
    const q = params.toString()
    return q ? `/properties?${q}` : '/properties'
  }

  const handlePageNavigate = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('properties-results')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }

  const handleSearchSubmit = (event) => {
    event.preventDefault()
    updateParams({ search: searchInput.trim() })
  }

  const hasFilters = Boolean(search || category !== 'All' || wishlistOnly)

  return (
    <main className={`${pageContainerClass} py-8 sm:py-10`}>
      <h1 className="page-title">All homes</h1>
      <p aria-live="polite" className="mt-2 text-primary/80">
        {filtered.length} {filtered.length === 1 ? 'home' : 'homes'} found
      </p>

      <form onSubmit={handleSearchSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
        <div className="min-w-0 flex-1">
          <label htmlFor="property-search" className="sr-only">Search homes</label>
          <input
            id="property-search"
            type="search"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search by area, project or type"
            className={inputClass}
          />
        </div>
        <Button type="submit" className="sm:shrink-0">Search</Button>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {categories.map((value) => (
          <Link
            key={value}
            to={buildCategoryUrl(value)}
            aria-current={category === value ? 'true' : undefined}
            className={`inline-flex min-h-11 items-center rounded-lg px-4 text-sm font-semibold transition ${
              category === value ? 'bg-primary text-white' : 'border border-primary/15 bg-white text-primary hover:bg-sage'
            }`}
          >
            {value === 'All' ? 'All types' : value}
          </Link>
        ))}

        <button
          type="button"
          aria-pressed={wishlistOnly}
          onClick={() => updateParams({ wishlist: wishlistOnly ? '' : 'true' })}
          className={`inline-flex min-h-11 items-center rounded-lg px-4 text-sm font-semibold transition ${
            wishlistOnly ? 'bg-secondary text-white' : 'border border-primary/15 bg-white text-primary hover:bg-sage'
          }`}
        >
          Wishlist only
        </button>
      </div>

      {hasFilters && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {search && (
            <span className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-sage py-1 pl-3.5 pr-1.5 text-xs font-semibold text-primary">
              <span className="min-w-0 truncate">Search: {search}</span>
              <button type="button" aria-label="Remove search filter" onClick={() => { setSearchInput(''); updateParams({ search: '' }) }} className="inline-flex size-8 shrink-0 items-center justify-center rounded-md transition hover:bg-primary/10">
                <X size={13} />
              </button>
            </span>
          )}
          {wishlistOnly && (
            <span className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-sage py-1 pl-3.5 pr-1.5 text-xs font-semibold text-primary">
              <span>Wishlist only</span>
              <button type="button" aria-label="Remove wishlist filter" onClick={() => updateParams({ wishlist: '' })} className="inline-flex size-8 shrink-0 items-center justify-center rounded-md transition hover:bg-primary/10">
                <X size={13} />
              </button>
            </span>
          )}
          <Link to="/properties" className="text-sm font-semibold text-secondary underline-offset-4 hover:underline">Clear all</Link>
        </div>
      )}

      <section id="properties-results" className="mt-8 scroll-mt-32">
        {filtered.length > 0 ? (
          <>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {paginated.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
            <div className="mt-10">
              <Pagination currentPage={currentPage} totalPages={totalPages} buildPageHref={buildPageHref} onNavigate={handlePageNavigate} />
            </div>
          </>
        ) : allProperties.length === 0 ? (
          <EmptyState title="No homes listed yet" text="Properties will appear here once they are added." actionLabel="Browse all homes" actionTo="/properties" />
        ) : (
          <EmptyState title="No homes match your search" text="Try a different search or clear the filters." actionLabel="Clear all filters" actionTo="/properties" />
        )}
      </section>
    </main>
  )
}

export default AllProperties
