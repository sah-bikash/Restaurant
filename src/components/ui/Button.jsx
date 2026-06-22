import { Link } from 'react-router-dom'

/**
 * Premium Button Component
 * Supports: primary, secondary, outline, ghost variants
 * Can render as <button>, <a>, or <Link>
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  icon,
  iconPosition = 'right',
  ...props
}) {
  const baseStyles = `
    relative inline-flex items-center justify-center gap-2 font-body font-medium 
    tracking-wider uppercase transition-all duration-500 ease-out
    focus:outline-none focus:ring-2 focus:ring-gold/30 focus:ring-offset-2 focus:ring-offset-dark-700
    disabled:opacity-50 disabled:cursor-not-allowed
  `

  const variants = {
    primary: `
      bg-gradient-to-r from-gold via-gold-light to-gold text-dark-700
      hover:shadow-[0_0_30px_rgba(212,168,67,0.3)] hover:scale-[1.02]
      active:scale-[0.98]
    `,
    secondary: `
      bg-white/[0.06] text-cream border border-white/[0.1]
      hover:bg-white/[0.1] hover:border-gold/30
      active:scale-[0.98]
    `,
    outline: `
      bg-transparent text-gold border-2 border-gold/60
      hover:bg-gold/10 hover:border-gold hover:shadow-[0_0_20px_rgba(212,168,67,0.15)]
      active:scale-[0.98]
    `,
    ghost: `
      bg-transparent text-gold hover:text-gold-light
      hover:bg-gold/5
    `,
  }

  const sizes = {
    sm: 'px-5 py-2.5 text-xs rounded-lg',
    md: 'px-7 py-3.5 text-sm rounded-xl',
    lg: 'px-10 py-4.5 text-sm rounded-xl',
    xl: 'px-12 py-5 text-base rounded-2xl',
  }

  const combinedClassName = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`

  const content = (
    <>
      {icon && iconPosition === 'left' && <span className="text-lg">{icon}</span>}
      {children}
      {icon && iconPosition === 'right' && <span className="text-lg">{icon}</span>}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={combinedClassName} {...props}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={combinedClassName} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button className={combinedClassName} {...props}>
      {content}
    </button>
  )
}