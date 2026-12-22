import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../../Components/Common/Button'
import FormField, { inputClass } from '../../Components/Common/FormField'
import { panelClass, pageContainerClass } from '../../Components/Common/uiClasses'
import { ENQUIRY_STATUS, getInitials } from '../../utils/helpers'
import { useAppDispatch, useAppSelector } from '../../store/store.js'
import { selectAllEnquiries } from '../../store/enquiries.js'
import { selectSavedPropertyIds } from '../../store/wishlist.js'
import { logout, saveProfile, selectCurrentUser } from '../../store/user.js'

function Profile() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const currentUser = useAppSelector(selectCurrentUser)
  const allEnquiries = useAppSelector(selectAllEnquiries)
  const savedPropertyIds = useAppSelector(selectSavedPropertyIds)

  const [form, setForm] = useState({
    name: currentUser?.name ?? '',
    email: currentUser?.email ?? '',
    phone: currentUser?.phone ?? '',
  })
  const [isSaved, setIsSaved] = useState(false)

  const enquiries = allEnquiries.filter(
    (enquiry) => enquiry.userId === currentUser?.id,
  )
  const paidCount = enquiries.filter(
    (enquiry) => enquiry.status === ENQUIRY_STATUS.ADVANCE_PAID,
  ).length

  const stats = [
    { label: 'My enquiries', value: enquiries.length, to: '/my-enquiries' },
    { label: 'Wishlist homes', value: savedPropertyIds.length, to: '/wishlist' },
    {
      label: 'Advance paid',
      value: paidCount,
      to: '/my-enquiries?status=advance_paid',
    },
  ]

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
    setIsSaved(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!currentUser) return
    saveProfile(dispatch, currentUser, {
      name: form.name,
      email: form.email,
      phone: form.phone,
    })
    setIsSaved(true)
  }

  const handleLogout = () => {
    logout(dispatch)
    navigate('/login')
  }

  if (!currentUser) return null

  return (
    <main className={`${pageContainerClass} py-8 sm:py-10`}>
      <h1 className='page-title'>Profile</h1>
      <p className='mt-2 text-primary/80'>
        Your details are used in enquiry and checkout forms.
      </p>

      <div className='mt-8 grid items-start gap-8 lg:grid-cols-3'>
        <div className='space-y-6 lg:col-span-1'>
          <section className={`${panelClass} p-6 text-center`}>
            <span className='mx-auto inline-flex size-20 items-center justify-center rounded-lg bg-sage text-2xl font-bold text-primary'>
              {getInitials(currentUser.name)}
            </span>
            <h2 className='mt-4 text-xl font-bold text-primary'>{currentUser.name}</h2>
            <p className='mt-1 break-all text-sm text-primary/80'>{currentUser.email}</p>
            <p className='mt-0.5 text-sm text-primary/80'>{currentUser.phone}</p>
            <Button variant='outline' className='mt-5 w-full' onClick={handleLogout}>
              Log out
            </Button>
          </section>

          <section className='space-y-3'>
            {stats.map((stat) => (
              <Link
                key={stat.label}
                to={stat.to}
                className='flex min-h-11 items-center justify-between gap-3 rounded-lg border border-primary/10 bg-white px-4 py-3 shadow-panel transition hover:bg-sage/20'
              >
                <div>
                  <p className='text-sm font-semibold text-primary'>{stat.label}</p>
                  <p className='mt-0.5 text-xs text-primary/60'>{stat.value} total</p>
                </div>
                <span className='text-sm font-medium text-secondary'>Open</span>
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

            <div className='flex flex-wrap items-center gap-3'>
              <Button type='submit'>Save changes</Button>
              {isSaved && (
                <p role='status' className='text-sm font-medium text-secondary'>
                  Profile saved.
                </p>
              )}
            </div>
          </form>
        </section>
      </div>
    </main>
  )
}

export default Profile
