
import { ArrowRight, CalendarDays, KeyRound, Search } from 'lucide-react'
import Hero from '../../Components/Home/Hero'
import PropertyCard from '../../Components/Property/PropertyCard'
import Button from '../../Components/UI/Button'
import { useState } from 'react'

function Home() {
    const [loc, setLoc] = useState(false)
    const preffered = () => {
        setLoc(true)
    }
    const unpreffered = () => {
        setLoc(false)
    }
    return (
        <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
            <Hero />

            {/* Featured Homes */}
            <section className="mt-14">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h2 className="section-title">Featured homes</h2>
                        <p className="mt-2 text-primary/80">
                            Apartments, villas and rooms in Kochi, with rent and deposit upfront. <br />

                        </p>
                    </div>

                    {loc ?
                        <Button type='submit' onClick={unpreffered}>
                            Show All Properties
                        </Button> : <Button type='submit' onClick={preffered}>
                            In My Preferred Location
                        </Button>}
                </div>

                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    <PropertyCard loc={loc} />
                </div>
            </section>

            {/* How StayNest Works */}
            <section className="mt-16">
                <h2 className="section-title text-center">
                    How StayNest works
                </h2>

                <div className="mt-8 grid gap-8 md:grid-cols-3">

                    <article className="border-t-2 border-sage pt-4">
                        <Search size={22} className="text-secondary" />
                        <h3 className="mt-3 text-lg font-bold text-primary">
                            Discover your home
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-primary/80">
                            Search apartments, villas and rooms by locality, type and move-in date,
                            then compare rent, agreement period and deposit upfront.
                        </p>
                    </article>

                    <article className="border-t-2 border-sage pt-4">
                        <CalendarDays size={22} className="text-secondary" />
                        <h3 className="mt-3 text-lg font-bold text-primary">
                            Pick a move-in date
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-primary/80">
                            Every listing shows the date it becomes available, so you enquire
                            only on homes that fit your move-in date.
                        </p>
                    </article>

                    <article className="border-t-2 border-sage pt-4">
                        <KeyRound size={22} className="text-secondary" />
                        <h3 className="mt-3 text-lg font-bold text-primary">
                            Enquire and pay advance
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-primary/80">
                            Send an enquiry on the property page. Once the owner accepts,
                            pay the advance to lock in your new home.
                        </p>
                    </article>

                </div>
            </section>

            {/* Bottom CTA */}
            <section className="mt-16 rounded-lg bg-secondary px-5 py-10 text-center text-white sm:px-10">
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    Find your next home in Kochi
                </h2>

                <p className="mx-auto mt-3 max-w-xl text-sm text-white/80 sm:text-base">
                    Browse every apartment, villa and room with rent, agreement period
                    and deposit shown upfront, before you enquire.
                </p>

                <Button variant="sage" href="/properties" className="mt-6">
                    Browse all homes
                    <ArrowRight size={18} strokeWidth={2} absoluteStrokeWidth />
                </Button>
            </section>
        </main>
    )
}

export default Home
