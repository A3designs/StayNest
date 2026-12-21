import { useState } from 'react'
import { Link } from 'react-router-dom'
import { formatINR, formatDate } from '../../utils/helpers'

import {
  Bath,
  BedDouble,
  House,
  MapPin,
  Ruler,
  Star,
} from 'lucide-react'
import WishlistButton from './WishlistButton'
import Badge from '../UI/Badge'

function PropertyCard({ property, moveInQueryString = '' }) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const isReadyToMove = new Date(`${property.availableFrom}T00:00:00`) <= today
  const [hasImageError, setHasImageError] = useState(false)
  const imageUrl = property.images?.[0]

  const propertySpecs = [
    {
      icon: BedDouble,
      label: `${property.bedrooms} ${property.bedrooms === 1 ? 'bed' : 'beds'}`,
    },
    {
      icon: Bath,
      label: `${property.bathrooms} ${property.bathrooms === 1 ? 'bath' : 'baths'}`,
    },
    {
      icon: Ruler,
      label: `${property.areaSqft.toLocaleString('en-IN')} sq.ft`,
    },
  ]

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-transparent bg-white shadow-panel transition-shadow duration-150 ease-out-strong motion-reduce:transition-none hover:shadow-panel-hover focus-within:ring-2 focus-within:ring-secondary">
      <Link
        to={`/properties/${property.id}${moveInQueryString}`}
        aria-label={`View ${property.title} in ${property.area}, ${property.city}`}
        className="absolute inset-0 z-0 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
      />
      <div className="pointer-events-none relative overflow-hidden">
        {!imageUrl || hasImageError ? (
          <div
            aria-hidden="true"
            className="flex h-52 w-full items-center justify-center bg-sage/40 text-secondary"
          >
            <House size={40} />
          </div>
        ) : (
          <img
            src={imageUrl}
            alt={property.title}
            loading="lazy"
            decoding="async"
            onError={() => setHasImageError(true)}
            className="h-52 w-full object-cover outline -outline-offset-1 outline-black/10"
          />
        )}
        <Badge className="absolute left-4 top-4 shadow-sm">
          {property.category}
        </Badge>
        <WishlistButton propertyId={property.id} propertyTitle={property.title} />
      </div>

      <div className="pointer-events-none relative p-4 sm:p-5">
        <h3 className="line-clamp-1 text-base font-bold text-primary transition group-hover:text-secondary motion-reduce:transition-none">
          {property.title}
        </h3>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-primary/80">
          <MapPin size={15} className="shrink-0 text-secondary" />
          <span className="min-w-0 wrap-anywhere">
            {property.area}, {property.city}
          </span>
        </p>

        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-primary/80">
          {propertySpecs.map((spec) => (
            <span key={spec.label} className="inline-flex items-center gap-1.5">
              <spec.icon size={16} className="shrink-0 text-secondary" />
              <span className="tabular-nums">{spec.label}</span>
            </span>
          ))}
        </div>

        <p className="mt-3 text-xs leading-relaxed text-primary/80">
          {property.agreementMonths}{' '}
          {property.agreementMonths === 1 ? 'month' : 'months'} agreement,
          deposit {formatINR(property.depositAmount)},{' '}
          {isReadyToMove
            ? 'ready to move'
            : `available from ${formatDate(property.availableFrom)}`}
        </p>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-t border-primary/10 pt-3">
          <p>
            <span className="text-xl font-bold tabular-nums text-primary">
              {formatINR(property.rent)}
            </span>{' '}
            <span className="text-sm text-primary/80">/month</span>
          </p>
          <p className="inline-flex items-center gap-1.5 text-sm text-primary/80">
            <Star size={15} className="fill-secondary text-secondary" />
            <span className="font-semibold tabular-nums text-primary">
              {property.rating}
            </span>
            <span className="tabular-nums">
              ({property.reviewCount.toLocaleString('en-IN')}{' '}
              {property.reviewCount === 1 ? 'review' : 'reviews'})
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}

export default PropertyCard
