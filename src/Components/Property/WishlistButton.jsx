import { useState } from 'react'
import { Heart } from 'lucide-react'

function WishlistButton({ propertyTitle }) {
  const [isWishlisted, setIsWishlisted] = useState(false)

  const handleClick = (event) => {
    event.preventDefault()
    event.stopPropagation()
    // TODO(team): Connect this toggle to the wishlist store / JSON Server.
    setIsWishlisted((previous) => !previous)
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
      className={`pointer-events-auto absolute right-4 top-16 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full shadow-md transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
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
