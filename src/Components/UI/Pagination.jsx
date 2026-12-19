import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'

// Page numbers to show: all pages up to 7, otherwise first/last plus a
// window around the current page, with an ellipsis where pages are skipped.
function getPageItems(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  const pages = new Set(
    [1, totalPages, currentPage - 1, currentPage, currentPage + 1].filter(
      (page) => page >= 1 && page <= totalPages,
    ),
  )
  const sortedPages = [...pages].sort((a, b) => a - b)
  const items = []
  let previousPage = 0

  sortedPages.forEach((page) => {
    if (previousPage && page - previousPage > 1) {
      items.push(`ellipsis-${page}`)
    }
    items.push(page)
    previousPage = page
  })

  return items
}

function Pagination({ currentPage, totalPages, buildHref, onNavigate }) {
  if (totalPages <= 1) return null

  const pageLinkClass = (isActive) =>
    `inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
      isActive
        ? 'bg-primary text-white'
        : 'border border-primary/15 bg-white text-primary hover:bg-sage/30'
    }`

  const edgeButtonClass =
    'inline-flex min-h-11 items-center gap-1 rounded-full border border-primary/15 bg-white px-4 text-sm font-semibold text-primary transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary hover:bg-sage/30'

  const disabledEdgeClass =
    'inline-flex min-h-11 cursor-not-allowed items-center gap-1 rounded-full border border-primary/10 bg-white px-4 text-sm font-semibold text-primary/40'

  return (
    <nav
      aria-label='Pagination'
      className='flex flex-wrap items-center justify-center gap-2'
    >
      {currentPage === 1 ? (
        <span aria-disabled='true' className={disabledEdgeClass}>
          <ChevronLeft size={17} />
          <span className='hidden sm:inline'>Previous</span>
        </span>
      ) : (
        <Link
          to={buildHref(currentPage - 1)}
          aria-label='Previous page'
          onClick={onNavigate}
          className={edgeButtonClass}
        >
          <ChevronLeft size={17} />
          <span className='hidden sm:inline'>Previous</span>
        </Link>
      )}

      {getPageItems(currentPage, totalPages).map((item) =>
        typeof item === 'string' ? (
          <span
            key={item}
            aria-hidden='true'
            className='px-1 text-primary/80'
          >
            …
          </span>
        ) : (
          <Link
            key={item}
            to={buildHref(item)}
            aria-label={`Page ${item}`}
            aria-current={item === currentPage ? 'page' : undefined}
            onClick={onNavigate}
            className={pageLinkClass(item === currentPage)}
          >
            {item}
          </Link>
        ),
      )}

      {currentPage === totalPages ? (
        <span aria-disabled='true' className={disabledEdgeClass}>
          <span className='hidden sm:inline'>Next</span>
          <ChevronRight size={17} />
        </span>
      ) : (
        <Link
          to={buildHref(currentPage + 1)}
          aria-label='Next page'
          onClick={onNavigate}
          className={edgeButtonClass}
        >
          <span className='hidden sm:inline'>Next</span>
          <ChevronRight size={17} />
        </Link>
      )}
    </nav>
  )
}

export default Pagination
