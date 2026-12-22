import { createSlice } from '@reduxjs/toolkit'
import { saveSafely, updateUser } from '../service/allAPI.js'
import { setSavedPropertyIds } from './user.js'

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: { propertyIds: [] },
  reducers: {
    wishlistIdsSet(state, action) {
      state.propertyIds = action.payload
    },
  },
})

const wishlistActions = wishlistSlice.actions

export const wishlistReducer = wishlistSlice.reducer

export const selectSavedPropertyIds = (state) => state.wishlist.propertyIds

export const selectWishlistedProperties = (state) => {
  const savedIds = state.wishlist.propertyIds
  return state.properties.items.filter((property) =>
    savedIds.some((savedId) => String(savedId) === String(property.id)),
  )
}

export function loadWishlist(dispatch, currentUser) {
  dispatch(wishlistActions.wishlistIdsSet(currentUser?.savedPropertyIds ?? []))
}

export function saveWishlist(dispatch, currentUser, propertyIds) {
  dispatch(wishlistActions.wishlistIdsSet(propertyIds))
  if (!currentUser) return Promise.resolve()
  setSavedPropertyIds(dispatch, propertyIds)
  return saveSafely(
    () => updateUser(currentUser.id, { savedPropertyIds: propertyIds }),
    'Could not save wishlist to JSON Server',
  )
}
