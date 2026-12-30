
import { Link } from 'react-router-dom'
import { CalendarDays, MapPin, Search, Tag } from 'lucide-react'
import { inputClass, labelClass } from '../UI/FormField'
import { getToday } from '../../utils/format'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { filterAmount, filterProperty, searchCategory, searchProperty, showAllProperty, } from '../../Redux/Slice/propertySlice'
import { BiRupee } from 'react-icons/bi'


const today = getToday()

const heroInputClass = `${inputClass} pl-11`

function Hero() {

    const [selectedCity, setSelectedCity] = useState('')
    const [cities, setCities] = useState([])

    const dispatch = useDispatch()

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('logby') || '{}')
        setCities(user?.prefferedLocation || [])
    }, [])

    const handleCityClick = (e, city) => {
        e.preventDefault()
        setSelectedCity(city)
        dispatch(filterProperty(city))
    }

    const handleShowAll = () => {
        setSelectedCity('')
        dispatch(showAllProperty())
    }

    const handleRefresh = () => {
        setSearchForm({
            location: '',
            propertyType: '',
            rentAmount: ''
        })

        setSelectedCity('')
        dispatch(showAllProperty())
    }

    return (
        <section className="relative overflow-hidden rounded-[2.5rem] bg-primary px-5 py-10 text-white shadow-sm sm:px-10 sm:py-14">

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-md bg-sage/10"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-16 size-64 rounded-md bg-sage/10"
            />

            <div className="relative mx-auto max-w-3xl text-center">

                <h1 className="text-3xl font-bold leading-tight tracking-tight text-balance sm:text-5xl">
                    Find apartments, villas and rooms in Kochi
                </h1>

                <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
                    Browse homes by locality, property type and move-in date. Enquire
                    on a home you like and pay an advance to lock it in.
                </p>

            </div>

            <div className="relative mx-auto mt-10 grid max-w-4xl gap-3 rounded-lg bg-white p-4 shadow-sm md:grid-cols-[1.4fr_1fr_1fr_auto] md:items-end">

                <div>
                    <label className={labelClass}>
                        Location
                    </label>

                    <div className="relative">
                        <MapPin
                            size={18}
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary"
                        />

                        <input
                            type="text"
                            placeholder="City or area"
                            onChange={e => dispatch(searchProperty(e.target.value.toLowerCase()))}
                            className={heroInputClass}
                        />
                    </div>
                </div>

                <div>
                    <label className={labelClass}>
                        Property type
                    </label>

                    <div className="relative">
                        <Tag
                            size={18}
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary"
                        />

                        <select className={heroInputClass} onChange={e => dispatch(searchCategory(e.target.value.toLowerCase()))} >
                            <option disabled>Any type</option>
                            <option>Apartment</option>
                            <option>Villa</option>
                            <option>Room</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className={labelClass}>
                        Rent Amount {">"}
                    </label>

                    <div className="relative">
                        <BiRupee
                            size={18}
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary"
                        />

                        <input
                            type="number"
                            placeholder="Amount"
                            onChange={e => dispatch(filterAmount(e.target.value.toLowerCase()))}
                            className={heroInputClass}
                        />
                    </div>
                </div>
                <button onClick={handleRefresh}>
                    Refresh
                </button>


            </div>

            <div className="relative mt-6 flex flex-wrap items-center justify-center gap-2 text-sm text-white/70">

                <span>Popular:</span>

                {cities.map((city) => (
                    <Link
                        key={city}
                        to="#"
                        onClick={(e) => handleCityClick(e, city)}
                        className={`inline-flex min-h-11 items-center rounded-md border px-4 font-medium transition ${selectedCity === city
                            ? 'border-sage bg-sage text-primary'
                            : 'border-white/20 text-white hover:bg-white/10'
                            }`}
                    >
                        {city}
                    </Link>
                ))}

                <button
                    type="button"
                    onClick={handleShowAll}
                    className={`inline-flex min-h-11 items-center rounded-md border px-4 font-medium transition ${selectedCity === ''
                        ? 'border-sage bg-sage text-primary'
                        : 'border-white/20 text-white hover:bg-white/10'
                        }`}
                >
                    Show All
                </button>

            </div>

        </section>
    )
}

export default Hero
