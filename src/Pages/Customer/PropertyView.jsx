import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  Bath,
  BedDouble,
  CalendarDays,
  CalendarRange,
  Check,
  MapPin,
  Star,
  Users,
  Wallet,
} from 'lucide-react'
import PropertyCard from '../../Components/Property/PropertyCard'
import NotFound from './NotFound'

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

const formatINR = (amount) => `₹${amount.toLocaleString('en-IN')}`

const formatDate = (value) =>
  new Date(`${value}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

const today = new Date().toISOString().split('T')[0]

const inputClass =
  'w-full rounded-2xl border border-primary/15 bg-white px-4 py-3 text-sm text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage'

function PropertyView() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const moveInParam = searchParams.get('moveIn') ?? ''
  const [selectedImage, setSelectedImage] = useState(0)
  const [moveIn, setMoveIn] = useState(moveInParam)
  const [occupants, setOccupants] = useState(1)

  const [prevId, setPrevId] = useState(id)
  const [prevMoveInParam, setPrevMoveInParam] = useState(moveInParam)
  if (id !== prevId || moveInParam !== prevMoveInParam) {
    setPrevId(id)
    setPrevMoveInParam(moveInParam)
    setSelectedImage(0)
    setMoveIn(moveInParam)
    setOccupants(1)
  }

  const property = dummyProperties.find((item) => String(item.id) === id)

  if (!property) {
    return <NotFound />
  }

  const sameCategory = dummyProperties.filter(
    (item) => item.id !== property.id && item.category === property.category,
  )
  const similarProperties = [
    ...sameCategory,
    ...dummyProperties.filter(
      (item) => item.id !== property.id && !sameCategory.includes(item),
    ),
  ].slice(0, 3)

  const linkSuffix = moveIn ? `?moveIn=${moveIn}` : ''

  const rentalFacts = [
    { label: 'Monthly rent', value: `${formatINR(property.rent)}/month` },
    { label: 'Agreement period', value: `${property.agreementMonths} months` },
    { label: 'Security deposit', value: formatINR(property.depositAmount) },
    { label: 'Available from', value: formatDate(property.availableFrom) },
    { label: 'Configuration', value: property.configuration },
    { label: 'Furnishing', value: property.furnishing },
    { label: 'Area', value: `${property.areaSqft} sq.ft` },
    { label: 'Occupants', value: `Up to ${property.maxOccupants}` },
  ]

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        to={moveIn ? `/properties?moveIn=${moveIn}` : '/properties'}
        className="inline-flex min-h-11 items-center gap-2 rounded-full text-sm font-semibold text-secondary transition hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
      >
        <ArrowLeft size={18} />
        Back to all homes
      </Link>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-sage px-3 py-1 text-xs font-bold text-primary">
              {property.category}
            </span>
            <span className="text-sm font-medium text-primary/70">
              {property.configuration} · {property.furnishing}
            </span>
          </div>
          <h1 className="mt-3 text-3xl font-bold text-primary">{property.title}</h1>
          <p className="mt-2 flex items-center gap-1.5 text-primary/70">
            <MapPin size={18} className="text-secondary" />
            {property.area}, {property.city}
          </p>
        </div>
        <p className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm">
          <Star size={16} className="fill-sage text-sage" />
          {property.rating}
          <span className="font-normal text-primary/60">
            ({property.reviewCount} reviews)
          </span>
        </p>
      </div>

      <div className="mt-8">
        <img
          src={property.images[selectedImage]}
          alt={property.title}
          className="h-80 w-full rounded-3xl object-cover shadow-sm sm:h-[420px]"
        />
        <div className="mt-3 grid grid-cols-3 gap-3">
          {property.images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setSelectedImage(index)}
              aria-label={`View photo ${index + 1} of ${property.title}`}
              aria-pressed={selectedImage === index}
              className={`overflow-hidden rounded-2xl transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage ${
                selectedImage === index
                  ? 'ring-2 ring-sage'
                  : 'opacity-70 hover:opacity-100'
              }`}
            >
              <img
                src={image}
                alt=""
                className="h-20 w-full object-cover sm:h-28"
              />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          <section className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold text-primary">About this home</h2>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-primary/80">
              <span className="inline-flex items-center gap-1.5">
                <BedDouble size={17} className="text-secondary" />
                {property.bedrooms} Bedrooms
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Bath size={17} className="text-secondary" />
                {property.bathrooms} Bathrooms
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users size={17} className="text-secondary" />
                Up to {property.maxOccupants} occupants
              </span>
            </div>
            <p className="mt-4 leading-relaxed text-primary/70">
              {property.description}
            </p>
          </section>

          <section className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold text-primary">Rental terms</h2>
            <dl className="mt-5 grid gap-4 sm:grid-cols-2">
              {rentalFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-2xl bg-background px-4 py-3"
                >
                  <dt className="text-xs font-semibold uppercase tracking-wide text-primary/60">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 font-semibold text-primary">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-primary/60">
              Agreement of {property.agreementMonths} months runs from your
              move-in date once the booking is confirmed.
            </p>
          </section>

          <section className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold text-primary">Amenities</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {property.amenities.map((amenity) => (
                <li
                  key={amenity}
                  className="flex items-center gap-2.5 text-sm text-primary/80"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sage/40 text-primary">
                    <Check size={15} />
                  </span>
                  {amenity}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="lg:col-span-1">
          <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm lg:sticky lg:top-28">
            <p>
              <span className="text-2xl font-bold text-primary">
                {formatINR(property.rent)}
              </span>{' '}
              <span className="text-primary/60">/month</span>
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-primary/60">
              <Star size={15} className="fill-sage text-sage" />
              {property.rating} · {property.reviewCount} reviews
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="move-in-date"
                  className="mb-1.5 block text-xs font-semibold text-primary"
                >
                  Move-in date
                </label>
                <input
                  id="move-in-date"
                  type="date"
                  min={today}
                  value={moveIn}
                  onChange={(event) => setMoveIn(event.target.value)}
                  className={inputClass}
                />
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-primary/60">
                  <CalendarDays size={13} className="text-secondary" />
                  Available from {formatDate(property.availableFrom)}
                </p>
              </div>

              <div>
                <label
                  htmlFor="occupants"
                  className="mb-1.5 block text-xs font-semibold text-primary"
                >
                  Occupants
                </label>
                <select
                  id="occupants"
                  value={occupants}
                  onChange={(event) => setOccupants(Number(event.target.value))}
                  className={inputClass}
                >
                  {Array.from({ length: property.maxOccupants }, (_, i) => i + 1).map(
                    (count) => (
                      <option key={count} value={count}>
                        {count} {count === 1 ? 'occupant' : 'occupants'}
                      </option>
                    ),
                  )}
                </select>
              </div>
            </div>

            <div className="mt-6 space-y-2 rounded-2xl bg-background p-4 text-sm text-primary/80">
              <p className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarRange size={15} className="text-secondary" />
                  Agreement
                </span>
                <span className="font-semibold text-primary">
                  {property.agreementMonths} months
                </span>
              </p>
              <p className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <Wallet size={15} className="text-secondary" />
                  Security deposit
                </span>
                <span className="font-semibold text-primary">
                  {formatINR(property.depositAmount)}
                </span>
              </p>
            </div>

            {/* EnquiryForm (teammate) will be added here */}
            <p className="mt-4 text-xs leading-relaxed text-primary/60">
              Pick your move-in date above — the enquiry form plugs in here,
              and the advance payment follows once the owner accepts.
            </p>
          </div>
        </aside>
      </div>

      <section className="mt-16">
        <h2 className="text-2xl font-bold text-primary sm:text-3xl">
          Similar homes you may like
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {similarProperties.map((item) => (
            <PropertyCard key={item.id} property={item} linkSuffix={linkSuffix} />
          ))}
        </div>
      </section>
    </main>
  )
}

export default PropertyView
