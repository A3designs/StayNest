import { ArrowRight, CalendarDays, KeyRound, Search } from 'lucide-react'
import Hero from '../../Components/Home/Hero'
import PropertyCard from '../../Components/Property/PropertyCard'
import Button from '../../Components/UI/Button'
import { dummyProperties } from '../../data/dummyProperties'

const steps = [
  {
    icon: Search,
    title: 'Discover your home',
    text: 'Search apartments, villas and rooms by city, type and move-in date, then compare rent, agreement period and deposit upfront.',
  },
  {
    icon: CalendarDays,
    title: 'Pick a move-in date',
    text: 'Every listing shows when it is available from, so you only enquire on homes that fit your timeline.',
  },
  {
    icon: KeyRound,
    title: 'Enquire and pay advance',
    text: 'Send an enquiry on the property page. Once the owner accepts, pay the advance to lock in your new home.',
  },
]

function Home() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <Hero />

      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-primary sm:text-3xl">
              Featured homes
            </h2>
            <p className="mt-2 text-primary/70">
              Apartments, villas and rooms picked for your next move.
            </p>
          </div>
          <Button href="/properties">
            View all homes
            <ArrowRight size={18} />
          </Button>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dummyProperties.slice(0, 6).map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-center text-2xl font-bold text-primary sm:text-3xl">
          How StayNest works
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.title}
              className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-sage/40 text-primary">
                <step.icon size={22} />
              </span>
              <h3 className="mt-4 text-lg font-bold text-primary">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-primary/70">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-[2.5rem] bg-secondary px-5 py-12 text-center text-white sm:px-10">
        <h2 className="text-2xl font-bold sm:text-3xl">Ready to find your next home?</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-white/80 sm:text-base">
          Browse every apartment, villa and room with rent, agreement period
          and deposit shown upfront. No hidden surprises.
        </p>
        <Button variant="sage" href="/properties" className="mt-6">
          Browse all homes
          <ArrowRight size={18} />
        </Button>
      </section>
    </main>
  )
}

export default Home
