import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Header from './Components/Common/Header'
import Footer from './Components/Common/Footer'
import Preloader from './Components/Common/Preloader'
import ScrollToTop from './Components/Common/ScrollToTop'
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
import { ToastContainer } from 'react-toastify'


const PRELOADER_DURATION_MS = 800

function App() {
  const { pathname } = useLocation()
  const hideFooter =
    pathname.startsWith('/owner') ||
    pathname.startsWith('/checkout') ||
    pathname === '/login' ||
    pathname === '/register'
  const hideHeader = pathname === '/login' || pathname === '/register' || pathname === '/'

  const [showPreloader, setShowPreloader] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(
      () => setShowPreloader(false),
      PRELOADER_DURATION_MS,
    )
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <>
      <ScrollToTop />
      {showPreloader && <Preloader />}
      {!hideHeader && <Header />}
      <Routes>
              <Route path='/' element={<Login />} />
              <Route path='/home' element={<Home />} />
              <Route path='/properties' element={<AllProperties />} />
              <Route path='/properties/:id' element={<PropertyView />} />
              <Route path='/wishlist' element={<Wishlist />} />
              <Route path='/my-enquiries' element={<MyEnquiries />} />
              <Route path='/my-enquiries/:id' element={<CustomerEnquiryDetails />} />
              <Route path='/checkout/:enquiryId' element={<Checkout />} />
              <Route path='/payment-success' element={<PaymentSuccess />} />
              <Route path='/profile' element={<Profile />} />
              <Route path='/login' element={<Login />} />
              <Route path='/register' element={<Register />} />
              <Route path='/owner' element={<OwnerLayout />}>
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
            {/* Alert design */}
      <ToastContainer position="top-right" autoClose={3000} theme='colored'/>
      {!hideFooter && <Footer />}
    </>
  )
}

export default App
