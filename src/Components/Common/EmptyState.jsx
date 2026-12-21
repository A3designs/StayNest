import Button from './Button'
import { panelClass } from './uiClasses'

function EmptyState({ title, text, actionLabel, actionTo, onActionClick }) {
  return (
    <div className={`${panelClass} px-6 py-12 text-center`}>
      <h2 className='text-xl font-semibold text-primary'>{title}</h2>
      <p className='mx-auto mt-2 max-w-md text-sm leading-relaxed text-primary/70'>{text}</p>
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
