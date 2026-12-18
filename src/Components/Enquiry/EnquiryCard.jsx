import { Link } from 'react-router-dom'
import { formatINR, formatDate } from '../../utils/format'
import { CalendarDays, MapPin, Users, Wallet } from 'lucide-react'
import Button from '../UI/Button'
import StatusBadge from '../UI/StatusBadge'
import { ENQUIRY_STATUS } from '../../data/demoEnquiry'

function EnquiryCard({ enquiry }) {
  const isAccepted = enquiry.status === ENQUIRY_STATUS.ACCEPTED
  const isPaid = enquiry.status === ENQUIRY_STATUS.ADVANCE_PAID

  return (
    <article className='flex flex-col gap-4 rounded-2xl border border-transparent bg-white p-4 shadow-panel sm:flex-row sm:p-5'>
      <img
        src={enquiry.propertyImage}
        alt={enquiry.propertyTitle}
        className='h-40 w-full shrink-0 rounded-2xl object-cover outline outline-1 -outline-offset-1 outline-black/10 sm:h-32 sm:w-44'
      />

      <div className='min-w-0 flex-1'>
        <div className='flex flex-wrap items-start justify-between gap-2'>
          <div className='min-w-0'>
            <h3 className='line-clamp-1 text-base font-bold text-primary'>
              <Link
                to={`/my-enquiries/${enquiry.id}`}
                className='transition hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
              >
                {enquiry.propertyTitle}
              </Link>
            </h3>
            <p className='mt-1 flex items-center gap-1.5 text-sm text-primary/80'>
              <MapPin size={15} className='shrink-0 text-secondary' />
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
          <span className='inline-flex items-center gap-1.5'>
            <CalendarDays size={15} className='text-secondary' />
            Move-in {formatDate(enquiry.moveInDate)}
          </span>
          <span className='inline-flex items-center gap-1.5'>
            <Users size={15} className='text-secondary' />
            {enquiry.occupants} {enquiry.occupants === 1 ? 'occupant' : 'occupants'}
          </span>
          <span className='inline-flex items-center gap-1.5'>
            <Wallet size={15} className='text-secondary' />
            Deposit {formatINR(enquiry.depositAmount)}
          </span>
        </div>

        <div className='mt-4 flex flex-wrap items-center gap-2'>
          <Button
            variant='outline'
            href={`/my-enquiries/${enquiry.id}`}
            aria-label={`View enquiry details for ${enquiry.propertyTitle}`}
          >
            View details
          </Button>
          {isAccepted && (
            <Button href={`/checkout/${enquiry.id}`}>
              <Wallet size={16} strokeWidth={2} absoluteStrokeWidth />
              Pay advance
            </Button>
          )}
          {isPaid && (
            <Button
              variant='sage'
              href={`/payment-success?enquiryId=${enquiry.id}`}
            >
              Payment confirmation
            </Button>
          )}
        </div>
      </div>
    </article>
  )
}

export default EnquiryCard
