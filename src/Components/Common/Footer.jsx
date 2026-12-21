import { Link } from 'react-router-dom'
import { pageContainerClass } from '../UI/uiClasses'

const links = [
  { label: 'Home', to: '/' },
  { label: 'All homes', to: '/properties' },
  { label: 'Wishlist', to: '/wishlist' },
  { label: 'My enquiries', to: '/my-enquiries' },
  { label: 'Profile', to: '/profile' },
]

function Footer() {

  return (
    <footer className='mt-16 border-t border-primary/10 bg-white print:hidden'>
      <div className={`${pageContainerClass} flex flex-col gap-6 py-8`}>
        <div className='flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between'>
          <div>
            <Link
              to='/'
              className={`inline-block text-lg font-bold text-primary rounded`}
              aria-label='StayNest home'
            >
              Stay<span className='text-secondary'>Nest</span>
            </Link>
            <p className='mt-2 max-w-sm text-sm leading-relaxed text-primary/70'>
              Apartments, villas and rooms for rent in Kochi.
            </p>
          </div>

          <nav aria-label='Footer links'>
            <ul className='flex flex-wrap gap-x-5 gap-y-2'>
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className={`inline-flex min-h-11 items-center text-sm text-primary/70 transition hover:text-secondary rounded`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className='border-t border-primary/10 pt-4 text-sm text-primary/60'>
          <p>StayNest. Kochi, Kerala.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
