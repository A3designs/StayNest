// TODO(team): Replace demo enquiries with enquiries fetched from the API/store.
import { dummyProperties } from './dummyProperties'
import { demoUser } from './demoUser'

export const ENQUIRY_STATUS = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  ADVANCE_PAID: 'advance_paid',
  WITHDRAWN: 'withdrawn',
}

function toPropertySnapshot(property) {
  return {
    propertyId: property.id,
    propertyTitle: property.title,
    propertyCity: property.city,
    propertyArea: property.area,
    propertyCategory: property.category,
    propertyConfiguration: property.configuration,
    propertyImage: property.images[0],
    rent: property.rent,
    depositAmount: property.depositAmount,
    agreementMonths: property.agreementMonths,
  }
}

const acceptedProperty = dummyProperties.find((property) => property.id === 4)
const pendingProperty = dummyProperties.find((property) => property.id === 1)

export const demoEnquiries = [
  {
    id: 'enq-seed-accepted',
    ...toPropertySnapshot(acceptedProperty),
    userId: demoUser.id,
    name: demoUser.name,
    email: demoUser.email,
    phone: demoUser.phone,
    moveInDate: acceptedProperty.availableFrom,
    occupants: 2,
    message:
      'We are moving to Kochi for work and would like to move in on the available date.',
    status: ENQUIRY_STATUS.ACCEPTED,
    createdAt: '2026-12-10T10:00:00.000Z',
  },
  {
    id: 'enq-seed-pending',
    ...toPropertySnapshot(pendingProperty),
    userId: demoUser.id,
    name: demoUser.name,
    email: demoUser.email,
    phone: demoUser.phone,
    moveInDate: '2027-01-15',
    occupants: 4,
    message:
      'Interested in a long-term stay near Marine Drive. Is the rent negotiable for 11 months?',
    status: ENQUIRY_STATUS.PENDING,
    createdAt: '2026-12-15T10:00:00.000Z',
  },
]

// Accepted demo enquiry used by the details/checkout/success demo flow.
export const demoEnquiry = demoEnquiries[0]

export const demoPayment = {
  id: 'pay-stn-8f3k2',
  amount: demoEnquiries[0].rent,
  method: 'upi',
  upiId: 'aarav@okbank',
  paidAt: '2026-12-17T10:00:00.000Z',
}
