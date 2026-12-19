import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Button from '../../Components/UI/Button'
import FormField, { inputClass } from '../../Components/UI/FormField'
import Select from '../../Components/UI/Select'
import { panelClass } from '../../Components/UI/uiClasses'
import { dummyProperties } from '../../data/dummyProperties'

const categoryOptions = [
  { value: 'Apartment', label: 'Apartment' },
  { value: 'Villa', label: 'Villa' },
  { value: 'Room', label: 'Room' },
]

const furnishingOptions = [
  { value: 'Fully Furnished', label: 'Fully furnished' },
  { value: 'Semi Furnished', label: 'Semi furnished' },
  { value: 'Unfurnished', label: 'Unfurnished' },
]

const agreementOptions = [
  { value: '6', label: '6 months' },
  { value: '11', label: '11 months' },
  { value: '12', label: '12 months' },
]

const localityOptions = [
  ...new Set(dummyProperties.map((property) => property.area)),
].map((area) => ({ value: area, label: area }))

const amenityOptions = [
  'WiFi',
  'Parking',
  'Lift',
  'Pool',
  'Gym',
  'Clubhouse',
  'AC',
  'Power Backup',
  'Security',
  'Balcony',
  'Garden',
  'Modular Kitchen',
]

function getInitialForm(property) {
  if (!property) {
    return {
      title: '',
      category: 'Apartment',
      configuration: '',
      area: 'Kakkanad',
      rent: '',
      depositAmount: '',
      agreementMonths: '11',
      availableFrom: '',
      bedrooms: '',
      bathrooms: '',
      maxOccupants: '',
      furnishing: 'Semi Furnished',
      areaSqft: '',
      imageUrl: '',
      description: '',
    }
  }

  return {
    title: property.title,
    category: property.category,
    configuration: property.configuration,
    area: property.area,
    rent: String(property.rent),
    depositAmount: String(property.depositAmount),
    agreementMonths: String(property.agreementMonths),
    availableFrom: property.availableFrom,
    bedrooms: String(property.bedrooms),
    bathrooms: String(property.bathrooms),
    maxOccupants: String(property.maxOccupants),
    furnishing: property.furnishing,
    areaSqft: String(property.areaSqft),
    imageUrl: property.images[0] ?? '',
    description: property.description,
  }
}

function AddProperty() {
  const navigate = useNavigate()
  const { id } = useParams()
  const existingProperty = id
    ? dummyProperties.find((property) => String(property.id) === id)
    : undefined
  const isEditing = Boolean(existingProperty)

  const [form, setForm] = useState(() => getInitialForm(existingProperty))
  const [selectedAmenities, setSelectedAmenities] = useState(
    existingProperty?.amenities ?? [],
  )

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
  }

  const toggleAmenity = (amenity) => {
    setSelectedAmenities((previous) =>
      previous.includes(amenity)
        ? previous.filter((selectedAmenity) => selectedAmenity !== amenity)
        : [...previous, amenity],
    )
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    // TODO(team): Send this form to JSON Server here —
    // POST /properties for a new listing, PATCH /properties/:id when editing.
    navigate('/owner/properties')
  }

  return (
    <div>
      <h1 className='page-title'>
        {isEditing ? 'Edit property' : 'Add property'}
      </h1>
      <p className='mt-2 text-primary/80'>
        Enter the rent, agreement period and deposit. Tenants see these
        before they enquire.
      </p>

      <form
        onSubmit={handleSubmit}
        className={`${panelClass} mt-8 space-y-8 p-6 sm:p-8`}
      >
        <div className='space-y-4'>
          <h2 className='text-base font-bold text-primary'>Basic details</h2>
          <FormField id='property-title' label='Title'>
            <input
              id='property-title'
              name='title'
              type='text'
              required
              value={form.title}
              onChange={handleChange}
              placeholder='e.g. 2 BHK in Kakkanad near Infopark'
              className={inputClass}
            />
          </FormField>
          <div className='grid gap-4 sm:grid-cols-2'>
            <FormField id='property-category' label='Property type'>
              <Select
                id='property-category'
                ariaLabel='Property type'
                value={form.category}
                options={categoryOptions}
                onChange={handleChange}
              />
            </FormField>
            <FormField id='property-configuration' label='Configuration'>
              <input
                id='property-configuration'
                name='configuration'
                type='text'
                required
                value={form.configuration}
                onChange={handleChange}
                placeholder='e.g. 2 BHK, 3 BHK Villa, Single Room'
                className={inputClass}
              />
            </FormField>
            <FormField id='property-area' label='Locality'>
              <Select
                id='property-area'
                ariaLabel='Locality'
                value={form.area}
                options={localityOptions}
                onChange={handleChange}
              />
            </FormField>
            <FormField id='property-furnishing' label='Furnishing'>
              <Select
                id='property-furnishing'
                ariaLabel='Furnishing'
                value={form.furnishing}
                options={furnishingOptions}
                onChange={handleChange}
              />
            </FormField>
          </div>
        </div>

        <div className='space-y-4'>
          <h2 className='text-base font-bold text-primary'>Rent and terms</h2>
          <div className='grid gap-4 sm:grid-cols-2'>
            <FormField id='property-rent' label='Monthly rent (₹)'>
              <input
                id='property-rent'
                name='rent'
                type='number'
                min='0'
                inputMode='numeric'
                required
                value={form.rent}
                onChange={handleChange}
                placeholder='20000'
                className={inputClass}
              />
            </FormField>
            <FormField id='property-deposit' label='Security deposit (₹)'>
              <input
                id='property-deposit'
                name='depositAmount'
                type='number'
                min='0'
                inputMode='numeric'
                required
                value={form.depositAmount}
                onChange={handleChange}
                placeholder='40000'
                className={inputClass}
              />
            </FormField>
            <FormField id='property-agreement' label='Agreement period'>
              <Select
                id='property-agreement'
                ariaLabel='Agreement period'
                value={form.agreementMonths}
                options={agreementOptions}
                onChange={handleChange}
              />
            </FormField>
            <FormField id='property-available-from' label='Available from'>
              <input
                id='property-available-from'
                name='availableFrom'
                type='date'
                required
                value={form.availableFrom}
                onChange={handleChange}
                className={inputClass}
              />
            </FormField>
          </div>
        </div>

        <div className='space-y-4'>
          <h2 className='text-base font-bold text-primary'>Rooms and size</h2>
          <div className='grid grid-cols-2 gap-4 lg:grid-cols-4'>
            <FormField id='property-bedrooms' label='Bedrooms'>
              <input
                id='property-bedrooms'
                name='bedrooms'
                type='number'
                min='0'
                inputMode='numeric'
                required
                value={form.bedrooms}
                onChange={handleChange}
                placeholder='2'
                className={inputClass}
              />
            </FormField>
            <FormField id='property-bathrooms' label='Bathrooms'>
              <input
                id='property-bathrooms'
                name='bathrooms'
                type='number'
                min='0'
                inputMode='numeric'
                required
                value={form.bathrooms}
                onChange={handleChange}
                placeholder='2'
                className={inputClass}
              />
            </FormField>
            <FormField id='property-occupants' label='Max occupants'>
              <input
                id='property-occupants'
                name='maxOccupants'
                type='number'
                min='1'
                inputMode='numeric'
                required
                value={form.maxOccupants}
                onChange={handleChange}
                placeholder='4'
                className={inputClass}
              />
            </FormField>
            <FormField id='property-area-sqft' label='Area (sq.ft)'>
              <input
                id='property-area-sqft'
                name='areaSqft'
                type='number'
                min='0'
                inputMode='numeric'
                required
                value={form.areaSqft}
                onChange={handleChange}
                placeholder='1150'
                className={inputClass}
              />
            </FormField>
          </div>
        </div>

        <div className='space-y-4'>
          <h2 className='text-base font-bold text-primary'>Amenities</h2>
          <div className='flex flex-wrap gap-2'>
            {amenityOptions.map((amenity) => {
              const isSelected = selectedAmenities.includes(amenity)
              return (
                <button
                  key={amenity}
                  type='button'
                  aria-pressed={isSelected}
                  onClick={() => toggleAmenity(amenity)}
                  className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary motion-reduce:transition-none ${
                    isSelected
                      ? 'bg-primary text-white'
                      : 'border border-primary/15 bg-white text-primary hover:bg-sage/30'
                  }`}
                >
                  {amenity}
                </button>
              )
            })}
          </div>
        </div>

        <div className='space-y-4'>
          <h2 className='text-base font-bold text-primary'>Photos and description</h2>
          <FormField id='property-image-url' label='Photo URL'>
            <input
              id='property-image-url'
              name='imageUrl'
              type='url'
              value={form.imageUrl}
              onChange={handleChange}
              placeholder='https://example.com/home.jpg'
              className={inputClass}
            />
          </FormField>
          <FormField id='property-description' label='Description'>
            <textarea
              id='property-description'
              name='description'
              rows='4'
              required
              value={form.description}
              onChange={handleChange}
              placeholder='Sunny apartment near the metro, modular kitchen and lift.'
              className={`${inputClass} resize-none`}
            />
          </FormField>
        </div>

        <div className='flex flex-wrap gap-3'>
          <Button type='submit'>
            {isEditing ? 'Save changes' : 'Add property'}
          </Button>
          <Button variant='outline' href='/owner/properties'>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}

export default AddProperty
