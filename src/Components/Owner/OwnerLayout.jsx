
import { Link, Outlet } from 'react-router-dom'
import {
  Building2,
  LayoutDashboard,
  MailSearch,
  SquarePlus,
} from 'lucide-react'
import { panelClass } from '../UI/uiClasses'

function OwnerLayout() {
  return (
    <div className='mx-auto flex w-full max-w-7xl items-start gap-8 px-4 py-8 sm:px-6 sm:py-10 lg:px-8'>

      {/* Desktop Sidebar */}
      <aside className='sticky top-28 hidden w-64 shrink-0 lg:block'>
        <nav aria-label='Owner' className={`${panelClass} p-3`}>
          <div className='flex flex-col gap-1'>

            <Link
              to='/owner/dashboard'
              className='flex min-h-11 items-center gap-2.5 rounded-lg bg-primary px-3 text-sm font-semibold text-white'
            >
              <LayoutDashboard size={18} />
              Dashboard
            </Link>

            <Link
              to='/owner/properties'
              className='flex min-h-11 items-center gap-2.5 rounded-lg px-3 text-sm font-medium text-primary/80 transition hover:bg-sage/30 hover:text-primary'
            >
              <Building2 size={18} />
              Manage properties
            </Link>

            <Link
              to='/owner/properties/new'
              className='flex min-h-11 items-center gap-2.5 rounded-lg px-3 text-sm font-medium text-primary/80 transition hover:bg-sage/30 hover:text-primary'
            >
              <SquarePlus size={18} />
              Add property
            </Link>

            <Link
              to='/owner/enquiries'
              className='flex min-h-11 items-center gap-2.5 rounded-lg px-3 text-sm font-medium text-primary/80 transition hover:bg-sage/30 hover:text-primary'
            >
              <MailSearch size={18} />
              Enquiries
            </Link>

          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <div className='min-w-0 flex-1'>

        {/* Mobile Navigation */}
        <nav
          aria-label='Owner'
          className='mb-6 flex gap-2 overflow-x-auto overscroll-contain pb-1 lg:hidden'
        >
          <Link
            to='/owner/dashboard'
            className='inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-primary px-4 text-sm font-semibold text-white'
          >
            <LayoutDashboard size={16} />
            Dashboard
          </Link>

          <Link
            to='/owner/properties'
            className='inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-primary/15 bg-white px-4 text-sm font-medium text-primary hover:bg-sage/30'
          >
            <Building2 size={16} />
            Manage properties
          </Link>

          <Link
            to='/owner/properties/new'
            className='inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-primary/15 bg-white px-4 text-sm font-medium text-primary hover:bg-sage/30'
          >
            <SquarePlus size={16} />
            Add property
          </Link>

          <Link
            to='/owner/enquiries'
            className='inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-primary/15 bg-white px-4 text-sm font-medium text-primary hover:bg-sage/30'
          >
            <MailSearch size={16} />
            Enquiries
          </Link>
        </nav>

        {/* Child Pages */}
        <Outlet />

      </div>
    </div>
  )
}

export default OwnerLayout
