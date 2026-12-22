import { useState } from 'react'
import { formatINR, formatDate } from '../../utils/helpers'

import { Link, useParams, useSearchParams } from 'react-router-dom'
import PropertyCard from '../../Components/Customer/PropertyCard'
import EnquiryForm from '../../Components/Customer/EnquiryForm'
import WishlistButtonInline from '../../Components/Customer/WishlistButtonInline'
import Button from '../../Components/Common/Button'
import { factTileClass, panelClass, pageContainerClass } from '../../Components/Common/uiClasses'
import NotFound from './NotFound'
import { useAppSelector } from '../../store/store.js'
import { selectAllProperties, selectPropertyById } from '../../store/properties.js'

function PropertyGallery({ images, title }) {
  const [selectedImage, setSelectedImage] = useState(0)
  const galleryImages = images ?? []

  if (galleryImages.length === 0) {
    return (
      <div className="mt-6 flex h-72 w-full items-center justify-center rounded-xl border border-primary/10 bg-sage/40 text-sm font-medium text-primary/60 sm:h-96">
        No photo available
      </div>
    )
  }

  return (
    <div className="mt-6">
      <img
        src={galleryImages[selectedImage]}
        alt={title}
        className="h-72 w-full rounded-xl border border-primary/10 object-cover sm:h-96"
      />
      {galleryImages.length > 1 && (
        <div className="mt-3 grid grid-cols-3 gap-3">
          {galleryImages.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setSelectedImage(index)}
              aria-label={`View photo ${index + 1} of ${title}`}
              aria-pressed={selectedImage === index}
              className={`overflow-hidden rounded-lg border transition motion-reduce:transition-none ${
                selectedImage === index
                  ? 'border-secondary'
                  : 'border-primary/10 opacity-80 hover:opacity-100'
              }`}
            >
              <img src={image} alt="" className="h-20 w-full object-cover sm:h-24" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function PropertyView() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const moveInParam = searchParams.get('moveIn') ?? ''

  const property = useAppSelector((state) => selectPropertyById(state, id))
  const allProperties = useAppSelector(selectAllProperties)

  if (!property) return <NotFound />

  const similarProperties = allProperties
    .filter((p) => p.id !== property.id)
    .sort((a, b) => (a.category === property.category ? -1 : 1) - (b.category === property.category ? -1 : 1))
    .slice(0, 3)

  const moveInQueryString = moveInParam ? `?moveIn=${moveInParam}` : ''

  const rentalFacts = [
    { label: 'Monthly rent', value: `${formatINR(property.rent)}/month` },
    { label: 'Security deposit', value: formatINR(property.depositAmount) },
    { label: 'Agreement period', value: `${property.agreementMonths} months` },
    { label: 'Available from', value: formatDate(property.availableFrom) },
    { label: 'Furnishing', value: property.furnishing },
    { label: 'Area', value: `${property.areaSqft} sq.ft` },
    { label: 'Occupants', value: `Up to ${property.maxOccupants}` },
  ]

  return (
    <main className={`${pageContainerClass} py-8 pb-24 sm:py-10 lg:pb-10`}>
      <Link
        to={moveInParam ? `/properties?moveIn=${moveInParam}` : '/properties'}
        className="inline-flex min-h-11 items-center rounded-lg text-sm font-semibold text-secondary transition hover:text-primary"
      >
        Back to all homes
      </Link>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary sm:text-3xl">{property.title}</h1>
          <p className="mt-2 text-sm text-primary/70 sm:text-base">
            {property.area}, {property.city}
          </p>
          <p className="mt-1 text-sm font-medium text-primary/80">
            {property.category} · {property.configuration}
          </p>
        </div>
        <WishlistButtonInline propertyId={property.id} propertyTitle={property.title} />
      </div>

      <PropertyGallery key={property.id} images={property.images} title={property.title} />

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className={`${panelClass} p-5 sm:p-6`}>
            <h2 className="text-lg font-semibold text-primary">About this home</h2>
            <p className="mt-3 text-sm text-primary/80">
              {property.bedrooms} Bedrooms · {property.bathrooms} Bathrooms · Up to {property.maxOccupants} occupants
            </p>
            {property.description && (
              <p className="mt-4 text-sm leading-relaxed text-primary/80">{property.description}</p>
            )}
          </section>

          <section className={`${panelClass} p-5 sm:p-6`}>
            <h2 className="text-lg font-semibold text-primary">Rental details</h2>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              {rentalFacts.map((fact) => (
                <div key={fact.label} className={factTileClass}>
                  <dt className="text-xs font-medium text-primary/70">{fact.label}</dt>
                  <dd className="mt-1 text-sm font-semibold text-primary">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {property.amenities.length > 0 && (
            <section className={`${panelClass} p-5 sm:p-6`}>
              <h2 className="text-lg font-semibold text-primary">Amenities</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {property.amenities.map((amenity) => (
                  <li key={amenity} className="rounded-lg border border-primary/10 bg-sage/20 px-3 py-2 text-sm text-primary/80">
                    {amenity}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="lg:col-span-1">
          <div className={`${panelClass} p-5 sm:p-6 lg:sticky lg:top-28`}>
            <p className="text-sm text-primary/70">Monthly rent</p>
            <p className="mt-1">
              <span className="text-2xl font-bold text-primary">{formatINR(property.rent)}</span>
              <span className="text-sm text-primary/70"> /month</span>
            </p>

            <div className="mt-5 space-y-2 rounded-lg border border-primary/10 bg-sage/20 p-4 text-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="text-primary/70">Agreement</span>
                <span className="font-semibold text-primary">
                  {property.agreementMonths} {property.agreementMonths === 1 ? 'month' : 'months'}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-primary/70">Security deposit</span>
                <span className="font-semibold text-primary">{formatINR(property.depositAmount)}</span>
              </div>
            </div>

            <div id="enquiry-form" className="mt-6 scroll-mt-28">
              <EnquiryForm property={property} initialMoveIn={moveInParam} />
            </div>
          </div>
        </aside>
      </div>

      {similarProperties.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-semibold text-primary sm:text-2xl">Similar homes</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similarProperties.map((similarProperty) => (
              <PropertyCard key={similarProperty.id} property={similarProperty} moveInQueryString={moveInQueryString} />
            ))}
          </div>
        </section>
      )}

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-primary/10 bg-white py-3 lg:hidden">
        <div className={`${pageContainerClass} flex items-center justify-between gap-3`}>
          <p>
            <span className="text-lg font-bold text-primary">{formatINR(property.rent)}</span>
            <span className="text-sm text-primary/70"> /month</span>
          </p>
          <Button href="#enquiry-form" className="px-5">Send enquiry</Button>
        </div>
      </div>
    </main>
  )
}

export default PropertyView
