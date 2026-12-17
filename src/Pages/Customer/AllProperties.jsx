import { Link, useSearchParams } from 'react-router-dom'
import { CalendarDays, Home, SearchX } from 'lucide-react'
import PropertyCard from '../../Components/Property/PropertyCard'

// TODO: Replace with JSON Server fetch (backend by teammate) — GET /properties
const dummyProperties = [
  {
    id: 1,
    title: '3 BHK in Tata Tritvam, Marine Drive',
    category: 'Apartment',
    configuration: '3 BHK',
    city: 'Kochi',
    area: 'Marine Drive',
    rent: 75000,
    bedrooms: 3,
    bathrooms: 3,
    maxOccupants: 6,
    furnishing: 'Fully Furnished',
    areaSqft: 2188,
    availableFrom: '2026-12-20',
    agreementMonths: 11,
    depositAmount: 225000,
    rating: 4.7,
    reviewCount: 128,
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['WiFi', 'Pool', 'Gym', 'Clubhouse', 'Parking', 'Lift', 'Power Backup', 'Security'],
    description:
      'A premium 3 BHK apartment in Tata Tritvam, Marine Drive, facing the Queens Walkway and backwaters. Large living spaces and clubhouse amenities, minutes from MG Road and the Kochi Metro.',
  },
  {
    id: 2,
    title: '4 BHK Villa in Skyline Ranch II, Tripunithura',
    category: 'Villa',
    configuration: '4 BHK Villa',
    city: 'Kochi',
    area: 'Tripunithura',
    rent: 62000,
    bedrooms: 4,
    bathrooms: 4,
    maxOccupants: 8,
    furnishing: 'Fully Furnished',
    areaSqft: 3200,
    availableFrom: '2027-01-10',
    agreementMonths: 11,
    depositAmount: 124000,
    rating: 4.8,
    reviewCount: 86,
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['Garden', 'Clubhouse', 'Pool', 'Parking', 'WiFi', 'AC', 'Modular Kitchen', 'Security'],
    description:
      'A spacious garden bungalow in Skyline Ranch II, a gated community in Tripunithura with landscaped open spaces. Calm residential streets near the metro terminus, railway station and Sree Poornathrayeesa Temple.',
  },
  {
    id: 3,
    title: 'Single Room near Infopark, Kakkanad',
    category: 'Room',
    configuration: 'Single Room',
    city: 'Kochi',
    area: 'Kakkanad',
    rent: 7500,
    bedrooms: 1,
    bathrooms: 1,
    maxOccupants: 1,
    furnishing: 'Semi Furnished',
    areaSqft: 250,
    availableFrom: '2026-12-18',
    agreementMonths: 11,
    depositAmount: 7500,
    rating: 4.3,
    reviewCount: 19,
    images: [
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['WiFi', 'AC', 'Washing Machine', 'Workspace', 'Near Infopark'],
    description:
      'A neat single room in Kakkanad, a short walk from Infopark and SmartCity. Study desk and attached bathroom make it a practical base for IT professionals starting out in Kochi.',
  },
  {
    id: 4,
    title: '2 BHK in Purva Eternity, Kakkanad',
    category: 'Apartment',
    configuration: '2 BHK',
    city: 'Kochi',
    area: 'Kakkanad',
    rent: 20000,
    bedrooms: 2,
    bathrooms: 2,
    maxOccupants: 4,
    furnishing: 'Semi Furnished',
    areaSqft: 1150,
    availableFrom: '2027-01-01',
    agreementMonths: 11,
    depositAmount: 40000,
    rating: 4.6,
    reviewCount: 74,
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1556912167-f556f1f39fdf?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['WiFi', 'Parking', 'Gym', 'Pool', 'Lift', 'Clubhouse', 'Power Backup'],
    description:
      'A ready-to-move 2 BHK in Purva Eternity on Kakkanad-Pallikara Road, inside a large gated township near Infopark. Community pool, gym and clubhouse right downstairs.',
  },
  {
    id: 5,
    title: '4 BHK Villa in Atmosphere, Panangad',
    category: 'Villa',
    configuration: '4 BHK Villa',
    city: 'Kochi',
    area: 'Panangad',
    rent: 68000,
    bedrooms: 4,
    bathrooms: 4,
    maxOccupants: 8,
    furnishing: 'Fully Furnished',
    areaSqft: 3600,
    availableFrom: '2027-02-01',
    agreementMonths: 12,
    depositAmount: 136000,
    rating: 4.8,
    reviewCount: 57,
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['Garden', 'Parking', 'WiFi', 'AC', 'Modular Kitchen', 'Clubhouse', 'Security'],
    description:
      'A luxury 4 BHK villa in Atmosphere, Panangad, a gated Prime Meridian community near Lakeshore Hospital. Generous living spaces, landscaped greens and backwater-side calm.',
  },
  {
    id: 6,
    title: 'Twin-Sharing Room near Lulu Mall, Edappally',
    category: 'Room',
    configuration: 'Twin Sharing Room',
    city: 'Kochi',
    area: 'Edappally',
    rent: 9000,
    bedrooms: 1,
    bathrooms: 1,
    maxOccupants: 2,
    furnishing: 'Semi Furnished',
    areaSqft: 320,
    availableFrom: '2027-01-05',
    agreementMonths: 11,
    depositAmount: 9000,
    rating: 4.2,
    reviewCount: 31,
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['WiFi', 'AC', 'Washing Machine', 'Workspace', 'Near Metro'],
    description:
      'A tidy twin-sharing room in Edappally, close to Lulu Mall, the NH66 junction and Edappally metro station. Two work desks and everything in Kochi within easy reach.',
  },
  {
    id: 7,
    title: '2 BHK in ABAD Oasis, Edappally',
    category: 'Apartment',
    configuration: '2 BHK',
    city: 'Kochi',
    area: 'Edappally',
    rent: 26000,
    bedrooms: 2,
    bathrooms: 2,
    maxOccupants: 4,
    furnishing: 'Semi Furnished',
    areaSqft: 1280,
    availableFrom: '2026-12-18',
    agreementMonths: 11,
    depositAmount: 52000,
    rating: 4.5,
    reviewCount: 43,
    images: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['WiFi', 'Parking', 'Lift', 'Pool', 'Gym', 'Balcony', 'Power Backup'],
    description:
      'A 2 BHK in ABAD Oasis, Edappally, a short hop from Lulu Mall, the metro station and NH66. Bright rooms, a pool and gym in the complex, and hospitals and schools nearby.',
  },
  {
    id: 8,
    title: '3 BHK Villa in Moon Valley, Kakkanad',
    category: 'Villa',
    configuration: '3 BHK Villa',
    city: 'Kochi',
    area: 'Kakkanad',
    rent: 45000,
    bedrooms: 3,
    bathrooms: 3,
    maxOccupants: 6,
    furnishing: 'Fully Furnished',
    areaSqft: 2400,
    availableFrom: '2027-01-15',
    agreementMonths: 11,
    depositAmount: 90000,
    rating: 4.7,
    reviewCount: 38,
    images: [
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['Garden', 'Parking', 'WiFi', 'AC', 'Modular Kitchen', 'Clubhouse', 'Security'],
    description:
      'A new 3 BHK villa in Moon Valley, Kakkanad, about 1.5 km from Infopark. Gated community with shared green spaces — a calm family base without giving up the IT corridor.',
  },
  {
    id: 9,
    title: 'Private Room near Aluva Metro Station',
    category: 'Room',
    configuration: 'Private Room',
    city: 'Kochi',
    area: 'Aluva',
    rent: 6500,
    bedrooms: 1,
    bathrooms: 1,
    maxOccupants: 1,
    furnishing: 'Semi Furnished',
    areaSqft: 260,
    availableFrom: '2026-12-25',
    agreementMonths: 6,
    depositAmount: 6500,
    rating: 4.4,
    reviewCount: 24,
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1556912167-f556f1f39fdf?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['WiFi', 'AC', 'Washing Machine', 'Workspace', 'Near Metro'],
    description:
      'A quiet private room in Aluva, a short walk from the metro station with easy airport-road access. Good value for professionals or students who travel across Kochi daily.',
  },
]

const categories = ['All', 'Apartment', 'Villa', 'Room']

const formatDate = (value) =>
  new Date(`${value}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

function AllProperties() {
  const [searchParams] = useSearchParams()
  const search = searchParams.get('search') ?? ''
  const category = searchParams.get('category') ?? 'All'
  const moveIn = searchParams.get('moveIn') ?? ''

  const buildCategoryUrl = (value) => {
    const params = new URLSearchParams(searchParams)
    if (value === 'All') {
      params.delete('category')
    } else {
      params.set('category', value)
    }
    const query = params.toString()
    return query ? `/properties?${query}` : '/properties'
  }

  const filteredProperties = dummyProperties.filter((property) => {
    if (category !== 'All' && property.category !== category) return false
    if (moveIn && property.availableFrom > moveIn) return false
    if (search) {
      const haystack = `${property.title} ${property.city} ${property.area} ${property.category}`.toLowerCase()
      if (!haystack.includes(search.trim().toLowerCase())) return false
    }
    return true
  })

  const linkSuffix = moveIn ? `?moveIn=${moveIn}` : ''
  const hasActiveFilters = Boolean(search || category !== 'All' || moveIn)

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-primary">All homes</h1>
      <p className="mt-2 text-primary/70">
        {filteredProperties.length}{' '}
        {filteredProperties.length === 1 ? 'home' : 'homes'} found
        {search && (
          <>
            {' '}
            for <span className="font-semibold text-primary">“{search}”</span>
          </>
        )}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {categories.map((value) => (
          <Link
            key={value}
            to={buildCategoryUrl(value)}
            aria-current={category === value ? 'true' : undefined}
            className={`inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage ${
              category === value
                ? 'bg-primary text-white'
                : 'border border-primary/15 bg-white text-primary hover:bg-sage/30'
            }`}
          >
            {value === 'All' ? 'All types' : value}
          </Link>
        ))}

        {moveIn && (
          <span className="inline-flex min-h-11 items-center gap-2 rounded-full bg-sage px-4 text-sm font-semibold text-primary">
            <CalendarDays size={16} />
            Move in by {formatDate(moveIn)}
          </span>
        )}
      </div>

      {filteredProperties.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              linkSuffix={linkSuffix}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-3xl border border-primary/10 bg-white px-6 py-16 text-center shadow-sm">
          <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-sage/40 text-primary">
            <SearchX size={24} />
          </span>
          <h2 className="mt-4 text-xl font-bold text-primary">
            No homes match your search
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-primary/70">
            Try a different city, property type or move-in date to see more
            apartments, villas and rooms.
          </p>
          <Link
            to="/properties"
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
          >
            <Home size={18} />
            Clear filters
          </Link>
        </div>
      )}

      {hasActiveFilters && filteredProperties.length > 0 && (
        <p className="mt-8 text-center text-sm text-primary/60">
          <Link
            to="/properties"
            className="font-semibold text-secondary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
          >
            Clear all filters
          </Link>
        </p>
      )}
    </main>
  )
}

export default AllProperties
