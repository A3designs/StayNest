
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bath, BedDouble, MapPin, Ruler } from 'lucide-react'

import Badge from '../../Components/UI/Badge'
import StatusBadge from '../../Components/UI/StatusBadge'
import { panelClass } from '../../Components/UI/uiClasses'
import { getProperty } from '../../service/allAPI'
import WishlistButton from '../../Components/Property/WishlistButton'

function OwnerDashboard() {

    const id = JSON.parse(localStorage.getItem('logby'))?.id

    const [property, setProperty] = useState([])

    const propertyDetail = async () => {
        const result = await getProperty(id)

        if (result.status === 200) {
            setProperty(result.data)
        }
    }

    useEffect(() => {
        propertyDetail()
    }, [])

    return (
        <div className='space-y-8'>

            {/* Page Heading */}
            <div>
                <h1 className='page-title'>Owner dashboard</h1>
                <p className='mt-2 text-primary/80'>
                    Your listings and tenant enquiries in Kochi.
                </p>
            </div>

            {/* Property List */}
            <div className='mt-8 space-y-4'>

                <h2 className='text-lg font-bold text-primary'>
                    Your properties
                </h2>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                    {property.map((item) => (

                        <div
                            key={item.id}
                            className="group relative overflow-hidden rounded-lg border border-primary/10 bg-white shadow-sm transition hover:shadow-md"
                        >

                            <Link
                                
                                aria-label={`View ${item.title}`}
                                className="absolute inset-0 z-0 rounded-lg"
                            />

                            {/* Image */}
                            <div className="pointer-events-none relative h-52 w-full overflow-hidden">

                                <img
                                    src={item.imageUrl}
                                    alt={item.title}
                                    className="h-full w-full object-cover"
                                />

                                <Badge className="absolute left-4 top-4 shadow-sm">
                                    {item.category}
                                </Badge>

                                

                            </div>

                            {/* Details */}
                            <div className="pointer-events-none relative p-4 sm:p-5">

                                <h3 className="text-base font-bold text-primary">
                                    {item.title}
                                </h3>

                                <p className="mt-1 flex items-center gap-1.5 text-sm text-primary/80">
                                    <MapPin size={15} className="text-secondary" />
                                    {item.locality}
                                </p>

                                <div className="mt-3 flex flex-wrap gap-4 text-sm text-primary/80">

                                    <span className="flex items-center gap-1.5">
                                        <BedDouble size={16} className="text-secondary" />
                                        {item.bedrooms} beds
                                    </span>

                                    <span className="flex items-center gap-1.5">
                                        <Bath size={16} className="text-secondary" />
                                        {item.bathrooms} baths
                                    </span>

                                    <span className="flex items-center gap-1.5">
                                        <Ruler size={16} className="text-secondary" />
                                        {item.areaSqft} sq.ft
                                    </span>

                                </div>

                                <p className="mt-3 text-xs text-primary/80">
                                    {item.agreementPeriod} months agreement,
                                    deposit ₹{item.deposit}, ready to move
                                </p>

                                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-primary/10 pt-3">

                                    <p>
                                        <span className="text-xl font-bold text-primary">
                                            ₹{item.rent}
                                        </span>

                                        <span className="text-sm text-primary/80">
                                            /month
                                        </span>
                                    </p>

                                    <p className="text-sm text-primary/80">
                                        <span className="font-semibold ">Amenities:</span>
                                        <span className="font-semibold ">{' '}{item.amenities?.join(', ')}</span>
                                    </p>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>
            </div>

            {/* Recent Enquiries */}
            <section className={`${panelClass} p-5 sm:p-6`}>

                <div className='flex items-center justify-between gap-3'>

                    <h2 className='text-lg font-bold text-primary'>
                        Recent enquiries
                    </h2>

                    <Link
                        to='/owner/enquiries'
                        className='text-sm font-semibold text-secondary underline-offset-4 hover:underline'
                    >
                        View all enquiries
                    </Link>

                </div>

                <div className='mt-3 divide-y divide-primary/10'>

                    <Link
                        to='/owner/enquiries/1'
                        className='group flex items-center gap-4 rounded-lg py-3 transition hover:bg-sage/20'
                    >
                        <div className='min-w-0 flex-1'>
                            <p className='truncate font-semibold text-primary'>
                                Modern 2BHK Apartment
                            </p>
                            <p className='text-sm text-primary/80'>
                                Rahul, move-in 25 Dec 2026
                            </p>
                        </div>
                        <StatusBadge status='pending' />
                    </Link>

                    <Link
                        to='/owner/enquiries/2'
                        className='group flex items-center gap-4 rounded-lg py-3 transition hover:bg-sage/20'
                    >
                        <div className='min-w-0 flex-1'>
                            <p className='truncate font-semibold text-primary'>
                                Luxury Independent Villa
                            </p>
                            <p className='text-sm text-primary/80'>
                                Arun, move-in 28 Dec 2026
                            </p>
                        </div>
                        <StatusBadge status='advance_paid' />
                    </Link>

                    <Link
                        to='/owner/enquiries/3'
                        className='group flex items-center gap-4 rounded-lg py-3 transition hover:bg-sage/20'
                    >
                        <div className='min-w-0 flex-1'>
                            <p className='truncate font-semibold text-primary'>
                                Furnished Single Room
                            </p>
                            <p className='text-sm text-primary/80'>
                                Anjali, move-in 30 Dec 2026
                            </p>
                        </div>
                        <StatusBadge status='approved' />
                    </Link>

                </div>

            </section>

        </div>
    )
}

export default OwnerDashboard
