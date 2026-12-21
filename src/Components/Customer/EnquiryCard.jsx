import { Link } from 'react-router-dom'
import { formatINR, formatDate } from '../../utils/helpers'
import Button from '../Common/Button'
import StatusBadge from '../Common/StatusBadge'

function EnquiryCard({ enquiry, property }) {
  const imageUrl = property?.images?.[0]

  return (
    <article className='flex flex-col gap-5 rounded-xl border border-primary/10 bg-white p-5 shadow-panel sm:flex-row'>
      {imageUrl && (
        <Link
          to={`/my-enquiries/${enquiry.id}`}
          className='shrink-0'
          aria-label={`View enquiry for ${enquiry.propertyTitle}`}
          tabIndex={-1}
        >
          <img
            src={imageUrl}
            alt={enquiry.propertyTitle}
            loading='lazy'
            decoding='async'
            className='h-40 w-full rounded-lg object-cover sm:h-36 sm:w-44'
          />
        </Link>
      )}

      <div className='min-w-0 flex-1'>
        <div className='flex flex-wrap items-start justify-between gap-3'>
          <div className='min-w-0'>
            <h3 className='line-clamp-1 text-base font-bold text-primary'>
              <Link
                to={`/my-enquiries/${enquiry.id}`}
                className='transition hover:text-secondary'
              >
                {enquiry.propertyTitle}
              </Link>
            </h3>
            <p className='mt-1 text-sm text-primary/80'>
              {enquiry.propertyArea}, {enquiry.propertyCity}
            </p>
          </div>
          <StatusBadge status={enquiry.status} />
        </div>

        <div className='mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-primary/80'>
          <span>
            <span className='font-bold text-primary'>{formatINR(enquiry.rent)}</span>
            /month
          </span>
          <span>Move-in {formatDate(enquiry.moveInDate)}</span>
          <span>{enquiry.occupants} {enquiry.occupants === 1 ? 'occupant' : 'occupants'}</span>
          <span>Deposit {formatINR(enquiry.depositAmount)}</span>
        </div>

        <div className='mt-4 flex flex-wrap items-center gap-2'>
          <Button
            variant='outline'
            href={`/my-enquiries/${enquiry.id}`}
            aria-label={`View enquiry details for ${enquiry.propertyTitle}`}
          >
            View details
          </Button>
          {enquiry.status === 'accepted' && (
            <Button href={`/checkout?enquiryId=${enquiry.id}`}>
              Pay advance
            </Button>
          )}
        </div>
      </div>
    </article>
  )
}

export default EnquiryCard
