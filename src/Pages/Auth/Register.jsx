
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../../Components/UI/Button'
import FormField, { inputClass } from '../../Components/UI/FormField'
import PasswordField from './PasswordField'
import AuthShowcase, { AuthMobileBrand } from './AuthShowcase'
import Select from '../../Components/UI/Select'
import { dummyProperties } from '../../data/dummyProperties'
import { loginOwner, loginUser, regOwner, regUser } from '../../service/allAPI'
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
        role: '',
        prefferedLocation: [],
    })

    const [locationInput, setLocationInput] = useState('')

    // Add preferred location
    const handleAddLocation = () => {
        const location = locationInput.trim()

        if (!location) {
            return
        }

        const alreadyExists = form.prefferedLocation.some(
            item => item.toLowerCase() === location.toLowerCase()
        )

        if (alreadyExists) {
            toast.warning('Location already added')
            return
        }

        setForm({
            ...form, prefferedLocation: [
                ...form.prefferedLocation, location
            ]
        })

        setLocationInput('')
    }

    // Remove preferred location
    const handleRemoveLocation = (locationToRemove) => {
        setForm({
            ...form,
            prefferedLocation: form.prefferedLocation.filter(
                location => location !== locationToRemove
            )
        })
    }

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault()

        const {
            name, email, age, phone, loc, password, role } = form

        if (name && email && age && phone && loc && password && role) {

            if (Number(age) < 18) {
                toast.warning('You must be at least 18 years old')
                return
            }
            const resUser = await loginUser(form)
            const resOwn = await loginOwner(form)
            const allUsers = [
                ...(resOwn.data || []),
                ...(resUser.data || [])
            ]
            const emailExists = allUsers.some(
                item => item.email?.toLowerCase() === email.trim().toLowerCase()
            )

            if (emailExists) {
                toast.error('Email already exists. Please login.')
                return
            }
            if (role === 'user') {
                    const response = await regUser(form)
                    if (response.status === 201) {
                        toast.success('User Account created')

                        setTimeout(() => {
                            navigate('/login')
                        }, 2000)

                    } else {
                        toast.warning(response.error)
                    }
              

            } else if (role === 'owner') {
                    
                    const response = await regOwner(form)
                    if (response.status === 201) {
                        toast.success('Owner Account created')

                        setTimeout(() => {
                            navigate('/login')
                        }, 2000)

                    } else {
                        toast.warning(response.error)
                    }
            }

        } else {
            toast.info('Please fill missing fields')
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

                    <h1 className='page-title'>
                        Create an account
                    </h1>

                    <p className='mt-2 text-primary/80'>
                        Tell us who you are so enquiries and listings reach the right
                        person.
                    </p>

                    <form

                        className='mt-8 space-y-4'
                    >

                        {/* Full Name */}
                        <FormField
                            id='register-name'
                            label='Full name'
                        >
                            <input
                                id='register-name'
                                name='name'
                                type='text'
                                autoComplete='name'
                                required
                                value={form.name}
                                onChange={e =>
                                    setForm({
                                        ...form,
                                        name: e.target.value
                                    })
                                }
                                placeholder='Your full name'
                                className={inputClass}
                            />
                        </FormField>

                        {/* Email and Phone */}
                        <div className='grid gap-4 sm:grid-cols-2'>

                            <FormField
                                id='register-email'
                                label='Email'
                            >
                                <input
                                    id='register-email'
                                    name='email'
                                    type='email'
                                    autoComplete='email'
                                    required
                                    value={form.email}
                                    onChange={e =>
                                        setForm({
                                            ...form,
                                            email: e.target.value
                                        })
                                    }
                                    placeholder='you@example.com'
                                    className={inputClass}
                                />
                            </FormField>

                            <FormField
                                id='register-phone'
                                label='Phone'
                            >
                                <input
                                    id='register-phone'
                                    name='phone'
                                    type='tel'
                                    autoComplete='tel'
                                    inputMode='tel'
                                    required
                                    pattern='[0-9+ ]{10,15}'
                                    title='Enter a valid mobile number'
                                    value={form.phone}
                                    onChange={e =>
                                        setForm({
                                            ...form,
                                            phone: e.target.value
                                        })
                                    }
                                    placeholder='10-digit mobile number'
                                    className={inputClass}
                                />
                            </FormField>

                        </div>

                        {/* Age and Location */}
                        <div className='grid gap-4 sm:grid-cols-2'>

                            <FormField
                                id='register-age'
                                label='Age'
                            >
                                <input
                                    id='register-age'
                                    name='age'
                                    type='number'
                                    min='18'
                                    required
                                    value={form.age}
                                    onChange={e =>
                                        setForm({
                                            ...form,
                                            age: e.target.value
                                        })
                                    }
                                    placeholder='Your age'
                                    className={inputClass}
                                />
                            </FormField>

                            <FormField
                                id='register-loc'
                                label='Location'
                            >
                                <input
                                    id='register-loc'
                                    name='loc'
                                    type='text'
                                    autoComplete='address-level2'
                                    required
                                    value={form.loc}
                                    onChange={e =>
                                        setForm({
                                            ...form,
                                            loc: e.target.value
                                        })
                                    }
                                    placeholder='Your location'
                                    className={inputClass}
                                />
                            </FormField>

                        </div>

                        {/* Password */}
                        <PasswordField
                            id='register-password'
                            label='Password'
                            name='password'
                            value={form.password}
                            onChange={e =>
                                setForm({
                                    ...form,
                                    password: e.target.value
                                })
                            }
                            autoComplete='new-password'
                        />

                        {/* Account Type */}
                        <FormField
                            id='register-role'
                            label='Account type'
                        >
                            <Select
                                id='register-role'
                                ariaLabel='Account type'
                                options={roleOptions}
                                value={form.role}
                                onChange={e => {
                                    setForm({
                                        ...form,
                                        role: e.target.value,
                                        prefferedLocation: []
                                    })
                                    setLocationInput('')
                                }}
                            />
                        </FormField>

                        {/* Preferred Location - Only for Buyer */}
                        {form.role === 'user' && (

                            <FormField
                                id='register-preferred-location'
                                label='Preferred Location'
                            >

                                <div className='flex gap-2'>

                                    <input
                                        type='text'
                                        value={locationInput}
                                        onChange={e =>
                                            setLocationInput(e.target.value)
                                        }
                                        onKeyDown={e => {
                                            if (e.key === 'Enter') {
                                                e.preventDefault()
                                                handleAddLocation()
                                            }
                                        }}
                                        placeholder='Enter preferred location'
                                        className={inputClass}
                                    />

                                    <Button
                                        type='button'
                                        onClick={handleAddLocation}
                                    >
                                        Add
                                    </Button>

                                </div>

                                {/* Added Location Buttons */}
                                <div className='mt-3 flex min-h-14 flex-wrap gap-2 rounded-md border border-primary/20 bg-white p-3'>

                                    {form.prefferedLocation.map(
                                        (location, index) => (

                                            <button
                                                key={index}
                                                type='button'
                                                onClick={() =>
                                                    handleRemoveLocation(location)
                                                }
                                                className='inline-flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-white transition hover:bg-secondary'
                                                title='Click to remove'
                                            >
                                                {location}
                                                <span className='text-white/70'>
                                                    ×
                                                </span>
                                            </button>

                                        )
                                    )}

                                </div>

                                <p className='mt-2 text-xs text-primary/60'>
                                    Click a location to remove it.
                                </p>

                            </FormField>

                        )}

                        {/* Submit Button */}
                        <Button
                            type='submit'
                            className='w-full'
                            onClick={(e) => handleSubmit(e)}
                        >
                            Create account
                        </Button>

                    </form>

                    {/* Login Link */}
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
