import { useNavigate } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '../../store/store'
import { saveWishlist, selectSavedPropertyIds } from '../../store/wishlist'
import { selectCurrentUser } from '../../store/user'

function WishlistButton({ propertyId, propertyTitle }) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const currentUser = useAppSelector(selectCurrentUser)
  const savedPropertyIds = useAppSelector(selectSavedPropertyIds)
  const isWishlisted = savedPropertyIds.includes(propertyId)

  const handleClick = (event) => {
    event.preventDefault()
    event.stopPropagation()
    if (!currentUser) {
      navigate('/login')
      return
    }
    const nextSavedIds = isWishlisted
      ? savedPropertyIds.filter((savedId) => savedId !== propertyId)
      : [...savedPropertyIds, propertyId]

    saveWishlist(dispatch, currentUser, nextSavedIds)
  }

  return (
    <button
      type='button'
      onClick={handleClick}
      aria-pressed={isWishlisted}
      aria-label={
        isWishlisted
          ? `Remove ${propertyTitle} from wishlist`
          : `Save ${propertyTitle} to wishlist`
      }
      className={`pointer-events-auto absolute right-4 top-4 z-10 inline-flex size-11 items-center justify-center rounded-full shadow-md transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
        isWishlisted
          ? 'bg-sage text-primary'
          : 'bg-white/95 text-primary/80 hover:bg-sage/40'
      }`}
    >
      <Heart
        size={20}
        className={isWishlisted ? 'fill-primary text-primary' : 'fill-none'}
      />
    </button>
  )
}

export default WishlistButton
