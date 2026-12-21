import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../../Components/UI/Button'
import FormField, { inputClass } from '../../Components/UI/FormField'
import PasswordField from './PasswordField'
import AuthShowcase, { AuthMobileBrand } from './AuthShowcase'
import Select from '../../Components/UI/Select'
import { dummyProperties } from '../../data/dummyProperties'
import { regOwner, regUser } from '../../service/allAPI'
import { toast } from 'react-toastify'


const roleOptions = [
  { value: '', label: 'Select account type' },
  { value: 'user', label: 'Buyer' },
  { value: 'owner', label: 'Seller' },
]

function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    email: '',
    age: '',
    phone: '',
    loc: '',
    password: '',
    role: ''
  })

  // const handleChange = (event) => {
  //   const { name, value } = event.target
  //   setForm((previous) => ({ ...previous, [name]: value }))
  // }

  // const handleSubmit = (event) => {
  //   // event.preventDefault()
  //   // TODO(team): Create the account via the auth API here,
  //   // then navigate to login or the new user's profile.
  //   console.log(form);
  // }


  // take input value and store to resumeDetails
  const handleSubmit = async (e) => {
    e.preventDefault()
    const { name, email, age, phone, loc, password, role } = form
    if (name && email && age && phone && loc && password && role) {
      if (role === 'user') {
        if (Number(age) >= 18) {
          const response = await regUser(form)
          if (response.status === 201) {
            toast.success("User Account created")
            setTimeout(() => {
              navigate('/login')
            }, 2000)
          } else {
            toast.warning(response.error)
          }
        } else {
          toast.warning("User must be at least 18 years old")
        }
      } else if (role === 'owner') {
        if (Number(age) >= 18) {
          const response = await regOwner(form)
          if (response.status === 201) {
            toast.success("Owner Account created")
            setTimeout(() => {
              navigate('/login')
            }, 2000)
          } else {
            toast.warning(response.error)
          }
        } else {
          toast.warning("Owner must be at least 18 years old")
        }
      }
      else {
        toast.info("Please fill missing fields")
      }
    }
  }
  return (
    <main className='grid w-full lg:min-h-dvh lg:grid-cols-2'>
      <AuthShowcase
        headline='List your home in Kochi, or find the one that fits.'
        property={dummyProperties[1]}
      />

      <div className='flex items-center justify-center px-4 py-10 sm:px-10 sm:py-16'>
        <div className='w-full max-w-md'>
          <AuthMobileBrand />

          <h1 className='page-title'>Create an account</h1>
          <p className='mt-2 text-primary/80'>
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
                onChange={e => setForm({ ...form, name: e.target.value })}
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
                  onChange={e => setForm({ ...form, email: e.target.value })}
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
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                  placeholder='10-digit mobile number'
                  className={inputClass}
                />
              </FormField>
            </div>

            <div className='grid gap-4 sm:grid-cols-2'>

              <FormField id='register-age' label='Age'>
                <input
                  id='register-age'
                  name='age'
                  type='number'
                  autoComplete='age'
                  required
                  value={form.age}
                  onChange={e => setForm({ ...form, age: e.target.value })}
                  placeholder='Your age'
                  className={inputClass}
                />
              </FormField>

              <FormField id='register-loc' label='Location'>
                <input
                  id='register-loc'
                  name='loc'
                  type='text'
                  autoComplete='loc'
                  required
                  value={form.loc}
                  onChange={e => setForm({ ...form, loc: e.target.value })}
                  placeholder='your location'
                  className={inputClass}
                />
              </FormField>


            </div>

            <PasswordField
              id='register-password'
              label='Password'
              name='password'
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              autoComplete='new-password'
            />

            <FormField id='register-role' label='Account type'>
              <Select
                id='register-role'
                ariaLabel='Account type'
                options={roleOptions}
                value={form.role}
                onChange={e => setForm({ ...form, role: e.target.value })}
              />
            </FormField>

            <Button type='submit' className='w-full'>
              Create account
            </Button>
          </form>

          <p className='mt-6 text-center text-sm text-primary/80'>
            Already have an account?{' '}
            <Link
              to='/login'
              className='font-semibold text-secondary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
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
