import { useState } from 'react'
import { Building2, SquarePlus } from 'lucide-react'
import Badge from '../../Components/UI/Badge'
import Button from '../../Components/UI/Button'
import ConfirmationModal from '../../Components/UI/ConfirmationModal'
import EmptyState from '../../Components/UI/EmptyState'
import { panelClass } from '../../Components/UI/uiClasses'
import { formatINR, formatDate } from '../../utils/format'
import { dummyProperties } from '../../data/dummyProperties'

const categoryTabs = [
  { value: 'All', label: 'All properties' },
  { value: 'Apartment', label: 'Apartments' },
  { value: 'Villa', label: 'Villas' },
  { value: 'Room', label: 'Rooms' },
]

function ManageProperties() {
  // TODO(team): Load the owner's properties from JSON Server
  // (/properties) and delete via DELETE /properties/:id.
  const [properties, setProperties] = useState(dummyProperties)
  const [propertyToDelete, setPropertyToDelete] = useState(null)
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProperties =
    activeCategory === 'All'
      ? properties
      : properties.filter((property) => property.category === activeCategory)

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

      <div
        className='mt-6 flex flex-wrap gap-2'
        role='group'
        aria-label='Filter by property type'
      >
        {categoryTabs.map((tab) => {
          const isActive = activeCategory === tab.value
          const count =
            tab.value === 'All'
              ? properties.length
              : properties.filter((property) => property.category === tab.value)
                  .length
          return (
            <button
              key={tab.value}
              type='button'
              aria-pressed={isActive}
              onClick={() => setActiveCategory(tab.value)}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                isActive
                  ? 'bg-primary text-white'
                  : 'border border-primary/15 bg-white text-primary hover:bg-sage/30'
              }`}
            >
              {tab.label}
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                  isActive ? 'bg-sage text-primary' : 'bg-sage/40 text-primary'
                }`}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {properties.length === 0 ? (
        <div className='mt-8'>
          <EmptyState
            icon={Building2}
            title='No properties yet'
            text='Add your first apartment, villa or room so tenants can enquire about it.'
            actionLabel='Add property'
            actionTo='/owner/properties/new'
          />
        </div>
      ) : filteredProperties.length === 0 ? (
        <div className='mt-8'>
          <EmptyState
            icon={Building2}
            title={`No ${activeCategory.toLowerCase()} properties`}
            text='Try another property type, or add a new listing.'
            actionLabel='Clear filter'
            onActionClick={() => setActiveCategory('All')}
          />
        </div>
      ) : (
        <div className='mt-8 space-y-4'>
          {filteredProperties.map((property) => (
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
