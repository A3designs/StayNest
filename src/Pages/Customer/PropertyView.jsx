import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Check,
  MapPin,
  Ruler,
  Users,
} from 'lucide-react'
import PropertyCard from '../../Components/Property/PropertyCard'
import EnquiryForm from '../../Components/Enquiry/EnquiryForm'
import Badge from '../../Components/UI/Badge'
import Button from '../../Components/UI/Button'
import { factTileClass, panelClass } from '../../Components/UI/uiClasses'
import NotFound from './NotFound'
import { fetchProperty } from '../../Redux/Slice/propertySlice'
import { formatDate, formatINR } from '../../utils/format'

function PropertyGallery({ images, title }) {
  const [selectedImage, setSelectedImage] = useState(0)

  return (
    <div className='mt-6'>
      <img
        src={images[selectedImage]}
        alt={title}
        className='h-72 w-full rounded-2xl object-cover shadow-sm sm:h-105'
      />

      {images.length > 1 && (
        <div className='mt-3 flex gap-2 overflow-x-auto pb-1'>
          {images.map((image, index) => (
            <button
              key={image}
              type='button'
              onClick={() => setSelectedImage(index)}
              aria-label={`View photo ${index + 1} of ${title}`}
              aria-pressed={selectedImage === index}
              className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                selectedImage === index
                  ? 'ring-2 ring-secondary'
                  : 'opacity-60 hover:opacity-100'
              }`}
            >
              <img src={image} alt='' className='h-full w-full object-cover' />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function PropertyView() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const allProperties = useSelector(
    (state) => state.propertyReducer.filterProperty,
  )

  useEffect(() => {
    dispatch(fetchProperty())
  }, [dispatch])

  if (allProperties.length === 0) {
    return null
  }

  const property = allProperties.find((item) => String(item.id) === id)

  if (!property) {
    return <NotFound />
  }

  const rent = Number(property.rent)
  const deposit = Number(property.deposit)
  const agreementPeriod = Number(property.agreementPeriod)

  const otherProperties = allProperties.filter(
    (item) => item.id !== property.id,
  )
  const sameCategory = otherProperties.filter(
    (item) => item.category === property.category,
  )
  const otherCategories = otherProperties.filter(
    (item) => item.category !== property.category,
  )
  const similarProperties = [...sameCategory, ...otherCategories].slice(0, 3)
  const images = [
    ...new Set([property.imageUrl, ...(property.images ?? [])].filter(Boolean)),
  ]

  const facts = [
    { icon: BedDouble, text: `${property.bedrooms} bedrooms` },
    { icon: Bath, text: `${property.bathrooms} bathrooms` },
    { icon: Ruler, text: `${property.areaSqft} sq.ft` },
    { icon: Users, text: `Up to ${property.maxOccupants} occupants` },
  ]

  return (
    <main className='mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8'>
      <Link
        to='/properties'
        className='inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-secondary transition hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
      >
        <ArrowLeft size={18} />
        All homes
      </Link>

      <header className='mt-4'>
        <h1 className='text-3xl font-bold tracking-tight text-primary sm:text-4xl'>
          {property.title}
        </h1>

        <div className='mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-primary/70'>
          <Badge>{property.category}</Badge>
          <span className='inline-flex items-center gap-1.5'>
            <MapPin size={16} className='shrink-0 text-secondary' />
            {property.locality}
          </span>
          <span>
            {property.configuration} · {property.furnishing}
          </span>
        </div>
      </header>

      <PropertyGallery
        key={property.id}
        images={images}
        title={property.title}
      />

      <div className='mt-8 grid gap-8 lg:grid-cols-3'>
        <div className='space-y-6 lg:col-span-2'>
          <section className='grid grid-cols-2 gap-3 sm:grid-cols-4'>
            {facts.map((fact) => {
              const Icon = fact.icon
              return (
                <div key={fact.text} className={factTileClass}>
                  <Icon size={18} className='text-secondary' />
                  <p className='mt-2 text-sm font-medium text-primary'>
                    {fact.text}
                  </p>
                </div>
              )
            })}
          </section>

          {property.description && (
            <section className={`${panelClass} p-6`}>
              <h2 className='text-xl font-bold text-primary'>About this home</h2>
              <p className='mt-3 leading-relaxed text-primary/80'>
                {property.description}
              </p>
            </section>
          )}

          {property.amenities?.length > 0 && (
            <section className={`${panelClass} p-6`}>
              <h2 className='text-xl font-bold text-primary'>Amenities</h2>
              <ul className='mt-4 flex flex-wrap gap-2'>
                {property.amenities.map((amenity) => (
                  <li
                    key={amenity}
                    className='inline-flex items-center gap-1.5 rounded-lg bg-background px-3 py-2 text-sm text-primary/80'
                  >
                    <Check size={15} className='shrink-0 text-secondary' />
                    {amenity}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside>
          <div className={`${panelClass} p-6`}>
            <p className='flex items-baseline gap-1'>
              <span className='text-2xl font-bold tabular-nums text-primary'>
                {formatINR(rent)}
              </span>
              <span className='text-sm text-primary/70'>/month</span>
            </p>
            <p className='mt-1 text-sm text-primary/70'>
              Available from {formatDate(property.availableFrom)}
            </p>

            <dl className='mt-5 space-y-2 rounded-xl bg-background p-4 text-sm'>
              <div className='flex items-center justify-between gap-3'>
                <dt className='text-primary/70'>Agreement</dt>
                <dd className='font-semibold tabular-nums text-primary'>
                  {agreementPeriod}{' '}
                  {agreementPeriod === 1 ? 'month' : 'months'}
                </dd>
              </div>
              <div className='flex items-center justify-between gap-3'>
                <dt className='text-primary/70'>Security deposit</dt>
                <dd className='font-semibold tabular-nums text-primary'>
                  {formatINR(deposit)}
                </dd>
              </div>
            </dl>

            <div id='enquiry-form' className='mt-6 scroll-mt-28'>
              <EnquiryForm property={property} />
            </div>
          </div>
        </aside>
      </div>

      {similarProperties.length > 0 && (
        <section className='mt-14'>
          <h2 className='text-2xl font-bold text-primary'>More homes</h2>
          <div className='mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
            {similarProperties.map((similarProperty) => (
              <PropertyCard key={similarProperty.id} property={similarProperty} />
            ))}
          </div>
        </section>
      )}

      <div className='fixed inset-x-0 bottom-0 z-40 border-t border-primary/10 bg-white px-4 py-3 lg:hidden'>
        <div className='flex items-center justify-between gap-3'>
          <p>
            <span className='text-lg font-bold tabular-nums text-primary'>
              {formatINR(rent)}
            </span>{' '}
            <span className='text-sm text-primary/70'>/month</span>
          </p>
          <Button href='#enquiry-form' className='px-5'>
            Send enquiry
          </Button>
        </div>
      </div>
    </main>
  )
}

export default PropertyView
