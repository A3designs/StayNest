import Button from './Button'

function EmptyState({ icon: Icon, title, text, actionLabel, actionTo }) {
  return (
    <div className='rounded-3xl border border-transparent bg-white px-6 py-16 text-center shadow-panel'>
      <span className='mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-sage/40 text-primary'>
        <Icon size={24} />
      </span>
      <h2 className='mt-4 text-xl font-bold text-primary'>{title}</h2>
      <p className='mx-auto mt-2 max-w-md text-sm text-primary/80'>{text}</p>
      {actionTo && actionLabel && (
        <Button href={actionTo} className='mt-6'>
          {actionLabel}
        </Button>
      )}
    </div>
  )
}

export default EmptyState
