import Button from './Button'
import { panelClass } from './uiClasses'

function EmptyState({ icon: Icon, title, text, actionLabel, actionTo, onActionClick }) {
  return (
    <div className={`${panelClass} px-6 py-16 text-center`}>
      <span className='mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-sage/40 text-primary'>
        <Icon size={24} />
      </span>
      <h2 className='mt-4 text-xl font-bold text-primary'>{title}</h2>
      <p className='mx-auto mt-2 max-w-md text-sm text-primary/80'>{text}</p>
      {actionLabel && onActionClick ? (
        <Button className='mt-6' onClick={onActionClick}>
          {actionLabel}
        </Button>
      ) : actionTo && actionLabel ? (
        <Button href={actionTo} className='mt-6'>
          {actionLabel}
        </Button>
      ) : null}
    </div>
  )
}

export default EmptyState
