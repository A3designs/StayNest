import { createSlice } from '@reduxjs/toolkit'
import { saveSafely, saveToServer, updateOnServer } from '../api/jsonServer'

const enquiriesSlice = createSlice({
  name: 'enquiries',
  initialState: { items: [] },
  reducers: {
    enquiriesLoaded(state, action) {
      state.items = action.payload
    },
    enquiryAdded(state, action) {
      state.items.unshift(action.payload)
    },
    enquiryStatusChanged(state, action) {
      const { enquiryId, status } = action.payload
      const enquiry = state.items.find(
        (item) => String(item.id) === String(enquiryId),
      )
      if (enquiry) enquiry.status = status
    },
  },
})

const enquiryActions = enquiriesSlice.actions

export const enquiriesReducer = enquiriesSlice.reducer
export const { enquiriesLoaded } = enquiriesSlice.actions

export const selectAllEnquiries = (state) => state.enquiries.items

export const selectEnquiryById = (state, enquiryId) =>
  state.enquiries.items.find(
    (enquiry) => String(enquiry.id) === String(enquiryId),
  )

export function createEnquiry(dispatch, enquiry) {
  dispatch(enquiryActions.enquiryAdded(enquiry))
  return saveSafely(
    () => saveToServer('/enquiries', enquiry),
    'Could not save new enquiry to JSON Server',
  )
}

export function changeEnquiryStatus(dispatch, enquiryId, status) {
  dispatch(enquiryActions.enquiryStatusChanged({ enquiryId, status }))
  return saveSafely(
    () => updateOnServer(`/enquiries/${enquiryId}`, { status }),
    'Could not save enquiry status to JSON Server',
  )
}
