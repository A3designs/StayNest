import { Star } from 'lucide-react'

const starIndexes = [0, 1, 2, 3, 4]

function StarRow({ size, className }) {
  return (
    <span className={`flex w-max gap-0.5 ${className}`}>
      {starIndexes.map((index) => (
        <Star key={index} size={size} className='shrink-0' />
      ))}
    </span>
  )
}

function RatingStars({ rating, size = 16, className = '' }) {
  const percentage = Math.min(100, Math.max(0, (rating / 5) * 100))

  return (
    <span
      role='img'
      aria-label={`Rated ${rating} out of 5`}
      className={`relative inline-flex ${className}`}
    >
      <StarRow size={size} className='fill-sage/40 text-sage' />
      <span
        aria-hidden='true'
        className='absolute inset-y-0 left-0 overflow-hidden'
        style={{ width: `${percentage}%` }}
      >
        <StarRow size={size} className='fill-secondary text-secondary' />
      </span>
    </span>
  )
}

export default RatingStars
