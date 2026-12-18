import { formatINR, formatDate, formatDateTime } from '../../utils/format'
import { ArrowRight, CalendarDays, Check } from 'lucide-react'
import Button from '../../Components/UI/Button'
import { factTileClass, panelClass } from '../../Components/UI/uiClasses'
import { demoEnquiry, demoPayment } from '../../data/demoEnquiry'

function PaymentSuccess() {
  // TODO(team): Load the payment result from JSON Server by enquiry id.
  const enquiry = demoEnquiry
  const payment = demoPayment

  const paymentMethodLabel =
    payment.method === 'upi'
      ? `UPI · ${payment.upiId ?? ''}`
      : `Card •••• ${payment.last4 ?? ''}`

  const paymentFacts = [
    { label: 'Advance paid', value: formatINR(payment.amount) },
    { label: 'Payment ID', value: payment.id.toUpperCase() },
    { label: 'Paid on', value: formatDateTime(payment.paidAt) },
    { label: 'Method', value: paymentMethodLabel },
  ]

  const nextSteps = [
    {
      title: 'Owner confirms handover',
      text: 'The owner will confirm your move-in date and handover time on your enquiry.',
    },
    {
      title: 'Pay the security deposit',
      text: `${formatINR(enquiry.depositAmount)} is due when you receive the keys on ${formatDate(enquiry.moveInDate)}.`,
    },
    {
      title: 'Move in',
      text: `Your ${enquiry.agreementMonths}-month agreement starts on ${formatDate(enquiry.moveInDate)}.`,
    },
  ]

  return (
    <main className='mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:px-8'>
      <div className='text-center'>
        <span className='mx-auto inline-flex h-20 w-20 items-center justify-center rounded-full bg-sage text-primary'>
          <Check size={40} strokeWidth={2.5} absoluteStrokeWidth />
        </span>
        <h1 className='mt-6 text-3xl font-bold text-primary'>
          Advance paid
        </h1>
        <p className='mx-auto mt-3 max-w-xl text-primary/80'>
          <span className='font-bold tabular-nums text-primary'>
            {formatINR(payment.amount)}
          </span>{' '}
          advance received for {enquiry.propertyTitle}. Your home is locked
          in for{' '}
          <span className='inline-flex items-center gap-1 font-semibold text-primary'>
            <CalendarDays size={15} className='text-secondary' />
            {formatDate(enquiry.moveInDate)}
          </span>
          .
        </p>
        <p className='mt-3 text-sm font-semibold text-secondary'>
          Demo payment. No money moved.
        </p>
      </div>

      <section className='mt-10 overflow-hidden rounded-[2.5rem] border border-transparent bg-white shadow-panel'>
        <div className='flex items-center gap-4 border-b border-primary/10 p-5'>
          <img
            src={enquiry.propertyImage}
            alt={enquiry.propertyTitle}
            className='h-16 w-24 shrink-0 rounded-2xl object-cover outline outline-1 -outline-offset-1 outline-black/10'
          />
          <div>
            <h2 className='font-bold text-primary'>{enquiry.propertyTitle}</h2>
            <p className='mt-0.5 text-sm text-primary/80'>
              {enquiry.propertyArea}, {enquiry.propertyCity} ·{' '}
              {enquiry.propertyConfiguration}
            </p>
          </div>
        </div>
        <dl className='grid gap-4 p-5 sm:grid-cols-2'>
          {paymentFacts.map((fact) => (
            <div key={fact.label} className={factTileClass}>
              <dt className='text-xs font-semibold text-primary/80'>
                {fact.label}
              </dt>
              <dd className='mt-1 break-all font-semibold tabular-nums text-primary'>
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
        <p className='border-t border-primary/10 px-5 py-4 text-sm text-primary/80'>
          Still due at move-in: security deposit{' '}
          <span className='font-semibold text-primary'>
            {formatINR(enquiry.depositAmount)}
          </span>
          .
        </p>
      </section>

      <section className={`mt-8 ${panelClass} p-6 sm:p-8`}>
        <h2 className='text-xl font-bold text-primary'>What happens next</h2>
        <ol className='mt-5 space-y-5'>
          {nextSteps.map((step, index) => (
            <li key={step.title} className='flex gap-4'>
              <span className='inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sage text-sm font-bold text-primary'>
                {index + 1}
              </span>
              <div>
                <h3 className='font-bold text-primary'>{step.title}</h3>
                <p className='mt-1 text-sm leading-relaxed text-primary/80'>
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className='mt-8 flex flex-wrap justify-center gap-3'>
        <Button href={`/my-enquiries/${enquiry.id}`}>
          View enquiry details
          <ArrowRight size={17} strokeWidth={2} absoluteStrokeWidth />
        </Button>
        <Button variant='sage' href='/properties'>
          Browse more homes
        </Button>
      </div>
    </main>
  )
}

export default PaymentSuccess
