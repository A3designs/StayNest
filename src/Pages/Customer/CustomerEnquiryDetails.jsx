import { useState } from 'react'
import { formatINR, formatDate, formatDateTime, ENQUIRY_STATUS } from '../../utils/helpers'

import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  CalendarDays,
  CalendarRange,
  Clock3,
  Mail,
  MapPin,
  Phone,
  Users,
  Wallet,
} from 'lucide-react'
import Badge from '../../Components/UI/Badge'
import Button from '../../Components/UI/Button'
import ConfirmationModal from '../../Components/UI/ConfirmationModal'
import StatusBadge from '../../Components/UI/StatusBadge'
import { factTileClass, panelClass } from '../../Components/UI/uiClasses'
import NotFound from './NotFound'

import { useAppDispatch, useAppSelector } from '../../store/store'
import { selectPropertyById } from '../../store/properties'
import {
  changeEnquiryStatus,
  selectEnquiryById,
} from '../../store/enquiries'
import { selectPaymentByEnquiryId } from '../../store/payments'
import { selectCurrentUser } from '../../store/user'

const STATUS_MESSAGES = {
  [ENQUIRY_STATUS.PENDING]:
    'The owner has not responded yet. Check back here for their reply.',
  [ENQUIRY_STATUS.ACCEPTED]:
    'The owner accepted your enquiry. Pay the advance to lock in this home before your move-in date.',
  [ENQUIRY_STATUS.ADVANCE_PAID]:
    'Advance received. Your move-in is locked in. The security deposit is due at handover.',
  [ENQUIRY_STATUS.WITHDRAWN]:
    'This enquiry is closed. Browse other homes in Kochi.',
}

function FactTile({
  label,
  className = '',
  ddClassName = 'mt-1 font-semibold tabular-nums text-primary',
  children,
}) {
  return (
    <div className={`${factTileClass} ${className}`}>
      <dt className='text-xs font-semibold text-primary/80'>{label}</dt>
      <dd className={ddClassName}>{children}</dd>
    </div>
  )
}

function CustomerEnquiryDetails() {
  const { id } = useParams()
  const dispatch = useAppDispatch()
  const [isConfirmingWithdraw, setIsConfirmingWithdraw] = useState(false)
  const currentUser = useAppSelector(selectCurrentUser)
  const enquiry = useAppSelector((state) => selectEnquiryById(state, id))
  const property = useAppSelector((state) =>
    enquiry ? selectPropertyById(state, enquiry.propertyId) : undefined,
  )
  const payment = useAppSelector((state) =>
    enquiry ? selectPaymentByEnquiryId(state, enquiry.id) : undefined,
  )

  if (!enquiry || enquiry.userId !== currentUser?.id) {
    return <NotFound />
  }

  const handleConfirmWithdraw = () => {
    changeEnquiryStatus(dispatch, enquiry.id, ENQUIRY_STATUS.WITHDRAWN)
    setIsConfirmingWithdraw(false)
  }

  const rentalFacts = [
    { label: 'Monthly rent', value: `${formatINR(enquiry.rent)}/month` },
    { label: 'Agreement period', value: `${enquiry.agreementMonths} months` },
    { label: 'Security deposit', value: formatINR(enquiry.depositAmount) },
    {
      label: 'Move-in date',
      value: formatDate(enquiry.moveInDate),
    },
    { label: 'Occupants', value: String(enquiry.occupants) },
    { label: 'Enquiry sent', value: formatDateTime(enquiry.createdAt) },
  ]

  return (
    <main className='mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8'>
      <Link
        to='/my-enquiries'
        className='inline-flex min-h-11 items-center gap-2 rounded-full text-sm font-semibold text-secondary transition hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
      >
        <ArrowLeft size={18} />
        Back to my enquiries
      </Link>

      <div className='mt-6 grid items-start gap-8 lg:grid-cols-3'>
        <div className='space-y-8 lg:col-span-2'>
          {property && (
            <section className='flex flex-col gap-5 rounded-2xl border border-transparent bg-white p-5 shadow-panel sm:flex-row sm:p-6'>
              <img
                src={property.images[0]}
                alt={property.title}
                className='h-44 w-full shrink-0 rounded-2xl object-cover outline -outline-offset-1 outline-black/10 sm:h-36 sm:w-56'
              />
              <div className='min-w-0'>
                <Badge>{property.category}</Badge>
                <h1 className='mt-3 text-2xl font-bold text-primary'>
                  <Link
                    to={`/properties/${property.id}`}
                    className='transition hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
                  >
                    {enquiry.propertyTitle}
                  </Link>
                </h1>
                <p className='mt-1.5 flex items-center gap-1.5 text-sm text-primary/80'>
                  <MapPin size={16} className='shrink-0 text-secondary' />
                  {property.area}, {property.city}
                </p>
                <p className='mt-2 text-sm text-primary/80'>
                  {property.configuration} · {property.furnishing} ·{' '}
                  {property.areaSqft} sq.ft · {property.bedrooms} bedrooms ·{' '}
                  {property.bathrooms} bathrooms
                </p>
                <p className='mt-3 flex items-center gap-1.5 text-sm font-medium text-secondary'>
                  <CalendarDays size={15} />
                  Available from {formatDate(property.availableFrom)}
                </p>
              </div>
            </section>
          )}

          <section className={`rounded-[2.5rem] border-transparent bg-white shadow-panel p-6 sm:p-8`}>
            <h2 className='text-xl font-bold text-primary'>Enquiry details</h2>
            <dl className='mt-5 grid gap-4 sm:grid-cols-2'>
              <FactTile label='Name'>{enquiry.name}</FactTile>
              <FactTile label='Phone'>
                <a
                  href={`tel:${enquiry.phone.replace(/\s/g, '')}`}
                  className='inline-flex items-center gap-1.5 hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
                >
                  <Phone size={14} className='text-secondary' />
                  {enquiry.phone}
                </a>
              </FactTile>
              <FactTile
                label='Email'
                ddClassName='mt-1 break-all font-semibold tabular-nums text-primary'
              >
                <a
                  href={`mailto:${enquiry.email}`}
                  className='inline-flex items-center gap-1.5 hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
                >
                  <Mail size={14} className='shrink-0 text-secondary' />
                  {enquiry.email}
                </a>
              </FactTile>
              <div className={factTileClass}>
                <dt className='text-xs font-semibold tabular-nums text-primary/80'>
                  Move-in and occupants
                </dt>
                <dd className='mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold tabular-nums text-primary'>
                  <span className='inline-flex items-center gap-1.5'>
                    <CalendarDays size={14} className='text-secondary' />
                    {formatDate(enquiry.moveInDate)}
                  </span>
                  <span className='inline-flex items-center gap-1.5'>
                    <Users size={14} className='text-secondary' />
                    {enquiry.occupants}{' '}
                    {enquiry.occupants === 1 ? 'occupant' : 'occupants'}
                  </span>
                </dd>
              </div>
              <FactTile
                label='Message to owner'
                className='sm:col-span-2'
                ddClassName='mt-1 text-primary/80'
              >
                {enquiry.message || 'No message added.'}
              </FactTile>
            </dl>
          </section>

          <section className={`rounded-[2.5rem] border-transparent bg-white shadow-panel p-6 sm:p-8`}>
            <h2 className='text-xl font-bold text-primary'>Rental snapshot</h2>
            <dl className='mt-5 grid gap-4 sm:grid-cols-3'>
              {rentalFacts.map((fact) => (
                <FactTile key={fact.label} label={fact.label}>
                  {fact.value}
                </FactTile>
              ))}
            </dl>
          </section>
        </div>

        <aside className='lg:col-span-1'>
          <div className={`${panelClass} p-6 lg:sticky lg:top-28`}>
            <div className='flex items-center justify-between gap-3'>
              <h2 className='text-base font-bold text-primary'>Enquiry status</h2>
              <StatusBadge status={enquiry.status} />
            </div>
            <p className='mt-3 flex items-start gap-2 text-sm leading-relaxed text-primary/80'>
              <Clock3 size={16} className='mt-0.5 shrink-0 text-secondary' />
              {STATUS_MESSAGES[enquiry.status]}
            </p>

            <div className='mt-5 space-y-2 rounded-2xl bg-background p-4 text-sm text-primary/80'>
              <p className='flex items-center justify-between gap-3'>
                <span>Monthly rent</span>
                <span className='font-semibold tabular-nums text-primary'>
                  {formatINR(enquiry.rent)}
                </span>
              </p>
              <p className='flex items-center justify-between gap-3'>
                <span className='inline-flex items-center gap-1.5'>
                  <CalendarRange size={15} className='text-secondary' />
                  Agreement
                </span>
                <span className='font-semibold tabular-nums text-primary'>
                  {enquiry.agreementMonths} months
                </span>
              </p>
              <p className='flex items-center justify-between gap-3'>
                <span className='inline-flex items-center gap-1.5'>
                  <Wallet size={15} className='text-secondary' />
                  Security deposit
                </span>
                <span className='font-semibold tabular-nums text-primary'>
                  {formatINR(enquiry.depositAmount)}
                </span>
              </p>
            </div>

            {enquiry.status === ENQUIRY_STATUS.ACCEPTED && (
              <Button
                href={`/checkout/${enquiry.id}`}
                className='mt-5 w-full'
              >
                <Wallet size={17} strokeWidth={2} absoluteStrokeWidth />
                Pay advance · {formatINR(enquiry.rent)}
              </Button>
            )}

            {enquiry.status === ENQUIRY_STATUS.ADVANCE_PAID && payment && (
              <div className='mt-5 space-y-2 rounded-2xl bg-sage/20 p-4 text-sm text-primary/80'>
                <p className='flex items-center justify-between gap-3'>
                  <span>Advance paid</span>
                  <span className='font-semibold tabular-nums text-primary'>
                    {formatINR(payment.amount)}
                  </span>
                </p>
                <p className='flex items-center justify-between gap-3'>
                  <span>Paid on</span>
                  <span className='font-semibold tabular-nums text-primary'>
                    {formatDateTime(payment.paidAt)}
                  </span>
                </p>
                <p className='flex items-center justify-between gap-3'>
                  <span>Payment ID</span>
                  <span className='font-mono font-semibold uppercase text-primary'>
                    {payment.id}
                  </span>
                </p>
              </div>
            )}

            {enquiry.status === ENQUIRY_STATUS.ADVANCE_PAID && (
              <Button
                variant='sage'
                href={`/payment-success?enquiryId=${enquiry.id}`}
                className='mt-5 w-full'
              >
                View payment confirmation
              </Button>
            )}

            {enquiry.status === ENQUIRY_STATUS.PENDING && (
              <Button
                variant='outline'
                className='mt-5 w-full'
                onClick={() => setIsConfirmingWithdraw(true)}
              >
                Withdraw enquiry
              </Button>
            )}

            {enquiry.status === ENQUIRY_STATUS.WITHDRAWN && (
              <Button href="/properties" className="mt-5 w-full">
                Browse similar homes
              </Button>
            )}

            <ConfirmationModal
              isOpen={isConfirmingWithdraw}
              onClose={() => setIsConfirmingWithdraw(false)}
              onConfirm={handleConfirmWithdraw}
              title="Withdraw this enquiry?"
              message="The owner will no longer see this enquiry. This cannot be undone."
              confirmLabel="Withdraw enquiry"
              cancelLabel="Keep enquiry"
            />
          </div>
        </aside>
      </div>
    </main>
  )
}

export default CustomerEnquiryDetails
