import { useState } from 'react'
import PropertyCard from '../../Components/Customer/PropertyCard'
import Button from '../../Components/Common/Button'
import ConfirmationModal from '../../Components/Common/ConfirmationModal'
import EmptyState from '../../Components/Common/EmptyState'
import { pageContainerClass } from '../../Components/Common/uiClasses'
import { useAppDispatch, useAppSelector } from '../../store/store.js'
import { saveWishlist, selectWishlistedProperties } from '../../store/wishlist.js'
import { selectCurrentUser } from '../../store/user.js'

function Wishlist() {
  const dispatch = useAppDispatch()
  const currentUser = useAppSelector(selectCurrentUser)
  const savedProperties = useAppSelector(selectWishlistedProperties)
  const [isConfirmingClear, setIsConfirmingClear] = useState(false)

  const handleClearWishlist = () => {
    saveWishlist(dispatch, currentUser, [])
    setIsConfirmingClear(false)
  }

  return (
    <main className={`${pageContainerClass} py-8 sm:py-10`}>
      <div className='flex flex-wrap items-end justify-between gap-4'>
        <div>
          <h1 className='page-title'>Wishlist</h1>
          <p className='mt-2 text-primary/80'>
            {savedProperties.length}{' '}
            {savedProperties.length === 1 ? 'home' : 'homes'} you saved while
            browsing Kochi listings.
          </p>
        </div>
        {savedProperties.length > 0 && (
          <Button
            variant='outline'
            onClick={() => setIsConfirmingClear(true)}
          >
            Clear wishlist
          </Button>
        )}
      </div>

      {savedProperties.length > 0 ? (
        <div className='mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
          {savedProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <div className='mt-8'>
          <EmptyState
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
