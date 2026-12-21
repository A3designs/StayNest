import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Button from '../../Components/UI/Button'
import FormField, { inputClass } from '../../Components/UI/FormField'
import PasswordField from './PasswordField'
import AuthShowcase, { AuthMobileBrand } from './AuthShowcase'
import { validateLoginForm } from '../../utils/helpers'
import { useAppDispatch } from '../../store/store'
import { login } from '../../store/user'

function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useAppDispatch()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errorMessage, setErrorMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const validationError = validateLoginForm(form)
    if (validationError) {
      setErrorMessage(validationError)
      return
    }

    setErrorMessage('')
    setIsSubmitting(true)
    try {
      await login(dispatch, form.email, form.password)
      setIsSubmitting(false)

      const from = location.state?.from
      const destination = from
        ? `${from.pathname}${from.search ?? ''}${from.hash ?? ''}`
        : '/'
      navigate(destination, { replace: true })
    } catch (error) {
      setErrorMessage(error.message)
      setIsSubmitting(false)
    }
  }

  return (
    <main className='grid w-full lg:min-h-dvh lg:grid-cols-2'>
      <AuthShowcase headline='Homes for rent in Kochi, with rent and deposit upfront.' />

      <div className='flex items-center justify-center px-4 py-10 sm:px-10 sm:py-16'>
        <div className='w-full max-w-md'>
          <AuthMobileBrand />

          <h1 className='page-title'>Log in</h1>
          <p className='mt-2 text-primary/80'>
            Welcome back. Log in to manage your enquiries and wishlist.
          </p>

          <form onSubmit={handleSubmit} className='mt-8 space-y-4'>
            <FormField id='login-email' label='Email'>
              <input
                id='login-email'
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

            <PasswordField
              id='login-password'
              label='Password'
              name='password'
              value={form.password}
              onChange={handleChange}
              autoComplete='current-password'
            />

            {errorMessage && (
              <p
                role='alert'
                className='rounded-2xl bg-danger/10 px-4 py-3 text-sm font-semibold text-danger'
              >
                {errorMessage}
              </p>
            )}

            <Button type='submit' className='w-full' disabled={isSubmitting}>
              {isSubmitting ? 'Logging in…' : 'Log in'}
            </Button>
          </form>

          <p className='mt-6 text-center text-sm text-primary/80'>
            New to StayNest?{' '}
            <Link
              to='/register'
              className='font-semibold text-secondary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}

export default Login
