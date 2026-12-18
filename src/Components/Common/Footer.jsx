import { Link } from 'react-router-dom'
import { House, Mail, MapPin } from 'lucide-react'

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage rounded'

const exploreLinks = [
  { label: 'Home', to: '/' },
  { label: 'All homes', to: '/properties' },
  { label: 'Apartments', to: '/properties?category=Apartment' },
  { label: 'Villas', to: '/properties?category=Villa' },
  { label: 'Rooms', to: '/properties?category=Room' },
]

const localityLinks = [
  'Kakkanad',
  'Edappally',
  'Marine Drive',
  'Tripunithura',
  'Panangad',
  'Aluva',
]

const accountLinks = [
  { label: 'Log in', to: '/login' },
  { label: 'Sign up', to: '/register' },
  { label: 'Wishlist', to: '/wishlist' },
  { label: 'My enquiries', to: '/my-enquiries' },
  { label: 'Profile', to: '/profile' },
  { label: 'Browse all homes', to: '/properties' },
]

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className='mt-20 border-t-4 border-sage bg-primary text-white'>
      <div className='mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8'>
        <div>
          <Link
            to='/'
            className={`inline-flex items-center gap-3 ${focusRing}`}
            aria-label='StayNest home'
          >
            <span className='inline-flex h-11 w-11 items-center justify-center rounded-full bg-sage text-primary'>
              <House size={22} />
            </span>
            <span className='text-xl font-bold'>
              Stay<span className='text-sage'>Nest</span>
            </span>
          </Link>
          <p className='mt-4 max-w-xs text-sm leading-relaxed text-white/70'>
            Find apartments, villas and rooms for rent in Kochi, Kerala — with
            rent, agreement period and deposit shown upfront on every home.
          </p>
          <p className='mt-5 flex items-center gap-2 text-sm text-white/70'>
            <MapPin size={16} className='shrink-0 text-sage' />
            Kochi, Kerala, India
          </p>
          <a
            href='mailto:hello@staynest.in'
            className={`mt-2 inline-flex min-h-11 items-center gap-2 text-sm text-white/70 transition hover:text-sage ${focusRing}`}
          >
            <Mail size={16} className='shrink-0 text-sage' />
            hello@staynest.in
          </a>
        </div>

        <nav aria-label='Explore homes'>
          <h2 className='text-sm font-bold uppercase tracking-widest text-sage'>
            Explore
          </h2>
          <ul className='mt-4 space-y-1'>
            {exploreLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  className={`inline-flex min-h-11 items-center text-sm text-white/70 transition hover:text-white ${focusRing}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label='Popular localities in Kochi'>
          <h2 className='text-sm font-bold uppercase tracking-widest text-sage'>
            Kochi localities
          </h2>
          <ul className='mt-4 space-y-1'>
            {localityLinks.map((locality) => (
              <li key={locality}>
                <Link
                  to={`/properties?search=${encodeURIComponent(locality)}`}
                  className={`inline-flex min-h-11 items-center text-sm text-white/70 transition hover:text-white ${focusRing}`}
                >
                  Homes in {locality}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label='Account'>
          <h2 className='text-sm font-bold uppercase tracking-widest text-sage'>
            Get started
          </h2>
          <ul className='mt-4 space-y-1'>
            {accountLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  className={`inline-flex min-h-11 items-center text-sm text-white/70 transition hover:text-white ${focusRing}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className='mt-6 rounded-2xl bg-white/10 p-4 text-sm leading-relaxed text-white/70'>
            Most Kochi rentals here run on a standard{' '}
            <span className='font-semibold text-white'>11-month agreement</span>{' '}
            with the security deposit shown on every listing.
          </p>
        </nav>
      </div>

      <div className='border-t border-white/10'>
        <div className='mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center text-xs text-white/70 sm:flex-row sm:px-6 sm:text-left lg:px-8'>
          <p>© {year} StayNest. All rights reserved.</p>
          <p>Apartments · Villas · Rooms — now in Kochi, Kerala</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
