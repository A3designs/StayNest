import { useEffect, useState } from 'react'
import { Heart } from 'lucide-react'
import PropertyCard from '../../Components/Property/PropertyCard'
import Button from '../../Components/UI/Button'
import ConfirmationModal from '../../Components/UI/ConfirmationModal'
import EmptyState from '../../Components/UI/EmptyState'
import { LOADING_DELAY_MS, SkeletonCard } from '../../Components/UI/Skeleton'
import { dummyProperties } from '../../data/dummyProperties'

function Wishlist() {
  // TODO(team): Load wishlist items from JSON Server (/wishlist)
  // instead of these demo properties.
  const [savedProperties, setSavedProperties] = useState(() =>
    dummyProperties.slice(0, 3),
  )
  const [isConfirmingClear, setIsConfirmingClear] = useState(false)

  // TODO(team): Replace this simulated delay with the JSON Server
  // fetch loading state (show SkeletonCards while fetching).
  const [isLoading, setIsLoading] = useState(true)
  useEffect(() => {
    const timer = window.setTimeout(
      () => setIsLoading(false),
      LOADING_DELAY_MS,
    )
    return () => window.clearTimeout(timer)
  }, [])

  const handleClearWishlist = () => {
    setSavedProperties([])
    setIsConfirmingClear(false)
  }

  return (
    <main className='mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8'>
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

      {isLoading ? (
        <div
          aria-busy='true'
          aria-label='Loading wishlist'
          className='mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3'
        >
          {[1, 2, 3].map((index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      ) : savedProperties.length > 0 ? (
        <div className='mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
          {savedProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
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
