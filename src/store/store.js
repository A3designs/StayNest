import { configureStore } from '@reduxjs/toolkit'
import { useDispatch, useSelector } from 'react-redux'
import { loadFromServer } from '../api/jsonServer'
import { enquiriesLoaded, enquiriesReducer } from './enquiries'
import { paymentsLoaded, paymentsReducer } from './payments'
import { propertiesLoaded, propertiesReducer } from './properties'
import { userReducer } from './user'
import { wishlistReducer } from './wishlist'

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
      loadFromServer('/properties'),
      loadFromServer('/enquiries'),
      loadFromServer('/payments'),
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
