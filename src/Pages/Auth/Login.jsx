import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../../Components/UI/Button'
import FormField, { inputClass } from '../../Components/UI/FormField'
import PasswordField from './PasswordField'
import AuthShowcase, { AuthMobileBrand } from './AuthShowcase'
import { dummyProperties } from '../../data/dummyProperties'
import { loginOwner, loginUser } from '../../service/allAPI'
import { toast } from 'react-toastify'


function Login() {
    const navigate = useNavigate()
    // declare state for form data
    const [form, setForm] = useState({ email: '', password: '' })

    // handle form submission for checking login details and navigate to dashboard if valid
    const handleSubmit = async (event) => {
        event.preventDefault()
        const resOwn = await loginOwner(form)
        const resUser = await loginUser(form)

        const owner = resOwn.data.find(
            (item) =>
                item.email === form.email &&
                item.password === form.password
        )

        const user = resUser.data.find(
            (item) =>
                item.email === form.email &&
                item.password === form.password
        )

        if (owner) {
            localStorage.setItem('logby', JSON.stringify(owner))
            navigate('/owner')
        }
        else if (user) {
            localStorage.setItem('logby', JSON.stringify(user))
            navigate('/home')
        }
        else {
            toast.error('Incorrect username or password. Please try again!')
        }
    }

    return (
        <main className='grid w-full lg:min-h-dvh lg:grid-cols-2'>
            <AuthShowcase
                headline='Homes for rent in Kochi, with rent and deposit upfront.'
                property={dummyProperties[0]}
            />

            <div className='flex items-center justify-center px-4 py-10 sm:px-10 sm:py-16'>
                <div className='w-full max-w-md'>
                    <AuthMobileBrand />

                    <h1 className='page-title'>Log in</h1>
                    <p className='mt-2 text-primary/80'>
                        Welcome back. Log in to manage your enquiries and wishlist.
                    </p>

                    <form className='mt-8 space-y-4'>
                        <FormField id='login-email' label='Email'>
                            <input
                                id='login-email'
                                name='email'
                                type='email'
                                autoComplete='email'
                                required
                                onChange={e => setForm({ ...form, email: e.target.value })}
                                value={form.email}
                                placeholder='you@example.com'
                                className={inputClass}
                            />
                        </FormField>

                        <PasswordField
                            id='login-password'
                            label='Password'
                            name='password'
                            required
                            placeholder='Create your password'
                            value={form.password}
                            onChange={e => setForm({ ...form, password: e.target.value })}
                            autoComplete='current-password'
                        />

                        <Button onClick={(e) => handleSubmit(e)} type='submit' className='w-full'>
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
