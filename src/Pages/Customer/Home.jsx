import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, KeyRound, Search } from 'lucide-react'
import Hero from '../../Components/Home/Hero'
import PropertyCard from '../../Components/Property/PropertyCard'

// TODO: Replace with JSON Server fetch (backend by teammate) — GET /properties
const dummyProperties = [
  {
    id: 1,
    title: '3 BHK in Tata Tritvam, Marine Drive',
    category: 'Apartment',
    configuration: '3 BHK',
    city: 'Kochi',
    area: 'Marine Drive',
    rent: 75000,
    bedrooms: 3,
    bathrooms: 3,
    maxOccupants: 6,
    furnishing: 'Fully Furnished',
    areaSqft: 2188,
    availableFrom: '2026-12-20',
    agreementMonths: 11,
    depositAmount: 225000,
    rating: 4.7,
    reviewCount: 128,
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['WiFi', 'Pool', 'Gym', 'Clubhouse', 'Parking', 'Lift', 'Power Backup', 'Security'],
    description:
      'A premium 3 BHK apartment in Tata Tritvam, Marine Drive, facing the Queens Walkway and backwaters. Large living spaces and clubhouse amenities, minutes from MG Road and the Kochi Metro.',
  },
  {
    id: 2,
    title: '4 BHK Villa in Skyline Ranch II, Tripunithura',
    category: 'Villa',
    configuration: '4 BHK Villa',
    city: 'Kochi',
    area: 'Tripunithura',
    rent: 62000,
    bedrooms: 4,
    bathrooms: 4,
    maxOccupants: 8,
    furnishing: 'Fully Furnished',
    areaSqft: 3200,
    availableFrom: '2027-01-10',
    agreementMonths: 11,
    depositAmount: 124000,
    rating: 4.8,
    reviewCount: 86,
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['Garden', 'Clubhouse', 'Pool', 'Parking', 'WiFi', 'AC', 'Modular Kitchen', 'Security'],
    description:
      'A spacious garden bungalow in Skyline Ranch II, a gated community in Tripunithura with landscaped open spaces. Calm residential streets near the metro terminus, railway station and Sree Poornathrayeesa Temple.',
  },
  {
    id: 3,
    title: 'Single Room near Infopark, Kakkanad',
    category: 'Room',
    configuration: 'Single Room',
    city: 'Kochi',
    area: 'Kakkanad',
    rent: 7500,
    bedrooms: 1,
    bathrooms: 1,
    maxOccupants: 1,
    furnishing: 'Semi Furnished',
    areaSqft: 250,
    availableFrom: '2026-12-18',
    agreementMonths: 11,
    depositAmount: 7500,
    rating: 4.3,
    reviewCount: 19,
    images: [
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['WiFi', 'AC', 'Washing Machine', 'Workspace', 'Near Infopark'],
    description:
      'A neat single room in Kakkanad, a short walk from Infopark and SmartCity. Study desk and attached bathroom make it a practical base for IT professionals starting out in Kochi.',
  },
  {
    id: 4,
    title: '2 BHK in Purva Eternity, Kakkanad',
    category: 'Apartment',
    configuration: '2 BHK',
    city: 'Kochi',
    area: 'Kakkanad',
    rent: 20000,
    bedrooms: 2,
    bathrooms: 2,
    maxOccupants: 4,
    furnishing: 'Semi Furnished',
    areaSqft: 1150,
    availableFrom: '2027-01-01',
    agreementMonths: 11,
    depositAmount: 40000,
    rating: 4.6,
    reviewCount: 74,
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1556912167-f556f1f39fdf?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['WiFi', 'Parking', 'Gym', 'Pool', 'Lift', 'Clubhouse', 'Power Backup'],
    description:
      'A ready-to-move 2 BHK in Purva Eternity on Kakkanad-Pallikara Road, inside a large gated township near Infopark. Community pool, gym and clubhouse right downstairs.',
  },
  {
    id: 5,
    title: '4 BHK Villa in Atmosphere, Panangad',
    category: 'Villa',
    configuration: '4 BHK Villa',
    city: 'Kochi',
    area: 'Panangad',
    rent: 68000,
    bedrooms: 4,
    bathrooms: 4,
    maxOccupants: 8,
    furnishing: 'Fully Furnished',
    areaSqft: 3600,
    availableFrom: '2027-02-01',
    agreementMonths: 12,
    depositAmount: 136000,
    rating: 4.8,
    reviewCount: 57,
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['Garden', 'Parking', 'WiFi', 'AC', 'Modular Kitchen', 'Clubhouse', 'Security'],
    description:
      'A luxury 4 BHK villa in Atmosphere, Panangad, a gated Prime Meridian community near Lakeshore Hospital. Generous living spaces, landscaped greens and backwater-side calm.',
  },
  {
    id: 6,
    title: 'Twin-Sharing Room near Lulu Mall, Edappally',
    category: 'Room',
    configuration: 'Twin Sharing Room',
    city: 'Kochi',
    area: 'Edappally',
    rent: 9000,
    bedrooms: 1,
    bathrooms: 1,
    maxOccupants: 2,
    furnishing: 'Semi Furnished',
    areaSqft: 320,
    availableFrom: '2027-01-05',
    agreementMonths: 11,
    depositAmount: 9000,
    rating: 4.2,
    reviewCount: 31,
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['WiFi', 'AC', 'Washing Machine', 'Workspace', 'Near Metro'],
    description:
      'A tidy twin-sharing room in Edappally, close to Lulu Mall, the NH66 junction and Edappally metro station. Two work desks and everything in Kochi within easy reach.',
  },
  {
    id: 7,
    title: '2 BHK in ABAD Oasis, Edappally',
    category: 'Apartment',
    configuration: '2 BHK',
    city: 'Kochi',
    area: 'Edappally',
    rent: 26000,
    bedrooms: 2,
    bathrooms: 2,
    maxOccupants: 4,
    furnishing: 'Semi Furnished',
    areaSqft: 1280,
    availableFrom: '2026-12-18',
    agreementMonths: 11,
    depositAmount: 52000,
    rating: 4.5,
    reviewCount: 43,
    images: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['WiFi', 'Parking', 'Lift', 'Pool', 'Gym', 'Balcony', 'Power Backup'],
    description:
      'A 2 BHK in ABAD Oasis, Edappally, a short hop from Lulu Mall, the metro station and NH66. Bright rooms, a pool and gym in the complex, and hospitals and schools nearby.',
  },
  {
    id: 8,
    title: '3 BHK Villa in Moon Valley, Kakkanad',
    category: 'Villa',
    configuration: '3 BHK Villa',
    city: 'Kochi',
    area: 'Kakkanad',
    rent: 45000,
    bedrooms: 3,
    bathrooms: 3,
    maxOccupants: 6,
    furnishing: 'Fully Furnished',
    areaSqft: 2400,
    availableFrom: '2027-01-15',
    agreementMonths: 11,
    depositAmount: 90000,
    rating: 4.7,
    reviewCount: 38,
    images: [
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['Garden', 'Parking', 'WiFi', 'AC', 'Modular Kitchen', 'Clubhouse', 'Security'],
    description:
      'A new 3 BHK villa in Moon Valley, Kakkanad, about 1.5 km from Infopark. Gated community with shared green spaces — a calm family base without giving up the IT corridor.',
  },
  {
    id: 9,
    title: 'Private Room near Aluva Metro Station',
    category: 'Room',
    configuration: 'Private Room',
    city: 'Kochi',
    area: 'Aluva',
    rent: 6500,
    bedrooms: 1,
    bathrooms: 1,
    maxOccupants: 1,
    furnishing: 'Semi Furnished',
    areaSqft: 260,
    availableFrom: '2026-12-25',
    agreementMonths: 6,
    depositAmount: 6500,
    rating: 4.4,
    reviewCount: 24,
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1556912167-f556f1f39fdf?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['WiFi', 'AC', 'Washing Machine', 'Workspace', 'Near Metro'],
    description:
      'A quiet private room in Aluva, a short walk from the metro station with easy airport-road access. Good value for professionals or students who travel across Kochi daily.',
  },
]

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
          <Link
            to="/properties"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-white transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
          >
            View all homes
            <ArrowRight size={18} />
          </Link>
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
        <Link
          to="/properties"
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-sage px-6 text-sm font-semibold text-primary transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
        >
          Browse all homes
          <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  )
}

export default Home
