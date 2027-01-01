import { useEffect, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search, SearchX, X } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import PropertyCard from '../../Components/Property/PropertyCard'
import Button from '../../Components/UI/Button'
import EmptyState from '../../Components/UI/EmptyState'
import Pagination from '../../Components/UI/Pagination'
import { inputClass } from '../../Components/UI/FormField'
import { fetchProperty } from '../../Redux/Slice/propertySlice'

const categories = ['All', 'Apartment', 'Villa', 'Room']
const PAGE_SIZE = 6

function getFilters(searchParams) {
  const category = searchParams.get('category')

  return {
    search: searchParams.get('search') ?? '',
    category: categories.includes(category) ? category : 'All',
  }
}

function applyFilters(properties, filters) {
  const searchText = filters.search.trim().toLowerCase()

  return properties.filter((property) => {
    if (filters.category !== 'All' && property.category !== filters.category) {
      return false
    }

    if (!searchText) return true

    const haystack =
      `${property.title} ${property.locality} ${property.category} ${property.configuration}`.toLowerCase()

    return haystack.includes(searchText)
  })
}

function getCurrentPage(searchParams, totalPages) {
  const requestedPage = Number(searchParams.get('page') ?? 1)
  return Number.isInteger(requestedPage) && requestedPage >= 1
    ? Math.min(requestedPage, totalPages)
    : 1
}

function AllProperties() {
  const dispatch = useDispatch()
  const [searchParams, setSearchParams] = useSearchParams()
  const searchInputRef = useRef(null)
  const allProperties = useSelector(
    (state) => state.propertyReducer.filterProperty,
  )

  useEffect(() => {
    dispatch(fetchProperty())
  }, [dispatch])

  const filters = getFilters(searchParams)
  const filteredProperties = applyFilters(allProperties, filters)

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProperties.length / PAGE_SIZE),
  )
  const currentPage = getCurrentPage(searchParams, totalPages)
  const paginatedProperties = filteredProperties.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  )

  const updateParams = (updates) => {
    const params = new URLSearchParams(searchParams)

    if (!('page' in updates)) {
      params.delete('page')
    }

    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        params.set(key, value)
      } else {
        params.delete(key)
      }
    })

    setSearchParams(params)
  }

  const handleSearchSubmit = (event) => {
    event.preventDefault()
    const search = new FormData(event.currentTarget).get('search') ?? ''
    updateParams({ search: String(search).trim() })
  }

  const handleClearSearch = () => {
    searchInputRef.current.value = ''
    updateParams({ search: '' })
  }

  const buildCategoryUrl = (value) => {
    const params = new URLSearchParams(searchParams)
    params.delete('page')

    if (value === 'All') {
      params.delete('category')
    } else {
      params.set('category', value)
    }

    const query = params.toString()
    return query ? `/properties?${query}` : '/properties'
  }

  const buildPageHref = (page) => {
    const params = new URLSearchParams(searchParams)

    if (page <= 1) {
      params.delete('page')
    } else {
      params.set('page', String(page))
    }

    const query = params.toString()
    return query ? `/properties?${query}` : '/properties'
  }

  const handlePageNavigate = () => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    document.getElementById('properties-results')?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <main className='mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8'>
      <h1 className='page-title'>All homes</h1>
      <p aria-live='polite' className='mt-2 tabular-nums text-primary/80'>
        {filteredProperties.length}{' '}
        {filteredProperties.length === 1 ? 'home' : 'homes'} found
        {filters.search && (
          <>
            {' '}
            for <span className='font-semibold text-primary'>“{filters.search}”</span>
          </>
        )}
      </p>

      <form onSubmit={handleSearchSubmit} className='mt-6 flex flex-col gap-2 sm:flex-row'>
        <div className='relative min-w-0 flex-1'>
          <Search
            size={17}
            className='pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary'
          />
          <label htmlFor='property-search' className='sr-only'>
            Search homes
          </label>
          <input
            key={filters.search}
            ref={searchInputRef}
            id='property-search'
            name='search'
            type='text'
            inputMode='search'
            autoComplete='off'
            defaultValue={filters.search}
            placeholder='Search by locality, project or type'
            className={`${inputClass} peer pl-10 pr-11`}
          />
          <button
            type='button'
            aria-label='Clear search'
            onClick={handleClearSearch}
            className='absolute right-2 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-primary/60 transition hover:bg-primary/5 hover:text-primary peer-placeholder-shown:invisible focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
          >
            <X size={16} />
          </button>
        </div>
        <Button type='submit'>Search</Button>
      </form>

      <div className='mt-5 flex flex-wrap items-center gap-2'>
        {categories.map((value) => (
          <Link
            key={value}
            to={buildCategoryUrl(value)}
            aria-current={filters.category === value ? 'true' : undefined}
            className={`inline-flex min-h-11 items-center rounded-md px-5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
              filters.category === value
                ? 'bg-primary text-white'
                : 'border border-primary/15 bg-white text-primary hover:bg-sage/30'
            }`}
          >
            {value === 'All' ? 'All types' : value}
          </Link>
        ))}
      </div>

      <section id='properties-results' className='mt-8 scroll-mt-32'>
        {filteredProperties.length > 0 ? (
          <>
            <div className='grid gap-5 sm:grid-cols-2 xl:grid-cols-3'>
              {paginatedProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
            <div className='mt-10'>
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                buildPageHref={buildPageHref}
                onNavigate={handlePageNavigate}
              />
            </div>
          </>
        ) : (
          <EmptyState
            icon={SearchX}
            title='No homes found'
            text='Try a different search or choose another property type.'
            actionLabel='Show all homes'
            actionTo='/properties'
          />
        )}
      </section>
    </main>
  )
}

export default AllProperties
