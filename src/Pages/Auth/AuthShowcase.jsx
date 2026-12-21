import { Link } from 'react-router-dom'

export function AuthMobileBrand() {
  return (
    <Link
      to='/'
      aria-label='StayNest home'
      className='mb-8 flex w-fit items-center gap-2.5 rounded-lg lg:hidden'
    >
      <span className='inline-flex size-11 items-center justify-center rounded-lg bg-accent text-base font-bold text-white'>
        S
      </span>
      <span className='text-lg font-bold tracking-tight text-primary'>
        Stay<span className='text-accent'>Nest</span>
      </span>
    </Link>
  )
}

function AuthShowcase({ headline }) {
  return (
    <div className='hidden border-r border-accent/15 bg-sage p-10 text-primary lg:flex lg:flex-col xl:p-14'>
      <Link
        to='/'
        aria-label='StayNest home'
        className='flex w-fit items-center gap-3 rounded-lg'
      >
        <span className='inline-flex size-11 items-center justify-center rounded-lg bg-accent text-lg font-bold text-white'>
          S
        </span>
        <span className='text-xl font-bold tracking-tight'>
          Stay<span className='text-accent'>Nest</span>
        </span>
      </Link>

      <div className='mt-auto'>
        <h2 className='max-w-md text-3xl font-bold leading-snug tracking-tight text-primary'>
          {headline}
        </h2>
        <p className='mt-4 max-w-md text-sm leading-relaxed text-primary/70'>
          Every listing shows its rent, agreement period and deposit before you
          enquire.
        </p>
      </div>
    </div>
  )
}

export default AuthShowcase
