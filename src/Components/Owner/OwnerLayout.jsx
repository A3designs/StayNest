import { NavLink, Outlet } from 'react-router-dom'
import { panelClass, pageContainerClass } from '../Common/uiClasses'

const navItems = [
  { label: 'Dashboard', to: '/owner/dashboard' },
  { label: 'Manage properties', to: '/owner/properties' },
  { label: 'Add property', to: '/owner/properties/new' },
  { label: 'Enquiries', to: '/owner/enquiries' },
]

function OwnerLayout() {
  const sidebarLinkClass = ({ isActive }) =>
    `flex min-h-11 items-center rounded-xl px-3 text-sm transition ${
      isActive
        ? 'bg-secondary font-semibold text-white'
        : 'font-medium text-primary/80 hover:bg-sage hover:text-primary'
    }`

  return (
    <div className={`${pageContainerClass} flex items-start gap-8 py-8 sm:py-10`}>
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
                `inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-lg px-4 text-sm transition ${
                  isActive
                    ? 'bg-secondary font-semibold text-white'
                    : 'border border-primary/15 bg-white font-medium text-primary hover:bg-sage'
                }`
              }
            >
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
