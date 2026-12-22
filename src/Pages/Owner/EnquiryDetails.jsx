
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  CalendarDays,
  Mail,
  MapPin,
  Phone,
  Users,
} from 'lucide-react'

import Button from '../../Components/UI/Button'
import StatusBadge from '../../Components/UI/StatusBadge'
import { factTileClass, panelClass } from '../../Components/UI/uiClasses'

function EnquiryDetails() {
  return (
    <div>
      {/* Enquiries List Header */}
      <h1 className='page-title'>Enquiries</h1>
      <p className='mt-2 text-primary/80'>
        3 tenant enquiries for your Kochi listings.
      </p>

      {/* Enquiry List */}
      <div className='mt-8 space-y-4'>

        {/* Enquiry 1 */}
        <article className={`${panelClass} flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5`}>
          <img
            src='https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500'
            alt='Modern apartment'
            className='h-36 w-full shrink-0 rounded-lg object-cover sm:h-24 sm:w-36'
          />

          <div className='min-w-0 flex-1'>
            <div className='flex flex-wrap items-center gap-2'>
              <h2 className='font-bold text-primary'>
                Modern 2BHK Apartment
              </h2>
              <StatusBadge status='pending' />
            </div>

            <p className='mt-1 text-sm text-primary/80'>
              Rahul Kumar, move-in 05 Jan 2027, 2 occupants
            </p>

            <p className='mt-2 text-sm text-primary/80'>
              Rent ₹18,000/month, deposit ₹50,000
            </p>
          </div>

          <Button
            variant='outline'
            href='/owner/enquiries/1'
            className='shrink-0'
          >
            View details
          </Button>
        </article>

        {/* Enquiry 2 */}
        <article className={`${panelClass} flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5`}>
          <img
            src='https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=500'
            alt='Luxury villa'
            className='h-36 w-full shrink-0 rounded-lg object-cover sm:h-24 sm:w-36'
          />

          <div className='min-w-0 flex-1'>
            <div className='flex flex-wrap items-center gap-2'>
              <h2 className='font-bold text-primary'>
                Luxury Family Villa
              </h2>
              <StatusBadge status='accepted' />
            </div>

            <p className='mt-1 text-sm text-primary/80'>
              Anjali S, move-in 10 Jan 2027, 4 occupants
            </p>

            <p className='mt-2 text-sm text-primary/80'>
              Rent ₹30,000/month, deposit ₹80,000
            </p>
          </div>

          <Button
            variant='outline'
            href='/owner/enquiries/2'
            className='shrink-0'
          >
            View details
          </Button>
        </article>

        {/* Enquiry 3 */}
        <article className={`${panelClass} flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5`}>
          <img
            src='https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=500'
            alt='Premium apartment'
            className='h-36 w-full shrink-0 rounded-lg object-cover sm:h-24 sm:w-36'
          />

          <div className='min-w-0 flex-1'>
            <div className='flex flex-wrap items-center gap-2'>
              <h2 className='font-bold text-primary'>
                Premium 2BHK Flat
              </h2>
              <StatusBadge status='advance_paid' />
            </div>

            <p className='mt-1 text-sm text-primary/80'>
              Arjun Mathew, move-in 15 Jan 2027, 3 occupants
            </p>

            <p className='mt-2 text-sm text-primary/80'>
              Rent ₹22,000/month, deposit ₹60,000
            </p>
          </div>

          <Button
            variant='outline'
            href='/owner/enquiries/3'
            className='shrink-0'
          >
            View details
          </Button>
        </article>
      </div>

      {/* Enquiry Details Design */}
      <div className='mt-12 border-t border-primary/10 pt-8'>
        <Link
          to='/owner/enquiries'
          className='inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-secondary transition hover:text-primary'
        >
          <ArrowLeft size={18} />
          Back to enquiries
        </Link>

        <div className='mt-6 grid items-start gap-8 lg:grid-cols-3'>
          <div className='space-y-8 lg:col-span-2'>

            {/* Property Details */}
            <section className={`${panelClass} flex flex-col gap-5 p-5 sm:flex-row sm:p-6`}>
              <img
                src='https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500'
                alt='Modern 2BHK apartment'
                className='h-44 w-full shrink-0 rounded-lg object-cover sm:h-36 sm:w-56'
              />

              <div className='min-w-0'>
                <h1 className='text-2xl font-bold tracking-tight text-primary'>
                  Modern 2BHK Apartment
                </h1>

                <p className='mt-1.5 flex items-center gap-1.5 text-sm text-primary/80'>
                  <MapPin size={16} className='shrink-0 text-secondary' />
                  Kakkanad, Kochi
                </p>

                <p className='mt-2 text-sm text-primary/80'>
                  2BHK, rent
                  <span className='font-semibold text-primary'>
                    {' '}₹18,000/month
                  </span>
                </p>
              </div>
            </section>

            {/* Tenant Details */}
            <section className={`${panelClass} p-6 sm:p-8`}>
              <h2 className='text-xl font-bold text-primary'>
                Tenant details
              </h2>

              <dl className='mt-5 grid gap-4 sm:grid-cols-2'>

                <div className={factTileClass}>
                  <dt className='text-xs font-semibold text-primary/80'>
                    Name
                  </dt>
                  <dd className='mt-1 font-semibold text-primary'>
                    Rahul Kumar
                  </dd>
                </div>

                <div className={factTileClass}>
                  <dt className='text-xs font-semibold text-primary/80'>
                    Phone
                  </dt>
                  <dd className='mt-1 font-semibold text-primary'>
                    <a href='tel:9876543210' className='inline-flex items-center gap-1.5 hover:text-secondary'>
                      <Phone size={14} className='text-secondary' />
                      9876543210
                    </a>
                  </dd>
                </div>

                <div className={factTileClass}>
                  <dt className='text-xs font-semibold text-primary/80'>
                    Email
                  </dt>
                  <dd className='mt-1 break-all font-semibold text-primary'>
                    <a href='mailto:rahul@example.com' className='inline-flex items-center gap-1.5 hover:text-secondary'>
                      <Mail size={14} className='text-secondary' />
                      rahul@example.com
                    </a>
                  </dd>
                </div>

                <div className={factTileClass}>
                  <dt className='text-xs font-semibold text-primary/80'>
                    Move-in and occupants
                  </dt>
                  <dd className='mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold text-primary'>
                    <span className='inline-flex items-center gap-1.5'>
                      <CalendarDays size={14} className='text-secondary' />
                      05 Jan 2027
                    </span>

                    <span className='inline-flex items-center gap-1.5'>
                      <Users size={14} className='text-secondary' />
                      2 occupants
                    </span>
                  </dd>
                </div>

                <div className={`${factTileClass} sm:col-span-2`}>
                  <dt className='text-xs font-semibold text-primary/80'>
                    Message from tenant
                  </dt>
                  <dd className='mt-1 text-primary/80'>
                    I am interested in this property. Please share more details about the rental agreement and facilities.
                  </dd>
                </div>

              </dl>
            </section>

            {/* Rental Snapshot */}
            <section className='rounded-lg bg-white p-6 shadow-sm sm:p-8'>
              <h2 className='text-xl font-bold text-primary'>
                Rental snapshot
              </h2>

              <dl className='mt-5 grid gap-4 sm:grid-cols-3'>

                <div className={factTileClass}>
                  <dt className='text-xs font-semibold text-primary/80'>
                    Monthly rent
                  </dt>
                  <dd className='mt-1 font-semibold text-primary'>
                    ₹18,000/month
                  </dd>
                </div>

                <div className={factTileClass}>
                  <dt className='text-xs font-semibold text-primary/80'>
                    Agreement period
                  </dt>
                  <dd className='mt-1 font-semibold text-primary'>
                    11 months
                  </dd>
                </div>

                <div className={factTileClass}>
                  <dt className='text-xs font-semibold text-primary/80'>
                    Security deposit
                  </dt>
                  <dd className='mt-1 font-semibold text-primary'>
                    ₹50,000
                  </dd>
                </div>

                <div className={factTileClass}>
                  <dt className='text-xs font-semibold text-primary/80'>
                    Move-in date
                  </dt>
                  <dd className='mt-1 font-semibold text-primary'>
                    05 Jan 2027
                  </dd>
                </div>

                <div className={factTileClass}>
                  <dt className='text-xs font-semibold text-primary/80'>
                    Occupants
                  </dt>
                  <dd className='mt-1 font-semibold text-primary'>
                    2 occupants
                  </dd>
                </div>

              </dl>
            </section>
          </div>

          {/* Enquiry Status */}
          <aside className='lg:col-span-1'>
            <div className={`${panelClass} p-6 lg:sticky lg:top-28`}>
              <div className='flex items-center justify-between gap-3'>
                <h2 className='text-base font-bold text-primary'>
                  Enquiry status
                </h2>
                <StatusBadge status='pending' />
              </div>

              <p className='mt-3 text-sm leading-relaxed text-primary/80'>
                Accept the enquiry so the tenant can pay the advance.
              </p>

              <Button className='mt-5 w-full'>
                Accept enquiry
              </Button>
            </div>
          </aside>

        </div>
      </div>
    </div>
  )
}

export default EnquiryDetails
