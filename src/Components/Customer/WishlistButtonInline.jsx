import { useNavigate } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '../../store/store.js'
import { saveWishlist, selectSavedPropertyIds } from '../../store/wishlist.js'
import { selectCurrentUser } from '../../store/user.js'

function WishlistButtonInline({ propertyId, propertyTitle }) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const currentUser = useAppSelector(selectCurrentUser)
  const savedPropertyIds = useAppSelector(selectSavedPropertyIds)
  const isWishlisted = savedPropertyIds.some(
    (savedId) => String(savedId) === String(propertyId),
  )

  const handleClick = () => {
    if (!currentUser) {
      navigate('/login')
      return
    }
    const nextSavedIds = isWishlisted
      ? savedPropertyIds.filter(
          (savedId) => String(savedId) !== String(propertyId),
        )
      : [...savedPropertyIds, propertyId]
    saveWishlist(dispatch, currentUser, nextSavedIds)
  }

  return (
    <button
      type='button'
      onClick={handleClick}
      aria-pressed={isWishlisted}
      aria-label={isWishlisted ? `Remove ${propertyTitle} from wishlist` : `Save ${propertyTitle} to wishlist`}
      className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg border px-4 text-sm font-medium transition ${
        isWishlisted
          ? 'border-secondary bg-sage text-primary'
          : 'border-primary/15 bg-white text-primary/80 hover:bg-sage/40'
      }`}
    >
      <Heart size={18} className={isWishlisted ? 'fill-primary text-primary' : ''} />
      <span className="hidden sm:inline">{isWishlisted ? 'Saved' : 'Save'}</span>
    </button>
  )
}

export default WishlistButtonInline
