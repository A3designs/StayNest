import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../../Components/Common/Button'
import FormField, { inputClass } from '../../Components/Common/FormField'
import PasswordField from './PasswordField'
import AuthShowcase, { AuthMobileBrand } from './AuthShowcase'
import Select from '../../Components/Common/Select'
import { normalizeEmail, validateRegisterForm } from '../../utils/helpers'
import {
  SERVER_OFF_MESSAGE,
  getUserByEmail,
  regUser,
} from '../../service/allAPI.js'
import { useAppDispatch } from '../../store/store.js'
import { userSet } from '../../store/user.js'

const roleOptions = [
  { value: 'user', label: 'User' },
  { value: 'owner', label: 'Owner' },
]

function Register() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: 'user',
  })
  const [errorMessage, setErrorMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const validationError = validateRegisterForm(form)
    if (validationError) {
      setErrorMessage(validationError)
      return
    }

    setErrorMessage('')
    setIsSubmitting(true)
    try {
      const email = normalizeEmail(form.email)

      let existingUsers
      try {
        existingUsers = await getUserByEmail(email)
      } catch {
        throw new Error(SERVER_OFF_MESSAGE)
      }
      if (Array.isArray(existingUsers) && existingUsers.length > 0) {
        throw new Error(
          'An account with this email already exists. Please log in.',
        )
      }

      let response
      try {
        response = await regUser({
          id: `user-${Date.now()}`,
          name: form.name.trim(),
          email,
          phone: form.phone.trim(),
          password: form.password,
          role: form.role,
          savedPropertyIds: [],
        })
      } catch {
        throw new Error(SERVER_OFF_MESSAGE)
      }

      dispatch(userSet(response.data))
      setIsSubmitting(false)

      navigate(form.role === 'owner' ? '/owner/dashboard' : '/')
    } catch (error) {
      setErrorMessage(error.message)
      setIsSubmitting(false)
    }
  }

  return (
    <main className='grid w-full lg:min-h-dvh lg:grid-cols-2'>
      <AuthShowcase headline='List your home in Kochi, or find the one that fits.' />

      <div className='flex items-center justify-center px-4 py-10 sm:px-10 sm:py-16'>
        <div className='w-full max-w-md'>
          <AuthMobileBrand />

          <h1 className='page-title'>Create an account</h1>
          <p className='mt-2 text-sm leading-relaxed text-primary/70'>
            Tell us who you are so enquiries and listings reach the right
            person.
          </p>

          <form onSubmit={handleSubmit} className='mt-8 space-y-4'>
            <FormField id='register-name' label='Full name'>
              <input
                id='register-name'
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
              <FormField id='register-email' label='Email'>
                <input
                  id='register-email'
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

              <FormField id='register-phone' label='Phone'>
                <input
                  id='register-phone'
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

            <PasswordField
              id='register-password'
              label='Password'
              name='password'
              value={form.password}
              onChange={handleChange}
              autoComplete='new-password'
            />

            <FormField id='register-role' label='Account type'>
              <Select
                id='register-role'
                name='role'
                ariaLabel='Account type'
                value={form.role}
                options={roleOptions}
                onChange={handleChange}
              />
            </FormField>

            {errorMessage && (
              <p
                role='alert'
                className='rounded-lg bg-danger/10 px-4 py-3 text-sm font-semibold text-danger'
              >
                {errorMessage}
              </p>
            )}

            <Button type='submit' variant='accent' className='w-full' disabled={isSubmitting}>
              {isSubmitting ? 'Creating account…' : 'Create account'}
            </Button>
          </form>

          <p className='mt-6 text-center text-sm text-primary/80'>
            Already have an account?{' '}
            <Link
              to='/login'
              className='font-semibold text-accent underline-offset-4 hover:text-accent-dark hover:underline'
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}

export default Register
