import { useState } from 'react'
import { formatDate, getToday, ENQUIRY_STATUS, buildPropertySnapshot } from '../../utils/helpers'

import { useNavigate } from 'react-router-dom'
import { Send } from 'lucide-react'
import Button from '../UI/Button'
import FormField, { inputClass } from '../UI/FormField'

import { useAppDispatch, useAppSelector } from '../../store/store'
import { createEnquiry } from '../../store/enquiries'
import { selectCurrentUser } from '../../store/user'

const today = getToday()

function EnquiryForm({ property, initialMoveIn = '' }) {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const currentUser = useAppSelector(selectCurrentUser)

  const [form, setForm] = useState({
    name: currentUser?.name ?? '',
    phone: currentUser?.phone ?? '',
    email: currentUser?.email ?? '',
    moveIn: initialMoveIn,
    occupants: 1,
    message: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((previous) => ({
      ...previous,
      [name]: name === 'occupants' ? Number(value) : value,
    }))
  }

  if (!currentUser) {
    return (
      <div>
        <h3 className='text-lg font-bold text-primary'>Send an enquiry</h3>
        <p className='mt-1 text-sm text-primary/80'>
          Log in first so the owner can reply to you and you can follow the
          enquiry in My Enquiries.
        </p>
        <Button href='/login' className='mt-5 w-full'>
          Log in to enquire
        </Button>
      </div>
    )
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const newEnquiry = {
      id: `enq-${Date.now()}`,
      ...buildPropertySnapshot(property),
      userId: currentUser.id,
      name: form.name,
      email: form.email,
      phone: form.phone,
      moveInDate: form.moveIn || property.availableFrom,
      occupants: form.occupants,
      message: form.message,
      status: ENQUIRY_STATUS.PENDING,
      createdAt: new Date().toISOString(),
    }
    createEnquiry(dispatch, newEnquiry)
    navigate(`/my-enquiries/${newEnquiry.id}`)
  }

  return (
    <div>
      <h3 className='text-lg font-bold text-primary'>Send an enquiry</h3>
      <p className='mt-1 text-sm text-primary/80'>
        Send your details and move-in date. You can pay the advance once the
        owner accepts.
      </p>

      <form onSubmit={handleSubmit} className='mt-5 space-y-4'>
        <FormField id='enquiry-name' label='Full name'>
          <input
            id='enquiry-name'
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

        <div className='grid gap-4 sm:grid-cols-2'>
          <FormField id='enquiry-phone' label='Phone'>
            <input
              id='enquiry-phone'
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

          <FormField id='enquiry-email' label='Email'>
            <input
              id='enquiry-email'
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
        </div>

        <div className='grid gap-4 sm:grid-cols-2'>
          <FormField
            id='enquiry-move-in'
            label='Move-in date'
            hint={`Available from ${formatDate(property.availableFrom)}`}
          >
            <input
              id='enquiry-move-in'
              name='moveIn'
              type='date'
              min={today}
              required
              value={form.moveIn}
              onChange={handleChange}
              aria-describedby='enquiry-move-in-hint'
              className={inputClass}
            />
          </FormField>

          <FormField id='enquiry-occupants' label='Occupants'>
            <select
              id='enquiry-occupants'
              name='occupants'
              value={form.occupants}
              onChange={handleChange}
              className={inputClass}
            >
              {Array.from({ length: property.maxOccupants }, (_, i) => i + 1).map(
                (count) => (
                  <option key={count} value={count}>
                    {count} {count === 1 ? 'occupant' : 'occupants'}
                  </option>
                ),
              )}
            </select>
          </FormField>
        </div>

        <FormField id='enquiry-message' label='Message (optional)'>
          <textarea
            id='enquiry-message'
            name='message'
            rows='3'
            value={form.message}
            onChange={handleChange}
            placeholder='Anything the owner should know — move-in flexibility, pets, parking…'
            className={`${inputClass} resize-none`}
          />
        </FormField>

        <Button type='submit' className='w-full'>
          <Send size={17} strokeWidth={2} absoluteStrokeWidth />
          Send enquiry
        </Button>
      </form>
    </div>
  )
}

export default EnquiryForm
