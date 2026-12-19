export const formatINR = (amount) => `₹${amount.toLocaleString('en-IN')}`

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
