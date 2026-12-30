
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Heart, House } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { getUserWishlist } from '../../service/allAPI'
import { setWishlist } from '../../Redux/Slice/wishlistSlice'

function Header() {
  const dispatch = useDispatch()
  const user = JSON.parse(localStorage.getItem('logby'))
  const userId = user.id
  const { wishlist } = useSelector((state) => state.wishlistReducer)
  const wishlistCount = wishlist.length
  const name = user?.name?.trim().split(/\s+/) .slice(0, 2) .map((word) => word[0].toUpperCase()).join("")

  useEffect(() => {
    getUserWishlist(userId).then((result) => {
      dispatch(setWishlist(result.data))
    })
  }, [dispatch, userId])
  
  return (
    <div className="sticky top-0 z-50 print:hidden sm:px-4 sm:pt-3">

      <header className="mx-auto flex min-h-17 max-w-7xl items-center justify-between gap-2 border-b border-sage/20 bg-primary px-3 shadow-sm sm:min-h-19 sm:gap-3 sm:rounded-md sm:border sm:px-5 sm:shadow-sm">

        {/* Logo */}
        <Link
          to="/"
          aria-label="StayNest home"
          className="flex shrink-0 items-center gap-2.5 rounded-md"
        >
          <span className="inline-flex size-11 items-center justify-center rounded-md bg-sage text-primary">
            <House size={22} />
          </span>

          <span className="leading-tight">
            <span className="block text-lg font-bold tracking-tight text-white">
              Stay<span className="text-sage">Nest</span>
            </span>

            <span className="hidden text-xs font-medium text-white/60 sm:block">
              Homes for rent in Kochi
            </span>
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-0.5 lg:flex xl:gap-1">

          <Link
            to="/"
            className="inline-flex min-h-11 items-center rounded-md bg-white/10 px-3 text-sm font-semibold text-white xl:px-4"
          >
            Home
          </Link>

          <Link
            to="/properties"
            className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white xl:px-4"
          >
            All homes
          </Link>

          <Link
            to="/properties?category=Apartment"
            className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white xl:px-4"
          >
            Apartments
          </Link>

          <Link
            to="/properties?category=Villa"
            className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white xl:px-4"
          >
            Villas
          </Link>

          <Link
            to="/properties?category=Room"
            className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white xl:px-4"
          >
            Rooms
          </Link>

        </nav>

        {/* Right Actions */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex">

          <Link
            to="/wishlist"
            aria-label={`Wishlist, ${wishlistCount} saved`}
            className="inline-flex size-11 items-center justify-center rounded-md text-white/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            <span className="relative inline-flex">
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute -right-2 -top-2 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-sage px-1 text-[10px] font-bold leading-none text-primary ring-2 ring-primary"
                >
                  {wishlistCount}
                </span>
              )}
            </span>
          </Link>

          <Link
            to={`/profile`}
            aria-label="Your profile"
            className="inline-flex size-11 items-center justify-center rounded-md bg-sage text-sm font-bold text-primary transition-colors hover:bg-white"
          >
           {name}
          </Link>

        </div>

        {/* Mobile Wishlist */}
        <Link
          to="/wishlist"
          aria-label={`Wishlist, ${wishlistCount} saved`}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-md text-white/80 hover:bg-white/10 hover:text-white lg:hidden"
        >
          <span className="relative inline-flex">
            <Heart size={20} />
            {wishlistCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute -right-2 -top-2 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-sage px-1 text-[10px] font-bold leading-none text-primary ring-2 ring-primary"
              >
                {wishlistCount}
              </span>
            )}
          </span>
        </Link>

      </header>
    </div>
  )
}

export default Header
