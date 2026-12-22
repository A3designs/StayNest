import { formatINR, formatDate } from '../../utils/helpers'
import { useSearchParams } from 'react-router-dom'
import Button from '../../Components/Common/Button'
import InvoiceReceipt from '../../Components/Customer/InvoiceReceipt'
import { panelClass } from '../../Components/Common/uiClasses'
import NotFound from './NotFound'
import { useAppSelector } from '../../store/store.js'
import { selectEnquiryById } from '../../store/enquiries.js'
import { selectPaymentByEnquiryId } from '../../store/payments.js'
import { selectCurrentUser } from '../../store/user.js'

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
            <span className='inline-flex size-14 shrink-0 items-center justify-center rounded-lg bg-sage text-primary'>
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
                  {formatDate(enquiry.moveInDate)}
                </span>
                .
              </p>
            </div>
          </div>

          <dl className='mt-6 space-y-3 rounded-lg bg-background p-5 text-sm'>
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
              Download invoice (PDF)
            </Button>
            <Button variant='outline' href={`/my-enquiries/${enquiry.id}`}>
              View enquiry details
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
