import { Heart } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import {
  deleteWishlistItem,
  saveWishlistItem,
} from '../../service/allAPI'
import {
  addWishlistItem,
  removeWishlistItem,
} from '../../Redux/Slice/wishlistSlice'

function WishlistButton({ propertyId, propertyTitle }) {
  const dispatch = useDispatch()
  const userId = JSON.parse(localStorage.getItem('logby')).id
  const { wishlist } = useSelector((state) => state.wishlistReducer)

  const savedItem = wishlist.find(
    (item) => item.propertyId === propertyId,
  )
  const isWishlisted = Boolean(savedItem)

  const handleClick = async (event) => {
    event.preventDefault()
    event.stopPropagation()

    if (savedItem) {
      await deleteWishlistItem(savedItem.id)
      dispatch(removeWishlistItem(savedItem.id))
    } else {
      const result = await saveWishlistItem({ userId, propertyId })
      dispatch(addWishlistItem(result.data))
    }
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
      className={`pointer-events-auto absolute right-4 top-4 z-10 inline-flex size-11 items-center justify-center rounded-md shadow-md transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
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
