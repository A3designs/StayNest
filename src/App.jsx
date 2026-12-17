import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './Components/Common/Header'
import Footer from './Components/Common/Footer'
import Login from './Pages/Auth/Login'
import Register from './Pages/Auth/Register'
import Home from './Pages/Customer/Home'
import AllProperties from './Pages/Customer/AllProperties'
import PropertyView from './Pages/Customer/PropertyView'
import OwnerDashboard from './Pages/Owner/OwnerDashboard'
import ManageProperties from './Pages/Owner/ManageProperties'
import AddProperty from './Pages/Owner/AddProperty'
import EquiryDetails from './Pages/Owner/EquiryDetails'
import NotFound from './Pages/Customer/NotFound'

function App() {
  const { pathname } = useLocation()
  const hideFooter =
    pathname.startsWith('/owner') ||
    pathname === '/login' ||
    pathname === '/register'

  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/properties' element={<AllProperties />} />
        <Route path='/properties/:id' element={<PropertyView />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/owner' element={<OwnerDashboard />} />
        <Route path='/owner/dashboard' element={<OwnerDashboard />} />
        <Route path='/owner/properties' element={<ManageProperties />} />
        <Route path='/owner/properties/new' element={<AddProperty />} />
        <Route path='/owner/add-property' element={<AddProperty />} />
        <Route path='/owner/enquiries' element={<EquiryDetails />} />
        <Route path='/owner/enquiries/:id' element={<EquiryDetails />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
      {!hideFooter && <Footer />}
    </>
  )
}

export default App
