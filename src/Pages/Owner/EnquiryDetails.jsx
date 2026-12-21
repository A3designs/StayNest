import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarDays, Mail, MailSearch, MapPin, Phone, Users } from 'lucide-react'
import { formatINR, formatDate, ENQUIRY_STATUS } from '../../utils/helpers'

import Button from '../../Components/UI/Button'
import EmptyState from '../../Components/UI/EmptyState'
import StatusBadge from '../../Components/UI/StatusBadge'
import { factTileClass, panelClass } from '../../Components/UI/uiClasses'
import NotFound from '../Customer/NotFound'

import { useAppDispatch, useAppSelector } from '../../store/store'
import {
  changeEnquiryStatus,
  selectAllEnquiries,
  selectEnquiryById,
} from '../../store/enquiries'

const STATUS_MESSAGES = {
  [ENQUIRY_STATUS.PENDING]:
    'Accept the enquiry so the tenant can pay the advance.',
  [ENQUIRY_STATUS.ACCEPTED]:
    'You accepted this enquiry. The tenant can now pay the advance to lock in the home.',
  [ENQUIRY_STATUS.ADVANCE_PAID]:
    'Advance received. The security deposit is due at handover on the move-in date.',
  [ENQUIRY_STATUS.WITHDRAWN]: 'This enquiry was withdrawn by the tenant.',
}

function EnquiryDetails() {
  const { id } = useParams()
  const dispatch = useAppDispatch()
  const enquiries = useAppSelector(selectAllEnquiries)
  const enquiry = useAppSelector((state) =>
    id ? selectEnquiryById(state, id) : undefined,
  )

  if (!id) {
    return (
      <div>
        <h1 className='page-title'>Enquiries</h1>
        <p className='mt-2 text-primary/80'>
          {enquiries.length} tenant{' '}
          {enquiries.length === 1 ? 'enquiry' : 'enquiries'} for your Kochi
          listings.
        </p>

        {enquiries.length === 0 ? (
          <div className='mt-8'>
            <EmptyState
              icon={MailSearch}
              title='No enquiries yet'
              text='When a tenant sends an enquiry from a property page, it appears here for you to accept.'
              actionLabel='View properties'
              actionTo='/owner/properties'
            />
          </div>
        ) : (
          <div className='mt-8 space-y-4'>
            {enquiries.map((listedEnquiry) => (
              <article
                key={listedEnquiry.id}
                className={`${panelClass} flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5`}
              >
                <img
                  src={listedEnquiry.propertyImage}
                  alt={listedEnquiry.propertyTitle}
                  className='h-36 w-full shrink-0 rounded-xl object-cover outline -outline-offset-1 outline-black/10 sm:h-24 sm:w-36'
                />
                <div className='min-w-0 flex-1'>
                  <div className='flex flex-wrap items-center gap-2'>
                    <h2 className='font-bold text-primary'>
                      <Link
                        to={`/owner/enquiries/${listedEnquiry.id}`}
                        className='transition hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
                      >
                        {listedEnquiry.propertyTitle}
                      </Link>
                    </h2>
                    <StatusBadge status={listedEnquiry.status} />
                  </div>
                  <p className='mt-1 text-sm text-primary/80'>
                    {listedEnquiry.name}, move-in {formatDate(listedEnquiry.moveInDate)},{' '}
                    {listedEnquiry.occupants} {listedEnquiry.occupants === 1 ? 'occupant' : 'occupants'}
                  </p>
                  <p className='mt-2 text-sm tabular-nums text-primary/80'>
                    Rent {formatINR(listedEnquiry.rent)}/month, deposit{' '}
                    {formatINR(listedEnquiry.depositAmount)}
                  </p>
                </div>
                <Button
                  variant='outline'
                  href={`/owner/enquiries/${listedEnquiry.id}`}
                  aria-label={`View enquiry from ${listedEnquiry.name} for ${listedEnquiry.propertyTitle}`}
                  className='shrink-0'
                >
                  View details
                </Button>
              </article>
            ))}
          </div>
        )}
      </div>
    )
  }

  if (!enquiry) {
    return <NotFound />
  }

  const handleAcceptEnquiry = () => {
    changeEnquiryStatus(dispatch, enquiry.id, ENQUIRY_STATUS.ACCEPTED)
  }

  const rentalFacts = [
    { label: 'Monthly rent', value: `${formatINR(enquiry.rent)}/month` },
    { label: 'Agreement period', value: `${enquiry.agreementMonths} months` },
    { label: 'Security deposit', value: formatINR(enquiry.depositAmount) },
    { label: 'Move-in date', value: formatDate(enquiry.moveInDate) },
    {
      label: 'Occupants',
      value: `${enquiry.occupants} ${enquiry.occupants === 1 ? 'occupant' : 'occupants'}`,
    },
  ]

  return (
    <div>
      <Link
        to='/owner/enquiries'
        className='inline-flex min-h-11 items-center gap-2 rounded-full text-sm font-semibold text-secondary transition hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
      >
        <ArrowLeft size={18} />
        Back to enquiries
      </Link>

      <div className='mt-6 grid items-start gap-8 lg:grid-cols-3'>
        <div className='space-y-8 lg:col-span-2'>
          <section className={`${panelClass} flex flex-col gap-5 p-5 sm:flex-row sm:p-6`}>
            <img
              src={enquiry.propertyImage}
              alt={enquiry.propertyTitle}
              className='h-44 w-full shrink-0 rounded-xl object-cover outline -outline-offset-1 outline-black/10 sm:h-36 sm:w-56'
            />
            <div className='min-w-0'>
              <h1 className='text-2xl font-bold tracking-tight text-primary'>
                {enquiry.propertyTitle}
              </h1>
              <p className='mt-1.5 flex items-center gap-1.5 text-sm text-primary/80'>
                <MapPin size={16} className='shrink-0 text-secondary' />
                {enquiry.propertyArea}, {enquiry.propertyCity}
              </p>
              <p className='mt-2 text-sm text-primary/80'>
                {enquiry.propertyConfiguration}, rent{' '}
                <span className='font-semibold tabular-nums text-primary'>
                  {formatINR(enquiry.rent)}/month
                </span>
              </p>
            </div>
          </section>

          <section className={`${panelClass} p-6 sm:p-8`}>
            <h2 className='text-xl font-bold text-primary'>Tenant details</h2>
            <dl className='mt-5 grid gap-4 sm:grid-cols-2'>
              <div className={factTileClass}>
                <dt className='text-xs font-semibold text-primary/80'>Name</dt>
                <dd className='mt-1 font-semibold text-primary'>{enquiry.name}</dd>
              </div>
              <div className={factTileClass}>
                <dt className='text-xs font-semibold text-primary/80'>Phone</dt>
                <dd className='mt-1 font-semibold text-primary'>
                  <a
                    href={`tel:${enquiry.phone.replace(/\s/g, '')}`}
                    className='inline-flex items-center gap-1.5 hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
                  >
                    <Phone size={14} className='shrink-0 text-secondary' />
                    {enquiry.phone}
                  </a>
                </dd>
              </div>
              <div className={factTileClass}>
                <dt className='text-xs font-semibold text-primary/80'>Email</dt>
                <dd className='mt-1 break-all font-semibold text-primary'>
                  <a
                    href={`mailto:${enquiry.email}`}
                    className='inline-flex items-center gap-1.5 hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
                  >
                    <Mail size={14} className='shrink-0 text-secondary' />
                    {enquiry.email}
                  </a>
                </dd>
              </div>
              <div className={factTileClass}>
                <dt className='text-xs font-semibold text-primary/80'>
                  Move-in and occupants
                </dt>
                <dd className='mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold text-primary'>
                  <span className='inline-flex items-center gap-1.5'>
                    <CalendarDays size={14} className='shrink-0 text-secondary' />
                    {formatDate(enquiry.moveInDate)}
                  </span>
                  <span className='inline-flex items-center gap-1.5'>
                    <Users size={14} className='shrink-0 text-secondary' />
                    {enquiry.occupants}{' '}
                    {enquiry.occupants === 1 ? 'occupant' : 'occupants'}
                  </span>
                </dd>
              </div>
              <div className={`${factTileClass} sm:col-span-2`}>
                <dt className='text-xs font-semibold text-primary/80'>
                  Message from tenant
                </dt>
                <dd className='mt-1 text-primary/80'>
                  {enquiry.message || 'No message added.'}
                </dd>
              </div>
            </dl>
          </section>

          <section className='rounded-4xl border-transparent bg-white p-6 shadow-panel sm:p-8'>
            <h2 className='text-xl font-bold text-primary'>Rental snapshot</h2>
            <dl className='mt-5 grid gap-4 sm:grid-cols-3'>
              {rentalFacts.map((fact) => (
                <div key={fact.label} className={factTileClass}>
                  <dt className='text-xs font-semibold text-primary/80'>
                    {fact.label}
                  </dt>
                  <dd className='mt-1 font-semibold tabular-nums text-primary'>
                    {fact.value}
                  </dd>
                </div>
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
            <p className='mt-3 text-sm leading-relaxed text-primary/80'>
              {STATUS_MESSAGES[enquiry.status]}
            </p>
            {enquiry.status === ENQUIRY_STATUS.PENDING && (
              <Button className='mt-5 w-full' onClick={handleAcceptEnquiry}>
                Accept enquiry
              </Button>
            )}
            {enquiry.status === ENQUIRY_STATUS.WITHDRAWN && (
              <Button variant='outline' href='/owner/enquiries' className='mt-5 w-full'>
                Back to enquiries
              </Button>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}

export default EnquiryDetails
