import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import logo from '../../assets/logo.png'

const navClass = ({ isActive }) =>
  `rounded-full px-4 py-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage ${
    isActive
      ? 'bg-white/10 font-semibold text-white'
      : 'font-medium text-white/70 hover:bg-white/10 hover:text-white'
  }`

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2 focus-visible:ring-offset-black'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <div className='sticky top-0 z-50 px-3 pt-3 sm:px-4'>
      <header className='mx-auto flex h-[76px] max-w-6xl items-center justify-between gap-3 rounded-full border border-white/10 bg-black px-4 shadow-xl sm:px-5'>
        <Link to='/' aria-label='StayNest home' onClick={closeMenu} className={`flex items-center rounded-full ${focusRing}`}>
          <img src={logo} alt='StayNest' width={1536} height={1024} className='h-14 w-auto sm:h-16' />
        </Link>

        <nav aria-label='Main navigation' className='hidden items-center gap-1 lg:flex'>
          <NavLink to='/properties' className={navClass}>
            Explore stays
          </NavLink>
          <NavLink to='/owner/properties/new' className={navClass}>
            List your property
          </NavLink>
        </nav>

        <div className='hidden items-center gap-2 lg:flex'>
          <Link
            to='/login'
            className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold text-white transition-colors hover:bg-white/10 ${focusRing}`}
          >
            Log in
          </Link>
          <Link
            to='/register'
            className={`inline-flex min-h-11 items-center rounded-full bg-sage px-5 text-sm font-semibold text-primary shadow-sm transition-colors hover:bg-white ${focusRing}`}
          >
            Sign up
          </Link>
        </div>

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
          className='mx-auto mt-2 max-w-6xl rounded-[2rem] border border-white/10 bg-black p-3 shadow-xl lg:hidden'
        >
          <nav aria-label='Mobile navigation' className='flex flex-col gap-1'>
            <Link
              to='/properties'
              onClick={closeMenu}
              className='flex min-h-11 items-center rounded-full px-4 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white'
            >
              Explore stays
            </Link>
            <Link
              to='/owner/properties/new'
              onClick={closeMenu}
              className='flex min-h-11 items-center rounded-full px-4 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white'
            >
              List your property
            </Link>
            <div className='mt-3 grid grid-cols-2 gap-3 border-t border-white/10 pt-3'>
              <Link
                to='/login'
                onClick={closeMenu}
                className='flex min-h-11 items-center justify-center rounded-full border border-white/20 px-4 text-sm font-semibold text-white transition-colors hover:bg-white/10'
              >
                Log in
              </Link>
              <Link
                to='/register'
                onClick={closeMenu}
                className='flex min-h-11 items-center justify-center rounded-full bg-sage px-4 text-sm font-semibold text-primary transition-colors hover:bg-white'
              >
                Sign up
              </Link>
            </div>
          </nav>
        </div>
      )}
    </div>
  )
}

export default Header
