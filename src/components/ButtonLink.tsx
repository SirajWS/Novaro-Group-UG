import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'

const styles: Record<Variant, string> = {
  primary:
    'bg-novaro-primary text-white hover:bg-novaro-secondary shadow-sm',
  secondary:
    'bg-white text-novaro-primary border border-slate-200 hover:border-novaro-accent/60 hover:text-novaro-secondary',
  ghost: 'text-novaro-primary hover:text-novaro-accent underline-offset-4 hover:underline',
}

export function ButtonLink({
  to,
  children,
  variant = 'primary',
  className = '',
  onClick,
}: {
  to: string
  children: ReactNode
  variant?: Variant
  className?: string
  onClick?: () => void
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold transition-colors ${styles[variant]} ${className}`}
    >
      {children}
    </Link>
  )
}

export function ButtonAnchor({
  href,
  children,
  variant = 'primary',
  className = '',
  external,
}: {
  href: string
  children: ReactNode
  variant?: Variant
  className?: string
  external?: boolean
}) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold transition-colors ${styles[variant]} ${className}`}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {children}
    </a>
  )
}
