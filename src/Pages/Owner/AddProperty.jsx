import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Plus, Trash2 } from 'lucide-react'
import Button from '../../Components/UI/Button'
import FormField, {
  TextAreaField,
  TextField,
} from '../../Components/UI/FormField'
import Select from '../../Components/UI/Select'
import { panelClass, pillClass } from '../../Components/UI/uiClasses'
import { useAppDispatch, useAppSelector } from '../../store/store'
import {
  createProperty,
  selectLocalityOptions,
  selectNextPropertyId,
  selectPropertyById,
  updateProperty,
} from '../../store/properties'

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

const emptyForm = {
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
  description: '',
}

function getInitialForm(property) {
  if (!property) return emptyForm
  return Object.fromEntries(
    Object.entries(emptyForm).map(([field, fallback]) => [
      field,
      property[field] === undefined ? fallback : String(property[field]),
    ]),
  )
}

function AddProperty() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { id } = useParams()
  const localityOptions = useAppSelector(selectLocalityOptions).map(
    (area) => ({ value: area, label: area }),
  )
  const nextPropertyId = useAppSelector(selectNextPropertyId)
  const existingProperty = useAppSelector((state) =>
    id ? selectPropertyById(state, id) : undefined,
  )
  const isEditing = Boolean(existingProperty)

  const [form, setForm] = useState(() => getInitialForm(existingProperty))
  const [imageUrls, setImageUrls] = useState(() =>
    existingProperty?.images?.length ? existingProperty.images : [''],
  )
  const [selectedAmenities, setSelectedAmenities] = useState(
    existingProperty?.amenities ?? [],
  )

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
  }

  const handleImageUrlChange = (index, value) => {
    setImageUrls((previous) =>
      previous.map((imageUrl, urlIndex) =>
        urlIndex === index ? value : imageUrl,
      ),
    )
  }

  const handleAddImageUrl = () => {
    setImageUrls((previous) => [...previous, ''])
  }

  const handleRemoveImageUrl = (index) => {
    setImageUrls((previous) =>
      previous.length > 1
        ? previous.filter((_, urlIndex) => urlIndex !== index)
        : previous,
    )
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
    const propertyData = {
      title: form.title.trim(),
      category: form.category,
      configuration: form.configuration,
      area: form.area,
      city: existingProperty?.city ?? 'Kochi',
      rent: Number(form.rent),
      depositAmount: Number(form.depositAmount),
      agreementMonths: Number(form.agreementMonths),
      availableFrom: form.availableFrom,
      bedrooms: Number(form.bedrooms),
      bathrooms: Number(form.bathrooms),
      maxOccupants: Number(form.maxOccupants),
      furnishing: form.furnishing,
      areaSqft: Number(form.areaSqft),
      amenities: selectedAmenities,
      images: imageUrls.map((imageUrl) => imageUrl.trim()).filter(Boolean),
      description: form.description,
      rating: existingProperty?.rating ?? 4.2,
      reviewCount: existingProperty?.reviewCount ?? 0,
    }

    if (isEditing) {
      updateProperty(dispatch, { ...propertyData, id: existingProperty.id })
    } else {
      createProperty(dispatch, { ...propertyData, id: nextPropertyId })
    }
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
          <TextField
            id='property-title'
            label='Title'
            name='title'
            type='text'
            required
            value={form.title}
            onChange={handleChange}
            placeholder='e.g. 2 BHK in Kakkanad near Infopark'
          />
          <div className='grid gap-4 sm:grid-cols-2'>
            <FormField id='property-category' label='Property type'>
              <Select
                id='property-category'
                name='category'
                ariaLabel='Property type'
                value={form.category}
                options={categoryOptions}
                onChange={handleChange}
              />
            </FormField>
            <TextField
              id='property-configuration'
              label='Configuration'
              name='configuration'
              type='text'
              required
              value={form.configuration}
              onChange={handleChange}
              placeholder='e.g. 2 BHK, 3 BHK Villa, Single Room'
            />
            <FormField id='property-area' label='Locality'>
              <Select
                id='property-area'
                name='area'
                ariaLabel='Locality'
                value={form.area}
                options={localityOptions}
                onChange={handleChange}
              />
            </FormField>
            <FormField id='property-furnishing' label='Furnishing'>
              <Select
                id='property-furnishing'
                name='furnishing'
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
            <TextField
              id='property-rent'
              label='Monthly rent (₹)'
              name='rent'
              type='number'
              min='0'
              inputMode='numeric'
              required
              value={form.rent}
              onChange={handleChange}
              placeholder='20000'
            />
            <TextField
              id='property-deposit'
              label='Security deposit (₹)'
              name='depositAmount'
              type='number'
              min='0'
              inputMode='numeric'
              required
              value={form.depositAmount}
              onChange={handleChange}
              placeholder='40000'
            />
            <FormField id='property-agreement' label='Agreement period'>
              <Select
                id='property-agreement'
                name='agreementMonths'
                ariaLabel='Agreement period'
                value={form.agreementMonths}
                options={agreementOptions}
                onChange={handleChange}
              />
            </FormField>
            <TextField
              id='property-available-from'
              label='Available from'
              name='availableFrom'
              type='date'
              required
              value={form.availableFrom}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className='space-y-4'>
          <h2 className='text-base font-bold text-primary'>Rooms and size</h2>
          <div className='grid grid-cols-2 gap-4 lg:grid-cols-4'>
            <TextField
              id='property-bedrooms'
              label='Bedrooms'
              name='bedrooms'
              type='number'
              min='0'
              inputMode='numeric'
              required
              value={form.bedrooms}
              onChange={handleChange}
              placeholder='2'
            />
            <TextField
              id='property-bathrooms'
              label='Bathrooms'
              name='bathrooms'
              type='number'
              min='0'
              inputMode='numeric'
              required
              value={form.bathrooms}
              onChange={handleChange}
              placeholder='2'
            />
            <TextField
              id='property-occupants'
              label='Max occupants'
              name='maxOccupants'
              type='number'
              min='1'
              inputMode='numeric'
              required
              value={form.maxOccupants}
              onChange={handleChange}
              placeholder='4'
            />
            <TextField
              id='property-area-sqft'
              label='Area (sq.ft)'
              name='areaSqft'
              type='number'
              min='0'
              inputMode='numeric'
              required
              value={form.areaSqft}
              onChange={handleChange}
              placeholder='1150'
            />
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
                  className={`${pillClass(isSelected)} px-4 motion-reduce:transition-none`}
                >
                  {amenity}
                </button>
              )
            })}
          </div>
        </div>

        <div className='space-y-4'>
          <h2 className='text-base font-bold text-primary'>
            Photos and description
          </h2>
          <div className='space-y-3'>
            {imageUrls.map((imageUrl, index) => (
              <div key={index} className='flex items-end gap-2'>
                <div className='min-w-0 flex-1'>
                  <TextField
                    id={`property-image-url-${index}`}
                    label={
                      index === 0
                        ? 'Photo 1 (cover photo)'
                        : `Photo ${index + 1}`
                    }
                    type='url'
                    required
                    value={imageUrl}
                    onChange={(event) =>
                      handleImageUrlChange(index, event.target.value)
                    }
                    placeholder='https://example.com/home.jpg'
                  />
                </div>
                {imageUrls.length > 1 && (
                  <button
                    type='button'
                    onClick={() => handleRemoveImageUrl(index)}
                    aria-label={`Remove photo ${index + 1}`}
                    className='mb-0.5 inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-primary/15 bg-white text-primary transition hover:bg-sage/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
                  >
                    <Trash2 size={17} />
                  </button>
                )}
              </div>
            ))}
            <Button variant='outline' onClick={handleAddImageUrl}>
              <Plus size={17} strokeWidth={2} absoluteStrokeWidth />
              Add another photo
            </Button>
          </div>
          <TextAreaField
            id='property-description'
            label='Description'
            name='description'
            rows='4'
            required
            value={form.description}
            onChange={handleChange}
            placeholder='Sunny apartment near the metro, modular kitchen and lift.'
            className='resize-none'
          />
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
