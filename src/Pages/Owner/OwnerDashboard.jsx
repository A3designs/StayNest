
import { Link } from 'react-router-dom'
import { formatINR, formatDate } from '../../utils/format'
import Badge from '../../Components/UI/Badge'
import StatusBadge from '../../Components/UI/StatusBadge'
import { panelClass } from '../../Components/UI/uiClasses'

function OwnerDashboard() {
    return (
        <div className='space-y-8'>

            {/* Page Heading */}
            <div>
                <h1 className='page-title'>Owner dashboard</h1>
                <p className='mt-2 text-primary/80'>
                    Your listings and tenant enquiries in Kochi.
                </p>
            </div>

            {/* Statistics Cards */}
            <section className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>

                <div className={`${panelClass} p-5`}>
                    <p className='text-sm text-primary/80'>Total listings</p>
                    <p className='mt-1 text-3xl font-bold tabular-nums text-primary'>12</p>
                    <p className='mt-1 text-xs text-primary/80'>
                        5 apartments, 3 villas, 4 rooms
                    </p>
                </div>

                <div className={`${panelClass} p-5`}>
                    <p className='text-sm text-primary/80'>Enquiries received</p>
                    <p className='mt-1 text-3xl font-bold tabular-nums text-primary'>25</p>
                    <p className='mt-1 text-xs text-primary/80'>
                        8 waiting for a reply
                    </p>
                </div>

                <div className={`${panelClass} p-5`}>
                    <p className='text-sm text-primary/80'>Advance paid</p>
                    <p className='mt-1 text-3xl font-bold tabular-nums text-primary'>5</p>
                    <p className='mt-1 text-xs text-primary/80'>
                        Enquiries with advance paid
                    </p>
                </div>

                <div className={`${panelClass} p-5`}>
                    <p className='text-sm text-primary/80'>Ready to move</p>
                    <p className='mt-1 text-3xl font-bold tabular-nums text-primary'>7</p>
                    <p className='mt-1 text-xs text-primary/80'>
                        Listings available immediately
                    </p>
                </div>

            </section>

            {/* Recent Listings */}
            <section className={`${panelClass} p-5 sm:p-6`}>

                <div className='flex items-center justify-between gap-3'>
                    <h2 className='text-lg font-bold text-primary'>
                        Recent listings
                    </h2>

                    <Link
                        to='/owner/properties'
                        className='text-sm font-semibold text-secondary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
                    >
                        Manage all properties
                    </Link>
                </div>

                <div className='mt-3 divide-y divide-primary/10'>

                    <Link
                        to='/owner/properties/1/edit'
                        className='group flex items-center gap-4 rounded-lg py-3 transition hover:bg-sage/20'
                    >
                        <img
                            src='https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=200'
                            alt='Modern apartment'
                            className='h-14 w-20 shrink-0 rounded-lg object-cover outline -outline-offset-1 outline-black/10'
                        />

                        <div className='min-w-0 flex-1'>
                            <p className='truncate font-semibold text-primary group-hover:text-secondary'>
                                Modern 2BHK Apartment
                            </p>
                            <p className='text-sm text-primary/80'>
                                Kakkanad, Kochi, available from 25 Dec 2026
                            </p>
                        </div>

                        <p className='hidden font-semibold tabular-nums text-primary sm:block'>
                            {formatINR(18000)}
                            <span className='text-sm font-normal text-primary/80'>/month</span>
                        </p>

                        <Badge variant='outline' className='hidden md:inline-flex'>
                            Apartment
                        </Badge>
                    </Link>

                    <Link
                        to='/owner/properties/2/edit'
                        className='group flex items-center gap-4 rounded-lg py-3 transition hover:bg-sage/20'
                    >
                        <img
                            src='https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=200'
                            alt='Luxury villa'
                            className='h-14 w-20 shrink-0 rounded-lg object-cover outline -outline-offset-1 outline-black/10'
                        />

                        <div className='min-w-0 flex-1'>
                            <p className='truncate font-semibold text-primary group-hover:text-secondary'>
                                Luxury Independent Villa
                            </p>
                            <p className='text-sm text-primary/80'>
                                Edappally, Kochi, available from 28 Dec 2026
                            </p>
                        </div>

                        <p className='hidden font-semibold tabular-nums text-primary sm:block'>
                            {formatINR(25000)}
                            <span className='text-sm font-normal text-primary/80'>/month</span>
                        </p>

                        <Badge variant='outline' className='hidden md:inline-flex'>
                            Villa
                        </Badge>
                    </Link>

                    <Link
                        to='/owner/properties/3/edit'
                        className='group flex items-center gap-4 rounded-lg py-3 transition hover:bg-sage/20'
                    >
                        <img
                            src='https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=200'
                            alt='Rental room'
                            className='h-14 w-20 shrink-0 rounded-lg object-cover outline -outline-offset-1 outline-black/10'
                        />

                        <div className='min-w-0 flex-1'>
                            <p className='truncate font-semibold text-primary group-hover:text-secondary'>
                                Furnished Single Room
                            </p>
                            <p className='text-sm text-primary/80'>
                                Vyttila, Kochi, available from 22 Dec 2026
                            </p>
                        </div>

                        <p className='hidden font-semibold tabular-nums text-primary sm:block'>
                            {formatINR(8000)}
                            <span className='text-sm font-normal text-primary/80'>/month</span>
                        </p>

                        <Badge variant='outline' className='hidden md:inline-flex'>
                            Room
                        </Badge>
                    </Link>

                    <Link
                        to='/owner/properties/4/edit'
                        className='group flex items-center gap-4 rounded-lg py-3 transition hover:bg-sage/20'
                    >
                        <img
                            src='https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=200'
                            alt='Apartment interior'
                            className='h-14 w-20 shrink-0 rounded-lg object-cover outline -outline-offset-1 outline-black/10'
                        />

                        <div className='min-w-0 flex-1'>
                            <p className='truncate font-semibold text-primary group-hover:text-secondary'>
                                Spacious 3BHK Flat
                            </p>
                            <p className='text-sm text-primary/80'>
                                Kaloor, Kochi, available from 30 Dec 2026
                            </p>
                        </div>

                        <p className='hidden font-semibold tabular-nums text-primary sm:block'>
                            {formatINR(22000)}
                            <span className='text-sm font-normal text-primary/80'>/month</span>
                        </p>

                        <Badge variant='outline' className='hidden md:inline-flex'>
                            Apartment
                        </Badge>
                    </Link>

                </div>
            </section>

            {/* Recent Enquiries */}
            <section className={`${panelClass} p-5 sm:p-6`}>

                <div className='flex items-center justify-between gap-3'>
                    <h2 className='text-lg font-bold text-primary'>
                        Recent enquiries
                    </h2>

                    <Link
                        to='/owner/enquiries'
                        className='text-sm font-semibold text-secondary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'
                    >
                        View all enquiries
                    </Link>
                </div>

                <div className='mt-3 divide-y divide-primary/10'>

                    <Link
                        to='/owner/enquiries/1'
                        className='group flex items-center gap-4 rounded-lg py-3 transition hover:bg-sage/20'
                    >
                        <div className='min-w-0 flex-1'>
                            <p className='truncate font-semibold text-primary group-hover:text-secondary'>
                                Modern 2BHK Apartment
                            </p>
                            <p className='text-sm text-primary/80'>
                                Rahul, move-in 25 Dec 2026
                            </p>
                        </div>
                        <StatusBadge status='pending' />
                    </Link>

                    <Link
                        to='/owner/enquiries/2'
                        className='group flex items-center gap-4 rounded-lg py-3 transition hover:bg-sage/20'
                    >
                        <div className='min-w-0 flex-1'>
                            <p className='truncate font-semibold text-primary group-hover:text-secondary'>
                                Luxury Independent Villa
                            </p>
                            <p className='text-sm text-primary/80'>
                                Arun, move-in 28 Dec 2026
                            </p>
                        </div>
                        <StatusBadge status='advance_paid' />
                    </Link>

                    <Link
                        to='/owner/enquiries/3'
                        className='group flex items-center gap-4 rounded-lg py-3 transition hover:bg-sage/20'
                    >
                        <div className='min-w-0 flex-1'>
                            <p className='truncate font-semibold text-primary group-hover:text-secondary'>
                                Furnished Single Room
                            </p>
                            <p className='text-sm text-primary/80'>
                                Anjali, move-in 30 Dec 2026
                            </p>
                        </div>
                        <StatusBadge status='approved' />
                    </Link>

                </div>
            </section>

        </div>
    )
}

export default OwnerDashboard
