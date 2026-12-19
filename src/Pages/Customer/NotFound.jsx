import { Home, Search } from 'lucide-react'
import Button from '../../Components/UI/Button'

function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8">
      <p className="text-7xl font-bold text-secondary sm:text-8xl">404</p>
      <h1 className="mt-4 text-3xl font-bold text-primary">Page not found</h1>
      <p className="mt-3 max-w-md text-primary/80">
        The page you are looking for does not exist or may have moved. Try
        heading back home or browse all homes instead.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button href="/">
          <Home size={18} />
          Back to home
        </Button>
        <Button variant="sage" href="/properties">
          <Search size={18} />
          Browse homes
        </Button>
      </div>
    </main>
  )
}

export default NotFound
