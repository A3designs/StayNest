const selectBaseClass =
  'min-h-11 rounded-lg border border-primary/20 bg-white px-3.5 py-2.5 text-base sm:text-sm text-primary'

function Select({
  id,
  name,
  ariaLabel,
  value,
  options,
  onChange,
  className = 'w-full',
}) {
  return (
    <select
      id={id}
      name={name}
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
