const selectBaseClass =
  'min-h-11 rounded-2xl border border-primary/15 bg-white px-4 py-2.5 text-base sm:text-sm text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary'

function Select({ id, ariaLabel, value, options, onChange, className = 'w-full' }) {
  return (
    <select
      id={id}
      aria-label={ariaLabel}
      value={value}
      onChange={onChange}
      className={`${selectBaseClass} ${className}`}
    >
      {options.map((option) => (
        <option key={option.label} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
}

export default Select
