import { useState } from 'react'
import { formatINR, formatDate } from '../../utils/format'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  Bath,
  BedDouble,
  CalendarRange,
  Check,
  MapPin,
  Users,
  Wallet,
} from 'lucide-react'
import PropertyCard from '../../Components/Property/PropertyCard'
import EnquiryForm from '../../Components/Enquiry/EnquiryForm'
import Badge from '../../Components/UI/Badge'
import RatingStars from '../../Components/UI/RatingStars'
import NotFound from './NotFound'
import { dummyProperties } from '../../data/dummyProperties'

function PropertyView() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const moveInParam = searchParams.get('moveIn') ?? ''
  const [selectedImage, setSelectedImage] = useState(0)

  const [prevId, setPrevId] = useState(id)
  if (id !== prevId) {
    setPrevId(id)
    setSelectedImage(0)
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

  const linkSuffix = moveInParam ? `?moveIn=${moveInParam}` : ''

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
        to={moveInParam ? `/properties?moveIn=${moveInParam}` : '/properties'}
        className="inline-flex min-h-11 items-center gap-2 rounded-full text-sm font-semibold text-secondary transition hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
      >
        <ArrowLeft size={18} />
        Back to all homes
      </Link>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{property.category}</Badge>
            <span className="text-sm font-medium text-primary/80">
              {property.configuration} · {property.furnishing}
            </span>
          </div>
          <h1 className="mt-3 text-3xl font-bold text-primary">{property.title}</h1>
          <p className="mt-2 flex items-center gap-1.5 text-primary/80">
            <MapPin size={18} className="text-secondary" />
            {property.area}, {property.city}
          </p>
        </div>
        <p className="inline-flex flex-wrap items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm">
          <RatingStars rating={property.rating} />
          {property.rating}
          <span className="font-normal text-primary/80">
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
            <p className="mt-4 leading-relaxed text-primary/80">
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
                  <dt className="text-xs font-semibold uppercase tracking-wide text-primary/80">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 font-semibold text-primary">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-primary/80">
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
              <span className="text-primary/80">/month</span>
            </p>
            <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-primary/80">
              <RatingStars rating={property.rating} size={15} />
              {property.rating} · {property.reviewCount} reviews
            </p>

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

            <div className="mt-6">
              <EnquiryForm property={property} initialMoveIn={moveInParam} />
            </div>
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
