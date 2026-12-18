import { House } from 'lucide-react'

function Preloader() {
  return (
    <div
      role='status'
      aria-label='Loading StayNest'
      className='fixed inset-0 z-[100] flex flex-col items-center justify-center gap-5 bg-primary px-4 text-center'
    >
      <span className='inline-flex h-16 w-16 animate-pulse items-center justify-center rounded-full bg-sage text-primary motion-reduce:animate-none'>
        <House size={32} />
      </span>
      <p className='text-2xl font-bold text-white'>
        Stay<span className='text-sage'>Nest</span>
      </p>
      <div
        aria-hidden='true'
        className='h-1.5 w-44 overflow-hidden rounded-full bg-white/20'
      >
        <div className='preloader-bar h-full w-16 rounded-full bg-sage' />
      </div>
      <p className='text-sm text-white/70'>Finding your next home…</p>
    </div>
  )
}

export default Preloader
