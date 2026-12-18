import { useState } from 'react'
import { Building2, SquarePlus } from 'lucide-react'
import Badge from '../../Components/UI/Badge'
import Button from '../../Components/UI/Button'
import ConfirmationModal from '../../Components/UI/ConfirmationModal'
import EmptyState from '../../Components/UI/EmptyState'
import { panelClass } from '../../Components/UI/uiClasses'
import { formatINR, formatDate } from '../../utils/format'
import { dummyProperties } from '../../data/dummyProperties'

function ManageProperties() {
  // TODO(team): Load the owner's properties from JSON Server
  // (/properties) and delete via DELETE /properties/:id.
  const [properties, setProperties] = useState(dummyProperties)
  const [propertyToDelete, setPropertyToDelete] = useState(null)

  const handleConfirmDelete = () => {
    if (!propertyToDelete) return
    setProperties((previous) =>
      previous.filter((property) => property.id !== propertyToDelete.id),
    )
    setPropertyToDelete(null)
  }

  return (
    <div>
      <div className='flex flex-wrap items-end justify-between gap-4'>
        <div>
          <h1 className='page-title'>Manage properties</h1>
          <p className='mt-2 text-primary/80'>
            {properties.length} {properties.length === 1 ? 'listing' : 'listings'}{' '}
            published in Kochi.
          </p>
        </div>
        <Button href='/owner/properties/new'>
          <SquarePlus size={18} strokeWidth={2} absoluteStrokeWidth />
          Add property
        </Button>
      </div>

      {properties.length > 0 ? (
        <div className='mt-8 space-y-4'>
          {properties.map((property) => (
            <article
              key={property.id}
              className={`${panelClass} flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5`}
            >
              <img
                src={property.images[0]}
                alt={property.title}
                className='h-36 w-full shrink-0 rounded-xl object-cover outline outline-1 -outline-offset-1 outline-black/10 sm:h-24 sm:w-36'
              />
              <div className='min-w-0 flex-1'>
                <div className='flex flex-wrap items-center gap-2'>
                  <h2 className='font-bold text-primary'>{property.title}</h2>
                  <Badge variant='outline'>{property.category}</Badge>
                </div>
                <p className='mt-1 text-sm text-primary/80'>
                  {property.area}, {property.city}, {property.configuration}
                </p>
                <p className='mt-2 text-xs tabular-nums text-primary/80'>
                  {formatINR(property.rent)}/month, {property.agreementMonths}{' '}
                  {property.agreementMonths === 1 ? 'month' : 'months'} agreement,
                  deposit {formatINR(property.depositAmount)}, available from{' '}
                  {formatDate(property.availableFrom)}
                </p>
              </div>
              <div className='flex shrink-0 gap-2'>
                <Button
                  variant='outline'
                  href={`/owner/properties/${property.id}/edit`}
                >
                  Edit
                </Button>
                <Button
                  variant='outline'
                  onClick={() => setPropertyToDelete(property)}
                >
                  Delete
                </Button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className='mt-8'>
          <EmptyState
            icon={Building2}
            title='No properties yet'
            text='Add your first apartment, villa or room so tenants can enquire about it.'
            actionLabel='Add property'
            actionTo='/owner/properties/new'
          />
        </div>
      )}

      <ConfirmationModal
        isOpen={Boolean(propertyToDelete)}
        onClose={() => setPropertyToDelete(null)}
        onConfirm={handleConfirmDelete}
        title='Delete this listing?'
        message={
          propertyToDelete
            ? `"${propertyToDelete.title}" will be removed from search results. This cannot be undone.`
            : ''
        }
        confirmLabel='Delete listing'
        cancelLabel='Keep listing'
      />
    </div>
  )
}

export default ManageProperties
