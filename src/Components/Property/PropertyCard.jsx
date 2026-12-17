import { Link } from 'react-router-dom'
import {
  Bath,
  BedDouble,
  CalendarDays,
  CalendarRange,
  MapPin,
  Star,
  Users,
  Wallet,
} from 'lucide-react'

const formatINR = (amount) => `₹${amount.toLocaleString('en-IN')}`

const formatDate = (value) =>
  new Date(`${value}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

function PropertyCard({ property, linkSuffix = '' }) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const isReadyToMove = new Date(`${property.availableFrom}T00:00:00`) <= today

  return (
    <Link
      to={`/properties/${property.id}${linkSuffix}`}
      className="group block overflow-hidden rounded-3xl border border-primary/10 bg-white shadow-sm transition hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
    >
      <div className="relative overflow-hidden">
        <img
          src={property.images[0]}
          alt={property.title}
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <span className="absolute left-4 top-4 rounded-full bg-sage px-3 py-1 text-xs font-bold text-primary">
          {property.category}
        </span>
        <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-primary/90 px-2.5 py-1 text-xs font-semibold text-white">
          <Star size={14} className="fill-sage text-sage" />
          {property.rating}
        </span>
      </div>

      <div className="space-y-3 p-5">
        <div>
          <h3 className="line-clamp-1 text-lg font-bold text-primary transition group-hover:text-secondary">
            {property.title}
          </h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-primary/80">
            <MapPin size={16} className="shrink-0 text-secondary" />
            {property.area}, {property.city}
          </p>
        </div>

        <p className="text-sm text-primary/80">
          {property.configuration} · {property.furnishing} · {property.areaSqft} sq.ft
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-primary/80">
          <span className="inline-flex items-center gap-1.5">
            <BedDouble size={16} className="text-secondary" />
            {property.bedrooms} Bed
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Bath size={16} className="text-secondary" />
            {property.bathrooms} Bath
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users size={16} className="text-secondary" />
            {property.maxOccupants} Occupants
          </span>
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-primary/80">
          <span className="inline-flex items-center gap-1.5">
            <CalendarRange size={14} className="text-secondary" />
            {property.agreementMonths} months agreement
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Wallet size={14} className="text-secondary" />
            Deposit {formatINR(property.depositAmount)}
          </span>
        </div>

        <p className="flex items-center gap-1.5 text-xs font-medium text-secondary">
          <CalendarDays size={14} />
          {isReadyToMove
            ? 'Ready to move'
            : `Available from ${formatDate(property.availableFrom)}`}
        </p>

        <div className="flex items-end justify-between border-t border-primary/10 pt-3">
          <p>
            <span className="text-xl font-bold text-primary">
              {formatINR(property.rent)}
            </span>{' '}
            <span className="text-sm text-primary/80">/month</span>
          </p>
          <p className="text-xs text-primary/80">{property.reviewCount} reviews</p>
        </div>
      </div>
    </Link>
  )
}

export default PropertyCard
