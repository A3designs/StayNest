import { Link, useLocation } from 'react-router-dom'

const footerLinks = [
  { label: 'All homes', to: '/properties' },
  { label: 'Wishlist', to: '/wishlist' },
  { label: 'My enquiries', to: '/my-enquiries' },
  { label: 'Profile', to: '/profile' },
]

function Footer() {
  const { pathname } = useLocation()
  const year = new Date().getFullYear()
  const hasMobileEnquiryBar = /^\/properties\/[^/]+$/.test(pathname)

  return (
    <footer
      className={`mt-20 bg-primary text-white print:hidden ${
        hasMobileEnquiryBar ? 'pb-20 lg:pb-0' : ''
      }`}
    >
      <div className='mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8'>
        <div>
          <Link
            to='/'
            aria-label='StayNest home'
            className='inline-flex rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage'
          >
            <span className='text-xl font-bold tracking-tight'>
              Stay<span className='text-sage'>Nest</span>
            </span>
          </Link>
          <p className='mt-2 text-sm text-white/70'>Homes for rent in Kochi.</p>
        </div>

        <nav aria-label='Footer'>
          <ul className='flex flex-wrap gap-x-6 gap-y-1'>
            {footerLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  className='inline-flex min-h-11 items-center text-sm text-white/70 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage rounded'
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className='border-t border-white/10'>
        <div className='mx-auto flex w-full max-w-7xl flex-col gap-1 px-4 py-4 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8'>
          <p>© {year} StayNest. All rights reserved.</p>
          <p>Kochi, Kerala, India</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
