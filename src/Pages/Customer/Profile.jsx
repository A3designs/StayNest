
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Heart, MailSearch, Wallet } from 'lucide-react'
import Button from '../../Components/UI/Button'

function Profile({ owner }) {
    const navigate= useNavigate()
    const user = JSON.parse(localStorage.getItem('logby'))
    console.log(user)
    const name = user?.name?.trim().split(/\s+/).slice(0, 2).map((word) => word[0].toUpperCase()).join("")

    const logOut= ()=>{
        localStorage.setItem("logby",JSON.stringify(""))
        navigate('/')
    }

    return (
        <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
            <h1 className="page-title">Profile</h1>
            <p className="mt-2 text-primary/80">
                Your details fill in on the enquiry and checkout forms, so you type less.
            </p>
            <div className="mt-8 grid items-start gap-8 lg:grid-cols-3">
                {/* Left Section */}
                <div className="space-y-6 lg:col-span-1">
                    {/* Profile Card */}
                    <section className="rounded-lg border border-primary/10 bg-white p-6 text-center shadow-sm">
                        <span className="mx-auto inline-flex size-20 items-center justify-center rounded-md bg-sage text-2xl font-bold text-primary">
                            {name}
                        </span>
                        <h2 className="mt-4 text-xl font-bold text-primary">
                            {user?.name}
                        </h2>
                        <p className="mt-1 break-all text-sm text-primary/80">
                            {user?.email}
                        </p>
                        <p className="mt-0.5 text-sm text-primary/80">
                            {user?.phone}
                        </p>
                    </section>
                    {/* Statistics Cards */}
                    {/* if the logined by user  */}
                    {user.role === "user" ? (
                        <section className="space-y-3">

                            <Link
                                to="/my-enquiries"
                                className="group flex min-h-11 items-center gap-3 rounded-lg border border-transparent bg-white px-4 py-3 shadow-sm transition hover:bg-sage/20"
                            >
                                <MailSearch size={20} className="shrink-0 text-secondary" />
                                <span className="flex-1 text-sm font-semibold text-primary">
                                    My enquiries
                                </span>
                                <span className="font-bold text-primary">5</span>
                                <ArrowRight size={17} className="text-secondary transition group-hover:translate-x-0.5" />
                            </Link>

                            <Link
                                to="/wishlist"
                                className="group flex min-h-11 items-center gap-3 rounded-lg border border-transparent bg-white px-4 py-3 shadow-sm transition hover:bg-sage/20"
                            >
                                <Heart size={20} className="shrink-0 text-secondary" />
                                <span className="flex-1 text-sm font-semibold text-primary">
                                    Wishlist homes
                                </span>
                                <span className="font-bold text-primary">3</span>
                                <ArrowRight size={17} className="text-secondary transition group-hover:translate-x-0.5" />
                            </Link>

                            <Link
                                to="/my-enquiries?status=advance_paid"
                                className="group flex min-h-11 items-center gap-3 rounded-lg border border-transparent bg-white px-4 py-3 shadow-sm transition hover:bg-sage/20"
                            >
                                <Wallet size={20} className="shrink-0 text-secondary" />
                                <span className="flex-1 text-sm font-semibold text-primary">
                                    Advance paid
                                </span>
                                <span className="font-bold text-primary">2</span>
                                <ArrowRight size={17} className="text-secondary transition group-hover:translate-x-0.5" />
                            </Link>

                            <Button onClick={(e)=>logOut()} className='btn-primary hover:bg-white hover:shadow-sm hover:text-red-700 w-full'>Logout</Button>
                            

                        </section>
                    ) : (  
                        // logined by owner then show this section
                        <section className="space-y-3">

                            <Link
                                to="/my-enquiries"
                                className="group flex min-h-11 items-center gap-3 rounded-lg border border-transparent bg-white px-4 py-3 shadow-sm transition hover:bg-sage/20"
                            >
                                <MailSearch size={20} className="shrink-0 text-secondary" />
                                <span className="flex-1 text-sm font-semibold text-primary">
                                    New enquiries
                                </span>
                                <span className="font-bold text-primary">5</span>
                                <ArrowRight size={17} className="text-secondary transition group-hover:translate-x-0.5" />
                            </Link>

                            

                            <Link
                                to="/wishlist"
                                className="group flex min-h-11 items-center gap-3 rounded-lg border border-transparent bg-white px-4 py-3 shadow-sm transition hover:bg-sage/20"
                            >
                                <Heart size={20} className="shrink-0 text-secondary" />
                                <span className="flex-1 text-sm font-semibold text-primary">
                                    My Properties
                                </span>
                                <span className="font-bold text-primary">3</span>
                                <ArrowRight size={17} className="text-secondary transition group-hover:translate-x-0.5" />
                            </Link>

                            <Link
                                to="/my-enquiries?status=advance_paid"
                                className="group flex min-h-11 items-center gap-3 rounded-lg border border-transparent bg-white px-4 py-3 shadow-sm transition hover:bg-sage/20"
                            >
                                <Wallet size={20} className="shrink-0 text-secondary" />
                                <span className="flex-1 text-sm font-semibold text-primary">
                                    Advance paid
                                </span>
                                <span className="font-bold text-primary">2</span>
                                <ArrowRight size={17} className="text-secondary transition group-hover:translate-x-0.5" />
                            </Link>
                            
                            <Button onClick={(e)=>logOut()} className='btn-primary hover:bg-white hover:shadow-sm hover:text-red-700 w-full'>Logout</Button>
                            

                        </section>
                    )}

                </div>

                {/* Right Section */}
                <section className="rounded-lg border border-primary/10 bg-white p-6 shadow-sm sm:p-8 lg:col-span-2">

                    <h2 className="text-xl font-bold text-primary">
                        Personal details
                    </h2>

                    <form className="mt-6 space-y-5">

                        <div className="grid gap-5 sm:grid-cols-2">

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-primary">
                                    Full name
                                </label>
                                <input
                                    type="text"
                                    defaultValue={user?.name}

                                    readOnly
                                    className="w-full rounded-md border border-primary/20 bg-white px-4 py-3 text-sm text-primary outline-none transition focus:border-secondary focus:ring-2 focus:ring-sage/40"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-primary">
                                    Phone
                                </label>
                                <input
                                    type="tel"
                                    readOnly
                                    defaultValue={user?.phone}
                                    className="w-full rounded-md border border-primary/20 bg-white px-4 py-3 text-sm text-primary outline-none transition focus:border-secondary focus:ring-2 focus:ring-sage/40"
                                />
                            </div>

                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-primary">
                                Email
                            </label>
                            <input
                                type="email"
                                readOnly
                                defaultValue={user?.email}

                                className="w-full rounded-md border border-primary/20 bg-white px-4 py-3 text-sm text-primary outline-none transition focus:border-secondary focus:ring-2 focus:ring-sage/40"
                            />
                        </div>

                        {/* Preferred Localities */}
                        {user?.role=="user"?<fieldset>
                            <legend className="text-sm font-semibold text-primary">
                                Preferred localities in Kochi
                            </legend>

                            <div className="mt-3 flex flex-wrap gap-2">

                                {user.prefferedLocation?.map((loc) => (
                                    <button
                                        key={loc}
                                        type="button"
                                        className="inline-flex min-h-11 items-center rounded-md bg-white border border-primary/20 px-4 text-sm font-semibold text-primary/80 transition-colors hover:bg-sage/20 hover:text-primary focus:outline-none focus:ring-2 focus:ring-sage/40"
                                    >
                                        {loc}
                                    </button>
                                ))}

                                
                            </div>
                        </fieldset>: <h1 className="text-lg font-bold text-primary">---</h1>
                        }

                    </form>
                </section>

            </div>
        </main>
    )
}

export default Profile
