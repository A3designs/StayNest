import { Link } from 'react-router-dom'
import { formatINR, formatDate, getToday, ENQUIRY_STATUS } from '../../utils/helpers'

import Badge from '../../Components/Common/Badge'
import StatusBadge from '../../Components/Common/StatusBadge'
import { panelClass } from '../../Components/Common/uiClasses'
import { useAppSelector } from '../../store/store.js'
import { selectAllProperties } from '../../store/properties.js'
import { selectAllEnquiries } from '../../store/enquiries.js'

function OwnerDashboard() {
  const properties = useAppSelector(selectAllProperties)
  const enquiries = useAppSelector(selectAllEnquiries)
  const today = getToday()

  const stats = [
    { label: 'Total listings', value: properties.length },
    { label: 'Enquiries received', value: enquiries.length },
    {
      label: 'Advance paid',
      value: enquiries.filter((enquiry) => enquiry.status === ENQUIRY_STATUS.ADVANCE_PAID).length,
    },
    {
      label: 'Ready to move',
      value: properties.filter((property) => property.availableFrom <= today).length,
    },
  ]

  return (
    <div className='space-y-8'>
      <h1 className='page-title'>Owner dashboard</h1>

      <section className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        {stats.map((stat) => (
          <div key={stat.label} className={`${panelClass} p-5`}>
            <p className='text-sm text-primary/80'>{stat.label}</p>
            <p className='mt-1 text-3xl font-bold tabular-nums text-primary'>{stat.value}</p>
          </div>
        ))}
      </section>

      <section className={`${panelClass} p-5 sm:p-6`}>
        <div className='flex items-center justify-between gap-3'>
          <h2 className='text-lg font-bold text-primary'>Recent listings</h2>
          <Link to='/owner/properties' className='text-sm font-semibold text-secondary underline-offset-4 hover:underline'>
            Manage all properties
          </Link>
        </div>
        <div className='mt-3 divide-y divide-primary/10'>
          {properties.length === 0 && (
            <p className='py-3 text-sm text-primary/80'>
              No listings yet.{' '}
              <Link to='/owner/properties/new' className='font-semibold text-secondary underline-offset-4 hover:underline'>
                Add your first property
              </Link>
              .
            </p>
          )}
          {properties.slice(0, 4).map((property) => (
            <Link
              key={property.id}
              to={`/owner/properties/${property.id}/edit`}
              className='group flex items-center gap-4 rounded-xl py-3 transition hover:bg-sage/20'
            >
              <img
                src={property.images[0]}
                alt={property.title}
                className='h-14 w-20 shrink-0 rounded-xl object-cover border border-primary/10'
              />
              <div className='min-w-0 flex-1'>
                <p className='truncate font-semibold text-primary group-hover:text-secondary'>{property.title}</p>
                <p className='text-sm text-primary/80'>
                  {property.area}, {property.city}, available from {formatDate(property.availableFrom)}
                </p>
              </div>
              <p className='hidden font-semibold tabular-nums text-primary sm:block'>
                {formatINR(property.rent)}
                <span className='text-sm font-normal text-primary/80'>/month</span>
              </p>
              <Badge variant='outline' className='hidden md:inline-flex'>{property.category}</Badge>
            </Link>
          ))}
        </div>
      </section>

      <section className={`${panelClass} p-5 sm:p-6`}>
        <div className='flex items-center justify-between gap-3'>
          <h2 className='text-lg font-bold text-primary'>Recent enquiries</h2>
          <Link to='/owner/enquiries' className='text-sm font-semibold text-secondary underline-offset-4 hover:underline'>
            View all enquiries
          </Link>
        </div>
        <div className='mt-3 divide-y divide-primary/10'>
          {enquiries.length === 0 && (
            <p className='py-3 text-sm text-primary/80'>No enquiries yet.</p>
          )}
          {enquiries.slice(0, 4).map((enquiry) => (
            <Link
              key={enquiry.id}
              to={`/owner/enquiries/${enquiry.id}`}
              className='group flex items-center gap-4 rounded-xl py-3 transition hover:bg-sage/20'
            >
              <div className='min-w-0 flex-1'>
                <p className='truncate font-semibold text-primary group-hover:text-secondary'>{enquiry.propertyTitle}</p>
                <p className='text-sm text-primary/80'>{enquiry.name}, move-in {formatDate(enquiry.moveInDate)}</p>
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
