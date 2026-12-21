import { AlertCircle } from 'lucide-react'

export const inputClass =
  'min-h-11 w-full rounded-2xl border border-primary/15 bg-white px-4 py-2.5 text-base sm:text-sm text-primary placeholder:text-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'

export const labelClass = 'mb-1.5 block text-xs font-semibold text-primary'

export function FormError({ children }) {
  if (!children) return null
  return (
    <p
      role='alert'
      className='rounded-2xl bg-danger/10 px-4 py-3 text-sm font-semibold text-danger'
    >
      {children}
    </p>
  )
}

export function TextField({ id, label, hint, className = '', ...props }) {
  return (
    <FormField id={id} label={label} hint={hint}>
      <input id={id} className={`${inputClass} ${className}`} {...props} />
    </FormField>
  )
}

export function TextAreaField({ id, label, hint, className = '', ...props }) {
  return (
    <FormField id={id} label={label} hint={hint}>
      <textarea id={id} className={`${inputClass} ${className}`} {...props} />
    </FormField>
  )
}

function FormField({ id, label, error, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      {children}
      {error ? (
        <p
          id={`${id}-error`}
          role='alert'
          className='mt-1.5 flex items-center gap-1 text-xs font-semibold text-primary'
        >
          <AlertCircle size={13} className='shrink-0 text-secondary' />
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className='mt-1.5 text-xs text-primary/80'>
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export default FormField
