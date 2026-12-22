import { createSlice } from '@reduxjs/toolkit'
import { addPayment, saveSafely } from '../service/allAPI.js'
import { ENQUIRY_STATUS } from '../utils/helpers.js'
import { changeEnquiryStatus } from './enquiries.js'

const paymentsSlice = createSlice({
  name: 'payments',
  initialState: { items: [] },
  reducers: {
    paymentsLoaded(state, action) {
      state.items = action.payload
    },
    paymentAdded(state, action) {
      state.items.push(action.payload)
    },
  },
})

const paymentActions = paymentsSlice.actions

export const paymentsReducer = paymentsSlice.reducer
export const { paymentsLoaded } = paymentsSlice.actions

export const selectPaymentByEnquiryId = (state, enquiryId) =>
  state.payments.items.find(
    (payment) => String(payment.enquiryId) === String(enquiryId),
  )

export function payAdvance(dispatch, payment) {
  dispatch(paymentActions.paymentAdded(payment))
  changeEnquiryStatus(dispatch, payment.enquiryId, ENQUIRY_STATUS.ADVANCE_PAID)
  return saveSafely(
    () => addPayment(payment),
    'Could not save payment to JSON Server',
  )
}
