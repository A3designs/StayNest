import { pageContainerClass } from './uiClasses'

function Footer() {
  return (
    <footer className='mt-16 border-t border-primary/10 bg-white print:hidden'>
      <div className={`${pageContainerClass} flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:justify-between`}>
        <p className='text-lg font-bold text-primary'>
          Stay<span className='text-secondary'>Nest</span>
        </p>
        <p className='text-sm text-primary/70'>
          © {new Date().getFullYear()} StayNest. Homes for rent in Kochi.
        </p>
      </div>
    </footer>
  )
}

export default Footer
