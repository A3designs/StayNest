import { useEffect, useState } from 'react'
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
import Button from '../../Components/UI/Button'
import RatingStars from '../../Components/UI/RatingStars'
import { factTileClass, panelClass } from '../../Components/UI/uiClasses'
import {
  LOADING_DELAY_MS,
  SkeletonLine,
} from '../../Components/UI/Skeleton'
import NotFound from './NotFound'
import { dummyProperties } from '../../data/dummyProperties'

function PropertyGallery({ images, title }) {
  const [selectedImage, setSelectedImage] = useState(0)

  return (
    <div className="mt-8">
      <img
        src={images[selectedImage]}
        alt={title}
        className="h-80 w-full rounded-2xl object-cover shadow-sm outline outline-1 -outline-offset-1 outline-black/10 sm:h-[420px]"
      />
      <div className="mt-3 grid grid-cols-3 gap-3">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => setSelectedImage(index)}
            aria-label={`View photo ${index + 1} of ${title}`}
            aria-pressed={selectedImage === index}
            className={`overflow-hidden rounded-xl transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary motion-reduce:transition-none ${
              selectedImage === index
                ? 'ring-2 ring-secondary'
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
  )
}

function PropertyView() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const moveInParam = searchParams.get('moveIn') ?? ''

  // TODO(team): Replace this simulated delay with the JSON Server
  // fetch loading state (show the skeleton below while fetching).
  const [isLoading, setIsLoading] = useState(true)
  useEffect(() => {
    const timer = window.setTimeout(
      () => setIsLoading(false),
      LOADING_DELAY_MS,
    )
    return () => window.clearTimeout(timer)
  }, [id])

  const property = dummyProperties.find((item) => String(item.id) === id)

  if (!property) {
    return <NotFound />
  }

  if (isLoading) {
    return (
      <main
        aria-busy='true'
        aria-label={`Loading ${property.title}`}
        className='mx-auto w-full max-w-7xl px-4 py-8 pb-24 sm:px-6 sm:py-10 sm:pb-24 lg:px-8 lg:pb-10'
      >
        <SkeletonLine className='h-11 w-44 rounded-full' />
        <div className='mt-4 flex flex-wrap items-start justify-between gap-4'>
          <div className='space-y-3'>
            <SkeletonLine className='h-6 w-32' />
            <SkeletonLine className='h-10 w-72 max-w-full' />
            <SkeletonLine className='w-56 max-w-full' />
          </div>
          <SkeletonLine className='h-11 w-36 rounded-full' />
        </div>
        <div
          aria-hidden='true'
          className='mt-8 h-80 animate-pulse rounded-2xl bg-sage/30 motion-reduce:animate-none sm:h-[420px]'
        />
        <div className='mt-3 grid grid-cols-3 gap-3' aria-hidden='true'>
          {[1, 2, 3].map((index) => (
            <div
              key={index}
              className='h-20 animate-pulse rounded-xl bg-sage/30 motion-reduce:animate-none sm:h-28'
            />
          ))}
        </div>
        <div className='mt-10 grid gap-8 lg:grid-cols-3'>
          <div className='space-y-8 lg:col-span-2'>
            {[1, 2, 3].map((index) => (
              <div key={index} className={`${panelClass} space-y-3 p-6 sm:p-8`}>
                <SkeletonLine className='h-6 w-1/3' />
                <SkeletonLine className='w-full' />
                <SkeletonLine className='w-5/6' />
                <SkeletonLine className='w-2/3' />
              </div>
            ))}
          </div>
          <div aria-hidden='true' className={`${panelClass} h-96 p-6`} />
        </div>
      </main>
    )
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
    <main className="mx-auto w-full max-w-7xl px-4 py-8 pb-24 sm:px-6 sm:py-10 sm:pb-24 lg:px-8 lg:pb-10">
      <Link
        to={moveInParam ? `/properties?moveIn=${moveInParam}` : '/properties'}
        className="inline-flex min-h-11 items-center gap-2 rounded-full text-sm font-semibold text-secondary transition hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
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

      {/* key remounts the gallery, resetting the selected image,
          when navigating to another property */}
      <PropertyGallery
        key={property.id}
        images={property.images}
        title={property.title}
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          <section className={`${panelClass} p-6 sm:p-8`}>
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
            {property.description && (
              <p className="mt-4 leading-relaxed text-primary/80">
                {property.description}
              </p>
            )}
          </section>

          <section className="rounded-[2rem] border-transparent bg-white shadow-panel p-6 sm:p-8">
            <h2 className="text-xl font-bold text-primary">Rental terms</h2>
            <dl className="mt-5 grid gap-4 sm:grid-cols-2">
              {rentalFacts.map((fact) => (
                <div
                  key={fact.label}
                  className={factTileClass}
                >
                  <dt className="text-xs font-semibold text-primary/80">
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

          {property.amenities.length > 0 && (
          <section className={`${panelClass} p-6 sm:p-8`}>
            <h2 className="text-xl font-bold text-primary">Amenities</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {property.amenities.map((amenity) => (
                <li
                  key={amenity}
                  className="flex items-center gap-2.5 text-sm text-primary/80"
                >
                  <Check size={17} className="shrink-0 text-secondary" />
                  {amenity}
                </li>
              ))}
            </ul>
          </section>
          )}
        </div>

        <aside className="lg:col-span-1">
          <div className={`${panelClass} p-6 lg:sticky lg:top-28`}>
            <p>
              <span className="text-2xl font-bold text-primary">
                {formatINR(property.rent)}
              </span>{' '}
              <span className="text-primary/80">/month</span>
            </p>
            <p className="mt-1 flex flex-wrap items-center gap-2 text-sm tabular-nums text-primary/80">
              <RatingStars rating={property.rating} size={15} />
              {property.rating} · {property.reviewCount.toLocaleString('en-IN')}{' '}
              {property.reviewCount === 1 ? 'review' : 'reviews'}
            </p>

            <div className="mt-6 space-y-2 rounded-2xl bg-background p-4 text-sm text-primary/80">
              <p className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarRange size={15} className="text-secondary" />
                  Agreement
                </span>
                <span className="font-semibold tabular-nums text-primary">
                  {property.agreementMonths}{' '}
                  {property.agreementMonths === 1 ? 'month' : 'months'}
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

            <div id="enquiry-form" className="mt-6 scroll-mt-28">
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

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-primary/10 bg-white px-4 py-3 lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <p>
            <span className="text-lg font-bold tabular-nums text-primary">
              {formatINR(property.rent)}
            </span>{' '}
            <span className="text-sm text-primary/80">/month</span>
          </p>
          <Button href="#enquiry-form" className="px-5">
            Send enquiry
          </Button>
        </div>
      </div>
    </main>
  )
}

export default PropertyView
