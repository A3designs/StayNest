
import { Link } from 'react-router-dom'
import { Bath, BedDouble, MapPin, Ruler } from 'lucide-react'
import WishlistButton from './WishlistButton'
import Badge from '../UI/Badge'
import { useEffect, useMemo, useState } from 'react'
import Button from '../UI/Button'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProperty } from '../../Redux/Slice/propertySlice'

function PropertyCard({ loc, wishlistIds, property }) {
    const [location] = useState(() => {
        const user = JSON.parse(localStorage.getItem("logby"))
        return user.prefferedLocation || []
    })
    const dispatch = useDispatch()

    // fetch property details from propertySlice
    const { allProperty } = useSelector(state => state.propertyReducer)

    // filter user clicked in my preffered location
    const result = useMemo(() => {
        if (property) {
            return [property]
        }
        if (wishlistIds) {
            return allProperty.filter(item => wishlistIds.includes(item.id))
        }
        if (loc) {
            return allProperty.filter(item => location.includes(item.locality))
        }
        return allProperty
    }, [allProperty, location, loc, property, wishlistIds])

    useEffect(() => {
        if (!property) {
            dispatch(fetchProperty())
        }
    }, [dispatch, property])

    return (
        <>
            {result.map((item) => (<div key={item.id} className="group relative overflow-hidden rounded-xl border border-primary/10 bg-white shadow-sm transition hover:shadow-md">

                <Link
                    to={`/properties/${item.id}`}
                    aria-label={`View ${item.title}`}
                    className="absolute inset-0 z-0 rounded-xl"
                />

                {/* Property Image */}
                <div className="pointer-events-none relative h-52 w-full overflow-hidden sm:h-56">

                    <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="h-full w-full object-cover"
                    />

                    <Badge className="absolute left-4 top-4 shadow-sm">
                        {item.category}
                    </Badge>

                    <WishlistButton
                        propertyId={item.id}
                        propertyTitle={item.title}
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

                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-primary/10 pt-4">

                        <p className="flex items-baseline gap-1">
                            <span className="text-xl font-bold text-primary">
                                ₹{item.rent}
                            </span>
                            <span className="text-sm text-primary/80">
                                /month
                            </span>
                        </p>

                        <Button className="rounded px-4 py-2">
                            Details
                        </Button>

                    </div>
                </div>
            </div>))}
        </>
    )
}


export default PropertyCard
