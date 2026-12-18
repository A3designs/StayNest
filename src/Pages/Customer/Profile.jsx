import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Heart, MailSearch, Wallet } from 'lucide-react'
import Button from '../../Components/UI/Button'
import FormField, { inputClass } from '../../Components/UI/FormField'
import { panelClass } from '../../Components/UI/uiClasses'
import { dummyProperties } from '../../data/dummyProperties'
import { demoUser } from '../../data/demoUser'
import { ENQUIRY_STATUS, demoEnquiries } from '../../data/demoEnquiry'

const localityOptions = [
  ...new Set(dummyProperties.map((property) => property.area)),
]

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

function Profile() {
  // One state object for the text fields; locality chips stay separate
  // because they toggle an array.
  const [form, setForm] = useState({
    name: demoUser.name,
    email: demoUser.email,
    phone: demoUser.phone,
  })
  const [preferredLocalities, setPreferredLocalities] = useState([])
  const [isSaved, setIsSaved] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
    setIsSaved(false)
  }

  const paidCount = demoEnquiries.filter(
    (enquiry) => enquiry.status === ENQUIRY_STATUS.ADVANCE_PAID,
  ).length

  const stats = [
    {
      label: 'My enquiries',
      value: demoEnquiries.length,
      to: '/my-enquiries',
      icon: MailSearch,
    },
    {
      label: 'Wishlist homes',
      value: dummyProperties.slice(0, 3).length,
      to: '/wishlist',
      icon: Heart,
    },
    {
      label: 'Advance paid',
      value: paidCount,
      to: '/my-enquiries?status=advance_paid',
      icon: Wallet,
    },
  ]

  const toggleLocality = (locality) => {
    setIsSaved(false)
    setPreferredLocalities((previous) =>
      previous.includes(locality)
        ? previous.filter((item) => item !== locality)
        : [...previous, locality],
    )
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    // TODO(team): Save profile changes via the auth user API.
    setIsSaved(true)
  }

  return (
    <main className='mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8'>
      <h1 className='text-3xl font-bold text-primary'>Profile</h1>
      <p className='mt-2 text-primary/80'>
        Your details prefill enquiries and checkout, so you type less.
      </p>

      <div className='mt-8 grid items-start gap-8 lg:grid-cols-3'>
        <div className='space-y-6 lg:col-span-1'>
          <section className={`${panelClass} p-6 text-center`}>
            <span className='mx-auto inline-flex h-20 w-20 items-center justify-center rounded-full bg-sage text-2xl font-bold text-primary'>
              {getInitials(demoUser.name)}
            </span>
            <h2 className='mt-4 text-xl font-bold text-primary'>{demoUser.name}</h2>
            <p className='mt-1 break-all text-sm text-primary/80'>{demoUser.email}</p>
            <p className='mt-0.5 text-sm text-primary/80'>{demoUser.phone}</p>
            <span className='mt-4 inline-flex rounded-full bg-sage/40 px-3 py-1 text-xs font-bold text-primary'>
              Demo account
            </span>
          </section>

          <section className='space-y-3'>
            {stats.map((stat) => (
              <Link
                key={stat.label}
                to={stat.to}
                className='group flex min-h-11 items-center gap-3 rounded-2xl border border-primary/10 bg-white px-4 py-3 shadow-sm transition hover:bg-sage/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage'
              >
                <span className='inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage/40 text-primary'>
                  <stat.icon size={18} />
                </span>
                <span className='flex-1 text-sm font-semibold text-primary'>
                  {stat.label}
                </span>
                <span className='font-bold text-primary'>{stat.value}</span>
                <ArrowRight
                  size={17}
                  className='text-secondary transition group-hover:translate-x-0.5 motion-reduce:transition-none'
                />
              </Link>
            ))}
          </section>
        </div>

        <section className={`${panelClass} p-6 sm:p-8 lg:col-span-2`}>
          <h2 className='text-xl font-bold text-primary'>Personal details</h2>
          <form onSubmit={handleSubmit} className='mt-6 space-y-5'>
            <div className='grid gap-5 sm:grid-cols-2'>
              <FormField id='profile-name' label='Full name'>
                <input
                  id='profile-name'
                  name='name'
                  type='text'
                  autoComplete='name'
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder='Your full name'
                  className={inputClass}
                />
              </FormField>

              <FormField id='profile-phone' label='Phone'>
                <input
                  id='profile-phone'
                  name='phone'
                  type='tel'
                  autoComplete='tel'
                  inputMode='tel'
                  required
                  pattern='[0-9+ ]{10,15}'
                  title='Enter a valid 10-digit mobile number'
                  value={form.phone}
                  onChange={handleChange}
                  placeholder='10-digit mobile number'
                  className={inputClass}
                />
              </FormField>
            </div>

            <FormField id='profile-email' label='Email'>
              <input
                id='profile-email'
                name='email'
                type='email'
                autoComplete='email'
                required
                value={form.email}
                onChange={handleChange}
                placeholder='you@example.com'
                className={inputClass}
              />
            </FormField>

            <fieldset>
              <legend className='text-xs font-semibold text-primary'>
                Preferred localities in Kochi
              </legend>
              <div className='mt-3 flex flex-wrap gap-2'>
                {localityOptions.map((locality) => {
                  const isSelected = preferredLocalities.includes(locality)
                  return (
                    <button
                      key={locality}
                      type='button'
                      aria-pressed={isSelected}
                      onClick={() => toggleLocality(locality)}
                      className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage ${
                        isSelected
                          ? 'bg-primary text-white'
                          : 'border border-primary/15 bg-white text-primary hover:bg-sage/30'
                      }`}
                    >
                      {locality}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            {isSaved && (
              <p role='status' className='text-sm font-semibold text-secondary'>
                Profile saved (demo only).
              </p>
            )}
            <Button type='submit'>Save changes</Button>
          </form>
        </section>
      </div>
    </main>
  )
}

export default Profile
