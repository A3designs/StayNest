import { Route, Routes } from 'react-router-dom'
import Header from './Components/Common/Header'
import Login from './Pages/Auth/Login'
import Register from './Pages/Auth/Register'
import Home from './Pages/Customer/Home'
import AllProperties from './Pages/Customer/AllProperties'
import PropertyView from './Pages/Customer/PropertyView'
import OwnerDashboard from './Pages/Owner/OwnerDashboard'
import ManageProperties from './Pages/Owner/ManageProperties'
import AddProperty from './Pages/Owner/AddProperty'
import EquiryDetails from './Pages/Owner/EquiryDetails'

function App() {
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
        <Route
          path='*'
          element={
            <main className='mx-auto w-full max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8'>
              <h1 className='text-3xl font-bold'>404 — Page not found</h1>
              <p className='mt-2 text-primary/70'>The page you are looking for does not exist.</p>
            </main>
          }
        />
      </Routes>
    </>
  )
}

export default App
