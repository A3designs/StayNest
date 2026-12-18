import { Link } from 'react-router-dom'
import { House, MapPin } from 'lucide-react'
import { formatINR } from '../../utils/format'

// Flat palette illustration of the three home types StayNest lists:
// apartment (left), villa (centre) and small house/room (right),
// drawn directly on the green panel — no card or photo needed.
function HomeIllustration() {
  return (
    <svg
      viewBox='0 0 400 220'
      aria-hidden='true'
      className='h-44 w-full'
    >
      <circle cx='336' cy='48' r='24' className='fill-sage' />

      <rect x='48' y='52' width='78' height='132' className='fill-sage' />
      {[62, 86, 110].map((x) =>
        [68, 90, 112, 134].map((y) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width='14'
            height='12'
            rx='2'
            className='fill-primary'
          />
        )),
      )}

      <polygon points='138,108 205,62 272,108' className='fill-sage' />
      <rect x='150' y='104' width='110' height='80' className='fill-background' />
      <rect x='162' y='120' width='20' height='18' rx='2' className='fill-primary' />
      <rect x='228' y='120' width='20' height='18' rx='2' className='fill-primary' />
      <rect x='196' y='148' width='18' height='36' rx='2' className='fill-primary' />

      <polygon points='280,128 321,94 362,128' className='fill-background' />
      <rect x='288' y='124' width='66' height='60' className='fill-sage' />
      <rect x='296' y='136' width='14' height='14' rx='2' className='fill-primary' />
      <rect x='314' y='150' width='14' height='34' rx='2' className='fill-primary' />

      <rect y='184' width='400' height='36' className='fill-white/10' />
      <path
        d='M8 196 q18 -8 36 0 t36 0 t36 0 t36 0 t36 0 t36 0 t36 0 t36 0 t36 0 t36 0'
        fill='none'
        strokeWidth='3'
        strokeLinecap='round'
        className='stroke-sage'
      />
      <path
        d='M44 210 q18 -8 36 0 t36 0 t36 0 t36 0 t36 0 t36 0 t36 0'
        fill='none'
        strokeWidth='3'
        strokeLinecap='round'
        className='stroke-white/40'
      />
    </svg>
  )
}

export function AuthMobileBrand() {
  return (
    <Link
      to='/'
      aria-label='StayNest home'
      className='mb-8 flex w-fit items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary lg:hidden'
    >
      <span className='inline-flex h-11 w-11 items-center justify-center rounded-full bg-sage text-primary'>
        <House size={22} strokeWidth={2.5} absoluteStrokeWidth />
      </span>
      <span className='text-lg font-bold tracking-tight text-primary'>
        Stay<span className='text-secondary'>Nest</span>
      </span>
    </Link>
  )
}

function AuthShowcase({ headline, note, property }) {
  return (
    <div className='hidden flex-col bg-primary p-10 text-white lg:flex xl:p-14'>
      <Link
        to='/'
        aria-label='StayNest home'
        className='flex w-fit items-center gap-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage'
      >
        <span className='inline-flex h-11 w-11 items-center justify-center rounded-full bg-sage text-primary'>
          <House size={22} strokeWidth={2.5} absoluteStrokeWidth />
        </span>
        <span className='text-xl font-bold tracking-tight'>
          Stay<span className='text-sage'>Nest</span>
        </span>
      </Link>

      <p className='mt-10 max-w-md text-sm leading-relaxed text-white/70'>
        Every listing shows its rent, agreement period and deposit before
        you enquire.
      </p>

      <div className='mt-auto'>
        <p className='max-w-md text-2xl font-bold leading-snug tracking-tight'>
          {headline}
        </p>
        <div className='mt-6 max-w-md'>
          <HomeIllustration />
          <p className='mt-4 font-bold'>{property.title}</p>
          <div className='mt-1 flex items-end justify-between gap-3'>
            <p className='flex items-center gap-1.5 text-sm text-white/70'>
              <MapPin
                size={15}
                strokeWidth={1.5}
                absoluteStrokeWidth
                className='shrink-0 text-sage'
              />
              {property.area}, {property.city}
            </p>
            <p className='shrink-0 font-bold tabular-nums'>
              {formatINR(property.rent)}
              <span className='text-xs font-normal text-white/70'>/month</span>
            </p>
          </div>
        </div>
        <p className='mt-5 text-sm text-white/70'>{note}</p>
      </div>
    </div>
  )
}

export default AuthShowcase
