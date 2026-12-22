import { createSlice } from '@reduxjs/toolkit'
import {
  addProperty,
  deleteProperty,
  editProperty,
  saveSafely,
} from '../service/allAPI.js'

const propertiesSlice = createSlice({
  name: 'properties',
  initialState: { items: [] },
  reducers: {
    propertiesLoaded(state, action) {
      state.items = action.payload
    },
    propertyAdded(state, action) {
      state.items.unshift(action.payload)
    },
    propertyUpdated(state, action) {
      const property = state.items.find(
        (item) => String(item.id) === String(action.payload.id),
      )
      if (property) Object.assign(property, action.payload)
    },
    propertyRemoved(state, action) {
      state.items = state.items.filter(
        (item) => String(item.id) !== String(action.payload),
      )
    },
  },
})

const propertyActions = propertiesSlice.actions

export const propertiesReducer = propertiesSlice.reducer
export const { propertiesLoaded } = propertiesSlice.actions

export const selectAllProperties = (state) => state.properties.items

export const selectPropertyById = (state, propertyId) =>
  state.properties.items.find(
    (property) => String(property.id) === String(propertyId),
  )

export const selectLocalityOptions = (state) => [
  ...new Set(state.properties.items.map((property) => property.area)),
]

export const selectNextPropertyId = (state) =>
  state.properties.items.reduce(
    (highestId, property) => Math.max(highestId, Number(property.id) || 0),
    0,
  ) + 1

export function createProperty(dispatch, property) {
  dispatch(propertyActions.propertyAdded(property))
  return saveSafely(
    () => addProperty(property),
    'Could not save new property to JSON Server',
  )
}

export function updateProperty(dispatch, property) {
  dispatch(propertyActions.propertyUpdated(property))
  return saveSafely(
    () => editProperty(property.id, property),
    'Could not save property update to JSON Server',
  )
}

export function removeProperty(dispatch, propertyId) {
  dispatch(propertyActions.propertyRemoved(propertyId))
  return saveSafely(
    () => deleteProperty(propertyId),
    'Could not delete property on JSON Server',
  )
}
