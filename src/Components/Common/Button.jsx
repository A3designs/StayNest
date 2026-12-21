import { Link } from 'react-router-dom'

const variantClasses = {
  primary: 'bg-secondary text-white hover:bg-primary',
  sage: 'bg-sage text-primary hover:bg-secondary hover:text-white',
  accent: 'bg-accent text-white hover:bg-accent-dark',
  outline:
    'border border-primary/20 bg-white text-primary hover:bg-sage/50',
  danger: 'bg-danger text-white hover:bg-danger-dark',
}

function Button({
  variant = 'primary',
  href,
  className = '',
  children,
  type = 'button',
  ...props
}) {
  const buttonClasses = `inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition-[color,background-color,border-color,opacity,transform] duration-150 ease-out-strong active:scale-96 motion-reduce:transition-none motion-reduce:active:scale-100 disabled:cursor-wait disabled:opacity-70 ${variantClasses[variant] ?? variantClasses.primary} ${className}`

  if (href) {
    return (
      <Link to={href} className={buttonClasses} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={buttonClasses} {...props}>
      {children}
    </button>
  )
}

export default Button
