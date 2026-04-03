import { Link } from 'react-router-dom'

export function Logo({
  className = '',
  variant = 'dark',
}: {
  className?: string
  variant?: 'dark' | 'light'
}) {
  const primary = variant === 'light' ? 'text-white' : 'text-novaro-primary'
  const secondary = variant === 'light' ? 'text-slate-300' : 'text-novaro-secondary'
  return (
    <Link
      to="/"
      className={`group flex flex-col leading-none ${className}`}
      aria-label="Novaro Group UG Startseite"
    >
      <span
        className={`font-semibold tracking-[0.2em] text-lg sm:text-xl uppercase ${primary}`}
      >
        Novaro
      </span>
      <span className={`mt-0.5 text-[0.65rem] tracking-[0.35em] uppercase ${secondary}`}>
        Group UG
      </span>
    </Link>
  )
}
