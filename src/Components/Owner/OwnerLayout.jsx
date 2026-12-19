import { NavLink, Outlet } from 'react-router-dom'
import {
  Building2,
  LayoutDashboard,
  MailSearch,
  SquarePlus,
} from 'lucide-react'
import { panelClass } from '../UI/uiClasses'

const navItems = [
  { label: 'Dashboard', to: '/owner/dashboard', icon: LayoutDashboard },
  { label: 'Manage properties', to: '/owner/properties', icon: Building2 },
  { label: 'Add property', to: '/owner/properties/new', icon: SquarePlus },
  { label: 'Enquiries', to: '/owner/enquiries', icon: MailSearch },
]

function OwnerLayout() {
  const sidebarLinkClass = ({ isActive }) =>
    `flex min-h-11 items-center gap-2.5 rounded-xl px-3 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
      isActive
        ? 'bg-primary font-semibold text-white'
        : 'font-medium text-primary/80 hover:bg-sage/30 hover:text-primary'
    }`

  // TODO(team): Replace the demo links with role-guarded owner routes
  // once the auth flow lands.
  return (
    <div className='mx-auto flex w-full max-w-7xl items-start gap-8 px-4 py-8 sm:px-6 sm:py-10 lg:px-8'>
      <aside className='sticky top-28 hidden w-64 shrink-0 lg:block'>
        <nav aria-label='Owner' className={`${panelClass} p-3`}>
          <div className='flex flex-col gap-1'>
            {navItems.map((navItem) => (
              <NavLink
                key={navItem.to}
                to={navItem.to}
                end={navItem.to === '/owner/properties'}
                className={sidebarLinkClass}
              >
                <navItem.icon size={18} className='shrink-0' />
                {navItem.label}
              </NavLink>
            ))}
          </div>
        </nav>
      </aside>

      <div className='min-w-0 flex-1'>
        <nav
          aria-label='Owner'
          className='mb-6 flex gap-2 overflow-x-auto overscroll-contain pb-1 lg:hidden'
        >
          {navItems.map((navItem) => (
            <NavLink
              key={navItem.to}
              to={navItem.to}
              end={navItem.to === '/owner/properties'}
              className={({ isActive }) =>
                `inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                  isActive
                    ? 'bg-primary font-semibold text-white'
                    : 'border border-primary/15 bg-white font-medium text-primary hover:bg-sage/30'
                }`
              }
            >
              <navItem.icon size={16} className='shrink-0' />
              {navItem.label}
            </NavLink>
          ))}
        </nav>

        <Outlet />
      </div>
    </div>
  )
}

export default OwnerLayout
