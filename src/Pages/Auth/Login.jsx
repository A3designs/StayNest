import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../../Components/UI/Button'
import FormField, { inputClass } from '../../Components/UI/FormField'
import PasswordField from './PasswordField'
import AuthShowcase, { AuthMobileBrand } from './AuthShowcase'
import { dummyProperties } from '../../data/dummyProperties'

function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    // TODO(team): Authenticate against the auth API here,
    // then navigate to the user's home/profile.
    navigate('/')
  }

  return (
    <main className='grid w-full lg:min-h-[100dvh] lg:grid-cols-2'>
      <AuthShowcase
        headline='Homes for rent in Kochi, with rent and deposit upfront.'
        note='Demo login. Accounts will connect later.'
        property={dummyProperties[0]}
      />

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

            <Button type='submit' className='w-full'>
              Log in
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
