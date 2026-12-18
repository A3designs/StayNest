import { useState } from 'react'
import { formatDate } from '../../utils/format'
import { useNavigate } from 'react-router-dom'
import { Send } from 'lucide-react'
import Button from '../UI/Button'
import FormField, { inputClass } from '../UI/FormField'
import { demoUser } from '../../data/demoUser'

const today = new Date().toISOString().split('T')[0]

function EnquiryForm({ property, initialMoveIn = '' }) {
  const navigate = useNavigate()

  const [name, setName] = useState(demoUser.name)
  const [phone, setPhone] = useState(demoUser.phone)
  const [email, setEmail] = useState(demoUser.email)
  const [moveIn, setMoveIn] = useState(initialMoveIn)
  const [occupants, setOccupants] = useState(1)
  const [message, setMessage] = useState('')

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
        The owner usually responds within a day. Advance payment follows once
        they accept.
      </p>

      <form onSubmit={handleSubmit} className='mt-5 space-y-4'>
        <FormField id='enquiry-name' label='Full name'>
          <input
            id='enquiry-name'
            type='text'
            autoComplete='name'
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder='Your full name'
            className={inputClass}
          />
        </FormField>

        <div className='grid gap-4 sm:grid-cols-2'>
          <FormField id='enquiry-phone' label='Phone'>
            <input
              id='enquiry-phone'
              type='tel'
              autoComplete='tel'
              inputMode='tel'
              required
              pattern='[0-9+ ]{10,15}'
              title='Enter a valid 10-digit mobile number'
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder='10-digit mobile number'
              className={inputClass}
            />
          </FormField>

          <FormField id='enquiry-email' label='Email'>
            <input
              id='enquiry-email'
              type='email'
              autoComplete='email'
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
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
              type='date'
              min={today}
              required
              value={moveIn}
              onChange={(event) => setMoveIn(event.target.value)}
              aria-describedby='enquiry-move-in-hint'
              className={inputClass}
            />
          </FormField>

          <FormField id='enquiry-occupants' label='Occupants'>
            <select
              id='enquiry-occupants'
              value={occupants}
              onChange={(event) => setOccupants(Number(event.target.value))}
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
            rows='3'
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder='Anything the owner should know — move-in flexibility, pets, parking…'
            className={`${inputClass} resize-none`}
          />
        </FormField>

        <Button type='submit' className='w-full'>
          <Send size={17} />
          Send enquiry
        </Button>
        <p className='text-center text-xs text-primary/80'>
          Demo form — enquiry submission will connect to the JSON Server
          later.
        </p>
      </form>
    </div>
  )
}

export default EnquiryForm
