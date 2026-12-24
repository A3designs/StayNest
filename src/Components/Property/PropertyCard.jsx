
import { Link } from 'react-router-dom'
import { Bath, BedDouble, MapPin, Ruler, Star, } from 'lucide-react'
import WishlistButton from './WishlistButton'
import Badge from '../UI/Badge'
import { getAllProperty } from '../../service/allAPI'
import { useEffect, useState } from 'react'

function PropertyCard() {
    const [result,setResult]=useState([])
    const getProperty= async()=>{
        const response = await getAllProperty()
        setResult(response.data)
    }

    useEffect(()=>{
        getProperty()
    })
    return (
        <>
        {result.map((item)=>(<div className="group relative overflow-hidden rounded-xl border border-primary/10 bg-white shadow-sm transition hover:shadow-md">

            <Link
                to="/properties/1"
                aria-label="View Modern 2BHK Apartment"
                className="absolute inset-0 z-0 rounded-xl"
            />

            {/* Property Image */}
            <div className="pointer-events-none relative h-52 w-full overflow-hidden sm:h-56">

                <img
                    src={item.imageUrl}
                    alt="Modern 2BHK Apartment"
                    className="h-full w-full object-cover"
                />

                <Badge className="absolute left-4 top-4 shadow-sm">
                    {item.category}
                </Badge>

                <WishlistButton
                    propertyId="1"
                    propertyTitle="Modern 2BHK Apartment"
                />

            </div>

            {/* Property Details */}
            <div className="pointer-events-none relative p-4">

                <h3 className="truncate text-base font-bold text-primary">
                    {item.title}
                </h3>

                <p className="mt-2 flex items-center gap-1.5 text-sm text-primary/80">
                    <MapPin size={15} className="shrink-0 text-secondary" />
                    {item.locality}
                </p>

                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-3 text-sm text-primary/80">

                    <span className="inline-flex items-center gap-1.5">
                        <BedDouble size={16} className="text-secondary" />
                        {item.bedrooms}
                    </span>

                    <span className="inline-flex items-center gap-1.5">
                        <Bath size={16} className="text-secondary" />
                       {item.bathrooms}
                    </span>

                    <span className="inline-flex items-center gap-1.5">
                        <Ruler size={16} className="text-secondary" />
                        {item.areaSqft}
                    </span>

                </div>

                <p className="mt-4 text-xs leading-relaxed text-primary/80">
                    {item.agreementPeriod} months agreement, deposit ₹{item.deposit}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-primary/10 pt-4">

                    <p>
                        <span className="text-xl font-bold text-primary">
                            ₹{item.rent}
                        </span>
                        <span className="text-sm text-primary/80">
                            /month
                        </span>
                    </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-primary/10 pt-4">

                    <p className="inline-flex items-center gap-1.5 text-sm text-primary/80">
                        <Star size={15} className="fill-secondary text-secondary" />

                        <span className="font-semibold text-primary">
                            Amenities
                        </span>

                        <span className="font-semibold text-primary">{item.amenities.join(', ')}</span>
                    </p>

                </div>
                </div>

            </div>
        </div>))}
        </>
    )
}


export default PropertyCard
