import Button from '../../Components/Common/Button'
import { pageContainerClass } from '../../Components/Common/uiClasses'

function NotFound() {
  return (
    <main className={`${pageContainerClass} flex flex-col items-center py-20 text-center sm:py-28`}>
      <p className="text-7xl font-bold text-secondary sm:text-8xl">404</p>
      <h1 className="mt-4 text-3xl font-bold text-primary">Page not found</h1>
      <p className="mt-3 max-w-md text-primary/80">
        The page you are looking for does not exist or may have moved. Try
        heading back home or browse all homes instead.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button href="/">
          Back to home
        </Button>
        <Button variant="sage" href="/properties">
          Browse homes
        </Button>
      </div>
    </main>
  )
}

export default NotFound
