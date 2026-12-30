import { useState } from 'react'
import { Heart } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import PropertyCard from '../../Components/Property/PropertyCard'
import Button from '../../Components/UI/Button'
import ConfirmationModal from '../../Components/UI/ConfirmationModal'
import EmptyState from '../../Components/UI/EmptyState'
import { deleteWishlistItem } from '../../service/allAPI'
import { removeWishlistItem } from '../../Redux/Slice/wishlistSlice'

function Wishlist() {
  const dispatch = useDispatch()
  const [isConfirmingClear, setIsConfirmingClear] = useState(false)
  const { wishlist } = useSelector((state) => state.wishlistReducer)

  const handleClearWishlist = async () => {
    for (const item of wishlist) {
      await deleteWishlistItem(item.id)
      dispatch(removeWishlistItem(item.id))
    }

    setIsConfirmingClear(false)
  }

  return (
    <main className='mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8'>
      <div className='flex flex-wrap items-end justify-between gap-4'>
        <div>
          <h1 className='page-title'>Wishlist</h1>
          <p className='mt-2 text-primary/80'>
            {wishlist.length}{' '}
            {wishlist.length === 1 ? 'home' : 'homes'} you saved while
            browsing Kochi listings.
          </p>
        </div>
        {wishlist.length > 0 && (
          <Button
            variant='outline'
            onClick={() => setIsConfirmingClear(true)}
          >
            Clear wishlist
          </Button>
        )}
      </div>

      {wishlist.length > 0 ? (
        <div className='mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
          <PropertyCard
            wishlistIds={wishlist.map((item) => item.propertyId)}
          />
        </div>
      ) : (
        <div className='mt-8'>
          <EmptyState
            icon={Heart}
            title='No homes saved yet'
            text='Tap the heart on any apartment, villa or room to keep it here for later comparing.'
            actionLabel='Browse homes'
            actionTo='/properties'
          />
        </div>
      )}

      <ConfirmationModal
        isOpen={isConfirmingClear}
        onClose={() => setIsConfirmingClear(false)}
        onConfirm={handleClearWishlist}
        title='Clear wishlist?'
        message='All saved homes will be removed from your wishlist. This cannot be undone.'
        confirmLabel='Clear wishlist'
        cancelLabel='Keep wishlist'
      />
    </main>
  )
}

export default Wishlist
