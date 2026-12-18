export const formatINR = (amount) => `₹${amount.toLocaleString('en-IN')}`

export const getToday = () => new Date().toISOString().split('T')[0]

export const formatDate = (value) =>
  new Date(`${value}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

export const formatDateTime = (value) =>
  new Date(value).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
