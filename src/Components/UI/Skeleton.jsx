import { panelClass } from './uiClasses'

// Simulated loading duration for UI demos. When JSON Server fetching
// lands, pages swap this timer for the real fetch loading state.
export const LOADING_DELAY_MS = 400

const skeletonBlockClass =
  'animate-pulse rounded bg-sage/30 motion-reduce:animate-none'

export function SkeletonLine({ className = '' }) {
  return (
    <div aria-hidden='true' className={`${skeletonBlockClass} h-4 ${className}`} />
  )
}

export function SkeletonCard() {
  return (
    <div aria-hidden='true' className={`${panelClass} overflow-hidden`}>
      <div className={`${skeletonBlockClass} h-52 rounded-none`} />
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

export function SkeletonRow() {
  return (
    <div
      aria-hidden='true'
      className={`${panelClass} flex flex-col gap-4 p-4 sm:flex-row sm:p-5`}
    >
      <div
        className={`${skeletonBlockClass} h-36 w-full shrink-0 rounded-xl sm:h-24 sm:w-36`}
      />
      <div className='min-w-0 flex-1 space-y-3 py-1'>
        <SkeletonLine className='h-5 w-3/4' />
        <SkeletonLine className='w-1/2' />
        <SkeletonLine className='w-2/3' />
      </div>
    </div>
  )
}
