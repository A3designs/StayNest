const variantClasses = {
  sage: 'bg-sage text-primary',
  sageSoft: 'bg-sage/60 text-primary',
  primary: 'bg-primary text-white',
  secondary: 'bg-secondary text-white',
  outline: 'border border-primary/20 bg-white text-primary',
}

function Badge({ variant = 'sage', className = '', children }) {
  return (
    <span
      className={`inline-flex min-h-7 items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold ${variantClasses[variant] ?? variantClasses.sage} ${className}`}
    >
      {children}
    </span>
  )
}

export default Badge
