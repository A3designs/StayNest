import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Heart, Menu, X } from 'lucide-react'
import { useAppSelector } from '../../store/store.js'
import { selectCurrentUser } from '../../store/user.js'
import { selectSavedPropertyIds } from '../../store/wishlist.js'
import { pageContainerClass } from './uiClasses'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()
  const currentUser = useAppSelector(selectCurrentUser)
  const savedPropertyIds = useAppSelector(selectSavedPropertyIds)

  useEffect(() => {
    if (!isMenuOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  const isHomeActive = location.pathname === '/'
  const isAllHomesActive = location.pathname.startsWith('/properties')
  const isWishlistActive = location.pathname === '/wishlist'

  const navClass = (isActive) =>
    `inline-flex min-h-11 items-center rounded-lg px-3 text-sm transition-colors ${
      isActive
        ? 'bg-sage font-semibold text-primary'
        : 'font-medium text-primary/75 hover:bg-sage/70 hover:text-primary'
    }`

  const accountLabel = currentUser ? 'Profile' : 'Login'
  const accountTo = currentUser ? '/profile' : '/login'
  const isAccountActive =
    location.pathname === '/profile' || location.pathname === '/login'

  return (
    <div className='sticky top-0 z-50 border-b border-primary/10 bg-white print:hidden'>
      <header className={`${pageContainerClass} flex min-h-16 items-center justify-between gap-3`}>
        <Link
          to='/'
          aria-label='StayNest home'
          onClick={closeMenu}
          className='text-lg font-bold tracking-tight text-primary'
        >
          Stay<span className='text-secondary'>Nest</span>
        </Link>

        <nav aria-label='Main navigation' className='hidden items-center gap-1 md:flex'>
          <Link to='/' aria-current={isHomeActive ? 'page' : undefined} className={navClass(isHomeActive)}>
            Home
          </Link>
          <Link to='/properties' aria-current={isAllHomesActive ? 'page' : undefined} className={navClass(isAllHomesActive)}>
            All homes
          </Link>
        </nav>

        <div className='flex items-center gap-2'>
          <Link
            to='/wishlist'
            aria-label='Wishlist'
            aria-current={isWishlistActive ? 'page' : undefined}
            className={`relative inline-flex size-11 items-center justify-center rounded-lg border border-primary/15 transition-colors ${
              isWishlistActive ? 'bg-sage text-primary' : 'bg-white text-primary/80 hover:bg-sage'
            }`}
          >
            <Heart size={20} className={savedPropertyIds.length > 0 ? 'fill-primary text-primary' : ''} />
            {savedPropertyIds.length > 0 && (
              <span className='absolute -right-1 -top-1 inline-flex min-w-5 items-center justify-center rounded-full bg-secondary px-1 text-[11px] font-semibold text-white'>
                {savedPropertyIds.length}
              </span>
            )}
          </Link>

          <Link
            to={accountTo}
            aria-current={isAccountActive ? 'page' : undefined}
            className={`hidden min-h-11 items-center rounded-lg px-4 text-sm font-semibold transition-colors sm:inline-flex ${
              isAccountActive
                ? 'bg-primary text-white'
                : 'border border-primary/15 bg-white text-primary hover:bg-sage'
            }`}
          >
            {accountLabel}
          </Link>

          <button
            type='button'
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls='mobile-navigation'
            onClick={() => setIsMenuOpen((open) => !open)}
            className='inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-white text-primary transition-colors hover:bg-sage md:hidden'
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {isMenuOpen && (
        <div id='mobile-navigation' className='border-t border-primary/10 bg-white px-4 py-3 md:hidden'>
          <nav aria-label='Mobile navigation' className='flex flex-col gap-1'>
            <Link to='/' onClick={closeMenu} aria-current={isHomeActive ? 'page' : undefined} className={navClass(isHomeActive)}>
              Home
            </Link>
            <Link to='/properties' onClick={closeMenu} aria-current={isAllHomesActive ? 'page' : undefined} className={navClass(isAllHomesActive)}>
              All homes
            </Link>
            <Link to={accountTo} onClick={closeMenu} aria-current={isAccountActive ? 'page' : undefined} className={navClass(isAccountActive)}>
              {accountLabel}
            </Link>
          </nav>
        </div>
      )}
    </div>
  )
}

export default Header
