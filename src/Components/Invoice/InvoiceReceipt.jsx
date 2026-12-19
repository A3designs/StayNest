import { House } from 'lucide-react'
import { formatINR, formatDate, formatDateTime } from '../../utils/format'
import { panelClass } from '../UI/uiClasses'

// Printable advance-payment invoice. On screen it previews here;
// window.print() (Download button on PaymentSuccess) saves it as PDF.
function InvoiceReceipt({ enquiry, payment }) {
  const paymentMethodLabel =
    payment.method === 'upi'
      ? `UPI · ${payment.upiId ?? ''}`
      : `Card •••• ${payment.last4 ?? ''}`

  return (
    <div id='invoice-receipt' className={`${panelClass} p-6 sm:p-8 print:shadow-none`}>
      <div className='flex flex-wrap items-start justify-between gap-4'>
        <div className='flex items-center gap-3'>
          <span className='inline-flex h-11 w-11 items-center justify-center rounded-full bg-sage text-primary'>
            <House size={22} strokeWidth={2.5} absoluteStrokeWidth />
          </span>
          <div>
            <p className='text-xl font-bold tracking-tight text-primary'>
              Stay<span className='text-secondary'>Nest</span>
            </p>
            <p className='text-xs text-primary/80'>Homes for rent in Kochi</p>
          </div>
        </div>
        <div className='text-right'>
          <p className='text-sm font-bold tracking-wide text-primary'>INVOICE</p>
          <p className='mt-1 font-mono text-sm tabular-nums text-primary/80'>
            {payment.id.toUpperCase()}
          </p>
        </div>
      </div>

      <div className='mt-6 grid gap-5 border-t border-primary/10 pt-5 sm:grid-cols-2'>
        <div>
          <p className='text-xs font-semibold text-primary/80'>Billed to</p>
          <p className='mt-1 font-semibold text-primary'>{enquiry.name}</p>
          <p className='text-sm text-primary/80'>{enquiry.email}</p>
          <p className='text-sm text-primary/80'>{enquiry.phone}</p>
        </div>
        <div>
          <p className='text-xs font-semibold text-primary/80'>Property</p>
          <p className='mt-1 font-semibold text-primary'>{enquiry.propertyTitle}</p>
          <p className='text-sm text-primary/80'>
            {enquiry.propertyArea}, {enquiry.propertyCity} ·{' '}
            {enquiry.propertyConfiguration}
          </p>
        </div>
      </div>

      <div className='mt-6 space-y-3 border-t border-primary/10 pt-5 text-sm'>
        <p className='flex items-center justify-between gap-3 text-primary/80'>
          <span>Advance payment (1 month rent)</span>
          <span className='font-semibold tabular-nums text-primary'>
            {formatINR(payment.amount)}
          </span>
        </p>
        <p className='flex items-center justify-between gap-3 text-primary/80'>
          <span>Security deposit (due at move-in)</span>
          <span className='tabular-nums'>{formatINR(enquiry.depositAmount)}</span>
        </p>
        <p className='flex items-center justify-between gap-3 border-t border-primary/10 pt-3 text-base font-bold text-primary'>
          <span>Paid today</span>
          <span className='tabular-nums'>{formatINR(payment.amount)}</span>
        </p>
      </div>

      <dl className='mt-6 grid gap-4 border-t border-primary/10 pt-5 text-sm sm:grid-cols-2'>
        <div>
          <dt className='text-xs font-semibold text-primary/80'>Payment method</dt>
          <dd className='mt-1 break-all font-semibold text-primary'>
            {paymentMethodLabel}
          </dd>
        </div>
        <div>
          <dt className='text-xs font-semibold text-primary/80'>Paid on</dt>
          <dd className='mt-1 font-semibold tabular-nums text-primary'>
            {formatDateTime(payment.paidAt)}
          </dd>
        </div>
        <div>
          <dt className='text-xs font-semibold text-primary/80'>Payment ID</dt>
          <dd className='mt-1 break-all font-mono font-semibold uppercase text-primary'>
            {payment.id}
          </dd>
        </div>
        <div>
          <dt className='text-xs font-semibold text-primary/80'>Move-in date</dt>
          <dd className='mt-1 font-semibold tabular-nums text-primary'>
            {formatDate(enquiry.moveInDate)}
          </dd>
        </div>
      </dl>

      <p className='mt-6 border-t border-primary/10 pt-4 text-xs leading-relaxed text-primary/80'>
        {enquiry.agreementMonths}{' '}
        {enquiry.agreementMonths === 1 ? 'month' : 'months'} agreement starts{' '}
        {formatDate(enquiry.moveInDate)}. Security deposit of{' '}
        {formatINR(enquiry.depositAmount)} is due at handover.
      </p>
    </div>
  )
}

export default InvoiceReceipt
