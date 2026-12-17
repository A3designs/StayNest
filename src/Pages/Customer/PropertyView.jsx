import { useParams } from 'react-router-dom'

function PropertyView() {
  const { id } = useParams()

  return (
    <main className='mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8'>
      <h1 className='text-3xl font-bold'>Property {id}</h1>
      <p className='mt-2 text-primary/70'>Property details coming soon.</p>
    </main>
  )
}

export default PropertyView
