import Button from '../Common/Button'

function Hero() {
  return (
    <section className='relative w-full overflow-hidden'>
      <img
        src='/hero-home.jpg'
        alt='Bright apartment living room in Kochi'
        className='h-64 w-full object-cover sm:h-80 lg:h-96'
      />
      <div className='absolute inset-0 flex flex-col items-center justify-center gap-4 bg-secondary/60 px-4 text-center'>
        <h1 className='max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl'>
          Find your home in Kochi
        </h1>
        <p className='max-w-xl text-sm leading-relaxed text-white/90 sm:text-base'>
          Browse apartments, villas and rooms across the city. Compare rent and
          deposit, then enquire on the home that fits you.
        </p>
        <Button href='/properties' className='hover:bg-secondary-dark'>
          Browse homes
        </Button>
      </div>
    </section>
  )
}

export default Hero
