import { useState } from 'react'
import { Link } from 'react-router-dom'
import { formatINR, formatDate } from '../../utils/helpers'
import WishlistButton from './WishlistButton'
import Badge from '../Common/Badge'

function PropertyCard({ property, moveInQueryString = '' }) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const isReadyToMove = new Date(`${property.availableFrom}T00:00:00`) <= today
  const [hasImageError, setHasImageError] = useState(false)
  const imageUrl = property.images?.[0]

  const propertySpecs = [
    `${property.bedrooms} ${property.bedrooms === 1 ? 'bed' : 'beds'}`,
    `${property.bathrooms} ${property.bathrooms === 1 ? 'bath' : 'baths'}`,
    `${property.areaSqft.toLocaleString('en-IN')} sq.ft`,
  ]

  return (
    <div className="group relative overflow-hidden rounded-xl border border-primary/10 bg-white shadow-panel transition-shadow duration-150 ease-out-strong motion-reduce:transition-none hover:shadow-panel-hover">
      <Link
        to={`/properties/${property.id}${moveInQueryString}`}
        aria-label={`View ${property.title} in ${property.area}, ${property.city}`}
        className="absolute inset-0 z-0 rounded-xl"
      />
      <div className="pointer-events-none relative overflow-hidden">
        {!imageUrl || hasImageError ? (
          <div
            aria-hidden="true"
            className="flex h-52 w-full items-center justify-center bg-sage/60 text-primary/60"
          >
            <span className="text-sm font-medium">No photo</span>
          </div>
        ) : (
          <img
            src={imageUrl}
            alt={property.title}
            loading="lazy"
            decoding="async"
            onError={() => setHasImageError(true)}
            className="h-52 w-full object-cover"
          />
        )}
        <Badge className="absolute left-4 top-4">
          {property.category}
        </Badge>
        <WishlistButton propertyId={property.id} propertyTitle={property.title} />
      </div>

      <div className="pointer-events-none relative p-4 sm:p-5">
        <h3 className="line-clamp-1 text-base font-semibold text-primary transition group-hover:text-secondary motion-reduce:transition-none">
          {property.title}
        </h3>
        <p className="mt-1 text-sm text-primary/70">
          {property.area}, {property.city}
        </p>

        <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm text-primary/70">
          {propertySpecs.map((spec) => (
            <span key={spec} className="tabular-nums">{spec}</span>
          ))}
        </div>

        <p className="mt-3 text-xs leading-relaxed text-primary/70">
          {property.agreementMonths}{' '}
          {property.agreementMonths === 1 ? 'month' : 'months'} agreement,
          deposit {formatINR(property.depositAmount)},{' '}
          {isReadyToMove
            ? 'ready to move'
            : `available from ${formatDate(property.availableFrom)}`}
        </p>

        <div className="mt-4 border-t border-primary/10 pt-3">
          <p>
            <span className="text-xl font-bold tabular-nums text-primary">
              {formatINR(property.rent)}
            </span>{' '}
            <span className="text-sm text-primary/70">/month</span>
          </p>
        </div>
      </div>
    </div>
  )
}

export default PropertyCard
