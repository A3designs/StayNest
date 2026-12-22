
import { Building2, SquarePlus } from 'lucide-react'
import Badge from '../../Components/UI/Badge'
import Button from '../../Components/UI/Button'
import { panelClass } from '../../Components/UI/uiClasses'
import { formatINR, formatDate } from '../../utils/format'
import { getProperty } from '../../service/allAPI'
import { useState } from 'react'
import { useEffect } from 'react'

function ManageProperties() {
    const id = JSON.parse(localStorage.getItem('logby'))?.id
    const [property,setProperty]=useState([])
    const propertyDetail= async ()=>{
        const result = await getProperty(id)
        if(result.status === 200){
            setProperty(result.data)
            
        }
    }

    useEffect(()=>{
        propertyDetail()
    },[])
  return (
    <div>
      {/* Header */}
      <div className='flex flex-wrap items-end justify-between gap-4'>
        <div>
          <h1 className='page-title'>Manage properties</h1>
          <p className='mt-2 text-primary/80'>
            4 listings published in Kochi.
          </p>
        </div>

        <Button href='/owner/properties/new'>
          <SquarePlus size={18} strokeWidth={2} absoluteStrokeWidth />
          Add property
        </Button>
      </div>

      {/* Category Filters */}
      <div
        className='mt-6 flex flex-wrap gap-2'
        role='group'
        aria-label='Filter by property type'
      >
        <button
          type='button'
          className='inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-white'
        >
          All properties
          <span className='rounded-md bg-sage px-2 py-0.5 text-xs font-bold text-primary'>
            4
          </span>
        </button>

        <button
          type='button'
          className='inline-flex min-h-11 items-center gap-2 rounded-md border border-primary/15 bg-white px-5 text-sm font-semibold text-primary hover:bg-sage/30'
        >
          Apartments
          <span className='rounded-md bg-sage/40 px-2 py-0.5 text-xs font-bold text-primary'>
            2
          </span>
        </button>

        <button
          type='button'
          className='inline-flex min-h-11 items-center gap-2 rounded-md border border-primary/15 bg-white px-5 text-sm font-semibold text-primary hover:bg-sage/30'
        >
          Villas
          <span className='rounded-md bg-sage/40 px-2 py-0.5 text-xs font-bold text-primary'>
            1
          </span>
        </button>

        <button
          type='button'
          className='inline-flex min-h-11 items-center gap-2 rounded-md border border-primary/15 bg-white px-5 text-sm font-semibold text-primary hover:bg-sage/30'
        >
          Rooms
          <span className='rounded-md bg-sage/40 px-2 py-0.5 text-xs font-bold text-primary'>
            1
          </span>
        </button>
      </div>

      {/* Property List */}
      <div className='mt-8 space-y-4'>

        {/* Property 1 */}
        {property?.map((item)=>(<article className={`${panelClass} flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5`}>
          <img
            src={item.imageUrl}
            alt='Modern apartment'
            className='h-36 w-full shrink-0 rounded-lg object-cover outline -outline-offset-1 outline-black/10 sm:h-24 sm:w-36'
          />

          <div className='min-w-0 flex-1'>
            <div className='flex flex-wrap items-center gap-2'>
              <h2 className='font-bold text-primary'>
                {item.title}
              </h2>
              <Badge variant='outline'>{item.category}</Badge>
            </div>

            <p className='mt-1 text-sm text-primary/80'>
              {item.configuration}
            </p>

            <p className='mt-2 text-xs tabular-nums text-primary/80'>
              ₹{item.rent}/month, {item.agreementPeriod} months agreement, deposit ₹{item.deposit},
              available from {item.availableFrom}
            </p>
          </div>

          <div className='flex shrink-0 gap-2'>
            <Button variant='outline' href='/owner/properties/1/edit'>
              Edit
            </Button>
            <Button variant='outline'>
              Delete
            </Button>
          </div>
        </article>))}

        

      </div>
    </div>
  )
}

export default ManageProperties
