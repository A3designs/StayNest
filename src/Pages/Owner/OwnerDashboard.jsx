import { Link } from 'react-router-dom'
import { formatINR, formatDate, getToday, ENQUIRY_STATUS } from '../../utils/helpers'

import Badge from '../../Components/UI/Badge'
import StatusBadge from '../../Components/UI/StatusBadge'
import { panelClass } from '../../Components/UI/uiClasses'

import { useAppSelector } from '../../store/store'
import { selectAllProperties } from '../../store/properties'
import { selectAllEnquiries } from '../../store/enquiries'

function OwnerDashboard() {
  const properties = useAppSelector(selectAllProperties)
  const enquiries = useAppSelector(selectAllEnquiries)
  const today = getToday()
  const apartmentsCount = properties.filter(
    (property) => property.category === 'Apartment',
  ).length
  const villasCount = properties.filter(
    (property) => property.category === 'Villa',
  ).length
  const roomsCount = properties.filter(
    (property) => property.category === 'Room',
  ).length
  const pendingCount = enquiries.filter(
    (enquiry) => enquiry.status === ENQUIRY_STATUS.PENDING,
  ).length

  const stats = [
    {
      label: 'Total listings',
      value: properties.length,
      detail: `${apartmentsCount} apartments, ${villasCount} villas, ${roomsCount} rooms`,
    },
    {
      label: 'Enquiries received',
      value: enquiries.length,
      detail: `${pendingCount} waiting for a reply`,
    },
    {
      label: 'Advance paid',
      value: enquiries.filter(
        (enquiry) => enquiry.status === ENQUIRY_STATUS.ADVANCE_PAID,
      ).length,
      detail: 'Enquiries with advance paid',
    },
    {
      label: 'Ready to move',
      value: properties.filter(
        (property) => property.availableFrom <= today,
      ).length,
      detail: 'Listings available immediately',
    },
  ]

  return (
    <div className='space-y-8'>
      <div>
        <h1 className='page-title'>Owner dashboard</h1>
        <p className='mt-2 text-primary/80'>
          Your listings and tenant enquiries in Kochi.
        </p>
      </div>

      <section className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        {stats.map((stat) => (
          <div key={stat.label} className={`${panelClass} p-5`}>
            <p className='text-sm text-primary/80'>{stat.label}</p>
            <p className='mt-1 text-3xl font-bold tabular-nums text-primary'>
              {stat.value}
            </p>
            <p className='mt-1 text-xs text-primary/80'>{stat.detail}</p>
          </div>
        ))}
      </section>

      <section className={`${panelClass} p-5 sm:p-6`}>
        <div className='flex items-center justify-between gap-3'>
          <h2 className='text-lg font-bold text-primary'>Recent listings</h2>
          <Link
            to='/owner/properties'
            className='text-sm font-semibold text-secondary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
          >
            Manage all properties
          </Link>
        </div>
        <div className='mt-3 divide-y divide-primary/10'>
          {properties.length === 0 && (
            <p className='py-3 text-sm text-primary/80'>
              No listings yet.{' '}
              <Link
                to='/owner/properties/new'
                className='font-semibold text-secondary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
              >
                Add your first property
              </Link>
              .
            </p>
          )}
          {properties.slice(0, 4).map((property) => (
            <Link
              key={property.id}
              to={`/owner/properties/${property.id}/edit`}
              className='group flex items-center gap-4 rounded-xl py-3 transition hover:bg-sage/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
            >
              <img
                src={property.images[0]}
                alt={property.title}
                className='h-14 w-20 shrink-0 rounded-xl object-cover outline -outline-offset-1 outline-black/10'
              />
              <div className='min-w-0 flex-1'>
                <p className='truncate font-semibold text-primary group-hover:text-secondary'>
                  {property.title}
                </p>
                <p className='text-sm text-primary/80'>
                  {property.area}, {property.city}, available from{' '}
                  {formatDate(property.availableFrom)}
                </p>
              </div>
              <p className='hidden font-semibold tabular-nums text-primary sm:block'>
                {formatINR(property.rent)}
                <span className='text-sm font-normal text-primary/80'>/month</span>
              </p>
              <Badge variant='outline' className='hidden md:inline-flex'>
                {property.category}
              </Badge>
            </Link>
          ))}
        </div>
      </section>

      <section className={`${panelClass} p-5 sm:p-6`}>
        <div className='flex items-center justify-between gap-3'>
          <h2 className='text-lg font-bold text-primary'>Recent enquiries</h2>
          <Link
            to='/owner/enquiries'
            className='text-sm font-semibold text-secondary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
          >
            View all enquiries
          </Link>
        </div>
        <div className='mt-3 divide-y divide-primary/10'>
          {enquiries.length === 0 && (
            <p className='py-3 text-sm text-primary/80'>
              No enquiries yet. They appear here as soon as a tenant enquires
              on one of your listings.
            </p>
          )}
          {enquiries.slice(0, 4).map((enquiry) => (
            <Link
              key={enquiry.id}
              to={`/owner/enquiries/${enquiry.id}`}
              className='group flex items-center gap-4 rounded-xl py-3 transition hover:bg-sage/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
            >
              <div className='min-w-0 flex-1'>
                <p className='truncate font-semibold text-primary group-hover:text-secondary'>
                  {enquiry.propertyTitle}
                </p>
                <p className='text-sm text-primary/80'>
                  {enquiry.name}, move-in {formatDate(enquiry.moveInDate)}
                </p>
              </div>
              <StatusBadge status={enquiry.status} />
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

export default OwnerDashboard
