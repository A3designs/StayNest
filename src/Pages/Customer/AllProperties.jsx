import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  Bath,
  BedDouble,
  CalendarDays,
  CalendarRange,
  Home,
  IndianRupee,
  MapPin,
  Search,
  SearchX,
  SlidersHorizontal,
  Sofa,
  Sparkles,
  Star,
  Users,
  X,
} from 'lucide-react'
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

const sortOptions = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'rent-asc', label: 'Rent: Low to High' },
  { value: 'rent-desc', label: 'Rent: High to Low' },
  { value: 'rating-desc', label: 'Rating: Highest First' },
  { value: 'reviews-desc', label: 'Most Reviewed' },
  { value: 'available-asc', label: 'Available Soonest' },
  { value: 'area-desc', label: 'Largest Area First' },
]

const bedroomOptions = [
  { value: '', label: 'Any bedrooms' },
  { value: '1', label: '1 bedroom' },
  { value: '2', label: '2 bedrooms' },
  { value: '3', label: '3 bedrooms' },
  { value: '4+', label: '4+ bedrooms' },
]

const bathroomOptions = [
  { value: '', label: 'Any bathrooms' },
  { value: '1', label: '1 bathroom' },
  { value: '2', label: '2 bathrooms' },
  { value: '3+', label: '3+ bathrooms' },
]

const occupantOptions = [
  { value: '', label: 'Any occupants' },
  { value: '1', label: '1+ occupant' },
  { value: '2', label: '2+ occupants' },
  { value: '4', label: '4+ occupants' },
  { value: '6', label: '6+ occupants' },
]

const agreementOptions = [
  { value: '', label: 'Any agreement period' },
  { value: '6', label: '6 months' },
  { value: '11', label: '11 months' },
  { value: '12', label: '12 months' },
]

const ratingOptions = [
  { value: '', label: 'Any rating' },
  { value: '4', label: '4.0 & above' },
  { value: '4.5', label: '4.5 & above' },
]

const rentPresets = [
  { label: 'Under ₹10k', min: '', max: '10000' },
  { label: '₹10k–25k', min: '10000', max: '25000' },
  { label: '₹25k–50k', min: '25000', max: '50000' },
  { label: '₹50k+', min: '50000', max: '' },
]

const localityOptions = [...new Set(dummyProperties.map((property) => property.area))]
const furnishingOptions = [
  ...new Set(dummyProperties.map((property) => property.furnishing)),
]
const amenityOptions = [
  ...new Set(dummyProperties.flatMap((property) => property.amenities)),
].sort((a, b) => a.localeCompare(b))

const formatDate = (value) =>
  new Date(`${value}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

const formatINR = (amount) => `₹${amount.toLocaleString('en-IN')}`

const parseListParam = (value) =>
  value ? value.split(',').filter(Boolean) : []

const today = new Date().toISOString().split('T')[0]

const inputClass =
  'min-h-11 rounded-2xl border border-primary/15 bg-white px-4 py-2.5 text-sm text-primary placeholder:text-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage'

function FilterSection({ title, icon: Icon, children }) {
  return (
    <section>
      <h3 className='flex items-center gap-2 text-sm font-bold text-primary'>
        <Icon size={16} className='text-secondary' />
        {title}
      </h3>
      <div className='mt-3'>{children}</div>
    </section>
  )
}

function CheckboxOption({ label, checked, onChange }) {
  return (
    <label className='flex min-h-11 cursor-pointer items-center gap-2.5 rounded-xl px-2 text-sm text-primary/80 transition hover:bg-sage/20'>
      <input
        type='checkbox'
        checked={checked}
        onChange={onChange}
        className='h-4 w-4 shrink-0 accent-secondary'
      />
      <span>{label}</span>
    </label>
  )
}

function FilterSelect({ ariaLabel, value, options, onChange }) {
  return (
    <select
      aria-label={ariaLabel}
      value={value}
      onChange={onChange}
      className={`${inputClass} w-full`}
    >
      {options.map((option) => (
        <option key={option.label} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
}

function FilterSections({
  idPrefix,
  searchInput,
  onSearchInputChange,
  onSearchSubmit,
  rentMinInput,
  onRentMinInputChange,
  rentMaxInput,
  onRentMaxInputChange,
  onRentSubmit,
  onRentPreset,
  rentRangeInvalid,
  selectedAreas,
  selectedFurnishings,
  selectedAmenities,
  bedrooms,
  bathrooms,
  occupants,
  agreement,
  rating,
  moveIn,
  availableNow,
  onToggleMulti,
  onFilterSelect,
  onMoveInChange,
  onAvailableNowChange,
}) {
  return (
    <div className='space-y-7'>
      <FilterSection title='Search' icon={Search}>
        <form onSubmit={onSearchSubmit} className='flex gap-2'>
          <div className='relative min-w-0 flex-1'>
            <Search
              size={16}
              className='pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary'
            />
            <label htmlFor={`${idPrefix}-search`} className='sr-only'>
              Search homes
            </label>
            <input
              id={`${idPrefix}-search`}
              type='search'
              value={searchInput}
              onChange={(event) => onSearchInputChange(event.target.value)}
              placeholder='Area, project or type'
              className={`${inputClass} w-full pl-10`}
            />
          </div>
          <button
            type='submit'
            className='min-h-11 shrink-0 rounded-2xl bg-primary px-4 text-sm font-semibold text-white transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage'
          >
            Apply
          </button>
        </form>
      </FilterSection>

      <FilterSection title='Locality' icon={MapPin}>
        <div>
          {localityOptions.map((area) => (
            <CheckboxOption
              key={area}
              label={area}
              checked={selectedAreas.includes(area)}
              onChange={() => onToggleMulti('areas', area)}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title='Monthly rent' icon={IndianRupee}>
        <form onSubmit={onRentSubmit}>
          <div className='grid grid-cols-2 gap-2'>
            <div>
              <label htmlFor={`${idPrefix}-rent-min`} className='sr-only'>
                Minimum rent
              </label>
              <input
                id={`${idPrefix}-rent-min`}
                type='number'
                min='0'
                inputMode='numeric'
                placeholder='Min ₹'
                value={rentMinInput}
                onChange={(event) => onRentMinInputChange(event.target.value)}
                className={`${inputClass} w-full`}
              />
            </div>
            <div>
              <label htmlFor={`${idPrefix}-rent-max`} className='sr-only'>
                Maximum rent
              </label>
              <input
                id={`${idPrefix}-rent-max`}
                type='number'
                min='0'
                inputMode='numeric'
                placeholder='Max ₹'
                value={rentMaxInput}
                onChange={(event) => onRentMaxInputChange(event.target.value)}
                className={`${inputClass} w-full`}
              />
            </div>
          </div>
          <button
            type='submit'
            className='mt-2 min-h-11 w-full rounded-2xl bg-primary px-4 text-sm font-semibold text-white transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage'
          >
            Apply rent
          </button>
        </form>
        <div className='mt-3 flex flex-wrap gap-2'>
          {rentPresets.map((preset) => {
            const isActive =
              rentMinInput === preset.min && rentMaxInput === preset.max
            return (
              <button
                key={preset.label}
                type='button'
                aria-pressed={isActive}
                onClick={() => onRentPreset(preset)}
                className={`inline-flex min-h-9 items-center rounded-full px-3.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage ${
                  isActive
                    ? 'bg-primary text-white'
                    : 'border border-primary/15 bg-white text-primary hover:bg-sage/30'
                }`}
              >
                {preset.label}
              </button>
            )
          })}
        </div>
        {rentRangeInvalid && (
          <p role='alert' className='mt-2 text-xs font-medium text-primary/70'>
            Maximum rent should be greater than minimum rent.
          </p>
        )}
      </FilterSection>

      <FilterSection title='Bedrooms' icon={BedDouble}>
        <FilterSelect
          ariaLabel='Bedrooms'
          value={bedrooms}
          options={bedroomOptions}
          onChange={(event) => onFilterSelect('bedrooms', event.target.value)}
        />
      </FilterSection>

      <FilterSection title='Bathrooms' icon={Bath}>
        <FilterSelect
          ariaLabel='Bathrooms'
          value={bathrooms}
          options={bathroomOptions}
          onChange={(event) => onFilterSelect('bathrooms', event.target.value)}
        />
      </FilterSection>

      <FilterSection title='Occupants' icon={Users}>
        <FilterSelect
          ariaLabel='Occupants'
          value={occupants}
          options={occupantOptions}
          onChange={(event) => onFilterSelect('occupants', event.target.value)}
        />
      </FilterSection>

      <FilterSection title='Furnishing' icon={Sofa}>
        <div>
          {furnishingOptions.map((furnishing) => (
            <CheckboxOption
              key={furnishing}
              label={furnishing}
              checked={selectedFurnishings.includes(furnishing)}
              onChange={() => onToggleMulti('furnishing', furnishing)}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title='Agreement period' icon={CalendarRange}>
        <FilterSelect
          ariaLabel='Agreement period'
          value={agreement}
          options={agreementOptions}
          onChange={(event) => onFilterSelect('agreement', event.target.value)}
        />
      </FilterSection>

      <FilterSection title='Rating' icon={Star}>
        <FilterSelect
          ariaLabel='Rating'
          value={rating}
          options={ratingOptions}
          onChange={(event) => onFilterSelect('rating', event.target.value)}
        />
      </FilterSection>

      <FilterSection title='Amenities' icon={Sparkles}>
        <div>
          {amenityOptions.map((amenity) => (
            <CheckboxOption
              key={amenity}
              label={amenity}
              checked={selectedAmenities.includes(amenity)}
              onChange={() => onToggleMulti('amenities', amenity)}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title='Availability' icon={CalendarDays}>
        <label
          htmlFor={`${idPrefix}-move-in`}
          className='mb-1.5 block text-xs font-semibold text-primary'
        >
          Move-in date
        </label>
        <input
          id={`${idPrefix}-move-in`}
          type='date'
          min={today}
          value={moveIn}
          onChange={(event) => onMoveInChange(event.target.value)}
          className={`${inputClass} w-full`}
        />
        <div className='mt-2'>
          <CheckboxOption
            label='Available now'
            checked={availableNow}
            onChange={(event) => onAvailableNowChange(event.target.checked)}
          />
        </div>
      </FilterSection>
    </div>
  )
}

function AllProperties() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const search = searchParams.get('search') ?? ''
  const category = searchParams.get('category') ?? 'All'
  const moveIn = searchParams.get('moveIn') ?? ''
  const selectedAreas = parseListParam(searchParams.get('areas'))
  const selectedFurnishings = parseListParam(searchParams.get('furnishing'))
  const selectedAmenities = parseListParam(searchParams.get('amenities'))
  const bedrooms = searchParams.get('bedrooms') ?? ''
  const bathrooms = searchParams.get('bathrooms') ?? ''
  const occupants = searchParams.get('occupants') ?? ''
  const agreement = searchParams.get('agreement') ?? ''
  const rating = searchParams.get('rating') ?? ''
  const availableNow = searchParams.get('availableNow') === 'true'

  const rentMinParam = searchParams.get('rentMin') ?? ''
  const rentMaxParam = searchParams.get('rentMax') ?? ''
  const parsedRentMin = rentMinParam ? Number(rentMinParam) : undefined
  const parsedRentMax = rentMaxParam ? Number(rentMaxParam) : undefined
  const rentMin =
    Number.isFinite(parsedRentMin) && parsedRentMin >= 0
      ? parsedRentMin
      : undefined
  const rentMax =
    Number.isFinite(parsedRentMax) && parsedRentMax >= 0
      ? parsedRentMax
      : undefined
  const rentRangeInvalid =
    rentMin !== undefined && rentMax !== undefined && rentMin > rentMax

  const requestedSort = searchParams.get('sort') ?? 'recommended'
  const sort = sortOptions.some((option) => option.value === requestedSort)
    ? requestedSort
    : 'recommended'

  const [searchInput, setSearchInput] = useState(search)
  const [prevSearch, setPrevSearch] = useState(search)
  if (search !== prevSearch) {
    setPrevSearch(search)
    setSearchInput(search)
  }

  const [rentMinInput, setRentMinInput] = useState(rentMinParam)
  const [rentMaxInput, setRentMaxInput] = useState(rentMaxParam)
  const rentParamKey = `${rentMinParam}|${rentMaxParam}`
  const [prevRentParamKey, setPrevRentParamKey] = useState(rentParamKey)
  if (rentParamKey !== prevRentParamKey) {
    setPrevRentParamKey(rentParamKey)
    setRentMinInput(rentMinParam)
    setRentMaxInput(rentMaxParam)
  }

  useEffect(() => {
    if (!isFilterOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsFilterOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [isFilterOpen])

  const updateParams = (updates) => {
    const params = new URLSearchParams(searchParams)
    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        params.set(key, value)
      } else {
        params.delete(key)
      }
    })
    setSearchParams(params)
  }

  const toggleMultiParam = (param, value) => {
    const current = parseListParam(searchParams.get(param))
    const next = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value]
    updateParams({ [param]: next.join(',') })
  }

  const handleSearchSubmit = (event) => {
    event.preventDefault()
    updateParams({ search: searchInput.trim() })
  }

  const handleRentSubmit = (event) => {
    event.preventDefault()
    updateParams({ rentMin: rentMinInput.trim(), rentMax: rentMaxInput.trim() })
  }

  const handleRentPreset = (preset) => {
    setRentMinInput(preset.min)
    setRentMaxInput(preset.max)
    updateParams({ rentMin: preset.min, rentMax: preset.max })
  }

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
    if (availableNow && property.availableFrom > today) return false
    if (selectedAreas.length && !selectedAreas.includes(property.area)) {
      return false
    }
    if (rentRangeInvalid) return false
    if (rentMin !== undefined && property.rent < rentMin) return false
    if (rentMax !== undefined && property.rent > rentMax) return false
    if (bedrooms === '4+') {
      if (property.bedrooms < 4) return false
    } else if (bedrooms && property.bedrooms !== Number(bedrooms)) {
      return false
    }
    if (bathrooms === '3+') {
      if (property.bathrooms < 3) return false
    } else if (bathrooms && property.bathrooms !== Number(bathrooms)) {
      return false
    }
    if (occupants && property.maxOccupants < Number(occupants)) return false
    if (
      selectedFurnishings.length &&
      !selectedFurnishings.includes(property.furnishing)
    ) {
      return false
    }
    if (agreement && property.agreementMonths !== Number(agreement)) {
      return false
    }
    if (rating && property.rating < Number(rating)) return false
    if (
      selectedAmenities.length &&
      !selectedAmenities.every((amenity) =>
        property.amenities.includes(amenity),
      )
    ) {
      return false
    }
    if (search) {
      const haystack =
        `${property.title} ${property.city} ${property.area} ${property.category} ${property.configuration}`.toLowerCase()
      if (!haystack.includes(search.trim().toLowerCase())) return false
    }
    return true
  })

  const sortedProperties = [...filteredProperties].sort((a, b) => {
    switch (sort) {
      case 'rent-asc':
        return a.rent - b.rent
      case 'rent-desc':
        return b.rent - a.rent
      case 'rating-desc':
        return b.rating - a.rating || b.reviewCount - a.reviewCount
      case 'reviews-desc':
        return b.reviewCount - a.reviewCount
      case 'available-asc':
        return a.availableFrom.localeCompare(b.availableFrom)
      case 'area-desc':
        return b.areaSqft - a.areaSqft
      default:
        return 0
    }
  })

  const activeChips = []
  if (search) {
    activeChips.push({
      key: 'search',
      label: `Search: ${search}`,
      onRemove: () => updateParams({ search: '' }),
    })
  }
  if (category !== 'All') {
    activeChips.push({
      key: 'category',
      label: category,
      onRemove: () => updateParams({ category: '' }),
    })
  }
  selectedAreas.forEach((area) => {
    activeChips.push({
      key: `area-${area}`,
      label: area,
      onRemove: () => toggleMultiParam('areas', area),
    })
  })
  if (rentMin !== undefined || rentMax !== undefined) {
    const rentLabel =
      rentMin !== undefined && rentMax !== undefined
        ? `${formatINR(rentMin)}–${formatINR(rentMax)}`
        : rentMin !== undefined
          ? `${formatINR(rentMin)}+`
          : `Under ${formatINR(rentMax)}`
    activeChips.push({
      key: 'rent',
      label: `Rent ${rentLabel}`,
      onRemove: () => updateParams({ rentMin: '', rentMax: '' }),
    })
  }
  if (bedrooms) {
    activeChips.push({
      key: 'bedrooms',
      label: bedrooms === '4+' ? '4+ bedrooms' : `${bedrooms} bedroom${bedrooms === '1' ? '' : 's'}`,
      onRemove: () => updateParams({ bedrooms: '' }),
    })
  }
  if (bathrooms) {
    activeChips.push({
      key: 'bathrooms',
      label: bathrooms === '3+' ? '3+ bathrooms' : `${bathrooms} bathroom${bathrooms === '1' ? '' : 's'}`,
      onRemove: () => updateParams({ bathrooms: '' }),
    })
  }
  if (occupants) {
    activeChips.push({
      key: 'occupants',
      label: occupants === '1' ? '1+ occupant' : `${occupants}+ occupants`,
      onRemove: () => updateParams({ occupants: '' }),
    })
  }
  selectedFurnishings.forEach((furnishing) => {
    activeChips.push({
      key: `furnishing-${furnishing}`,
      label: furnishing,
      onRemove: () => toggleMultiParam('furnishing', furnishing),
    })
  })
  if (agreement) {
    activeChips.push({
      key: 'agreement',
      label: `${agreement} months agreement`,
      onRemove: () => updateParams({ agreement: '' }),
    })
  }
  if (rating) {
    activeChips.push({
      key: 'rating',
      label: `${rating}+ rating`,
      onRemove: () => updateParams({ rating: '' }),
    })
  }
  selectedAmenities.forEach((amenity) => {
    activeChips.push({
      key: `amenity-${amenity}`,
      label: amenity,
      onRemove: () => toggleMultiParam('amenities', amenity),
    })
  })
  if (availableNow) {
    activeChips.push({
      key: 'availableNow',
      label: 'Available now',
      onRemove: () => updateParams({ availableNow: '' }),
    })
  }
  if (moveIn) {
    activeChips.push({
      key: 'moveIn',
      label: `Move in by ${formatDate(moveIn)}`,
      onRemove: () => updateParams({ moveIn: '' }),
    })
  }

  const linkSuffix = moveIn ? `?moveIn=${moveIn}` : ''
  const hasActiveFilters = activeChips.length > 0

  const filterSectionsProps = {
    searchInput,
    onSearchInputChange: setSearchInput,
    onSearchSubmit: handleSearchSubmit,
    rentMinInput,
    onRentMinInputChange: setRentMinInput,
    rentMaxInput,
    onRentMaxInputChange: setRentMaxInput,
    onRentSubmit: handleRentSubmit,
    onRentPreset: handleRentPreset,
    rentRangeInvalid,
    selectedAreas,
    selectedFurnishings,
    selectedAmenities,
    bedrooms,
    bathrooms,
    occupants,
    agreement,
    rating,
    moveIn,
    availableNow,
    onToggleMulti: toggleMultiParam,
    onFilterSelect: (key, value) => updateParams({ [key]: value }),
    onMoveInChange: (value) => updateParams({ moveIn: value }),
    onAvailableNowChange: (checked) =>
      updateParams({ availableNow: checked ? 'true' : '' }),
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-primary">All homes</h1>
      <p className="mt-2 text-primary/70">
        {sortedProperties.length}{' '}
        {sortedProperties.length === 1 ? 'home' : 'homes'} found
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
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setIsFilterOpen(true)}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-white transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage lg:hidden"
        >
          <SlidersHorizontal size={18} />
          Filters
          {hasActiveFilters && (
            <span className="rounded-full bg-sage px-2 py-0.5 text-xs font-bold text-primary">
              {activeChips.length}
            </span>
          )}
        </button>
        <span className="hidden text-sm text-primary/60 lg:block">
          {sortedProperties.length} homes
        </span>

        <div className="flex items-center gap-2">
          <label htmlFor="sort-by" className="text-sm font-semibold text-primary">
            Sort by
          </label>
          <select
            id="sort-by"
            value={sort}
            onChange={(event) =>
              updateParams({
                sort: event.target.value === 'recommended' ? '' : event.target.value,
              })
            }
            className={`${inputClass} w-52 max-w-full`}
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {activeChips.map((chip) => (
            <span
              key={chip.key}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-sage py-1 pl-3.5 pr-1.5 text-xs font-semibold text-primary"
            >
              {chip.label}
              <button
                type="button"
                aria-label={`Remove ${chip.label} filter`}
                onClick={chip.onRemove}
                className="inline-flex h-6 w-6 items-center justify-center rounded-full transition hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <X size={13} />
              </button>
            </span>
          ))}
          <Link
            to="/properties"
            className="text-sm font-semibold text-secondary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
          >
            Clear all
          </Link>
        </div>
      )}

      <div className="mt-8 flex items-start gap-8">
        <aside className="sticky top-28 hidden max-h-[calc(100vh-9rem)] w-72 shrink-0 overflow-y-auto rounded-3xl border border-primary/10 bg-white p-5 shadow-sm lg:block">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-base font-bold text-primary">
              <SlidersHorizontal size={18} className="text-secondary" />
              Filters
            </h2>
            {hasActiveFilters && (
              <Link
                to="/properties"
                className="text-xs font-semibold text-secondary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
              >
                Clear all
              </Link>
            )}
          </div>
          <div className="mt-5">
            <FilterSections {...filterSectionsProps} idPrefix="desktop-filters" />
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          {sortedProperties.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {sortedProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  linkSuffix={linkSuffix}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-primary/10 bg-white px-6 py-16 text-center shadow-sm">
              <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-sage/40 text-primary">
                <SearchX size={24} />
              </span>
              <h2 className="mt-4 text-xl font-bold text-primary">
                No homes match your filters
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-primary/70">
                Try removing a filter, widening the rent range or picking a
                later move-in date to see more apartments, villas and rooms.
              </p>
              <Link
                to="/properties"
                className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
              >
                <Home size={18} />
                Clear all filters
              </Link>
            </div>
          )}

          {hasActiveFilters && sortedProperties.length > 0 && (
            <p className="mt-8 text-center text-sm text-primary/60">
              <Link
                to="/properties"
                className="font-semibold text-secondary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
              >
                Clear all filters
              </Link>
            </p>
          )}
        </section>
      </div>

      {isFilterOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Property filters"
          className="fixed inset-0 z-[60] lg:hidden"
        >
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setIsFilterOpen(false)}
            className="absolute inset-0 cursor-default bg-primary/60"
          />
          <div className="absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col bg-background shadow-xl">
            <div className="flex items-center justify-between border-b border-primary/10 px-5 py-4">
              <h2 className="flex items-center gap-2 text-base font-bold text-primary">
                <SlidersHorizontal size={18} className="text-secondary" />
                Filters
              </h2>
              <button
                type="button"
                aria-label="Close filters"
                onClick={() => setIsFilterOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-primary transition hover:bg-sage/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              <FilterSections {...filterSectionsProps} idPrefix="mobile-filters" />
            </div>

            <div className="flex gap-3 border-t border-primary/10 px-5 py-4">
              <Link
                to="/properties"
                onClick={() => setIsFilterOpen(false)}
                className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full border border-primary/20 bg-white px-4 text-sm font-semibold text-primary transition hover:bg-sage/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
              >
                Clear all
              </Link>
              <button
                type="button"
                onClick={() => setIsFilterOpen(false)}
                className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-primary px-4 text-sm font-semibold text-white transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
              >
                Show {sortedProperties.length}{' '}
                {sortedProperties.length === 1 ? 'home' : 'homes'}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

export default AllProperties
