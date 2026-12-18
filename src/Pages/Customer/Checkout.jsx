import { useState } from 'react'
import { formatINR, formatDate } from '../../utils/format'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  CalendarRange,
  Loader2,
  MapPin,
  ShieldCheck,
  Wallet,
} from 'lucide-react'
import Button from '../../Components/UI/Button'
import FormField, { inputClass } from '../../Components/UI/FormField'
import { demoEnquiry } from '../../data/demoEnquiry'

// Advance due today = 1 month rent to lock the home.
// The security deposit is shown separately as due at move-in.
function calculateAdvanceAmount(enquiry) {
  return enquiry.rent
}

function Checkout() {
  const navigate = useNavigate()

  const [paymentMethod, setPaymentMethod] = useState('upi')
  const [upiId, setUpiId] = useState('')
  const [cardName, setCardName] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  // TODO(team): Load the enquiry from JSON Server (/enquiries/:enquiryId)
  // instead of the demo enquiry.
  const enquiry = demoEnquiry
  const advanceAmount = calculateAdvanceAmount(enquiry)

  const handleCardNumberChange = (event) => {
    const digits = event.target.value.replace(/\D/g, '').slice(0, 16)
    setCardNumber(digits.replace(/(\d{4})(?=\d)/g, '$1 '))
  }

  const handleExpiryChange = (event) => {
    const digits = event.target.value.replace(/\D/g, '').slice(0, 4)
    setExpiry(digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setIsProcessing(true)
    window.setTimeout(() => {
      // TODO(team): Process the payment, then record it in JSON Server
      // (PATCH /enquiries/:id) before navigating to Payment Success.
      navigate(`/payment-success?enquiryId=${enquiry.id}`, { replace: true })
    }, 1200)
  }

  const methodButtonClass = (isActive) =>
    `inline-flex min-h-11 flex-1 items-center justify-center rounded-2xl px-4 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage ${
      isActive
        ? 'bg-primary text-white'
        : 'border border-primary/15 bg-white text-primary hover:bg-sage/30'
    }`

  return (
    <main className='mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8'>
      <Link
        to={`/my-enquiries/${enquiry.id}`}
        className='inline-flex min-h-11 items-center gap-2 rounded-full text-sm font-semibold text-secondary transition hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage'
      >
        <ArrowLeft size={18} />
        Back to enquiry
      </Link>

      <h1 className='mt-4 text-3xl font-bold text-primary'>
        Checkout — advance payment
      </h1>
      <p className='mt-2 max-w-2xl text-primary/80'>
        Pay the advance to lock in {enquiry.propertyTitle}. The security
        deposit is due only at move-in handover.
      </p>

      <div className='mt-8 grid items-start gap-8 lg:grid-cols-3'>
        <section className='rounded-3xl border border-primary/10 bg-white p-6 shadow-sm sm:p-8 lg:col-span-2'>
          <form onSubmit={handleSubmit}>
            <fieldset>
              <legend className='text-base font-bold text-primary'>
                Payment method
              </legend>
              <div className='mt-3 flex gap-2' role='group' aria-label='Payment method'>
                <button
                  type='button'
                  aria-pressed={paymentMethod === 'upi'}
                  onClick={() => setPaymentMethod('upi')}
                  className={methodButtonClass(paymentMethod === 'upi')}
                >
                  UPI
                </button>
                <button
                  type='button'
                  aria-pressed={paymentMethod === 'card'}
                  onClick={() => setPaymentMethod('card')}
                  className={methodButtonClass(paymentMethod === 'card')}
                >
                  Card
                </button>
              </div>
            </fieldset>

            {paymentMethod === 'upi' ? (
              <div className='mt-6 max-w-md'>
                <FormField id='checkout-upi' label='UPI ID'>
                  <input
                    id='checkout-upi'
                    type='text'
                    inputMode='text'
                    autoComplete='off'
                    required
                    value={upiId}
                    onChange={(event) => setUpiId(event.target.value)}
                    placeholder='yourname@okbank'
                    className={inputClass}
                  />
                </FormField>
              </div>
            ) : (
              <div className='mt-6 space-y-4'>
                <FormField id='checkout-card-name' label='Name on card'>
                  <input
                    id='checkout-card-name'
                    type='text'
                    autoComplete='cc-name'
                    required
                    value={cardName}
                    onChange={(event) => setCardName(event.target.value)}
                    placeholder='Full name on card'
                    className={inputClass}
                  />
                </FormField>
                <FormField id='checkout-card-number' label='Card number'>
                  <input
                    id='checkout-card-number'
                    type='text'
                    inputMode='numeric'
                    autoComplete='cc-number'
                    required
                    pattern='[0-9 ]{19}'
                    title='Enter the 16-digit card number'
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                    placeholder='1234 5678 9012 3456'
                    className={inputClass}
                  />
                </FormField>
                <div className='grid gap-4 sm:grid-cols-2'>
                  <FormField id='checkout-expiry' label='Expiry (MM/YY)'>
                    <input
                      id='checkout-expiry'
                      type='text'
                      inputMode='numeric'
                      autoComplete='cc-exp'
                      required
                      pattern='(0[1-9]|1[0-2])/[0-9]{2}'
                      title='Enter a future expiry as MM/YY'
                      value={expiry}
                      onChange={handleExpiryChange}
                      placeholder='MM/YY'
                      className={inputClass}
                    />
                  </FormField>
                  <FormField id='checkout-cvv' label='CVV'>
                    <input
                      id='checkout-cvv'
                      type='password'
                      inputMode='numeric'
                      autoComplete='cc-csc'
                      required
                      pattern='[0-9]{3,4}'
                      title='Enter the 3-digit CVV'
                      maxLength='4'
                      value={cvv}
                      onChange={(event) =>
                        setCvv(event.target.value.replace(/\D/g, '').slice(0, 4))
                      }
                      placeholder='CVV'
                      className={inputClass}
                    />
                  </FormField>
                </div>
              </div>
            )}

            <Button
              type='submit'
              disabled={isProcessing}
              className='mt-8 w-full sm:w-auto'
            >
              {isProcessing ? (
                <>
                  <Loader2 size={18} className='animate-spin motion-reduce:animate-none' />
                  Processing payment…
                </>
              ) : (
                <>
                  <Wallet size={18} />
                  Pay advance · {formatINR(advanceAmount)}
                </>
              )}
            </Button>

            <p className='mt-4 flex items-start gap-2 text-xs leading-relaxed text-primary/80'>
              <ShieldCheck size={15} className='mt-0.5 shrink-0 text-secondary' />
              Demo checkout — no real money moves and your payment details
              are never stored or sent anywhere.
            </p>
          </form>
        </section>

        <aside className='lg:col-span-1'>
          <div className='overflow-hidden rounded-3xl border border-primary/10 bg-white shadow-sm lg:sticky lg:top-28'>
            <img
              src={enquiry.propertyImage}
              alt={enquiry.propertyTitle}
              className='h-40 w-full object-cover'
            />
            <div className='p-5'>
              <h2 className='font-bold text-primary'>{enquiry.propertyTitle}</h2>
              <p className='mt-1 flex items-center gap-1.5 text-sm text-primary/80'>
                <MapPin size={15} className='shrink-0 text-secondary' />
                {enquiry.propertyArea}, {enquiry.propertyCity}
              </p>
              <p className='mt-1 text-sm text-primary/80'>
                Move-in {formatDate(enquiry.moveInDate)} · {enquiry.occupants}{' '}
                {enquiry.occupants === 1 ? 'occupant' : 'occupants'}
              </p>

              <dl className='mt-5 space-y-2 rounded-2xl bg-background p-4 text-sm text-primary/80'>
                <div className='flex items-center justify-between gap-3'>
                  <dt>Monthly rent</dt>
                  <dd className='font-semibold text-primary'>
                    {formatINR(enquiry.rent)}
                  </dd>
                </div>
                <div className='flex items-center justify-between gap-3'>
                  <dt className='inline-flex items-center gap-1.5'>
                    <CalendarRange size={15} className='text-secondary' />
                    Agreement
                  </dt>
                  <dd className='font-semibold text-primary'>
                    {enquiry.agreementMonths} months
                  </dd>
                </div>
                <div className='flex items-center justify-between gap-3'>
                  <dt>Security deposit</dt>
                  <dd className='font-semibold text-primary'>
                    {formatINR(enquiry.depositAmount)}
                  </dd>
                </div>
                <p className='text-xs'>
                  Deposit shown is due at move-in handover, not today.
                </p>
              </dl>

              <div className='mt-4 flex items-center justify-between gap-3 rounded-2xl bg-sage/30 px-4 py-3'>
                <span className='text-sm font-semibold text-primary'>
                  Advance due today
                </span>
                <span className='text-lg font-bold text-primary'>
                  {formatINR(advanceAmount)}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  )
}

export default Checkout
