import { Link } from 'react-router-dom'
import { Home, Search } from 'lucide-react'

function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8">
      <p className="text-7xl font-bold text-sage sm:text-8xl">404</p>
      <h1 className="mt-4 text-3xl font-bold text-primary">Page not found</h1>
      <p className="mt-3 max-w-md text-primary/70">
        The page you are looking for does not exist or may have moved. Try
        heading back home or browse all homes instead.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
        >
          <Home size={18} />
          Back to Home
        </Link>
        <Link
          to="/properties"
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-sage px-6 text-sm font-semibold text-primary transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
        >
          <Search size={18} />
          Browse Homes
        </Link>
      </div>
    </main>
  )
}

export default NotFound
