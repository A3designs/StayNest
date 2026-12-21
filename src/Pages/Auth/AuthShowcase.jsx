import { Link } from 'react-router-dom'


export function AuthMobileBrand() {
  return (
    <Link
      to='/'
      aria-label='StayNest home'
      className='mb-8 flex w-fit items-center gap-2.5 rounded-lg lg:hidden'
    >
      <span className='inline-flex size-11 items-center justify-center rounded-lg bg-secondary text-white'>
      </span>
      <span className='text-lg font-bold tracking-tight text-primary'>
        Stay<span className='text-secondary'>Nest</span>
      </span>
    </Link>
  )
}

function AuthShowcase({ headline }) {
  return (
    <div className='hidden border-r border-primary/10 bg-sage/30 p-10 text-primary lg:flex lg:flex-col xl:p-14'>
      <Link
        to='/'
        aria-label='StayNest home'
        className='flex w-fit items-center gap-3 rounded-lg'
      >
        <span className='inline-flex size-11 items-center justify-center rounded-lg bg-secondary text-white'>
        </span>
        <span className='text-xl font-bold tracking-tight'>
          Stay<span className='text-secondary'>Nest</span>
        </span>
      </Link>

      <p className='mt-10 max-w-md text-sm leading-relaxed text-primary/70'>
        Every listing shows its rent, agreement period and deposit before
        you enquire.
      </p>

      <div className='mt-auto'>
        <p className='max-w-md text-2xl font-bold leading-snug tracking-tight text-primary'>
          {headline}
        </p>
        <div className='mt-6 max-w-md rounded-xl border border-primary/10 bg-white p-5'>
          <p className='mt-4 font-semibold text-primary'>Apartments, villas and rooms</p>
          <p className='mt-1 text-sm text-primary/70'>Marine Drive, Kakkanad and more in Kochi</p>
        </div>
      </div>
    </div>
  )
}

export default AuthShowcase

