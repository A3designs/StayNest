import { useState } from 'react'
import { formatDate, getToday } from '../../utils/format'
import { useNavigate } from 'react-router-dom'
import { Send } from 'lucide-react'
import Button from '../UI/Button'
import FormField, { inputClass } from '../UI/FormField'
import { demoUser } from '../../data/demoUser'

const today = getToday()

function EnquiryForm({ property, initialMoveIn = '' }) {
  const navigate = useNavigate()

  // One state object for the whole form; inputs share handleChange.
  const [form, setForm] = useState({
    name: demoUser.name,
    phone: demoUser.phone,
    email: demoUser.email,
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

  const handleSubmit = (event) => {
    event.preventDefault()
    // TODO(team): POST the enquiry to JSON Server (/enquiries) here,
    // then navigate to the returned enquiry id.
    navigate('/my-enquiries/enq-seed-accepted')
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
        <p className='text-center text-xs text-primary/80'>
          Demo only. Submitting does not send an enquiry yet.
        </p>
      </form>
    </div>
  )
}

export default EnquiryForm
