import { ArrowRight, Building2, CalendarDays, KeyRound, Search } from 'lucide-react'
import Hero from '../../Components/Home/Hero'
import PropertyCard from '../../Components/Property/PropertyCard'
import Button from '../../Components/UI/Button'
import EmptyState from '../../Components/UI/EmptyState'
import { useAppSelector } from '../../store/store'
import { selectAllProperties } from '../../store/properties'

const steps = [
  {
    icon: Search,
    title: 'Discover your home',
    text: 'Search apartments, villas and rooms by locality, type and move-in date, then compare rent, agreement period and deposit upfront.',
  },
  {
    icon: CalendarDays,
    title: 'Pick a move-in date',
    text: 'Every listing shows the date it becomes available, so you enquire only on homes that fit your move-in date.',
  },
  {
    icon: KeyRound,
    title: 'Enquire and pay advance',
    text: 'Send an enquiry on the property page. Once the owner accepts, pay the advance to lock in your new home.',
  },
]

function Home() {
  const properties = useAppSelector(selectAllProperties)

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <Hero />

      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="section-title">
              Featured homes
            </h2>
            <p className="mt-2 text-primary/80">
              Apartments, villas and rooms in Kochi, with rent and deposit upfront.
            </p>
          </div>
          <Button href="/properties">
            View all homes
            <ArrowRight size={18} strokeWidth={2} absoluteStrokeWidth />
          </Button>
        </div>

        {properties.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {properties.slice(0, 6).map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="mt-8">
            <EmptyState
              icon={Building2}
              title="No homes listed yet"
              text="Nothing has been published in Kochi yet. Add the first property from the owner dashboard to see the full StayNest flow."
              actionLabel="Add the first property"
              actionTo="/owner/properties/new"
            />
          </div>
        )}
      </section>

      <section className="mt-16">
        <h2 className="section-title text-center">
          How StayNest works
        </h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <article key={step.title} className="border-t-2 border-sage pt-4">
              <step.icon size={22} className="text-secondary" />
              <h3 className="mt-3 text-lg font-bold text-primary">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-primary/80">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-4xl bg-secondary px-5 py-10 text-center text-white sm:px-10">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Find your next home in Kochi</h2>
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
