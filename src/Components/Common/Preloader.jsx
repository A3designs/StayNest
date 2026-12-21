function Preloader() {
  return (
    <div
      role='status'
      aria-label='Loading StayNest'
      className='fixed inset-0 z-100 flex flex-col items-center justify-center gap-5 bg-white px-4 text-center print:hidden'
    >
      <span className='inline-flex size-16 items-center justify-center rounded-xl bg-secondary text-white'>
      </span>
      <p className='text-2xl font-bold text-primary'>
        Stay<span className='text-secondary'>Nest</span>
      </p>
      <div
        aria-hidden='true'
        className='h-1.5 w-44 overflow-hidden rounded-full bg-sage'
      >
        <div className='preloader-bar h-full w-16 rounded-full bg-secondary' />
      </div>
      <p className='text-sm text-primary/70'>Loading homes...</p>
    </div>
  )
}

export default Preloader

