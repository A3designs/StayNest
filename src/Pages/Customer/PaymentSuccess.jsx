import { formatINR, formatDate } from '../../utils/format'
import { ArrowRight, CalendarDays, Check, Printer } from 'lucide-react'
import Button from '../../Components/UI/Button'
import InvoiceReceipt from '../../Components/Invoice/InvoiceReceipt'
import { panelClass } from '../../Components/UI/uiClasses'
import { demoEnquiry, demoPayment } from '../../data/demoEnquiry'

function PaymentSuccess() {
  // TODO(team): Load the payment result from JSON Server by enquiry id.
  const enquiry = demoEnquiry
  const payment = demoPayment

  const paymentMethodLabel =
    payment.method === 'upi'
      ? `UPI · ${payment.upiId ?? ''}`
      : `Card •••• ${payment.last4 ?? ''}`

  const keyFacts = [
    { label: 'Advance paid', value: formatINR(payment.amount) },
    { label: 'Method', value: paymentMethodLabel },
    { label: 'Move-in date', value: formatDate(enquiry.moveInDate) },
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
      <div className='flex items-center gap-4 print:hidden'>
        <span className='inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-sage text-primary'>
          <Check size={28} strokeWidth={2.5} absoluteStrokeWidth />
        </span>
        <div>
          <h1 className='page-title'>Advance paid</h1>
          <p className='mt-1 max-w-xl text-primary/80'>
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
        </div>
      </div>

      <section
        className={`${panelClass} mt-8 grid overflow-hidden print:hidden sm:grid-cols-3 sm:divide-x sm:divide-primary/10`}
        aria-label='Payment summary'
      >
        {keyFacts.map((fact) => (
          <div key={fact.label} className='border-t border-primary/10 px-5 py-4 first:border-t-0 sm:border-t-0'>
            <p className='text-xs font-semibold text-primary/80'>{fact.label}</p>
            <p className='mt-1 break-all font-bold tabular-nums text-primary'>
              {fact.value}
            </p>
          </div>
        ))}
      </section>
      <p className='mt-3 text-sm text-primary/80 print:hidden'>
        Still due at move-in: security deposit{' '}
        <span className='font-semibold tabular-nums text-primary'>
          {formatINR(enquiry.depositAmount)}
        </span>
        .
      </p>

      <section className='mt-10 print:hidden'>
        <h2 className='text-xl font-bold text-primary'>What happens next</h2>
        <div className='mt-5 grid gap-6 sm:grid-cols-3'>
          {nextSteps.map((step) => (
            <div key={step.title} className='border-t-2 border-sage pt-4'>
              <h3 className='font-bold text-primary'>{step.title}</h3>
              <p className='mt-1 text-sm leading-relaxed text-primary/80'>
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className='mt-8 flex flex-wrap gap-3 print:hidden'>
        <Button href={`/my-enquiries/${enquiry.id}`}>
          View enquiry details
          <ArrowRight size={17} strokeWidth={2} absoluteStrokeWidth />
        </Button>
        <Button variant='sage' href='/properties'>
          Browse more homes
        </Button>
      </div>

      <section className='mt-10 print:mt-0' aria-label='Payment invoice'>
        <div className='flex flex-wrap items-center justify-between gap-3 print:hidden'>
          <h2 className='text-xl font-bold text-primary'>Payment invoice</h2>
          <Button onClick={() => window.print()}>
            <Printer size={17} strokeWidth={2} absoluteStrokeWidth />
            Download invoice (PDF)
          </Button>
        </div>
        <div className='mt-4 print:mt-0'>
          <InvoiceReceipt enquiry={enquiry} payment={payment} />
        </div>
      </section>
    </main>
  )
}

export default PaymentSuccess
