import { Link } from 'react-router-dom'

const variantClasses = {
  primary: 'bg-primary text-white hover:bg-secondary',
  sage: 'bg-sage text-primary hover:bg-white',
  outline:
    'border border-primary/20 bg-white text-primary hover:bg-sage/30',
}

function Button({
  variant = 'primary',
  href,
  className = '',
  children,
  type = 'button',
  ...props
}) {
  const classes = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage disabled:cursor-wait disabled:opacity-70 ${variantClasses[variant] ?? variantClasses.primary} ${className}`

  if (href) {
    return (
      <Link to={href} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}

export default Button
