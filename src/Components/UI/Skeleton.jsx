const skeletonBlockClass = 'animate-pulse rounded bg-sage/30 motion-reduce:animate-none'

export function SkeletonLine({ className = '' }) {
  return <div aria-hidden='true' className={`${skeletonBlockClass} h-4 ${className}`} />
}

export function SkeletonCard() {
  return (
    <div
      aria-hidden='true'
      className='overflow-hidden rounded-2xl border border-transparent bg-white shadow-panel'
    >
      <div className={`${skeletonBlockClass} h-56 rounded-none`} />
      <div className='space-y-3 p-5'>
        <SkeletonLine className='h-5 w-3/4' />
        <SkeletonLine className='w-1/2' />
        <SkeletonLine className='w-2/3' />
        <div className='flex items-end justify-between border-t border-primary/10 pt-3'>
          <SkeletonLine className='h-6 w-24' />
          <SkeletonLine className='w-16' />
        </div>
      </div>
    </div>
  )
}
