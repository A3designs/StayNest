import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Heart, House, Menu, X } from 'lucide-react'
// TODO(team): Replace demoUser with the logged-in user from the auth flow.
import { demoUser } from '../../data/demoUser'

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage'

const categories = [
  { label: 'Apartments', value: 'Apartment' },
  { label: 'Villas', value: 'Villa' },
  { label: 'Rooms', value: 'Room' },
]

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()
  const routeKey = `${location.pathname}${location.search}`
  const [prevRouteKey, setPrevRouteKey] = useState(routeKey)
  if (routeKey !== prevRouteKey) {
    setPrevRouteKey(routeKey)
    setIsMenuOpen(false)
  }

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1024px)')
    const handleChange = (event) => {
      if (event.matches) setIsMenuOpen(false)
    }
    desktopQuery.addEventListener('change', handleChange)
    return () => desktopQuery.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  const activeCategory =
    location.pathname === '/properties'
      ? new URLSearchParams(location.search).get('category')
      : null
  const isHomeActive = location.pathname === '/'
  const isAllHomesActive =
    location.pathname.startsWith('/properties') && !activeCategory
  const isWishlistActive = location.pathname === '/wishlist'
  const isMyEnquiriesActive = location.pathname.startsWith('/my-enquiries')
  const isProfileActive = location.pathname === '/profile'

  const navClass = (isActive) =>
    `inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-3 text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage xl:px-4 xl:text-sm ${
      isActive
        ? 'bg-white/10 font-semibold text-white'
        : 'font-medium text-white/70 hover:bg-white/10 hover:text-white'
    }`

  const mobileLinkClass = (isActive) =>
    `flex min-h-11 items-center rounded-full px-4 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage ${
      isActive
        ? 'bg-white/10 font-semibold text-white'
        : 'font-medium text-white/80 hover:bg-white/10 hover:text-white'
    }`

  return (
    <div className='sticky top-0 z-50 sm:px-4 sm:pt-3'>
      <header className='mx-auto flex min-h-[68px] max-w-7xl items-center justify-between gap-2 border-b border-sage/20 bg-primary px-3 shadow-lg sm:min-h-[76px] sm:gap-3 sm:rounded-full sm:border sm:px-5 sm:shadow-xl'>
        <Link
          to='/'
          aria-label='StayNest home'
          onClick={closeMenu}
          className={`flex shrink-0 items-center gap-2.5 rounded-full ${focusRing}`}
        >
          <span className='inline-flex h-11 w-11 items-center justify-center rounded-full bg-sage text-primary'>
            <House size={22} />
          </span>
          <span className='leading-tight'>
            <span className='block text-lg font-bold text-white'>
              Stay<span className='text-sage'>Nest</span>
            </span>
            <span className='hidden text-xs font-medium text-white/60 sm:block'>
              Find your perfect stay
            </span>
          </span>
        </Link>

        <nav aria-label='Main navigation' className='hidden items-center gap-0.5 lg:flex xl:gap-1'>
          <Link
            to='/'
            aria-current={isHomeActive ? 'page' : undefined}
            className={navClass(isHomeActive)}
          >
            Home
          </Link>
          <Link
            to='/properties'
            aria-current={isAllHomesActive ? 'page' : undefined}
            className={navClass(isAllHomesActive)}
          >
            All homes
          </Link>
          {categories.map((category) => {
            const isActive = activeCategory === category.value
            return (
              <Link
                key={category.value}
                to={`/properties?category=${category.value}`}
                aria-current={isActive ? 'page' : undefined}
                className={navClass(isActive)}
              >
                {category.label}
              </Link>
            )
          })}
        </nav>

        <div className='hidden shrink-0 items-center gap-2 lg:flex'>
          <Link
            to='/wishlist'
            aria-label='Wishlist'
            aria-current={isWishlistActive ? 'page' : undefined}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white ${focusRing}`}
          >
            <Heart size={20} />
          </Link>
          <Link
            to='/profile'
            aria-label='Your profile'
            aria-current={isProfileActive ? 'page' : undefined}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full bg-sage text-sm font-bold text-primary transition-colors hover:bg-white ${focusRing}`}
          >
            {getInitials(demoUser.name)}
          </Link>
        </div>

        <Link
          to='/wishlist'
          aria-label='Wishlist'
          aria-current={isWishlistActive ? 'page' : undefined}
          className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white lg:hidden ${focusRing}`}
        >
          <Heart size={20} />
        </Link>

        <button
          type='button'
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls='mobile-navigation'
          onClick={() => setIsMenuOpen((open) => !open)}
          className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 lg:hidden ${focusRing}`}
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {isMenuOpen && (
        <div
          id='mobile-navigation'
          className='absolute left-1/2 top-full mt-2 w-[calc(100%-24px)] max-w-7xl -translate-x-1/2 rounded-[2rem] border border-white/10 bg-primary p-3 shadow-xl sm:w-[calc(100%-32px)] lg:hidden'
        >
          <nav aria-label='Mobile navigation' className='flex flex-col gap-1'>
            <Link
              to='/'
              onClick={closeMenu}
              aria-current={isHomeActive ? 'page' : undefined}
              className={mobileLinkClass(isHomeActive)}
            >
              Home
            </Link>
            <Link
              to='/properties'
              onClick={closeMenu}
              aria-current={isAllHomesActive ? 'page' : undefined}
              className={mobileLinkClass(isAllHomesActive)}
            >
              All homes
            </Link>
            <Link
              to='/wishlist'
              onClick={closeMenu}
              aria-current={isWishlistActive ? 'page' : undefined}
              className={mobileLinkClass(isWishlistActive)}
            >
              Wishlist
            </Link>
            <Link
              to='/my-enquiries'
              onClick={closeMenu}
              aria-current={isMyEnquiriesActive ? 'page' : undefined}
              className={mobileLinkClass(isMyEnquiriesActive)}
            >
              My enquiries
            </Link>
            <Link
              to='/profile'
              onClick={closeMenu}
              aria-current={isProfileActive ? 'page' : undefined}
              className={mobileLinkClass(isProfileActive)}
            >
              Profile
            </Link>

            <p className='px-4 pb-1 pt-3 text-xs font-semibold uppercase tracking-widest text-white/70'>
              Browse by type
            </p>
            <div className='grid grid-cols-3 gap-2 px-1 pb-2'>
              {categories.map((category) => {
                const isActive = activeCategory === category.value
                return (
                  <Link
                    key={category.value}
                    to={`/properties?category=${category.value}`}
                    onClick={closeMenu}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-11 items-center justify-center rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage ${
                      isActive
                        ? 'bg-sage font-semibold text-primary'
                        : 'bg-white/10 text-white/80 hover:bg-white/20 hover:text-white'
                    }`}
                  >
                    {category.label}
                  </Link>
                )
              })}
            </div>

            <div className='mt-3 grid grid-cols-2 gap-3 border-t border-white/10 pt-3'>
              <Link
                to='/my-enquiries'
                onClick={closeMenu}
                className='flex min-h-11 items-center justify-center rounded-full border border-white/20 px-4 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage'
              >
                My enquiries
              </Link>
              <Link
                to='/profile'
                onClick={closeMenu}
                className='flex min-h-11 items-center justify-center rounded-full bg-sage px-4 text-sm font-semibold text-primary transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage'
              >
                Profile
              </Link>
            </div>
          </nav>
        </div>
      )}
    </div>
  )
}

export default Header
