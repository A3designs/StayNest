import apiService from '../api/apiService.js'
import { normalizeEmail } from '../utils/helpers.js'

export const SERVER_OFF_MESSAGE =
  'Cannot reach the server. Run npm run server, then try again.'

async function request(method, url, body) {
  const response = await apiService(method, url, body)
  return response.data
}

// Main-branch style registration call.
export const regUser = (userDetails) =>
  apiService('POST', '/users', userDetails)

export const getUserByEmail = (email) =>
  request('GET', `/users?email=${encodeURIComponent(normalizeEmail(email))}`)

export const updateUser = (id, changes) =>
  request('PATCH', `/users/${encodeURIComponent(id)}`, changes)

export const fetchProperties = () => request('GET', '/properties')

export const addProperty = (property) =>
  request('POST', '/properties', property)

export const editProperty = (id, changes) =>
  request('PATCH', `/properties/${encodeURIComponent(id)}`, changes)

export const deleteProperty = (id) =>
  request('DELETE', `/properties/${encodeURIComponent(id)}`)

export const fetchEnquiries = () => request('GET', '/enquiries')

export const addEnquiry = (enquiry) =>
  request('POST', '/enquiries', enquiry)

export const updateEnquiryStatus = (id, status) =>
  request('PATCH', `/enquiries/${encodeURIComponent(id)}`, { status })

export const fetchPayments = () => request('GET', '/payments')

export const addPayment = (payment) =>
  request('POST', '/payments', payment)

export async function authenticateUser(email, password) {
  let users
  try {
    users = await getUserByEmail(email)
  } catch {
    throw new Error(SERVER_OFF_MESSAGE)
  }

  const user = Array.isArray(users) ? users[0] : undefined
  if (!user || user.password !== password) {
    throw new Error('Invalid email or password.')
  }

  return user
}

// Used by Redux slices: run a save in the background and only log failures.
export async function saveSafely(request, errorMessage) {
  try {
    await request()
  } catch (error) {
    console.error(errorMessage, error)
  }
}
