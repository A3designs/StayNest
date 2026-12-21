import { factTileClass } from './uiClasses'

function FactTile({
  label,
  className = '',
  ddClassName = 'mt-1 font-semibold tabular-nums text-primary',
  children,
}) {
  return (
    <div className={`${factTileClass} ${className}`}>
      <dt className='text-xs font-semibold text-primary/80'>{label}</dt>
      <dd className={ddClassName}>{children}</dd>
    </div>
  )
}

export default FactTile
