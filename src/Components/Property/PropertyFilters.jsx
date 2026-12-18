import {
  Bath,
  BedDouble,
  CalendarDays,
  CalendarRange,
  IndianRupee,
  MapPin,
  Search,
  Sofa,
  ListChecks,
  Star,
  Users,
} from 'lucide-react'
import Select from '../UI/Select'
import { inputClass } from '../UI/FormField'
import { dummyProperties } from '../../data/dummyProperties'
import { getToday } from '../../utils/format'

const today = getToday()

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
              className={`${inputClass} pl-10`}
            />
          </div>
          <button
            type='submit'
            className='min-h-11 shrink-0 rounded-2xl bg-primary px-4 text-sm font-semibold text-white transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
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
                className={`inputClass`}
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
                className={`inputClass`}
              />
            </div>
          </div>
          <button
            type='submit'
            className='mt-2 min-h-11 w-full rounded-2xl bg-primary px-4 text-sm font-semibold text-white transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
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
                className={`inline-flex min-h-11 items-center rounded-full px-3.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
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
          <p role='alert' className='mt-2 text-xs font-medium text-primary/80'>
            Maximum rent should be greater than minimum rent.
          </p>
        )}
      </FilterSection>

      <FilterSection title='Bedrooms' icon={BedDouble}>
        <Select
          ariaLabel='Bedrooms'
          value={bedrooms}
          options={bedroomOptions}
          onChange={(event) => onFilterSelect('bedrooms', event.target.value)}
        />
      </FilterSection>

      <FilterSection title='Bathrooms' icon={Bath}>
        <Select
          ariaLabel='Bathrooms'
          value={bathrooms}
          options={bathroomOptions}
          onChange={(event) => onFilterSelect('bathrooms', event.target.value)}
        />
      </FilterSection>

      <FilterSection title='Occupants' icon={Users}>
        <Select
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
        <Select
          ariaLabel='Agreement period'
          value={agreement}
          options={agreementOptions}
          onChange={(event) => onFilterSelect('agreement', event.target.value)}
        />
      </FilterSection>

      <FilterSection title='Rating' icon={Star}>
        <Select
          ariaLabel='Rating'
          value={rating}
          options={ratingOptions}
          onChange={(event) => onFilterSelect('rating', event.target.value)}
        />
      </FilterSection>

      <FilterSection title='Amenities' icon={ListChecks}>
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
          className={`inputClass`}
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

export default FilterSections
