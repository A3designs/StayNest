import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, KeyRound, Search } from 'lucide-react'
import Hero from '../../Components/Home/Hero'
import PropertyCard from '../../Components/Property/PropertyCard'

// TODO: Replace with JSON Server fetch (backend by teammate) — GET /properties
const dummyProperties = [
  {
    id: 1,
    title: 'Sunny 2 BHK near HSR Layout',
    category: 'Apartment',
    configuration: '2 BHK',
    city: 'Bengaluru',
    area: 'HSR Layout',
    rent: 18000,
    bedrooms: 2,
    bathrooms: 2,
    maxOccupants: 4,
    furnishing: 'Semi Furnished',
    areaSqft: 1050,
    availableFrom: '2026-12-20',
    agreementMonths: 11,
    depositAmount: 36000,
    rating: 4.6,
    reviewCount: 38,
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1556912167-f556f1f39fdf?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['WiFi', 'Parking', 'Lift', 'Power Backup', 'Gym', 'Balcony'],
    description:
      'A bright 2 BHK apartment a short walk from HSR Layout cafes and offices. Large living room, modular kitchen and a sunny balcony make it easy to settle in quickly.',
  },
  {
    id: 2,
    title: 'Assagao Paradise 3 BHK Villa with Pool',
    category: 'Villa',
    configuration: '3 BHK Villa',
    city: 'Goa',
    area: 'Assagao',
    rent: 45000,
    bedrooms: 3,
    bathrooms: 3,
    maxOccupants: 6,
    furnishing: 'Fully Furnished',
    areaSqft: 2200,
    availableFrom: '2027-01-10',
    agreementMonths: 11,
    depositAmount: 90000,
    rating: 4.9,
    reviewCount: 64,
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['Private Pool', 'WiFi', 'Parking', 'Garden', 'AC', 'Modular Kitchen'],
    description:
      'A fully furnished villa with a private pool and shaded garden in quiet Assagao. Spacious bedrooms, an open-plan living area and fast WiFi make it ideal for a longer stay.',
  },
  {
    id: 3,
    title: 'Single Room in Koramangala',
    category: 'Room',
    configuration: 'Single Room',
    city: 'Bengaluru',
    area: 'Koramangala',
    rent: 7000,
    bedrooms: 1,
    bathrooms: 1,
    maxOccupants: 1,
    furnishing: 'Semi Furnished',
    areaSqft: 250,
    availableFrom: '2026-12-18',
    agreementMonths: 6,
    depositAmount: 7000,
    rating: 4.3,
    reviewCount: 19,
    images: [
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['WiFi', 'AC', 'Washing Machine', 'Housekeeping', 'Workspace'],
    description:
      'A neat single room with a study desk and attached bathroom, minutes from Koramangala offices and eateries. A practical choice for a working professional moving to the city.',
  },
  {
    id: 4,
    title: 'Modern 3 BHK in Whitefield',
    category: 'Apartment',
    configuration: '3 BHK',
    city: 'Bengaluru',
    area: 'Whitefield',
    rent: 28000,
    bedrooms: 3,
    bathrooms: 3,
    maxOccupants: 6,
    furnishing: 'Fully Furnished',
    areaSqft: 1480,
    availableFrom: '2027-01-01',
    agreementMonths: 11,
    depositAmount: 56000,
    rating: 4.8,
    reviewCount: 52,
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['WiFi', 'Parking', 'Gym', 'Pool', 'Lift', 'Clubhouse'],
    description:
      'A modern 3 BHK in a gated Whitefield community with a clubhouse, pool and gym. Fully furnished with three bathrooms, it suits families who want low-maintenance city living.',
  },
  {
    id: 5,
    title: 'Jubilee Hills 4 BHK Luxury Villa',
    category: 'Villa',
    configuration: '4 BHK Villa',
    city: 'Hyderabad',
    area: 'Jubilee Hills',
    rent: 65000,
    bedrooms: 4,
    bathrooms: 4,
    maxOccupants: 8,
    furnishing: 'Fully Furnished',
    areaSqft: 3400,
    availableFrom: '2027-02-01',
    agreementMonths: 12,
    depositAmount: 130000,
    rating: 4.7,
    reviewCount: 41,
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['Private Pool', 'Gym', 'Garden', 'Parking', 'WiFi', 'Modular Kitchen'],
    description:
      'A premium 4 BHK villa in Jubilee Hills with landscaped outdoor space and generous living areas on every floor. Furnished throughout, ready for a family to move in.',
  },
  {
    id: 6,
    title: 'Twin-Sharing Room in Hinjewadi',
    category: 'Room',
    configuration: 'Twin Sharing Room',
    city: 'Pune',
    area: 'Hinjewadi',
    rent: 8500,
    bedrooms: 1,
    bathrooms: 1,
    maxOccupants: 2,
    furnishing: 'Semi Furnished',
    areaSqft: 320,
    availableFrom: '2027-01-05',
    agreementMonths: 11,
    depositAmount: 8500,
    rating: 4.2,
    reviewCount: 23,
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['WiFi', 'AC', 'Washing Machine', 'Food Court Nearby', 'Workspace'],
    description:
      'A tidy twin-sharing room close to Hinjewadi IT parks, with two work desks and shared kitchen access. Good value for professionals starting out in Pune.',
  },
  {
    id: 7,
    title: 'Cozy 1 BHK in Baner',
    category: 'Apartment',
    configuration: '1 BHK',
    city: 'Pune',
    area: 'Baner',
    rent: 12500,
    bedrooms: 1,
    bathrooms: 1,
    maxOccupants: 2,
    furnishing: 'Semi Furnished',
    areaSqft: 620,
    availableFrom: '2026-12-18',
    agreementMonths: 11,
    depositAmount: 25000,
    rating: 4.4,
    reviewCount: 27,
    images: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['WiFi', 'Parking', 'Lift', 'Balcony', 'Power Backup'],
    description:
      'A compact 1 BHK in Baner with a bright living room and a small balcony. Close to schools, supermarkets and the highway, it is an easy first home in Pune.',
  },
  {
    id: 8,
    title: 'Palm Grove 4 BHK Villa near Whitefield',
    category: 'Villa',
    configuration: '4 BHK Villa',
    city: 'Bengaluru',
    area: 'Whitefield',
    rent: 55000,
    bedrooms: 4,
    bathrooms: 4,
    maxOccupants: 8,
    furnishing: 'Fully Furnished',
    areaSqft: 3000,
    availableFrom: '2027-01-15',
    agreementMonths: 11,
    depositAmount: 110000,
    rating: 4.7,
    reviewCount: 33,
    images: [
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['Garden', 'Parking', 'WiFi', 'AC', 'Home Office Space', 'Modular Kitchen'],
    description:
      'A roomy 4 BHK villa with a private garden and a dedicated home-office space. Quiet lanes near Whitefield schools and tech parks make it family-friendly.',
  },
  {
    id: 9,
    title: 'Private Room in Andheri West',
    category: 'Room',
    configuration: 'Private Room',
    city: 'Mumbai',
    area: 'Andheri West',
    rent: 12000,
    bedrooms: 1,
    bathrooms: 1,
    maxOccupants: 1,
    furnishing: 'Fully Furnished',
    areaSqft: 300,
    availableFrom: '2026-12-25',
    agreementMonths: 11,
    depositAmount: 12000,
    rating: 4.5,
    reviewCount: 29,
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1556912167-f556f1f39fdf?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['WiFi', 'AC', 'Washing Machine', 'Workspace', 'Near Metro'],
    description:
      'A fully furnished private room in Andheri West, a short walk from the metro station. Sound-insulated interiors and a proper work desk suit hybrid professionals.',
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
