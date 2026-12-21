export const formatINR = (amount) => `₹${amount.toLocaleString('en-IN')}`

export function getInitials(name) {
  return (name ?? '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

export const getToday = () => new Date().toISOString().split('T')[0]

export const formatDate = (dateValue) =>
  new Date(`${dateValue}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

export const formatDateTime = (dateValue) =>
  new Date(dateValue).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })

export const formatPaymentMethod = (payment) =>
  payment.method === 'upi'
    ? `UPI · ${payment.upiId ?? ''}`
    : `Card •••• ${payment.last4 ?? ''}`

export const withQuery = (path, params) => {
  const query = params.toString()
  return query ? `${path}?${query}` : path
}

export const ENQUIRY_STATUS = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  ADVANCE_PAID: 'advance_paid',
  WITHDRAWN: 'withdrawn',
}

export function buildPropertySnapshot(property) {
  return {
    propertyId: property.id,
    propertyTitle: property.title,
    propertyCity: property.city,
    propertyArea: property.area,
    propertyCategory: property.category,
    propertyConfiguration: property.configuration,
    propertyImage: property.images?.[0] ?? '',
    rent: property.rent,
    depositAmount: property.depositAmount,
    agreementMonths: property.agreementMonths,
  }
}

export function normalizeEmail(email) {
  return (email ?? '').trim().toLowerCase()
}

export function validateLoginForm({ email, password }) {
  if (!normalizeEmail(email)) {
    return 'Enter your email address.'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizeEmail(email))) {
    return 'Enter a valid email address.'
  }
  if (!password) {
    return 'Enter your password.'
  }
  if (password.length < 6) {
    return 'Password must be at least 6 characters.'
  }
  return ''
}

export function validateRegisterForm({ name, email, phone, password }) {
  if (!name?.trim()) {
    return 'Enter your full name.'
  }
  const emailPasswordError = validateLoginForm({ email, password })
  if (emailPasswordError) {
    return emailPasswordError
  }
  const phoneDigits = (phone ?? '').replace(/\D/g, '')
  if (phoneDigits.length < 10) {
    return 'Enter a valid phone number.'
  }
  return ''
}
