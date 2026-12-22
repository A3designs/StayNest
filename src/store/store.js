import { configureStore } from '@reduxjs/toolkit'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchEnquiries,
  fetchPayments,
  fetchProperties,
} from '../service/allAPI.js'
import { enquiriesLoaded, enquiriesReducer } from './enquiries.js'
import { paymentsLoaded, paymentsReducer } from './payments.js'
import { propertiesLoaded, propertiesReducer } from './properties.js'
import { userReducer } from './user.js'
import { wishlistReducer } from './wishlist.js'

export const store = configureStore({
  reducer: {
    properties: propertiesReducer,
    wishlist: wishlistReducer,
    enquiries: enquiriesReducer,
    payments: paymentsReducer,
    user: userReducer,
  },
})

export async function loadServerData(dispatch) {
  try {
    const [properties, enquiries, payments] = await Promise.all([
      fetchProperties(),
      fetchEnquiries(),
      fetchPayments(),
    ])
    dispatch(propertiesLoaded(properties))
    dispatch(enquiriesLoaded(enquiries))
    dispatch(paymentsLoaded(payments))
  } catch (error) {
    console.error('Could not load data from JSON Server', error)
  }
}

export const useAppDispatch = () => useDispatch()
export const useAppSelector = useSelector
