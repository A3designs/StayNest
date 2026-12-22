import Hero from '../../Components/Customer/Hero'
import PropertyCard from '../../Components/Customer/PropertyCard'
import Button from '../../Components/Common/Button'
import EmptyState from '../../Components/Common/EmptyState'
import { pageContainerClass } from '../../Components/Common/uiClasses'
import { useAppSelector } from '../../store/store.js'
import { selectAllProperties } from '../../store/properties.js'

function Home() {
  const properties = useAppSelector(selectAllProperties)

  return (
    <>
      <Hero />

      <main className={`${pageContainerClass} py-8 sm:py-10`}>
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="section-title">Featured homes</h2>
              <p className="mt-2 text-primary/70">
                Homes in Kochi with rent and deposit shown clearly.
              </p>
            </div>
            <Button href="/properties">View all homes</Button>
          </div>

          {properties.length > 0 ? (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {properties.slice(0, 6).map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="mt-6">
              <EmptyState
                title="No homes listed yet"
                text="Properties will appear here once they are added."
                actionLabel="Browse all homes"
                actionTo="/properties"
              />
            </div>
          )}
        </section>
      </main>
    </>
  )
}

export default Home
