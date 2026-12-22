import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Header from './Components/Common/Header'
import Footer from './Components/Common/Footer'
import Preloader from './Components/Common/Preloader'
import { RequireLogin, RequireOwner } from './Components/Common/RouteGuards'
import Login from './Pages/Auth/Login'
import Register from './Pages/Auth/Register'
import Home from './Pages/Customer/Home'
import AllProperties from './Pages/Customer/AllProperties'
import PropertyView from './Pages/Customer/PropertyView'
import Wishlist from './Pages/Customer/Wishlist'
import MyEnquiries from './Pages/Customer/MyEnquiries'
import CustomerEnquiryDetails from './Pages/Customer/CustomerEnquiryDetails'
import Checkout from './Pages/Customer/Checkout'
import PaymentSuccess from './Pages/Customer/PaymentSuccess'
import Profile from './Pages/Customer/Profile'
import OwnerLayout from './Components/Owner/OwnerLayout'
import OwnerDashboard from './Pages/Owner/OwnerDashboard'
import ManageProperties from './Pages/Owner/ManageProperties'
import AddProperty from './Pages/Owner/AddProperty'
import EnquiryDetails from './Pages/Owner/EnquiryDetails'
import NotFound from './Pages/Customer/NotFound'
import {
  loadServerData,
  useAppDispatch,
  useAppSelector,
} from './store/store.js'
import { selectCurrentUser } from './store/user.js'
import { loadWishlist } from './store/wishlist.js'

const PRELOADER_DURATION_MS = 800

function App() {
  const { pathname } = useLocation()
  const hideFooter =
    pathname.startsWith('/owner') ||
    pathname.startsWith('/checkout') ||
    pathname === '/login' ||
    pathname === '/register'
  const hideHeader = pathname === '/login' || pathname === '/register'

  const [showPreloader, setShowPreloader] = useState(true)
  const dispatch = useAppDispatch()
  const currentUser = useAppSelector(selectCurrentUser)

  useEffect(() => {
    const timer = window.setTimeout(
      () => setShowPreloader(false),
      PRELOADER_DURATION_MS,
    )
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    loadServerData(dispatch)
  }, [dispatch])

  useEffect(() => {
    loadWishlist(dispatch, currentUser)
  }, [dispatch, currentUser])

  return (
    <>
      {showPreloader && <Preloader />}
      {!hideHeader && <Header />}
      <Routes>
              <Route path='/' element={<Home />} />
              <Route path='/properties' element={<AllProperties />} />
              <Route path='/properties/:id' element={<PropertyView />} />
              <Route
                path='/wishlist'
                element={
                  <RequireLogin>
                    <Wishlist />
                  </RequireLogin>
                }
              />
              <Route
                path='/my-enquiries'
                element={
                  <RequireLogin>
                    <MyEnquiries />
                  </RequireLogin>
                }
              />
              <Route
                path='/my-enquiries/:id'
                element={
                  <RequireLogin>
                    <CustomerEnquiryDetails />
                  </RequireLogin>
                }
              />
              <Route
                path='/checkout/:enquiryId'
                element={
                  <RequireLogin>
                    <Checkout />
                  </RequireLogin>
                }
              />
              <Route
                path='/payment-success'
                element={
                  <RequireLogin>
                    <PaymentSuccess />
                  </RequireLogin>
                }
              />
              <Route
                path='/profile'
                element={
                  <RequireLogin>
                    <Profile />
                  </RequireLogin>
                }
              />
              <Route path='/login' element={<Login />} />
              <Route path='/register' element={<Register />} />
              <Route
                path='/owner'
                element={
                  <RequireOwner>
                    <OwnerLayout />
                  </RequireOwner>
                }
              >
                <Route index element={<Navigate to='dashboard' replace />} />
                <Route path='dashboard' element={<OwnerDashboard />} />
                <Route path='properties' element={<ManageProperties />} />
                <Route path='properties/new' element={<AddProperty />} />
                <Route path='properties/:id/edit' element={<AddProperty />} />
                <Route path='enquiries' element={<EnquiryDetails />} />
                <Route path='enquiries/:id' element={<EnquiryDetails />} />
              </Route>
              <Route path='*' element={<NotFound />} />
            </Routes>
      {!hideFooter && <Footer />}
    </>
  )
}

export default App
