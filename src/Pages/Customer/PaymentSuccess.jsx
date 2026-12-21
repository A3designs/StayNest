import { formatINR, formatDate } from '../../utils/helpers'
import { ArrowRight, CalendarDays, Check, Printer } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import Button from '../../Components/UI/Button'
import InvoiceReceipt from '../../Components/Invoice/InvoiceReceipt'
import { panelClass } from '../../Components/UI/uiClasses'
import NotFound from './NotFound'
import { useAppSelector } from '../../store/store'
import { selectEnquiryById } from '../../store/enquiries'
import { selectPaymentByEnquiryId } from '../../store/payments'
import { selectCurrentUser } from '../../store/user'

function SummaryRow({ label, value }) {
  return (
    <div className='flex flex-wrap items-center justify-between gap-2'>
      <dt className='text-primary/80'>{label}</dt>
      <dd className='font-semibold tabular-nums text-primary'>{value}</dd>
    </div>
  )
}

function PaymentSuccess() {
  const [searchParams] = useSearchParams()
  const enquiryId = searchParams.get('enquiryId')
  const currentUser = useAppSelector(selectCurrentUser)
  const enquiry = useAppSelector((state) =>
    selectEnquiryById(state, enquiryId),
  )
  const payment = useAppSelector((state) =>
    enquiry ? selectPaymentByEnquiryId(state, enquiry.id) : undefined,
  )

  if (!enquiry || !payment || enquiry.userId !== currentUser?.id) {
    return <NotFound />
  }

  const paymentMethodLabel =
    payment.method === 'upi'
      ? `UPI · ${payment.upiId ?? ''}`
      : `Card •••• ${payment.last4 ?? ''}`

  return (
    <>
      <main className='mx-auto w-full max-w-2xl px-4 py-12 sm:px-6 lg:px-8 print:hidden'>
        <section className={`${panelClass} p-6 sm:p-8`}>
          <div className='flex items-center gap-4'>
            <span className='inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-sage text-primary'>
              <Check size={28} strokeWidth={2.5} absoluteStrokeWidth />
            </span>
            <div>
              <h1 className='page-title'>Advance paid</h1>
              <p className='mt-1 text-primary/80'>
                <span className='font-bold tabular-nums text-primary'>
                  {formatINR(payment.amount)}
                </span>{' '}
                advance received for {enquiry.propertyTitle}. Your home is
                locked in for{' '}
                <span className='inline-flex items-center gap-1 font-semibold text-primary'>
                  <CalendarDays size={15} className='text-secondary' />
                  {formatDate(enquiry.moveInDate)}
                </span>
                .
              </p>
            </div>
          </div>

          <dl className='mt-6 space-y-3 rounded-2xl bg-background p-5 text-sm'>
            <SummaryRow label='Payment method' value={paymentMethodLabel} />
            <SummaryRow
              label='Move-in date'
              value={formatDate(enquiry.moveInDate)}
            />
            <SummaryRow
              label='Security deposit due at move-in'
              value={formatINR(enquiry.depositAmount)}
            />
          </dl>

          <div className='mt-6 flex flex-wrap gap-3'>
            <Button onClick={() => window.print()}>
              <Printer size={17} strokeWidth={2} absoluteStrokeWidth />
              Download invoice (PDF)
            </Button>
            <Button variant='outline' href={`/my-enquiries/${enquiry.id}`}>
              View enquiry details
              <ArrowRight size={17} strokeWidth={2} absoluteStrokeWidth />
            </Button>
            <Button variant='sage' href='/properties'>
              Browse more homes
            </Button>
          </div>
        </section>
      </main>

      <div className='hidden print:block'>
        <InvoiceReceipt enquiry={enquiry} payment={payment} />
      </div>
    </>
  )
}

export default PaymentSuccess
