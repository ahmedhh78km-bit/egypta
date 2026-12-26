import { Link } from 'react-router-dom'

const baseStyles =
  'inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors'

export default function Button({ to, href, children, variant = 'primary', className = '', ...rest }) {
  const variantStyles = {
    primary: 'bg-neutral-900 text-white hover:bg-neutral-700',
    secondary: 'border border-neutral-300 text-neutral-900 hover:bg-neutral-100',
    ghost: 'text-neutral-700 hover:bg-neutral-100',
    gold: 'bg-accent-gold text-primary hover:bg-gold',
  }

  const classes = `${baseStyles} ${variantStyles[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  )
}
