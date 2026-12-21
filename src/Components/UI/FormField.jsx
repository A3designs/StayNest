
export const inputClass =
  'min-h-11 w-full rounded-lg border border-primary/20 bg-white px-3.5 py-2.5 text-base sm:text-sm text-primary placeholder:text-primary/40'

export const labelClass = 'mb-1.5 block text-sm font-medium text-primary'

export function FormError({ children }) {
  if (!children) return null
  return (
    <p
      role='alert'
      className='rounded-lg bg-danger/10 px-4 py-3 text-sm font-medium text-danger'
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
          className='mt-1.5 flex items-center gap-1 text-xs font-medium text-danger'
        >
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className='mt-1.5 text-xs text-primary/70'>
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export default FormField

